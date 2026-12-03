// One activity's page, /activities/<slug>. It shows the activity and its topics; each topic is a link
// to the activities list for that topic, which lists this activity again. The way back from a topic to
// its activities is that list (src/app/(site)/activities/page.tsx).
import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { getPayload } from 'payload'
import { cache } from 'react'
import { ButtonLink } from '@/components/site/ButtonLink'
import { PageTitle } from '@/components/site/PageTitle'
import { ParentLink } from '@/components/site/ParentLink'
import { TopicLinks } from '@/components/site/TopicLinks'
import { activityPhoto } from '@/content/photos'
import { KIND_LABEL, topicPageAddress, topicsOf } from '@/lib/activities'
import { formatWhen } from '@/lib/format'
import config from '@/payload.config'

export const dynamic = 'force-dynamic'

type Props = { params: Promise<{ slug: string }> }

// cache(): the page and its browser-tab title ask for the same record once per visit.
const findActivity = cache(async (slug: string) => {
  const payload = await getPayload({ config })
  const found = await payload.find({ collection: 'activities', where: { slug: { equals: slug } }, depth: 1, limit: 1 })
  return found.docs[0]
})

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const activity = await findActivity((await params).slug)
  if (!activity) return {}
  return { title: activity.title, description: activity.summary }
}

export default async function ActivityPage({ params }: Props) {
  const activity = await findActivity((await params).slug)
  // No activity with this slug: the "not found" page, which explains and offers a way on.
  if (!activity) notFound()

  return (
    <div className="pb-6">
      <ParentLink href="/activities" label="Activities" current={activity.title} />
      <PageTitle
        title={activity.title}
        intro={activity.summary}
        tone="purple"
        image={activityPhoto(activity.kind)}
        imageAccent="purple"
        className="mt-4 sm:mt-4"
      />
      <div className="grid max-w-3xl gap-block">
        <section aria-labelledby="details" className="framed grid gap-4 p-6 offset-purple">
          <h2 id="details" className="text-xl">At a glance</h2>
          <dl className="grid grid-cols-[auto_minmax(0,1fr)] gap-x-4 gap-y-2">
            <dt className="text-ink-soft">Kind</dt>
            <dd className="font-semibold">{KIND_LABEL[activity.kind]}</dd>
            <dt className="text-ink-soft">When</dt>
            <dd className="font-semibold">{formatWhen(activity)}</dd>
          </dl>
          <TopicLinks topics={topicsOf(activity)} address={topicPageAddress} />
        </section>
        <div className="flex flex-wrap gap-3">
          <ButtonLink href="/activities" variant="secondary">All activities</ButtonLink>
        </div>
      </div>
    </div>
  )
}
