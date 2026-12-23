import { StrictMode, useEffect, useLayoutEffect } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App.jsx'
import { initAnalytics } from './lib/analytics'
import './index.css'

initAnalytics()

const container = document.getElementById('root')

// 빌드 때 미리 그려 둔 페이지(홈·관광지·/group-travel/·/btms/)는 HTML 에 본문이 이미 들어 있고,
// 모든 .ds-fade 가 is-visible 상태다(entry-server.jsx). React 는 그 위에 hydrate 하지 않고 새로
// 그리므로(createRoot), 새 DOM 의 .ds-fade 는 is-visible 없이 시작한다 — 그대로 두면 보이던 글이
// 사라졌다가 다시 떠오르며 첫 화면이 깜빡인다.
//
// 그래서 미리 그린 페이지면 <html> 에 ds-prerendered 를 달아 .ds-fade 를 보이는 상태로 붙잡아 두고
// (index.css), React 가 그린 직후 ReleasePrerender 가 화면 안에 있는 것만 is-visible 로 만든 뒤
// 붙잡기를 푼다. 화면 밖 것은 그때부터 원래대로 스크롤하면 떠오른다.
const prerendered = container.hasChildNodes()
if (prerendered) document.documentElement.classList.add('ds-prerendered')

// 홈 히어로 배경(.ds-hero-bg)의 크로스페이드도 같은 이유로 React 가 새로 그리는 순간 0% 에서 다시
// 시작한다 — 0% 는 opacity 0 이라, JS 가 늦게 뜨는 폰에서는 보이던 사진이 꺼졌다가 1.3초에 걸쳐
// 다시 밝아진다. 미리 그린 레이어의 애니메이션 시작 시각을 재 두었다가, 새 레이어에 그리기 전에
// 그대로 넣어 이어서 돌게 한다. 레이어별 지연(animationDelay)은 효과 타이밍에 들어 있어 네 장 모두
// 같은 시작 시각을 쓴다.
const heroStart = prerendered
  ? (document.querySelector('.ds-hero-bg')?.getAnimations?.()[0]?.startTime ?? null)
  : null

function ReleasePrerender() {
  useLayoutEffect(() => {
    if (heroStart == null) return
    document.querySelectorAll('.ds-hero-bg').forEach((el) =>
      el.getAnimations().forEach((a) => {
        a.startTime = heroStart
      }),
    )
  }, [])

  useEffect(() => {
    if (!prerendered) return
    const viewport = window.innerHeight
    document.querySelectorAll('.ds-fade:not(.is-visible)').forEach((el) => {
      const r = el.getBoundingClientRect()
      if (r.top < viewport && r.bottom > 0) el.classList.add('is-visible')
    })
    document.documentElement.classList.remove('ds-prerendered')
  }, [])
  return null
}

createRoot(container).render(
  <StrictMode>
    <BrowserRouter>
      <App />
      <ReleasePrerender />
    </BrowserRouter>
  </StrictMode>,
)
