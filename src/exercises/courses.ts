import { anklePump } from './anklePump'
import { eyeRest } from './eyeRest'
import { neckShoulder } from './neckShoulder'

export const courses = [eyeRest, anklePump, neckShoulder]
export type Course = (typeof courses)[number]
export function activeSeconds(course: Course) {
  return 'activeSeconds' in course ? course.activeSeconds : course.duration
}
