import { Fragment } from 'react'
import { cn } from '../../design/cn'
import { Section, Fade, Button, BrandText, SectionLabel } from '../ui'
import { CITY_GROUPS, citiesInGroup, cityPath, attractionsInCity } from '../../data/attractions'
import { CityLinkCard } from '../marketing/CityLinkCard'
import { AudienceCard } from '../marketing/AudienceCard'
import { ImageCard } from '../marketing/ImageCard'

const audiences = [
  {
    title: '본사 경영진의 한국 방문 책임자',
    subtitle: 'For HQ travel coordinators arranging executive visits',
    quote: (
      <>
        CEO·임원·이사회 멤버의 일정을,
        <br />
        단 한 번의 실수도 없이.
      </>
    ),
    accent: 'green',
  },
  {
    title: '해외 연사·VIP 고객의 한국 체류 담당자',
    subtitle: 'For staff coordinating international speakers and VIP guests in Korea',
    quote: '참가자 만족도가 행사의 성공을 결정합니다.',
    accent: 'green',
  },
  {
    title: 'B2B 미팅·공장 시찰 동행 담당자',
    subtitle: 'For partners coordinating buyer or vendor visits',
    quote: '비즈니스의 첫인상이, 거래의 흐름을 좌우합니다.',
    accent: 'green',
  },
]

// title·tags — 영문 eyebrow 만으로는 한국어 검색어가 페이지에 없어서(2026-12-01 키워드 광고)
//   한국어 이름과 광고 단어 태그를 더했다. 나머지 방한 키워드는 Footer '주요 서비스'에 있다.
const services = [
  {
    image: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&q=80&w=1200',
    alt: 'Black executive sedan — VIP protocol vehicle',
    eyebrow: 'VIP Concierge',
    title: 'VIP 의전',
    description: '공항 영접, 프리미엄 차량, 통역, 일정 매니지먼트',
    tags: ['VIP컨시어지', '공항픽업서비스', '외국인의전서비스'],
  },
  {
    image: 'https://images.unsplash.com/photo-1577415124269-fc1140a69e91?auto=format&fit=crop&q=80&w=1200',
    alt: 'Executives in a glass-walled boardroom — premium business meeting',
    eyebrow: 'Business Program',
    title: '비즈니스 프로그램',
    description: 'B2B 미팅, 산업 시찰, 정부 방문, MOU 운영',
    tags: ['외국인비즈니스투어', '해외바이어초청', '외국바이어투어'],
  },
  {
    image: 'https://images.unsplash.com/photo-1546874177-9e664107314e?auto=format&fit=crop&q=80&w=1200',
    alt: 'Gyeongbokgung Palace, Seoul',
    eyebrow: 'Cultural Tour',
    title: '문화 체험',
    description: '한국의 멋과 맛을 함께 즐기는 K-컬처 체험',
    tags: ['방한VIP투어', '외국인한국여행지원'],
  },
]

