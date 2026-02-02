
import { describe, test, beforeAll, expect } from 'bun:test'
import { config as dotenvConfig } from 'dotenv'
import { Planner } from '../lib/'
dotenvConfig()


describe('Planner', () => {
  let planner: Planner

  beforeAll(async () => {
    planner = new Planner('Triathlon', new Date('2026-06-01'))
  })

  test('Calculate training phase', () => {
    // 1 week out
    let phase = planner.calculateTrainingPhase(new Date(Date.now() + 7 * 24 * 60 * 60 * 1000))
    expect(phase.phaseName).toBe('Race Week / Taper')

    // 5 weeks out
    phase = planner.calculateTrainingPhase(new Date(Date.now() + 35 * 24 * 60 * 60 * 1000))
    expect(phase.phaseName).toBe('Specialty / High Build')

    // 12 weeks out
    phase = planner.calculateTrainingPhase(new Date(Date.now() + 84 * 24 * 60 * 60 * 1000))
    expect(phase.phaseName).toBe('Build Phase')

    // 20 weeks out
    phase = planner.calculateTrainingPhase(new Date(Date.now() + 140 * 24 * 60 * 60 * 1000))
    expect(phase.phaseName).toBe('Base Phase')
  })

  test('Prepare context', () => {
    const recentWorkouts = [
      { name: 'Workout 1', type: 'Ride', icu_training_load: 50 },
      { name: 'Workout 2', type: 'Run', icu_training_load: 30 }
    ]
    const context = planner.prepareContext(
      {
        ctl_current: 75,
        atl_current: 60
      }, recentWorkouts
    )

    expect(context).toContain('**Goal:** Triathlon')
    expect(context).toContain('**Current Phase:** "Base Phase"')
    expect(context).toContain('**Recent Training Load (CTL):** 75')
    expect(context).toContain('Design a "Ride" Workout')
    expect(context).toContain('The <name> tag MUST be exactly: "AI Generated Workout"')
  })
})
