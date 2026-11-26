'use client'

import { startTransition, useState } from 'react'
import { invitation } from '@/invitation'
import { useAssetsReady } from './hooks/useAssetsReady'
import Loader from './Loader'
import MusicPlayer from './MusicPlayer'
import Splash from './Splash'
import Tour from './Tour'
import {
  Calendar,
  Closing,
  Contacts,
  Details,
  DressCode,
  Entourage,
  Faq,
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
      <Tour visible={isOpen} />
      <Splash {...invitation.splash} initials={initials} names={invitation.names.text} date={invitation.hero.date} onOpen={() => startTransition(() => setIsOpen(true))} />

      {/* Mounted on the tap, so the scroll-in animations start when the guest can see them.
          As a transition: React builds it in slices, so the video and music start first. */}
      {isOpen && (
        <div className="bg-paper">
          <Hero />
          <Names />
          <Welcome />
          {/* tour-* ids are the stops in Tour.tsx. */}
          <div id="tour-date">
            <Calendar />
          </div>
          <Polaroids />
          <div id="tour-story">
            <LoveStory />
          </div>
          <div id="tour-schedule">
            <Schedule />
          </div>
          <div id="tour-attire">
            <DressCode />
          </div>
          <div id="tour-venues">
            <Venues />
          </div>
          <div id="tour-photos">
            <SaveTheDate />
          </div>
          <div id="tour-entourage">
            <Entourage />
          </div>
          <div id="tour-details">
            <Details />
            <Contacts />
          </div>
          <div id="tour-faq">
            <Faq />
          </div>
          <div id="tour-rsvp">
            <Rsvp />
          </div>
          <div id="tour-closing">
            <Closing />
          </div>
        </div>
      )}
    </>
  )
}
