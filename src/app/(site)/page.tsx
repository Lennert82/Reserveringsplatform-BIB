// The home page. It shows the two things a user comes to do, side by side so neither hides the other:
// reserve a meeting room, or find an activity. Everything on it comes from the records editors keep in
// /admin (the home page's title and intro, the rooms, the topics, and the "good to know" rule in the
// Site facts global), never from a copy typed here, so a fact changed in /admin is right on every page
// at once.
import { getPayload } from 'payload'
import { ButtonLink } from '@/components/site/ButtonLink'
import { FramedCard } from '@/components/site/FramedCard'
import { Hero } from '@/components/site/Hero'
import { Notice } from '@/components/site/Notice'
import { SITE_NAME } from '@/content/campus-cycle'
import { ACTIVITIES_PHOTO, DEFAULT_ROOM_PHOTO, HOME_PHOTO } from '@/content/photos'
import { topicAddress } from '@/lib/activities'
import config from '@/payload.config'

// Read the database on every visit, never once while the site is built: editors' changes then show
// at once, and the build needs no database.
export const dynamic = 'force-dynamic'

export default async function HomePage() {
  const payload = await getPayload({ config })
  // One after the other, not all at once: simple to read, and quick enough for a page this small.
  const home = (await payload.find({ collection: 'pages', where: { slug: { equals: 'home' } }, limit: 1 })).docs[0]
  const rooms = (await payload.find({ collection: 'clinics', sort: 'name', depth: 0, limit: 12, joins: false })).docs
  const topics = (await payload.find({ collection: 'topics', sort: 'name', depth: 0, limit: 50, joins: false })).docs
  // The facts several pages share, such as the "good to know" rule (src/globals/SiteFacts.ts).
  const facts = await payload.findGlobal({ slug: 'site-facts', depth: 0 })

  return (
    <div className="grid gap-section pt-6 sm:pt-10">
      <Hero
        title={home?.title ?? SITE_NAME}
        text={home?.intro}
        image={HOME_PHOTO}
        actions={
          <>
            <ButtonLink href="/rooms" size="lg">Reserve a room</ButtonLink>
            <ButtonLink href="/activities" variant="secondary" size="lg">Find an activity</ButtonLink>
          </>
        }
      />

      <section aria-labelledby="choose" className="grid gap-block">
        <h2 id="choose" className="text-2xl">What would you like to do?</h2>
        {/* alt="" on both photos: they only decorate the cards; the titles and texts say everything. */}
        <div className="grid gap-block lg:grid-cols-2">
          <FramedCard
            title="Reserve a meeting room"
            href="/rooms"
            image={{ src: DEFAULT_ROOM_PHOTO.src, alt: '' }}
            accent="coral"
          >
            <p>Choose a room and a free hour for your group.</p>
            {rooms.length > 0 && (
              <ul className="flex flex-wrap gap-2">
                {rooms.map((room) => (
                  <li key={room.id}>
                    {/* min-h-11: 44 px high, a target a finger can hit easily. */}
                    <ButtonLink href={`/rooms/${room.slug}`} variant="secondary" size="sm" className="min-h-11">
                      {room.name}
                    </ButtonLink>
                  </li>
                ))}
              </ul>
            )}
            <ButtonLink href="/rooms" className="w-fit">See all rooms</ButtonLink>
          </FramedCard>

          <FramedCard
            title="Find an activity"
            href="/activities"
            image={{ src: ACTIVITIES_PHOTO.src, alt: '' }}
            accent="purple"
          >
            <p>Lectures, tutoring, workshops and book clubs. Choose a topic:</p>
            {topics.length > 0 && (
              <ul className="flex flex-wrap gap-2">
                {topics.map((topic) => (
                  <li key={topic.id}>
                    <ButtonLink href={topicAddress(topic)} variant="secondary" size="sm" className="min-h-11">
                      {topic.name}
                    </ButtonLink>
                  </li>
                ))}
              </ul>
            )}
            <ButtonLink href="/activities" className="w-fit">See all activities</ButtonLink>
          </FramedCard>
        </div>
        {facts.pricingRule && (
          <Notice>
            <p>{facts.pricingRule}</p>
          </Notice>
        )}
      </section>
    </div>
  )
}
