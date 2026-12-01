// The activities list, /activities: task 2, "find a lecture or tutoring session on a topic". The topic
// is chosen with links, so it works without JavaScript, and it is kept in the address
// (/activities?topic=study-skills): copy the address and the person who opens it sees the same list.
// The topic is only a filter on what the database holds; nothing is stored twice.
import type { Metadata } from 'next'
import { getPayload } from 'payload'
import { ButtonLink } from '@/components/site/ButtonLink'
import { FramedCard } from '@/components/site/FramedCard'
import { Notice } from '@/components/site/Notice'
import { PageTitle } from '@/components/site/PageTitle'
import { TopicLinks } from '@/components/site/TopicLinks'
import { ACTIVITIES_PHOTO, activityPhoto } from '@/content/photos'
import { KIND_LABEL, topicAddress, topicsOf } from '@/lib/activities'
import { formatWhen } from '@/lib/format'
import config from '@/payload.config'

export const dynamic = 'force-dynamic'

export const metadata: Metadata = {
  title: 'Activities',
  description: 'Lectures, tutoring, workshops and book clubs at Boekenbrug. Choose a topic to see only what fits.',
}

type Props = { searchParams: Promise<Record<string, string | string[] | undefined>> }

export default async function ActivitiesPage({ searchParams }: Props) {
  const payload = await getPayload({ config })
  const asked = (await searchParams).topic
  const slug = Array.isArray(asked) ? asked[0] : asked

  const topics = (await payload.find({ collection: 'topics', sort: 'name', depth: 0, limit: 100, joins: false })).docs
  // The chosen topic, if the address names one that exists. A made-up topic never filters anything.
  const chosen = slug ? topics.find((topic) => topic.slug === slug) : undefined

  const activities = (
    await payload.find({
      collection: 'activities',
      where: chosen ? { topics: { equals: chosen.id } } : undefined,
      sort: 'title',
      depth: 1,
      limit: 100,
    })
  ).docs

  return (
    <div className="pb-6">
      <PageTitle
        title="Activities"
        intro="Lectures, tutoring, workshops and book clubs at Boekenbrug. Choose a topic to see only what fits."
        tone="purple"
        image={ACTIVITIES_PHOTO}
        imageAccent="purple"
      />

      <nav aria-label="Topics" className="mb-block grid max-w-3xl gap-3">
        <h2 className="text-xl">Choose a topic</h2>
        <ul className="flex flex-wrap gap-3">
          <li>
            <ButtonLink href="/activities" variant={chosen ? 'secondary' : 'primary'} aria-current={chosen ? undefined : 'page'}>
              All topics
            </ButtonLink>
          </li>
          {topics.map((topic) => (
            <li key={topic.id}>
              <ButtonLink
                href={topicAddress(topic)}
                variant={chosen?.id === topic.id ? 'primary' : 'secondary'}
                aria-current={chosen?.id === topic.id ? 'page' : undefined}
              >
                {topic.name}
              </ButtonLink>
            </li>
          ))}
        </ul>
      </nav>

      {slug && !chosen && (
        <Notice tone="warning" label="Please note" className="mb-block max-w-3xl">
          <p className="font-heading text-xl font-extrabold">We don&apos;t know this topic.</p>
          <p>The link may be incomplete or out of date. Here is every activity; choose a topic above to filter them.</p>
        </Notice>
      )}

      {activities.length === 0 ? (
        <Notice tone="info" label="Nothing here yet" className="max-w-3xl">
          <p className="font-heading text-xl font-extrabold">{chosen ? `No activities on ${chosen.name} yet` : 'No activities yet'}</p>
          <p>{chosen ? 'Try another topic, or look at every activity.' : 'When the library adds activities, you can find them here.'}</p>
          {chosen && <ButtonLink href="/activities" variant="secondary" className="mt-2 w-fit">All topics</ButtonLink>}
        </Notice>
      ) : (
        <section aria-labelledby="results" className="grid max-w-3xl gap-block">
          <h2 id="results" className="text-xl" aria-live="polite">
            {chosen ? `${activities.length} on ${chosen.name}` : `All ${activities.length} activities`}
          </h2>
          <ul className="grid gap-block">
            {activities.map((activity) => (
              <li key={activity.id} className="grid">
                {/* alt="": the photo only decorates the card; the title and text next to it say everything. */}
                <FramedCard
                  title={activity.title}
                  href={`/activities/${activity.slug}`}
                  image={{ src: activityPhoto(activity.kind).src, alt: '' }}
                  accent="purple"
                  headingLevel="h3"
                >
                  <p className="font-semibold">
                    {KIND_LABEL[activity.kind]}, {formatWhen(activity)}
                  </p>
                  <p>{activity.summary}</p>
                  <TopicLinks topics={topicsOf(activity)} />
                </FramedCard>
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  )
}
