import type { AtheleteInfo } from "../types"


export class Planner {
  private GOAL = ''
  private DATE_OF_EVENT: Date


  constructor(goal: string, dateOfEvent: Date) {
    this.GOAL = goal
    this.DATE_OF_EVENT = dateOfEvent
  }

  calculateTrainingPhase(target: Date) {
    const today = new Date()
    
    // Calculate weeks until target
    const diffTime = target.getTime() - today.getTime()
    const diffWeeks = Math.ceil(diffTime / (1000 * 60 * 60 * 24 * 7))

    let phaseName = ''
    let focus = ''

    if (diffWeeks < 0) {
      phaseName = 'Transition / Off-Season'
      focus = 'Recover, fun rides, cross-training.'
    } else if (diffWeeks <= 1) {
      phaseName = 'Race Week / Taper'
      focus = 'Sharpness, freshness, minimal fatigue. Short high intensity openers.'
    } else if (diffWeeks <= 3) {
      phaseName = 'Peak / Taper'
      focus = 'Reduce volume, maintain intensity. Shed fatigue (increase TSB).'
    } else if (diffWeeks <= 8) {
      phaseName = 'Specialty / High Build'
      focus = 'Race specificity. VO2max, Anaerobic capacity. Hard intervals.'
    } else if (diffWeeks <= 16) {
      phaseName = 'Build Phase'
      focus = 'FTP development (Threshold), SST. Increasing training load (CTL).'
    } else {
      phaseName = 'Base Phase'
      focus = 'Aerobic endurance (Z2), Tempo (Z3), SweetSpot. Building foundation.'
    }

    return {
      weeksOut: diffWeeks,
      phaseName: phaseName,
      focus: focus
    }
  }

  prepareContext(athelteInfo: AtheleteInfo, resentWorkouts: any): string {
    const phaseInfo = this.calculateTrainingPhase(this.DATE_OF_EVENT)

    return `You are an expert triathlon coach using the logic of Coggan, Friel, and Seiler.
Generate an Intervals ICU workout (.zwo) and evaluate its suitability.

**1. Athlete Context:**
- **Goal:** ${this.GOAL}
- **Target Race:** In ${phaseInfo.weeksOut} weeks.
- **Current Phase:** "${phaseInfo.phaseName}"
- **Phase Focus:** ${phaseInfo.focus}
- **Recent Training Load (CTL):** ${athelteInfo.ctl_current}
- **ATL:** ${athelteInfo.atl_current}

**2. Assignment: Design a Workout based on recent**
- **Duration:** 60 min (+/- 5min).
- **Structure:** Engaging (Pyramids, Over-Unders). NO boring steady states.
- **Intensity:** Adjust based on TSB. If TSB < -20, reduce intensity significantly.
- **Type:** Choose from "Ride", "Run", "Swim" or "Other" (gym) based on the goal.
- **History:** take into account recent workouts ${JSON.stringify(resentWorkouts)}.
- **Schedule:** Gym on Monday, Swim Thuesday or Wednesday or Saturday or Sunday.
- **Balance:** 1 gym session per week max, 2 swims per week, 2 runs per week, 2 bikes per week.

**3. REQUIRED ZWO FEATURES (Critical):**
- **Cadence:** You MUST specify target cadence for every interval using \`Cadence="85"\`.
- **Text Events (Messages):** 
  - You MUST include motivational or instructional text messages.
  - **LANGUAGE: Messages MUST be in ENGLISH.**.
  - Nest them: \`<SteadyState ... ><TextEvent timeoffset="10" message="Keep pushing!"/></SteadyState>\`
  - **WORKOUT_NAME** should be in the <name> tag and contain type, focus and load (e.g., "Ride - VO2max - 8/10").

**4. Evaluate Recommendation (1-10):**
- Logic: Based on the **Current Phase** and **TSB**, is workout type correct?
- Example: If Phase is "Base", VO2max should score low (unless maintenance). If Phase is "Peak", high volume SST should score low.

**Output Format (XML Only):**
<workout_file>...<author>AI Coach</author><name>WORKOUT_NAME</name>...valid xml...</workout_file>`
  }
}