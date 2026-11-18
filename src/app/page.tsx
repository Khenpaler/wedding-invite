import InvitationApp from '@/components/InvitationApp'
import PhoneFrame from '@/components/PhoneFrame'
import { invitation } from '@/invitation'

export default function Home() {
  return (
    <PhoneFrame caption={`${invitation.eventName} · You're Invited`}>
      <InvitationApp />
    </PhoneFrame>
  )
}
