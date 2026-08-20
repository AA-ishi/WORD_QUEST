export const fragmentStages = [
  {
    minimumTotal: 2,
    title: '初めての冒険者',
    messages: [
      '小さな一歩が、あなたの中で形になりはじめた。',
      '言葉と知識、ふたつのかけらが出会った。',
      '集めはじめたかけらが、次の発見へつながっていく。'
    ]
  },
  {
    minimumTotal: 30,
    title: '言葉と知識の収集家',
    messages: [
      '集めたかけらが、あなたの見方を少しずつ広げている。',
      '考えたことと言葉にしたことが、ここに残っている。',
      '30のかけらが、あなたらしい探究の道しるべになった。'
    ]
  },
  {
    minimumTotal: 60,
    title: '考える地図の作り手',
    messages: [
      '集めたかけらが、自分だけの考える地図になっている。',
      '知ることと言葉にすることが、深くつながってきた。',
      'あなたの中に、たくさんの発見の道ができている。'
    ]
  },
  {
    minimumTotal: 90,
    title: '自分だけの探究者',
    messages: [
      'ここまで集めた言葉と知識は、あなた自身の記録です。',
      '自分の問いを見つけ、自分の言葉で考え続けている。',
      'たくさんのかけらが、あなたらしい世界の見方を作っている。'
    ]
  }
];

export function getFragmentStatus(wordCount, knowledgeCount, date = new Date()) {
  const total = wordCount + knowledgeCount;
  const balance = total > 0 && wordCount / total >= 0.25 && knowledgeCount / total >= 0.25;
  if (wordCount < 1 || knowledgeCount < 1 || !balance) return null;

  const stage = [...fragmentStages].reverse().find((item) => total >= item.minimumTotal);
  if (!stage) return null;
  const week = Math.floor(date.getTime() / (7 * 24 * 60 * 60 * 1000));
  return { ...stage, message: stage.messages[week % stage.messages.length], total };
}
