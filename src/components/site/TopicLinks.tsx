import Link from 'next/link'
import { topicAddress } from '@/lib/activities'
import type { Topic } from '@/payload-types'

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