export function Inbound() {
  return (
    <Section
      id="inbound"
      tone="ink"
      bgImage="https://images.unsplash.com/photo-1769847770288-d290a1f9d943?auto=format&fit=crop&q=80&w=1920"
      bgImageAlt="Haeundae Beach skyline at night, Busan"
      bgImageClassName="opacity-10 mix-blend-luminosity"
    >
      <Fade className="max-w-4xl mx-auto text-left sm:text-center">
        <SectionLabel tone="dark">Inbound Tour</SectionLabel>
        <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold mb-4 tracking-tight text-white">
          한국을 찾는 글로벌 VIP를 위한 프리미엄 의전 투어
        </h2>
        <h3 className="font-eng font-medium text-amber-500 text-lg lg:text-xl mb-8">
          Premium Inbound Experience for Your Global VIPs in Korea.
        </h3>
        <div className="space-y-4 max-w-3xl mx-auto">
          <p className="text-gray-300 text-[15px] lg:text-base leading-relaxed">
            해외 본사·파트너사·바이어가 한국을 방문할 때,
            <br className="hidden sm:inline" /> 공항 영접부터 비즈니스 미팅, 산업 시찰, 문화 체험까지 모든 디테일을{' '}
            <BrandText />가 책임집니다.
          </p>
          <p className="text-amber-500/80 font-eng text-[15px] leading-relaxed">
            When global headquarters, partners, and buyers visit Korea,
            <br className="hidden sm:inline" /> <BrandText /> handles every detail from airport arrival to
            executive meetings, industry tours, and cultural experiences.
          </p>
        </div>
      </Fade>

      <div className="mt-24 text-center">
        <Fade as="h3" className="text-xl font-bold text-white mb-12 border-b border-brand-blue/20 pb-4 inline-block">
          이런 분들을 위한 서비스입니다
        </Fade>
        <div className="grid md:grid-cols-3 gap-8 text-left">
          {audiences.map((a, idx) => (
            <AudienceCard key={a.title} {...a} delay={idx * 0.1} />
          ))}
        </div>
      </div>

      <Fade className="mt-24 pt-16 border-t border-white/10">
        <h3 className="text-xl font-bold text-center mb-16 text-white">
          3가지 영역에서<br className="sm:hidden" /> 모든 것을 준비합니다
        </h3>
        <div className="grid md:grid-cols-3 gap-4 lg:gap-6">
          {services.map((s) => (
            <ImageCard key={s.eyebrow} {...s} />
          ))}
        </div>
      </Fade>

      {/*
        관광지 허브로 들어가는 유일한 내부 링크. 새 페이지가 발견되는 경로가
        홈 → 도시 허브 → 관광지 상세이므로, 이 링크가 빠지면 sitemap 에만 있고
        사이트 안에서는 고립된 페이지가 된다. 도시는 데이터에서 읽으므로
        cities/*.js 를 추가한 것만으로 타일이 늘어난다 — 줄은 도시의 group 으로 정해진다.
        두 줄을 한 그리드에 넣어 타일 폭이 줄 사이에서도 맞는다. 폰에서는 라벨이 타일 위로 올라간다.
        상담 문구와는 따로 둔다 — 문구 바로 밑에 있으면 도시 타일이 상담 버튼으로 읽힌다(2026-11-18).
      */}
      <Fade className="mt-24 text-center">
        <div className="mb-8">
          <h3 className="text-xl font-bold text-white mb-3">도시별 추천 명소</h3>
          <p className="text-gray-400 text-[15px] leading-relaxed">
            도시를 누르면 추천 명소를 사진과 함께 볼 수 있습니다.
          </p>
        </div>
        <div className="grid grid-cols-3 sm:grid-cols-[auto_repeat(3,minmax(0,1fr))] items-center gap-x-2 sm:gap-x-3 gap-y-3 max-w-2xl mx-auto">
          {CITY_GROUPS.map((group, gi) => (
            <Fragment key={group.key}>
              <span
                className={cn(
                  'col-span-3 sm:col-span-1 text-sm text-gray-400 text-center sm:text-right sm:pr-2',
                  gi > 0 && 'mt-3 sm:mt-0',
                )}
              >
                {group.ko}
              </span>
              {citiesInGroup(group.key).map((city) => (
                <CityLinkCard
                  key={city.slug}
                  to={cityPath('ko', city.slug)}
                  name={city.ko.name}
                  meta={`명소 ${attractionsInCity(city.slug).length}곳`}
                />
              ))}
            </Fragment>
          ))}
        </div>
      </Fade>

      <Fade className="mt-20 text-center">
        <p className="text-gray-300 mb-6 text-lg">
          해외 VIP의 한국 방문,<br className="sm:hidden" /> <BrandText />와 상담하세요.
        </p>
        <div className="flex justify-center">
          <Button
            as="a"
            href="#contact"
            variant="outlineLight"
            font="eng"
            onClick={() =>
              window.dispatchEvent(new CustomEvent('mustgo:prefill-inquiry', { detail: { type: 'inbound' } }))
            }
          >
            Plan Your VIP Experience →
          </Button>
        </div>
      </Fade>
    </Section>
  )
}
