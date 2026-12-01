import { Link } from 'react-router-dom'
import { cn } from '../../design/cn'

// 사진 위에 eyebrow·설명을 얹는 카드.
//   title — 선택. 영문 eyebrow 만으로는 서비스 이름이 안 읽히는 카드(단체여행 섹션)에서 한글 이름을 얹는다.
//   to    — 선택. 주면 카드 전체가 링크가 되고 linkLabel(기본 '자세히 보기 →')을 보여 준다.
//           어느 화면에서나 늘 보인다(아래 렌더 주석 참고).
//           없으면 지금처럼 장식용 카드다(방한 VIP 섹션).
//   tags  — 선택. 설명 아래 작은 태그(방한 VIP 섹션의 키워드 광고 단어, 2026-12-01). 사진을 덮으므로 3개까지.
export function ImageCard({ image, alt, eyebrow, title, description, tags = [], to, linkLabel = '자세히 보기 →' }) {
  const Tag = to ? Link : 'div'

  return (
    <Tag
      {...(to ? { to } : {})}
      className={cn(
        'group relative block overflow-hidden rounded-lg aspect-[4/3] bg-ink-800',
        to && 'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-amber-600',
      )}
    >
      <img
        src={image}
        alt={alt}
        className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
      />
      {/*
        가운데(via)를 /35 까지 어둡게 둔다 — 밝은 사진(갈라 디너 테이블)에서 주황 eyebrow 가 안 읽혔다.
        태그가 있으면 글이 카드 위쪽까지 올라오므로 더 진하게(가운데 60% 지점까지 /70) — 폰에서 'Business Program'이
        밝은 창문 사진에 묻혔다(2026-12-01).
      */}
      <div
        className={cn(
          'absolute inset-0 bg-gradient-to-t',
          tags.length > 0
            ? 'from-ink-900/90 via-ink-900/70 via-60% to-ink-900/20'
            : 'from-ink-900/85 via-ink-900/35 to-transparent',
        )}
      />
      <div className="absolute inset-0 p-6 flex flex-col justify-end">
        <span className="text-amber-500 font-eng font-bold text-sm mb-2 block tracking-wider">
          {eyebrow}
        </span>
        {title && <h4 className="text-lg font-bold text-white mb-1">{title}</h4>}
        <p className="text-[15px] text-gray-200 leading-relaxed">{description}</p>
        {tags.length > 0 && (
          <ul className="mt-3 flex flex-wrap gap-1.5">
            {tags.map((t) => (
              <li key={t} className="rounded-sm border border-white/30 bg-ink-900/40 px-2 py-0.5 text-xs text-white backdrop-blur-sm">
                {t}
              </li>
            ))}
          </ul>
        )}
        {/*
          링크 카드는 '자세히 보기 →'를 늘 보여 준다. 예전엔 PC 에서 마우스를 올려야 나타나서 카드가 장식 사진처럼
          보였다(2026-11-20 지적). 마우스를 올리면 주황으로 바뀌어 눌린다는 걸 한 번 더 알린다.
        */}
        {to && (
          <span className="mt-3 self-start text-sm font-semibold text-white border-b border-white/50 pb-0.5 transition-colors group-hover:text-amber-500 group-hover:border-amber-500 group-focus-visible:text-amber-500">
            {linkLabel}
          </span>
        )}
      </div>
    </Tag>
  )
}
