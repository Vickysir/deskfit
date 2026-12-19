import track from '../assets/canon.m4a?url'
export const eyeRest = {
  track,
  label: 'EP.01 · EYE REST',
  id: 'EP01',
  version: 1,
  title: '眼部休息',
  duration: 60,
  preparation: 3,
  preparationCue: '请坐稳，自然呼吸。',
  stages: [
    {
      start: 0,
      scene: 'blink',
      title: '自然眨眼',
      cue: '自然完整地眨眼，不用力。',
    },
    {
      start: 15,
      scene: 'window',
      title: '远眺',
      cue: '现在看向远处，放松双眼。',
    },
    {
      start: 45,
      scene: 'rest',
      title: '轻闭双眼',
      cue: '轻轻闭上眼睛，自然呼吸。',
    },
  ],
  finish: '休息结束，可以慢慢睁开眼睛。',
  description: '暂别屏幕，放松双眼',
  music: '帕赫贝尔 · 卡农',
  instructions: '自然眨眼，随后看向约 6 米或更远处，最后轻闭双眼，自然呼吸。',
  safety: '请先坐稳，确认附近有远眺目标。不要按压眼球，如有不适请停止。',
}
