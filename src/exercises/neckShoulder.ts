import track from '../../assets/music/EP03/deskfit-blue-danube.mp3?url'
import score from '../../docs/references/EP03/choreography.json'

const titles = [
  '双肩绕环',
  '左右肩交替绕环',
  '肩胛收放',
  '下巴回收',
  '颈部侧屈',
  '双肩慢速绕环',
  '自然放松',
]

export const neckShoulder = {
  id: 'EP03',
  track,
  version: 1,
  title: '肩颈舒缓',
  label: 'EP.03 · NECK & SHOULDER RELIEF',
  tag: 'RELEASE',
  defaultVolume: 0.7,
  type: 'Movement Flow',
  space: 'S1',
  duration: score.durationSeconds,
  activeSeconds: score.activeSeconds,
  preparation: score.prepSeconds,
  preparationCue: '请坐稳，双手放在大腿上。',
  description: '优雅 · 舒展',
  music: '施特劳斯 · 蓝色多瑙河',
  instructions:
    '坐在稳定的椅子上，双脚着地，双手自然放在大腿上，保持自然呼吸。肩胛轻收不挺腰，下巴水平后移不低头，侧屈不施压、不追求极限。',
  safety:
    '疼痛、眩晕、麻木或放射痛请立即停止。近期有损伤、手术或明显症状请先咨询专业人员。',
  finish: '保持自然坐姿，放松肩颈。',
  stages: score.stages.map((s, index) => ({
    ...s,
    flow: true,
    index,
    title: titles[index]!,
  })),
}
