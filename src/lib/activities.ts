import type { Activity, Topic } from '@/payload-types'

export const KIND_LABEL: Record<Activity['kind'], string> = {
  lecture: 'Lecture',
  tutoring: 'Tutoring',
  workshop: 'Workshop',
  'book-club': 'Book club',
}

export function topicsOf(activity: Pick<Activity, 'topics'>): Topic[] {
  return (activity.topics ?? []).filter((topic): topic is Topic => typeof topic === 'object')
}

export function topicAddress(topic: Pick<Topic, 'slug'>): string {
  return `/activities?topic=${encodeURIComponent(topic.slug)}`
}

export function topicPageAddress(topic: Pick<Topic, 'slug'>): string {
  return `/topics/${encodeURIComponent(topic.slug)}`
}
