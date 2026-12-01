import { Link } from 'react-router-dom'
import {
  Button,
  Card,
  Container,
  FormLabel,
  Input,
  Textarea,
  Select,
  Radio,
  Checkbox,
  IconBadge,
  SectionHeading,
  SectionLabel,
  Stat,
  BrandText,
} from '../components/ui'
import { FeatureCard } from '../components/marketing/FeatureCard'
import { DetailCard, DetailLabel, CheckList } from '../components/marketing/DetailCard'
import { JumpNav } from '../components/marketing/JumpNav'
import { ServiceCard } from '../components/marketing/ServiceCard'
import { AudienceCard } from '../components/marketing/AudienceCard'
import { ImageCard } from '../components/marketing/ImageCard'
import { ServiceBanner } from '../components/marketing/ServiceBanner'
import { AttractionCard } from '../components/marketing/AttractionCard'
import { CityLinkCard } from '../components/marketing/CityLinkCard'
import { ProcessSteps } from '../components/marketing/ProcessSteps'
import { ContactInfoItem } from '../components/marketing/ContactInfoItem'
import { ScreenshotFrame } from '../components/marketing/ScreenshotFrame'
import { PrivacyIncidentBanner } from '../components/layout/PrivacyIncidentBanner'
import { GlobeIcon, StarIcon, ClockIcon, PhoneIcon, MailIcon, PinIcon } from '../components/icons.jsx'
import { colors } from '../design/tokens'

function Swatch({ name, value, label }) {
  return (
    <div className="flex flex-col">
      <div
        className="h-20 rounded-lg border border-gray-200"
        style={{ backgroundColor: value }}
        title={value}
      />
      <div className="mt-3 text-sm font-bold text-gray-900">{name}</div>
      <div className="text-xs font-eng text-gray-500">{value}</div>
      {label && <div className="text-xs text-gray-400 mt-1">{label}</div>}
    </div>
  )
}

function Block({ title, description, children }) {
  return (
    <section className="mb-20">
      <h3 className="text-2xl font-bold text-gray-900 mb-2">{title}</h3>
      {description && <p className="text-gray-500 mb-8 max-w-2xl">{description}</p>}
      <div>{children}</div>
    </section>
  )
}

