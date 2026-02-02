import { Planner, GeminiClient, IntervalsIcuClient } from './src/lib'
import fs from 'fs'
import { config as dotenvConfig } from 'dotenv'
dotenvConfig()

const apiKey = process.env.INTERVALS_ICU_API_KEY || ''
const intervalsIcu = new IntervalsIcuClient(apiKey)
const geminiApiKey = process.env.GEMINI_API_KEY || ''
const gemini = new GeminiClient(geminiApiKey)
const planner = new Planner('Alghero IM 70.3', new Date('2026-06-07'))

async function main() {
  const athleteInfo = await intervalsIcu.getAthleteInfo()
  const today = new Date()
  const threeDaysAgo = new Date(today)
  threeDaysAgo.setDate(today.getDate() - 3)
  const recentWorkouts = await intervalsIcu.getActivities(threeDaysAgo, today)
  console.log('Athlete Info:', athleteInfo)

  const context = planner.prepareContext(
    athleteInfo, recentWorkouts
  )

  const res = await gemini.sendRequest(context)

  fs.writeFileSync('generated_workout.zwo', res)
}


main().catch((error) => {
  console.error('Error in main execution:', error)
})
  