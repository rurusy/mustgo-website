import { cn } from '../../design/cn'
import { Fade } from '../ui'

const accents = {
  white: 'text-white',
  blue: 'text-brand-blue',
}

// 어두운 배경(홈 기업출장 섹션)의 서비스 카드.
//   tags — 선택. 설명 아래 작은 태그. 키워드 광고 단어(붙여 쓴 형태)를 문장을 어색하게 바꾸지 않고
//          보이게 두는 자리다(2026-12-01). 카드 하나에 4개까지 — 더 많으면 카드가 태그 목록처럼 읽힌다.
export function ServiceCard({ title, description, tags = [], accent = 'white', delay = 0 }) {
  return (
    <Fade
      delay={delay}
      className="bg-white/5 border border-white/10 rounded-lg p-8 hover:bg-white/10 transition-colors"
    >
      <h4 className={cn('text-xl font-bold mb-4', accents[accent])}>{title}</h4>
      <p className="text-sm text-gray-400 leading-relaxed">{description}</p>
      {tags.length > 0 && (
        <ul className="mt-5 flex flex-wrap gap-1.5">
          {tags.map((t) => (
            <li key={t} className="rounded-sm border border-white/15 px-2 py-0.5 text-xs text-gray-300">
              {t}
            </li>
          ))}
        </ul>
      )}
    </Fade>
  )
}
