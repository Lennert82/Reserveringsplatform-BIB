// The rooms list page, where the menu's "Rooms" link goes. It lists every meeting room (the
// `clinics` collection) with a link to its own page. Until an editor adds a room in /admin, it says so
// instead of showing an empty page.
import type { Metadata } from 'next'
import { getPayload } from 'payload'
import { ButtonLink } from '@/components/site/ButtonLink'
import { FramedCard } from '@/components/site/FramedCard'
import { Notice } from '@/components/site/Notice'
import { PageTitle } from '@/components/site/PageTitle'
import { DEFAULT_ROOM_PHOTO, roomPhoto } from '@/content/photos'
import { formatWhen } from '@/lib/format'
import config from '@/payload.config'

export const dynamic = 'force-dynamic'

export const metadata: Metadata = {
  title: 'Rooms',
  description: 'Choose a meeting room at Boekenbrug and reserve it for one hour for your group.',
}

export default async function ClinicsPage() {
  const payload = await getPayload({ config })
  // Newest first: the room added last comes first.
  const clinics = (await payload.find({ collection: 'clinics', sort: '-createdAt', depth: 0, limit: 20 })).docs

  return (
    <div className="pb-6">
      <PageTitle
        title="Rooms"
        intro="Choose a room and book an hour for your group. Each room is open on its own weekday."
        image={DEFAULT_ROOM_PHOTO}
      />
      {clinics.length === 0 ? (
        <Notice tone="warning" label="Not open yet" className="max-w-3xl">
          <p className="font-heading text-xl font-extrabold">The rooms open soon</p>
          <p>When they open, you can book an hour here for your group.</p>
        </Notice>
      ) : (
        <ul className="grid max-w-3xl gap-block">
          {clinics.map((clinic) => (
            <li key={clinic.id} className="grid">
              {/* alt="": the photo only decorates the card; the room's name and text next to it say everything. */}
              <FramedCard
                title={clinic.name}
                href={`/rooms/${clinic.slug}`}
                image={{ src: roomPhoto(clinic.slug).src, alt: '' }}
                accent="coral"
                headingLevel="h2"
              >
                <p className="font-semibold">{formatWhen(clinic)}</p>
                <p>{clinic.summary}</p>
                <ButtonLink href={`/rooms/${clinic.slug}`} className="w-fit">Book a time slot</ButtonLink>
              </FramedCard>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