export default function StyleguidePage() {
  return (
    <div className="min-h-screen bg-white">
      <header className="border-b border-gray-100 sticky top-0 bg-white/95 backdrop-blur z-30">
        <Container className="h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <img src="/logo.gif" alt="Mustgo" className="h-7 w-auto" />
            <span className="text-sm font-bold tracking-wide2 text-gray-500 uppercase font-eng">
              Design System
            </span>
          </div>
          <Link to="/" className="text-sm text-gray-600 hover:text-amber-600 transition-colors">
            ← 홈으로
          </Link>
        </Container>
      </header>

      <Container className="py-16">
        <header className="mb-20 max-w-3xl">
          <p className="text-xs font-eng font-bold uppercase tracking-wide2 text-amber-600 mb-4">
            <BrandText /> Design System v0.1
          </p>
          <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 tracking-tight mb-6">
            <BrandText />의 시각 언어
          </h1>
          <p className="text-lg text-gray-600 leading-[1.8]">
            마케팅 페이지를 구성하는 토큰·프리미티브·합성 컴포넌트를 한 페이지에서 확인할 수
            있습니다. 색상은 amber 600을 1차 액션, 브랜드 블루/그린을 강조 색으로 사용합니다.
          </p>
        </header>

        <Block
          title="Color"
          description="브랜드 컬러는 amber(주 액션), brand-blue/green(강조), ink(다크 섹션 배경) 세 그룹으로 구성됩니다."
        >
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-6">
            <Swatch name="amber-500" value={colors.amber[500]} />
            <Swatch name="amber-600" value={colors.amber[600]} label="Primary CTA" />
            <Swatch name="amber-700" value={colors.amber[700]} />
            <Swatch name="brand-blue" value={colors.brand.blue.DEFAULT} label="Accent" />
            <Swatch name="brand-blue.dark" value={colors.brand.blue.dark} />
            <Swatch name="brand-green" value={colors.brand.green.DEFAULT} label="Accent" />
            <Swatch name="ink-900" value={colors.ink[900]} />
            <Swatch name="ink-800" value={colors.ink[800]} />
            <Swatch name="surface-soft" value={colors.surface.soft} />
          </div>
        </Block>

        <Block title="Typography" description="국문은 Noto Sans KR, 영문/숫자는 Inter를 사용합니다.">
          <div className="space-y-6">
            <div>
              <p className="text-xs uppercase font-eng tracking-wide2 text-gray-400 mb-2">
                Display 1 · 2.25rem / 700
              </p>
              <p className="text-3xl lg:text-4xl font-bold text-gray-900 tracking-tight">
                비즈니스 출장의 모든 길, <BrandText />가 함께합니다
              </p>
            </div>
            <div>
              <p className="text-xs uppercase font-eng tracking-wide2 text-gray-400 mb-2">
                Heading · 1.5rem / 700
              </p>
              <p className="text-2xl font-bold text-gray-900">기업 출장의 양방향 전문가</p>
            </div>
            <div>
              <p className="text-xs uppercase font-eng tracking-wide2 text-gray-400 mb-2">
                Eng Subheading · Inter 500
              </p>
              <p className="font-eng font-medium text-lg lg:text-xl text-amber-600">
                Premium Inbound Experience for Your Global VIPs in Korea.
              </p>
            </div>
            <div>
              <p className="text-xs uppercase font-eng tracking-wide2 text-gray-400 mb-2">
                Body · 0.9375rem / 1.7
              </p>
              <p className="text-[15px] leading-relaxed text-gray-600 max-w-2xl">
                항공·호텔·의전·투어까지, 비즈니스 여정의 모든 단계에서 가장 신뢰할 수 있는
                파트너가 되겠습니다.
              </p>
            </div>
            <div>
              <p className="text-xs uppercase font-eng tracking-wide2 text-gray-400 mb-2">
                Caption · 0.75rem / 500 / wide2
              </p>
              <p className="text-sm font-eng font-bold text-gray-400 uppercase tracking-wide2">
                숫자로 보는 <BrandText />
              </p>
            </div>
          </div>
        </Block>

        <Block title="Buttons">
          <div className="flex flex-wrap items-center gap-4">
            <Button>출장 항공 견적 받기</Button>
            <Button variant="blue">Inbound Tour 문의</Button>
            <div className="bg-ink-900 p-3 rounded">
              <Button variant="outlineLight">Outline Light</Button>
            </div>
            <Button variant="outlineDark">Outline Dark</Button>
            <Button variant="ghost">Ghost</Button>
            <Button as="a" href="#" variant="jump" size="pillSm">
              해외골프여행 ↓
            </Button>
            <Button size="pill" variant="blue">
              빠른 견적 요청
            </Button>
            <Button size="sm">Small</Button>
            <Button font="eng">Plan Your VIP Experience →</Button>
          </div>
        </Block>

        <Block title="Form Controls">
          <div className="grid md:grid-cols-2 gap-8 max-w-3xl">
            <div>
              <FormLabel required>회사명</FormLabel>
              <Input placeholder="소속 회사명" />
            </div>
            <div>
              <FormLabel>직책</FormLabel>
              <Input placeholder="직책 (선택)" />
            </div>
            <div className="md:col-span-2">
              <FormLabel>문의 내용</FormLabel>
              <Textarea placeholder="자유롭게 남겨주세요." />
            </div>
            <div>
              <FormLabel>문의 유형</FormLabel>
              <Select defaultValue="corporate">
                <option value="corporate">Corporate Travel</option>
                <option value="inbound">Inbound Tour</option>
                <option value="etc">기타 문의</option>
              </Select>
            </div>
            <div className="md:col-span-2 space-y-3">
              <Radio name="demo" label="Corporate Travel" defaultChecked />
              <Radio name="demo" label="Inbound Tour" />
              <Radio name="demo" label="기타 문의" />
            </div>
            <Checkbox id="sg-consent" label="개인정보 수집 및 이용에 동의합니다." />
          </div>
        </Block>

        <Block title="Icon Badges">
          <div className="flex flex-wrap items-center gap-6">
            <div>
              <IconBadge tone="blueSoft" className="mb-2">
                <GlobeIcon />
              </IconBadge>
              <p className="text-xs text-gray-500">blueSoft</p>
            </div>
            <div>
              <IconBadge tone="amberSoft" className="mb-2">
                <ClockIcon />
              </IconBadge>
              <p className="text-xs text-gray-500">amberSoft</p>
            </div>
            <div>
              <IconBadge tone="blueRingSoft" size="sm" className="mb-2">
                <PhoneIcon />
              </IconBadge>
              <p className="text-xs text-gray-500">blueRingSoft / sm</p>
            </div>
            <div>
              <IconBadge tone="neutral" size="sm" className="mb-2">
                <MailIcon />
              </IconBadge>
              <p className="text-xs text-gray-500">neutral / sm</p>
            </div>
          </div>
        </Block>

        <Block title="Stats" description="IntersectionObserver 기반의 카운터 애니메이션이 포함됩니다.">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <Stat target={15} suffix="년+" label="현장 경험" color="green" />
            <Stat target={1800} suffix="+" label="기업 출장 건수" color="green" />
            <Stat target={3500} suffix="+" label="해외 VIP 고객수" color="amber" />
            <Stat staticValue="24h" label="긴급 대응 체계" color="amber" />
          </div>
        </Block>

        <Block title="Section Heading">
          <SectionHeading
            title="빠른 회신, MustGo가 드립니다."
            subtitle="Premium Inbound Experience"
            description="영업일 기준 1일 이내, 담당 컨설턴트가 직접 회신해 드립니다."
          />
        </Block>

        <Block title="Section Label">
          <p className="text-sm text-gray-500 mb-6">
            섹션 큰 제목 위의 작은 라벨. 문구는 헤더 메뉴 이름과 같게 둔다. 폰에서는 왼쪽, sm 이상에서는 가운데.
          </p>
          <SectionLabel>Group &amp; Incentive</SectionLabel>
          <div className="mt-6 bg-ink-900 p-6 rounded-lg">
            <SectionLabel tone="dark">Inbound Tour</SectionLabel>
          </div>
        </Block>

        <Block title="Cards">
          <div className="grid md:grid-cols-3 gap-6">
            <Card>
              <h4 className="text-lg font-bold text-gray-900 mb-2">Light Card</h4>
              <p className="text-sm text-gray-600">
                기본 카드입니다. 흰색 배경 + 회색 테두리 + soft shadow.
              </p>
            </Card>
            <div className="bg-ink-800 p-6 rounded-lg">
              <Card variant="dark">
                <h4 className="text-lg font-bold text-white mb-2">Dark Card</h4>
                <p className="text-sm text-gray-400">
                  다크 섹션 위에서 사용하는 반투명 카드입니다.
                </p>
              </Card>
            </div>
            <div className="bg-ink-900 p-6 rounded-lg">
              <AudienceCard
                title="Audience Card"
                subtitle="A composition pattern with a top accent border."
                quote="Top-accent variants come in blue, amber, or green."
                accent="blue"
              />
            </div>
          </div>
        </Block>

        <Block title="Marketing Components">
          <div className="space-y-12">
            <div className="grid md:grid-cols-3 gap-12">
              <FeatureCard icon={<GlobeIcon />} title="P1. 양방향 전문성" description="Outbound와 Inbound를 동시에 운영." />
              <FeatureCard icon={<StarIcon />} title="P2. VIP 디테일" description="임원 출장과 해외 의전 투어로 다져진 디테일." />
              <FeatureCard icon={<ClockIcon />} title="P3. 24/7 컨시어지" badgeTone="amberSoft" description="시차에 관계없이 즉시 응답." />
            </div>
            {/* JumpNav + DetailCard — /group-travel/ 서비스 글, /btms/ 기능 글 */}
            <div className="bg-surface-soft rounded-lg p-8 space-y-8">
              <JumpNav id="sg-jump" label="서비스별 자세히 보기" items={[{ href: '#sg-detail', label: '해외골프여행' }, { href: '#sg-detail', label: '특수지역여행' }]} />
              <div id="sg-detail" className="max-w-xl">
                <DetailCard eyebrow="Golf Tour" title="해외골프여행" lead="티타임부터 골프백 운송까지" back={{ href: '#sg-jump', label: '서비스 목록으로' }}>
                  <DetailLabel className="mb-2.5">준비해 드리는 것</DetailLabel>
                  <CheckList items={['희망 날짜 티타임 확보', { name: '이름 + 설명', detail: '두 줄짜리 항목도 됩니다.' }]} />
                </DetailCard>
              </div>
            </div>
            {/* layout="inline" — 아이콘 옆 제목(홈 About 의 세 가지 이유) */}
            <div className="grid md:grid-cols-3 gap-12">
              <FeatureCard layout="inline" icon={<GlobeIcon />} title="양방향 전문성" description="Outbound와 Inbound를 동시에 운영." />
              <FeatureCard layout="inline" icon={<ClockIcon />} title="24/7 컨시어지" badgeTone="amberSoft" description="시차에 관계없이 즉시 응답." />
            </div>

            <div className="bg-ink-800 rounded-lg p-8">
              <div className="grid md:grid-cols-2 gap-6">
                <ServiceCard title='"최적의 항공권"' description="GDS, 기업 특가, 비즈니스/퍼스트 컨설팅" />
                <ServiceCard title='"24/7 비상 대응"' description="긴급 변경, 위기 대응, 비상 콜센터" tags={['해외출장대행', '임원출장대행']} />
              </div>
            </div>

            <div className="bg-ink-900 rounded-lg p-8">
              <ProcessSteps steps={['요청', '제안', '확정', '동행', '정산']} />
            </div>

            <div className="bg-white border border-gray-200 rounded-lg p-8">
              <ProcessSteps tone="light" steps={['상담', '기획·제안', '확정·준비', '현지 진행', '정산·보고']} />
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <ImageCard
                image="https://images.unsplash.com/photo-1549174122-8353e1a66a36?auto=format&fit=crop&q=80"
                alt="VIP Concierge"
                eyebrow="S1. VIP Concierge"
                title="title·tags 있는 카드"
                description="공항 영접, 프리미엄 차량, 통역, 일정 매니지먼트"
                tags={['VIP컨시어지', '공항픽업서비스']}
              />
              <ImageCard
                image="https://images.unsplash.com/photo-1505373877841-8d25f7d46678?auto=format&fit=crop&q=80"
                alt="MICE"
                eyebrow="S4. MICE Operation"
                description="컨퍼런스, 인센티브, 전시회, 갈라 디너"
              />
              <ImageCard
                image="https://images.unsplash.com/photo-1500932334442-8761ee4810a7?auto=format&fit=crop&q=80&w=1200"
                alt="Golf course"
                eyebrow="Golf Tour"
                title="title·to 있는 카드"
                description="티타임부터 골프백 운송까지"
                to="/group-travel/#golf"
              />
            </div>

            {/* ServiceBanner — 홈 단체여행 섹션의 서비스 배너(네 장 모두 같은 모양). */}
            <div className="max-w-5xl">
              <ServiceBanner
                id="styleguide-service-banner"
                image="https://images.unsplash.com/photo-1774905175014-5f9de3e9c2d1?auto=format&fit=crop&q=80&w=1200"
                alt="야자수 사이 리조트 골프장에 늘어선 골프 카트"
                eyebrow="Golf Tour"
                title="해외 골프투어"
                inquiryName="골프투어"
                tagline={['티타임부터 골프백 운송까지,', '라운딩에만 집중하세요']}
                tags={['원하시는 모든 지역 가능', '주력 지역: 일본·동남아']}
                detailTo="/group-travel/#golf"
              />
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              <AttractionCard
                to="/korea/seoul/gyeongbokgung/"
                image="/photos/attractions/gyeongbokgung.jpg"
                alt="경복궁 근정전과 월대"
                name="경복궁"
                tagline="조선 왕조의 정궁, 서울 의전 투어의 출발점"
              />
              <AttractionCard
                to="/en/korea/seoul/gyeongbokgung/"
                image="/photos/attractions/gyeongbokgung.jpg"
                alt="Geunjeongjeon Hall at Gyeongbokgung Palace"
                name="Gyeongbokgung Palace"
                tagline="The main palace of the Joseon dynasty — where a Seoul itinerary begins"
                font="eng"
              />
            </div>

            {/* CityLinkCard — 홈 Inbound 섹션의 도시 타일. 도시 허브로 가는 길이라 행동 버튼(파랑 꽉 찬)과 모양을 달리한다. */}
            <div className="bg-ink-900 rounded-lg p-8 grid grid-cols-3 gap-3 max-w-xl">
              <CityLinkCard to="/korea/seoul/" name="서울" meta="명소 9곳" />
              <CityLinkCard to="/korea/busan/" name="부산" meta="명소 8곳" />
              <CityLinkCard to="/en/korea/jeju/" name="Jeju" meta="8 places" font="eng" />
            </div>

            {/* ScreenshotFrame — 제품 화면 캡처 + '예시' 캡션 (BTMS 소개). light / dark / narrow */}
            <div className="grid md:grid-cols-3 gap-6 items-start">
              <ScreenshotFrame
                src="/photos/btms/search-results.webp"
                width={1265}
                height={720}
                alt="항공권 검색 결과 화면 예시"
                caption="tone=light · 화면 예시"
              />
              <div className="bg-ink-800 rounded-lg p-6">
                <ScreenshotFrame
                  src="/photos/btms/ai-booking.webp"
                  width={1600}
                  height={873}
                  alt="AI 예약 화면 구성 예시"
                  caption="tone=dark · 홈 기업출장 섹션"
                  tone="dark"
                />
              </div>
              <ScreenshotFrame
                src="/photos/btms/approval-panel.webp"
                width={336}
                height={746}
                alt="결재 패널 화면 예시"
                caption="narrow · 세로로 긴 패널"
                narrow
              />
            </div>

            <Card className="max-w-md">
              <h4 className="text-lg font-bold text-gray-900 mb-8 border-b pb-4">Contact Info</h4>
              <div className="space-y-8">
                <ContactInfoItem
                  icon={<PhoneIcon />}
                  eyebrow="Phone"
                  label="02-000-0000"
                  helper="평일 09:00 - 18:00"
                />
                <ContactInfoItem icon={<PinIcon />} eyebrow="Address">
                  <p className="text-[15px] font-medium text-gray-900">
                    서울특별시 강남구 테헤란로 000, 00층
                  </p>
                </ContactInfoItem>
              </div>
            </Card>
          </div>
        </Block>

        <Block title="Notice Banner" description="홈 최상단 공지 띠 (닫기 없음). 개인정보 유출 고지 등 법정 공지용.">
          <PrivacyIncidentBanner />
          <div className="mt-4"><PrivacyIncidentBanner lang="en" /></div>
        </Block>

        <Block title="Animations">
          <div className="grid md:grid-cols-2 gap-6 text-sm text-gray-600">
            <Card>
              <p className="font-bold text-gray-900 mb-2">ds-fade / useFadeIn</p>
              <p>
                IntersectionObserver가 30px 아래에서 위로 0.8s 안에 fade-in. 모든 섹션
                도입부와 카드에 사용됩니다.
              </p>
            </Card>
            <Card>
              <p className="font-bold text-gray-900 mb-2">useCounter</p>
              <p>
                requestAnimationFrame + ease-out (1 - 2^(-10t/d)). Stat 컴포넌트가 자동 호출.
              </p>
            </Card>
            <Card>
              <p className="font-bold text-gray-900 mb-2">hero-crossfade</p>
              <p>4장의 풀블리드 이미지를 8초씩 32초 루프로 크로스페이드.</p>
            </Card>
            <Card>
              <p className="font-bold text-gray-900 mb-2">ds-cta-menu</p>
              <p>플로팅 CTA hover 시 메뉴를 위로 슬라이드 + opacity 전환.</p>
            </Card>
          </div>
        </Block>
      </Container>
    </div>
  )
}
