import { Link } from 'react-router-dom'
import { BrandText } from '../ui'
import { BUSINESS } from '../../data/business'
import { NOTICE_PATH } from './PrivacyIncidentBanner'
import { GROUP_TRAVEL_PATH } from '../../data/groupTravel'

// 주요 서비스 — 네이버 키워드 광고 단어 중 본문 카드 태그(Corporate·Inbound)에 못 들어간 것(2026-12-01).
// 광고 대행사: 광고 단어가 홈페이지에 없으면 노출이 안 된다 → 붙여 쓴 형태 그대로 둔다.
// 광고가 연결되는 페이지(홈·/group-travel/·/btms/)에서만 serviceIndex 로 켠다(2026-12-01). 관광지·도시
// 페이지 150여 곳은 검색 유입용이라, 거기까지 키워드 목록을 붙이면 구글·네이버가 '키워드 나열'로 볼 때
// 사이트 전체로 번질 위험이 커진다. 관광지 페이지에서 켜지 말 것.
// 사이트에 근거 없는 서비스(렌터카·라운지·출장 보험·컨설팅)는 넣지 않았다 — 하지 않는 서비스를 더하지 말 것.
const SERVICE_INDEX = [
  {
    label: '기업출장',
    to: '/#corporate',
    items: [
      '기업해외출장', '법인해외출장', '법인출장대행', '비즈니스출장', '비즈니스여행', '해외출장여행', '해외출장준비',
      '출장여행사', '법인여행사', '해외출장항공권', '출장항공권예매', '기업항공권대행', '비즈니스항공권', '항공예약',
    ],
  },
  {
    label: '전시회·바이어',
    to: '/#corporate',
    items: ['해외전시회참가', '전시회출장대행', '해외컨퍼런스출장', '무역출장대행', '해외바이어미팅'],
  },
  {
    label: '단체·인센티브',
    to: GROUP_TRAVEL_PATH,
    items: ['기업단체여행', '기업인센티브여행', '기업맞춤여행', '기업체맞춤여행', '법인단체출장', '해외연수대행', '단체항공권', '해외골프여행', '해외골프단체여행'],
  },
  {
    label: '방한 VIP',
    to: '/#inbound',
    items: ['인바운드여행사', '인바운드투어', '글로벌VIP투어', '비즈니스인바운드', '외국인출장지원'],
  },
]

export function Footer({ serviceIndex = false }) {
  return (
    <footer className="bg-ink-900 pt-16 pb-8 border-t border-white/10">
      <div className="max-w-layout mx-auto px-6 lg:px-12">
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-8">
          <div className="flex items-center gap-4">
            <div className="inline-flex items-center bg-white rounded px-3 py-2 shrink-0">
              <img src="/logo.gif" alt="Mustgo" className="h-10 w-auto object-contain" />
            </div>
            <div>
              <p className="text-sm text-gray-400 mb-1">
                <BrandText /> — 비즈니스 출장의 양방향 전문가
              </p>
              <p className="text-sm text-gray-500 font-eng">
                Your Trusted Partner in Two-Way Business Travel.
              </p>
            </div>
          </div>

          <div className="lg:text-right">
            <p className="text-sm text-gray-400 mb-1">
              상호: {BUSINESS.ko.name} | 대표자: {BUSINESS.ko.ceo} | 사업자등록번호: {BUSINESS.ko.regNo}
            </p>
            <p className="text-sm text-gray-400 mb-1">
              사업장 주소: {BUSINESS.ko.address}
            </p>
            <p className="text-sm text-gray-400 mb-2">
              대표전화: {BUSINESS.ko.phone} | 이메일: {BUSINESS.ko.email} | 통신판매업 신고번호:{' '}
              {BUSINESS.ko.mailOrderNo}
            </p>
            <p className="text-sm mb-2">
              <Link
                to="/terms"
                className="text-gray-400 hover:text-amber-500 transition-colors"
              >
                이용약관
              </Link>
              <span className="text-gray-600 mx-2">·</span>
              <Link
                to="/privacy"
                className="text-gray-300 font-semibold hover:text-amber-500 transition-colors"
              >
                개인정보처리방침
              </Link>
              <span className="text-gray-600 mx-2">·</span>
              <Link
                to="/policy#ko"
                className="text-gray-400 hover:text-amber-500 transition-colors"
              >
                결제·환불 정책
              </Link>
              <span className="text-gray-600 mx-2">·</span>
              <Link
                to={NOTICE_PATH.ko}
                className="text-gray-300 font-semibold hover:text-amber-500 transition-colors"
              >
                개인정보 유출 안내
              </Link>
            </p>
            <p className="text-xs text-gray-600 font-eng mb-1">
              © 2026 Mustgo Co., Ltd. All Rights Reserved.
            </p>
            <Link
              to="/admin/login"
              className="text-xs text-gray-600 font-eng hover:text-amber-500 transition-colors"
            >
              Admin
            </Link>
          </div>
        </div>

        {/*
          단어마다 끊기지 않게(whitespace-nowrap) 따로 두고 가운뎃점 없이 간격으로만 나눈다 — 한 줄 문자열로
          이으면 폰에서 '비즈/니스여행'처럼 단어 중간이 갈리고, 가운뎃점이 줄 맨 앞에 남았다.
        */}
        {serviceIndex && (
          <section aria-label="주요 서비스" className="mt-10 pt-6 border-t border-white/10 space-y-3 sm:space-y-1.5 text-xs leading-relaxed">
            {SERVICE_INDEX.map((row) => (
              <div key={row.label} className="sm:flex sm:gap-4">
                <Link
                  to={row.to}
                  className="block mb-1 sm:mb-0 sm:w-24 sm:shrink-0 font-semibold text-gray-400 hover:text-amber-500 transition-colors"
                >
                  {row.label}
                </Link>
                <ul className="flex flex-wrap gap-x-3 gap-y-0.5 text-gray-500">
                  {row.items.map((item) => (
                    <li key={item} className="whitespace-nowrap">
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </section>
        )}
      </div>
    </footer>
  )
}
