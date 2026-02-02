
import { describe, test, beforeAll } from 'bun:test'
import { config as dotenvConfig } from 'dotenv'
import { GeminiClient } from '../lib/'
dotenvConfig()


describe('Gemini API Integration', () => {
  let gemini: GeminiClient

  beforeAll(async () => {
    const apiKey = process.env.GEMINI_API_KEY || ''
    gemini = new GeminiClient(apiKey)
  })

  test('Send request', async () => {
    const report = await gemini.sendRequest(`Generate a detailed triathlon training report based on the following data:
    Swim: 1.5 km in 35 minutes
    Bike: 40 km in 1 hour 20 minutes
    Run: 10 km in 50 minutes
    Include analysis of strengths and weaknesses, and provide recommendations for improvement.`)

    console.log(report)
  }, 60000)
})
