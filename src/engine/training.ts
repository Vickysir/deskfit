import { eyeRest } from '../exercises/eyeRest'
import type { Course } from '../exercises/courses'

type Status =
  | 'ready'
  | 'countdown'
  | 'playing'
  | 'paused'
  | 'interrupted'
  | 'completed'
  | 'aborted'
export interface Snapshot {
  sessionId: string
  elapsed: number
}

export class Training {
  status: Status = 'ready'
  elapsed = 0
  countdown = 0
  private startAt = 0
  private offset = 0
  readonly sessionId: string

  readonly course: Course
  constructor(snapshot?: Snapshot, course: Course = eyeRest) {
    this.course = course
    this.sessionId =
      snapshot?.sessionId ??
      crypto.randomUUID?.() ??
      crypto.getRandomValues(new Uint32Array(4)).join('-')
    if (snapshot) {
      this.elapsed = snapshot.elapsed
      this.status = 'interrupted'
    }
  }

  get active() {
    return this.status === 'playing' || this.status === 'countdown'
  }
  get stage() {
    const stages: Course['stages'][number][] = this.course.stages
    return stages.reduce(
      (current, stage) =>
        stage.start * 1000 <= this.elapsed ? stage : current,
      this.course.stages[0]!,
    )
  }

  start(now: number) {
    if (
      this.status !== 'ready' &&
      this.status !== 'paused' &&
      this.status !== 'interrupted'
    )
      return
    this.offset = this.elapsed
    this.countdown = this.course.preparation
    this.startAt = now + this.countdown * 1000
    this.status = 'countdown'
  }

  tick(now: number) {
    if (!this.active) return
    this.countdown = Math.max(0, Math.ceil((this.startAt - now) / 1000))
    if (this.countdown) return
    const end = this.course.duration * 1000
    this.elapsed = Math.min(end, this.offset + now - this.startAt)
    this.status = this.elapsed >= end ? 'completed' : 'playing'
  }

  pause(now: number, interrupted = false) {
    this.tick(now)
    if (this.active) this.status = interrupted ? 'interrupted' : 'paused'
  }

  abort() {
    if (this.status !== 'completed') this.status = 'aborted'
  }
}
