import { anklePump } from './anklePump'
import { eyeRest } from './eyeRest'

export const courses = [eyeRest, anklePump]
export type Course = (typeof courses)[number]
