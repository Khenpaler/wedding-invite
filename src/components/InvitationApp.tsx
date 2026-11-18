'use client'

import { useState } from 'react'
import { invitation } from '@/invitation'
import { useAssetsReady } from './hooks/useAssetsReady'
import Loader from './Loader'
import MusicPlayer from './MusicPlayer'
import Splash from './Splash'
import {
  Calendar,
  Closing,
  Contacts,
  CountdownSection,
  Details,
  DressCode,
  Entourage,
  Faq,
  Footer,
  Hero,
  LoveStory,
  Names,
  Polaroids,
  Rsvp,
  SaveTheDate,
  Schedule,
  Venues,
  Welcome,
} from './sections/Sections'

const initials = invitation.names.text
  .split('&')
  .map((name) => name.trim()[0] ?? '')
  .join('&')

export default function InvitationApp() {
  const [isOpen, setIsOpen] = useState(false)
  const ready = useAssetsReady(invitation.splash.image, invitation.splash.video)

  return (
    <>
      <Loader initials={initials} done={ready} />
      {invitation.music && <MusicPlayer src={invitation.music} visible={isOpen} />}
      <Splash {...invitation.splash} initials={initials} names={invitation.names.text} date={invitation.hero.date} onOpen={() => setIsOpen(true)} />

      {/* Mounted on the tap, so the scroll-in animations start when the guest can see them. */}
      {isOpen && (
        <div className="bg-paper">
          <Hero />
          <Names />
          <Welcome />
          <Calendar />
          <Polaroids />
          <LoveStory />
          <Schedule />
          <DressCode />
          <Venues />
          <SaveTheDate />
          <Rsvp />
          <Entourage />
          <Details />
          <Contacts />
          <Faq />
          <Closing />
          <CountdownSection />
          <Footer />
        </div>
      )}
    </>
  )
}
