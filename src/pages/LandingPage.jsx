import { useEffect, useState } from 'react'
import Navbar from '../components/Navbar'
import ScrollVideoHero from '../components/ScrollVideoHero'
import EditorialBreak from '../components/EditorialBreak'
import StatsStrip from '../components/StatsStrip'
import DiarySection from '../components/DiarySection'
import RoadTypoSection from '../components/RoadTypoSection'
import ForgottenRides from '../components/ForgottenRides'
import FeatureBento from '../components/FeatureBento'
import HowItWorks from '../components/HowItWorks'
import Marquee from '../components/Marquee'
import WaitlistSection from '../components/WaitlistSection'
import WaitlistModal from '../components/WaitlistModal'
import Footer from '../components/Footer'

function useScrollReveal() {
  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => entries.forEach(e => {
        if (e.isIntersecting) { e.target.classList.add('visible'); obs.unobserve(e.target) }
      }),
      { threshold: 0.07 }
    )
    document.querySelectorAll('[data-animate], [data-section-enter]').forEach(el => obs.observe(el))
    return () => obs.disconnect()
  }, [])
}

export default function LandingPage() {
  useScrollReveal()
  const [showModal, setShowModal] = useState(false)

  const openModal  = () => setShowModal(true)
  const closeModal = () => setShowModal(false)

  return (
    <>
      <Navbar onWaitlistClick={openModal} />
      <main>
        <ScrollVideoHero onCTAClick={openModal} />
        <EditorialBreak />
        <div data-section-enter><StatsStrip /></div>
        <div data-section-enter><DiarySection /></div>
        <RoadTypoSection />
        <div data-section-enter><ForgottenRides /></div>
        <div data-section-enter><FeatureBento /></div>
        <div data-section-enter><HowItWorks /></div>
        <div data-section-enter><Marquee /></div>
        <div data-section-enter><WaitlistSection /></div>
      </main>
      <Footer />
      {showModal && <WaitlistModal onClose={closeModal} />}
    </>
  )
}
