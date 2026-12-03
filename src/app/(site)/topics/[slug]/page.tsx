import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { getPayload } from 'payload'
import { cache } from 'react'
import { ButtonLink } from '@/components/site/ButtonLink'
import { FramedCard } from '@/components/site/FramedCard'
import { Notice } from '@/components/site/Notice'
import { PageTitle } from '@/components/site/PageTitle'
import { ParentLink } from '@/components/site/ParentLink'
import { TopicLinks } from '@/components/site/TopicLinks'
import { activityPhoto } from '@/content/photos'
import { KIND_LABEL, topicAddress, topicPageAddress, topicsOf } from '@/lib/activities'
import { formatWhen } from '@/lib/format'
import config from '@/payload.config'

export const dynamic = 'force-dynamic'

type Props = { params: Promise<{ slug: string }> }

const findTopic = cache(async (slug: string) => {
  const payload = await getPayload({ config })
  const found = await payload.find({
    collection: 'topics',
    where: { slug: { equals: slug } },
    depth: 0,
    limit: 1,
    joins: false,
  })
  return found.docs[0]
})

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const topic = await findTopic((await params).slug)
  if (!topic) return {}
  return { title: topic.name, description: topic.description ?? undefined }
}

export default async function TopicPage({ params }: Props) {
  const topic = await findTopic((await params).slug)
  if (!topic) notFound()

  const payload = await getPayload({ config })
  const activities = (
    await payload.find({
      collection: 'activities',
      where: { topics: { equals: topic.id } },
      sort: 'title',
      depth: 1,
      limit: 100,
    })
  ).docs

  return (
    <div className="pb-6">
      <ParentLink href="/activities" label="Activities" current={topic.name} />
      <PageTitle
        title={topic.name}
        intro={topic.description}
        tone="purple"
        className="mt-4 sm:mt-4"
      />
      {activities.length === 0 ? (
        <Notice tone="info" label="Nothing here yet" className="max-w-3xl">
          <p className="font-heading text-xl font-extrabold">{`No activities on ${topic.name} yet`}</p>
          <p>When the library adds one, you can find it here.</p>
        </Notice>
      ) : (
        <section aria-labelledby="results" className="grid max-w-3xl gap-block">
          <h2 id="results" className="text-xl">{`${activities.length} on ${topic.name}`}</h2>
          <ul className="grid gap-block">
            {activities.map((activity) => (
              <li key={activity.id} className="grid">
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
                  <TopicLinks topics={topicsOf(activity)} address={topicPageAddress} />
                </FramedCard>
              </li>
            ))}
          </ul>
        </section>
      )}
      <div className="mt-block flex max-w-3xl flex-wrap gap-3">
        <ButtonLink href={topicAddress(topic)}>See it in the filtered list</ButtonLink>
        <ButtonLink href="/activities" variant="secondary">All activities</ButtonLink>
      </div>
    </div>
  )
}
