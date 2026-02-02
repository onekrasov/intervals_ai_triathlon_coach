
import { describe, test, beforeAll, expect } from 'bun:test'
import { config as dotenvConfig } from 'dotenv'
import { IntervalsIcuClient } from '../lib/intervals-icu'
dotenvConfig()

describe('Intervals.icu API Integration', () => {
  let intervalsIcu: IntervalsIcuClient

  beforeAll(() => {
    const apiKey = process.env.INTERVALS_ICU_API_KEY || ''
    intervalsIcu = new IntervalsIcuClient(apiKey)
  })

  test('Generate report', async () => {
    const report = await intervalsIcu.getActivities(new Date('2026-01-25'), new Date('2026-01-31'))

  }, 60000)

  test('Get athlete info', async () => {
    const athleteInfo = await intervalsIcu.getAthleteInfo()

    expect(athleteInfo).toHaveProperty('ctl_current')
    expect(athleteInfo).toHaveProperty('atl_current')
  }, 60000)
})
