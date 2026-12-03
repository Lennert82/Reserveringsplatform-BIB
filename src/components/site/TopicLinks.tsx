// What this is: the topics of one activity as a row of links. Each link opens the activities list for
// that topic, so a user can go from an activity to a topic and see every activity on it.
//
// What to change for your own site: nothing; pass the activity's topics.
import Link from 'next/link'
import { topicAddress } from '@/lib/activities'
import type { Topic } from '@/payload-types'

// address: where each link goes. The default is the filtered list; a page can pass topicPageAddress.
export function TopicLinks({ topics, address = topicAddress }: { topics: Topic[]; address?: (topic: Topic) => string }) {
  if (topics.length === 0) return null
  return (
    <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
      <p className="font-semibold text-ink-soft">Topics:</p>
      <ul className="flex flex-wrap gap-x-4 gap-y-1">
        {topics.map((topic) => (
          <li key={topic.id}>
            <Link href={address(topic)} className="inline-flex min-h-11 items-center font-semibold">
              {topic.name}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}
