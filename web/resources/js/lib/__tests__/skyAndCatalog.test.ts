import { describe, expect, it } from 'vitest';
import { GLOSSARY_ENTRIES } from '../glossaryTerms';
import {
    EXPEDITION_CATEGORY_LABELS,
    OBJECT_TYPE_LABELS,
    OBJECT_TYPE_PLURAL_LABELS,
    formatLifespan,
    pickLocale,
} from '../i18n';
import { normalizeSearchText } from '../search';
import {
    OBJECT_TYPE_COLORS,
    computeEclipticPoints,
    computeGalacticPlanePoints,
    computeMarkerRadius,
    formatDecDms,
    formatRaHms,
} from '../skyMap';
import { azimuthToCardinal, formatHourLabel } from '../skyVisibility';

describe('catalog & sky utilities', () => {
    it('keeps all 14 celestial object types synchronized across labels and sky map colors', () => {
        const labelKeys = Object.keys(OBJECT_TYPE_LABELS).sort();
        const pluralKeys = Object.keys(OBJECT_TYPE_PLURAL_LABELS).sort();
        const colorKeys = Object.keys(OBJECT_TYPE_COLORS).sort();

        expect(labelKeys).toHaveLength(14);
        expect(pluralKeys).toEqual(labelKeys);
        expect(colorKeys).toEqual(labelKeys);
    });

    it('exposes all 5 expedition categories in both locales', () => {
        const categories = Object.keys(EXPEDITION_CATEGORY_LABELS);
        expect(categories).toHaveLength(5);
        expect(categories).toContain('planetary_worlds');
        for (const value of Object.values(EXPEDITION_CATEGORY_LABELS)) {
            expect(value.pt.length).toBeGreaterThan(0);
            expect(value.en.length).toBeGreaterThan(0);
        }
    });

    it('provides complete bilingual glossary entries', () => {
        expect(GLOSSARY_ENTRIES.length).toBeGreaterThanOrEqual(36);
        for (const entry of GLOSSARY_ENTRIES) {
            expect(entry.term.pt.trim().length).toBeGreaterThan(0);
            expect(entry.term.en.trim().length).toBeGreaterThan(0);
            expect(entry.definition.pt.trim().length).toBeGreaterThan(10);
            expect(entry.definition.en.trim().length).toBeGreaterThan(10);
        }
    });

    it('normalizes accented search terms and formats coordinates properly', () => {
        expect(normalizeSearchText('Órion · Andrômeda · Titã')).toBe('orion · andromeda · tita');
        expect(pickLocale({ pt: 'Sol', en: 'Sun' }, 'pt')).toBe('Sol');
        expect(pickLocale({ pt: 'Sol', en: 'Sun' }, 'en')).toBe('Sun');

        expect(formatRaHms(90)).toContain('06h');
        expect(formatDecDms(-63.5)).toContain('−63°');
        expect(formatDecDms(22.5)).toContain('+22°');

        expect(computeGalacticPlanePoints().length).toBeGreaterThan(50);
        expect(computeEclipticPoints().length).toBeGreaterThan(50);
        expect(computeMarkerRadius(-1.46, false)).toBeGreaterThan(
            computeMarkerRadius(12.0, false),
        );
    });

    it('formats lifespans, azimuths, and hours cleanly', () => {
        expect(formatLifespan(10_000, 'pt')).toContain('bilhões');
        expect(formatLifespan(25, 'en')).toContain('million years');
        expect(azimuthToCardinal(0, 'pt')).toBe('N');
        expect(azimuthToCardinal(90, 'pt')).toBe('L');
        expect(azimuthToCardinal(90, 'en')).toBe('E');
        expect(formatHourLabel(21.5)).toBe('21h30');
    });
});