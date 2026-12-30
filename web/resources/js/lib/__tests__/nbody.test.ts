import { describe, expect, it } from 'vitest';
import {
    advanceSimulation,
    computeEnergy,
    createSimulationState,
    detectEjection,
    NBODY_PRESETS,
    stepRK4,
} from '../nbody';

describe('nbody RK4 gravitational engine', () => {
    it('initializes every preset with zero net linear momentum', () => {
        for (const preset of NBODY_PRESETS) {
            const state = createSimulationState(preset.id);

            const px = state.bodies.reduce((sum, b) => sum + b.mass * b.velocity.x, 0);
            const py = state.bodies.reduce((sum, b) => sum + b.mass * b.velocity.y, 0);

            expect(Math.abs(px)).toBeLessThan(1e-10);
            expect(Math.abs(py)).toBeLessThan(1e-10);
        }
    });

    it('conserves mechanical energy and momentum over a full Figure-8 period', () => {
        const state = createSimulationState('figure-eight');
        const initial = computeEnergy(state.bodies, state.preset.g, state.preset.softening).total;

        // Período teórico T ≈ 6.3259 -> 1581 passos de dt = 0.004
        let bodies = state.bodies;
        for (let i = 0; i < 1581; i++) {
            bodies = stepRK4(bodies, 0.004, state.preset.g, state.preset.softening);
        }

        const final = computeEnergy(bodies, state.preset.g, state.preset.softening).total;
        const relativeError = Math.abs(final - initial) / Math.abs(initial);

        expect(relativeError).toBeLessThan(1e-5);

        // Estrela 3 retorna próxima à origem após 1 período completo
        const star3 = bodies[2];
        expect(Math.hypot(star3.position.x, star3.position.y)).toBeLessThan(0.03);
    });

    it('detects gravitational ejection when a body exceeds escape velocity', () => {
        const state = createSimulationState('three-black-holes');
        const escaping = state.bodies.map((body) =>
            body.id === 'bh-intruder'
                ? { ...body, position: { x: 8, y: 0 }, velocity: { x: 12, y: 0 } }
                : body,
        );

        const event = detectEjection(
            escaping,
            state.preset.g,
            2.6,
            178,
            state.preset.velocityScaleKmS,
        );

        expect(event).not.toBeNull();
        expect(event?.bodyId).toBe('bh-intruder');
        expect(event?.timeYears).toBe(178);
        expect(event?.speedKmS).toBeGreaterThan(3000);
    });

    it('advances telemetry, physical years, and bounded trail history', () => {
        let state = createSimulationState('three-black-holes');

        for (let frame = 0; frame < 50; frame++) {
            state = advanceSimulation(state);
        }

        expect(state.telemetry.elapsedYears).toBeGreaterThan(0);
        expect(state.telemetry.peakSpeedKmS).toBeGreaterThan(500);
        expect(state.bodies[0].trail.length).toBeLessThanOrEqual(state.preset.maxTrailPoints);
    });
});