import { useCallback, useEffect, useState } from 'react';

export const NOTEBOOK_STORAGE_KEY = 'balteus_orionis_notebook_v1';
const NOTEBOOK_EVENT = 'balteus:notebook-updated';

export interface SavedObjectEntry {
    slug: string;
    savedAt: string;
    note: string;
}

export interface ExpeditionStamp {
    slug: string;
    completedAt: string;
}

export interface NotebookState {
    version: 1;
    savedObjects: Record<string, SavedObjectEntry>;
    expeditionStamps: Record<string, ExpeditionStamp>;
}

const EMPTY_NOTEBOOK: NotebookState = {
    version: 1,
    savedObjects: {},
    expeditionStamps: {},
};

function isRecord(value: unknown): value is Record<string, unknown> {
    return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function sanitizeNotebook(raw: unknown): NotebookState {
    if (!isRecord(raw)) return EMPTY_NOTEBOOK;

    const savedObjects: Record<string, SavedObjectEntry> = {};
    if (isRecord(raw.savedObjects)) {
        for (const [slug, entry] of Object.entries(raw.savedObjects)) {
            if (!slug || !isRecord(entry)) continue;
            savedObjects[slug] = {
                slug,
                savedAt:
                    typeof entry.savedAt === 'string' && entry.savedAt
                        ? entry.savedAt
                        : new Date().toISOString(),
                note: typeof entry.note === 'string' ? entry.note : '',
            };
        }
    }

    const expeditionStamps: Record<string, ExpeditionStamp> = {};
    if (isRecord(raw.expeditionStamps)) {
        for (const [slug, stamp] of Object.entries(raw.expeditionStamps)) {
            if (!slug || !isRecord(stamp)) continue;
            expeditionStamps[slug] = {
                slug,
                completedAt:
                    typeof stamp.completedAt === 'string' && stamp.completedAt
                        ? stamp.completedAt
                        : new Date().toISOString(),
            };
        }
    }

    return {
        version: 1,
        savedObjects,
        expeditionStamps,
    };
}

export function readNotebook(): NotebookState {
    if (typeof window === 'undefined') return EMPTY_NOTEBOOK;

    try {
        const raw = window.localStorage.getItem(NOTEBOOK_STORAGE_KEY);
        if (!raw) return EMPTY_NOTEBOOK;
        return sanitizeNotebook(JSON.parse(raw));
    } catch {
        return EMPTY_NOTEBOOK;
    }
}

function writeNotebook(next: NotebookState): void {
    if (typeof window === 'undefined') return;

    try {
        window.localStorage.setItem(NOTEBOOK_STORAGE_KEY, JSON.stringify(next));
        window.dispatchEvent(new CustomEvent(NOTEBOOK_EVENT));
    } catch {
        // Ignora caso localStorage esteja bloqueado/cheio
    }
}

export function formatStampDate(iso: string, locale: 'pt' | 'en'): string {
    const date = new Date(iso);
    if (Number.isNaN(date.getTime())) return '—';

    return new Intl.DateTimeFormat(locale === 'pt' ? 'pt-BR' : 'en-US', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
    }).format(date);
}

export function useNotebook() {
    const [state, setState] = useState<NotebookState>(EMPTY_NOTEBOOK);
    const [hydrated, setHydrated] = useState(false);

    useEffect(() => {
        setState(readNotebook());
        setHydrated(true);

        const sync = () => setState(readNotebook());
        const onStorage = (e: StorageEvent) => {
            if (e.key === NOTEBOOK_STORAGE_KEY || e.key === null) {
                sync();
            }
        };

        window.addEventListener(NOTEBOOK_EVENT, sync);
        window.addEventListener('storage', onStorage);

        return () => {
            window.removeEventListener(NOTEBOOK_EVENT, sync);
            window.removeEventListener('storage', onStorage);
        };
    }, []);

    const toggleSavedObject = useCallback((slug: string) => {
        const current = readNotebook();
        const nextSaved = { ...current.savedObjects };

        if (nextSaved[slug]) {
            delete nextSaved[slug];
        } else {
            nextSaved[slug] = {
                slug,
                savedAt: new Date().toISOString(),
                note: '',
            };
        }

        const next: NotebookState = { ...current, savedObjects: nextSaved };
        writeNotebook(next);
        setState(next);
    }, []);

    const updateObjectNote = useCallback((slug: string, note: string) => {
        const current = readNotebook();
        const existing = current.savedObjects[slug];
        if (!existing) return;

        const next: NotebookState = {
            ...current,
            savedObjects: {
                ...current.savedObjects,
                [slug]: {
                    ...existing,
                    note,
                },
            },
        };
        writeNotebook(next);
        setState(next);
    }, []);

    const toggleExpeditionStamp = useCallback((slug: string) => {
        const current = readNotebook();
        const nextStamps = { ...current.expeditionStamps };

        if (nextStamps[slug]) {
            delete nextStamps[slug];
        } else {
            nextStamps[slug] = {
                slug,
                completedAt: new Date().toISOString(),
            };
        }

        const next: NotebookState = { ...current, expeditionStamps: nextStamps };
        writeNotebook(next);
        setState(next);
    }, []);

    const exportJson = useCallback(() => {
        const current = readNotebook();
        const payload = JSON.stringify(current, null, 2);
        const blob = new Blob([payload], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const today = new Date().toISOString().slice(0, 10);

        const a = document.createElement('a');
        a.href = url;
        a.download = `balteus-caderno-${today}.json`;
        document.body.appendChild(a);
        a.click();
        a.remove();
        URL.revokeObjectURL(url);
    }, []);

    const importJson = useCallback((rawText: string): boolean => {
        try {
            const parsed = JSON.parse(rawText);
            if (!isRecord(parsed)) return false;

            const incoming = sanitizeNotebook(parsed);
            const current = readNotebook();

            const merged: NotebookState = {
                version: 1,
                savedObjects: {
                    ...current.savedObjects,
                    ...incoming.savedObjects,
                },
                expeditionStamps: {
                    ...current.expeditionStamps,
                    ...incoming.expeditionStamps,
                },
            };

            writeNotebook(merged);
            setState(merged);
            return true;
        } catch {
            return false;
        }
    }, []);

    const clearAll = useCallback(() => {
        writeNotebook(EMPTY_NOTEBOOK);
        setState(EMPTY_NOTEBOOK);
    }, []);

    const savedCount = Object.keys(state.savedObjects).length;
    const stampsCount = Object.keys(state.expeditionStamps).length;

    return {
        state,
        hydrated,
        savedCount,
        stampsCount,
        totalCount: savedCount + stampsCount,
        isSaved: (slug: string) => Boolean(state.savedObjects[slug]),
        getSavedEntry: (slug: string) => state.savedObjects[slug] ?? null,
        isStamped: (slug: string) => Boolean(state.expeditionStamps[slug]),
        getStamp: (slug: string) => state.expeditionStamps[slug] ?? null,
        toggleSavedObject,
        updateObjectNote,
        toggleExpeditionStamp,
        exportJson,
        importJson,
        clearAll,
    };
}