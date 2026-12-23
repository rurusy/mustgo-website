// =============================================================================
// Google 태그 (GA4 방문 통계 + Google Ads 전환 추적).
//
// ID 는 공개 값이라 .env.production 에 커밋한다(Vercel 환경변수가 있으면 그쪽이 우선).
//   VITE_GA_ID                   GA4 측정 ID        G-XXXXXXXXXX
//   VITE_GOOGLE_ADS_ID           Google Ads 계정 ID  AW-XXXXXXXXXX   (선택)
//   VITE_GOOGLE_ADS_LEAD_LABEL   문의 전환 라벨       AbCdEf...       (선택)
// 아무 ID 도 없으면 아무것도 로드하지 않는다 — 로컬 개발과 미설정 빌드는 그대로 조용하다.
//
// - 스크립트는 index.html 이 아니라 여기서 붙인다. index.html head 는 네이버 진단 때문에 한 줄
//   규칙이 있고(CLAUDE.md), 페이지 로드(load) 뒤에 붙여야 첫 화면(LCP)을 늦추지 않는다.
// - SPA 페이지 이동은 GA4 '향상된 측정'의 "브라우저 기록 이벤트 기반 페이지 변경"(기본 켜짐)이
//   page_view 로 잡는다. 여기서 따로 page_view 를 보내면 두 번 집계된다.
// - 첫 config 에 page_location 을 지금 주소로 박아 둔다. 스크립트가 load 뒤에 뜨므로, 그 사이
//   방문자가 다른 페이지로 넘어가면 광고 클릭의 gclid·utm 이 붙은 첫 주소를 잃기 때문이다.
// - /admin 으로 들어온 세션은 추적하지 않는다(관리자 방문이 통계를 흐리지 않게).
// - 개인정보처리방침 10항·5항이 이 태그를 공개한다. 수집 범위를 바꾸면 방침도 같이 고친다.
// =============================================================================

const GA_ID = import.meta.env.VITE_GA_ID
const ADS_ID = import.meta.env.VITE_GOOGLE_ADS_ID
const ADS_LEAD_LABEL = import.meta.env.VITE_GOOGLE_ADS_LEAD_LABEL

let enabled = false

// gtag.js 는 dataLayer 에 배열이 아니라 arguments 객체가 들어 있어야 명령으로 읽는다.
function gtag() {
  window.dataLayer.push(arguments) // eslint-disable-line prefer-rest-params
}

export function initAnalytics() {
  if (typeof window === 'undefined' || enabled) return
  const ids = [GA_ID, ADS_ID].filter(Boolean)
  if (ids.length === 0) return
  if (window.location.pathname.startsWith('/admin')) return

  enabled = true
  window.dataLayer = window.dataLayer || []
  window.gtag = gtag
  gtag('js', new Date())
  if (GA_ID) gtag('config', GA_ID, { page_location: window.location.href })
  if (ADS_ID) gtag('config', ADS_ID)

  const load = () => {
    const s = document.createElement('script')
    s.async = true
    s.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(ids[0])}`
    document.head.appendChild(s)
  }
  if (document.readyState === 'complete') load()
  else window.addEventListener('load', load, { once: true })
}

// 문의 폼 제출 성공. 이름·연락처 같은 개인정보는 절대 싣지 않는다 — 유형만 보낸다.
export function trackLead(inquiryType) {
  if (!enabled) return
  gtag('event', 'generate_lead', { inquiry_type: inquiryType })
  if (ADS_ID && ADS_LEAD_LABEL) {
    gtag('event', 'conversion', { send_to: `${ADS_ID}/${ADS_LEAD_LABEL}` })
  }
}
