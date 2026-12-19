import score from '../../docs/references/EP02/choreography.json'
import track from '../../assets/music/EP02/deskfit-turkish-march.mp3?url'

const titles = [
  '双脚热身',
  '单脚律动',
  '左右交替',
  '双脚齐奏',
  '轻快律动',
  '同步收尾',
]
export const anklePump = {
  id: 'EP02',
  version: 1,
  title: '踝关节屈伸',
  label: 'EP.02 · ANKLE PUMP',
  duration: score.durationSeconds,
  preparation: score.prepSeconds,
  preparationCue: '请坐稳，双脚自然着地。',
  stages: score.stages.map((stage, index) => ({
    ...stage,
    title: titles[index]!,
    index,
  })),
  finish: '自然呼吸，放松双脚。',
  description: '轻快 · 活力',
  music: '莫扎特 · 土耳其进行曲',
  track,
  instructions:
    '坐稳在牢固的椅子上，双脚自然着地，膝约 90 度，双手放在大腿上，肩放松。抬脚尖时脚跟着地，抬脚跟时前脚掌着地。按舒适幅度跟练，自然呼吸。',
  safety:
    '疼痛、麻木或抽筋请立即停止。近期有损伤、手术或血管疾病请先咨询医生。不明原因的单侧肿痛发热请及时就医。',
}
