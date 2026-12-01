import { useEffect } from 'react'
import { useHtmlLang } from '../hooks/useHtmlLang'
import { Header } from '../components/layout/Header'
import { Footer } from '../components/layout/Footer'
import { FloatingCTA } from '../components/layout/FloatingCTA'
import { HolidayNotice } from '../components/layout/HolidayNotice'
import { PrivacyIncidentBanner } from '../components/layout/PrivacyIncidentBanner'
import { Hero } from '../components/sections/Hero'
import { About } from '../components/sections/About'
import { Corporate } from '../components/sections/Corporate'
import { GroupTravel } from '../components/sections/GroupTravel'
import { Inbound } from '../components/sections/Inbound'
import { Contact } from '../components/sections/Contact'

export default function HomePage() {
  // SPA 네비게이션(/en → /)으로 진입해도 문서 언어/제목이 한국어로 복원되도록.
  useHtmlLang('ko')
  useEffect(() => {
    document.title = 'Mustgo — 비즈니스 출장의 양방향 전문가'
  }, [])

  return (
    <>
      <Header banner={<PrivacyIncidentBanner />} />
      {/*
        break-keep(word-break: keep-all) — 한국어는 기본값이면 글자 단위로 줄을 끊어
        "정산까 / 지"처럼 갈라진다. 어절 단위로만 끊도록 바꾼다. 상속되므로 여기 한 번만 건다.
        AttractionPage·CityPage 와 같은 방식.
      */}
      <main className="break-keep">
        <Hero />
        <About />
        <Corporate />
        <GroupTravel />
        <Inbound />
        <Contact />
      </main>
      <Footer serviceIndex />
      <FloatingCTA />
      <HolidayNotice />
    </>
  )
}
