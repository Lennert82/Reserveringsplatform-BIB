// Small helpers for the activities pages (the list at /activities and one activity's page). They only
// turn stored values into what the pages need, so both pages say the same thing the same way.
import type { Activity, Topic } from '@/payload-types'

/** The words users read for an activity's kind: "tutoring" -> "Tutoring". */
export const KIND_LABEL: Record<Activity['kind'], string> = {
  lecture: 'Lecture',
  tutoring: 'Tutoring',
  workshop: 'Workshop',
  'book-club': 'Book club',
}

/** The topics of an activity, as records. Read with depth 1, so each topic is a record, not only a number. */
export function topicsOf(activity: Pick<Activity, 'topics'>): Topic[] {
  return (activity.topics ?? []).filter((topic): topic is Topic => typeof topic === 'object')
}

/** The address of the activities list for one topic: the same address gives the same list for everyone. */
export function topicAddress(topic: Pick<Topic, 'slug'>): string {
  return `/activities?topic=${encodeURIComponent(topic.slug)}`
}

/** The address of one topic's own page: it lists the activities on the topic, and each of them links back. */
export function topicPageAddress(topic: Pick<Topic, 'slug'>): string {
  return `/topics/${encodeURIComponent(topic.slug)}`
}
