import type { CollectionConfig } from 'payload'
import { publicContent } from '../access'
import { checkUniqueSlug, preventDependentDeletion } from '../lib/modelIntegrity'
import { day, slug, startTime } from './fields'

// A meeting room (shown as "Rooms" in /admin; the slug stays `clinics`): its day and opening hours.
// Its bookable hours are in Time Slots.
export const Clinics: CollectionConfig = {
  slug: 'clinics',
  labels: { singular: 'Room', plural: 'Rooms' },
  admin: {
    useAsTitle: 'name',
  },
  access: publicContent,
  hooks: {
    beforeChange: [checkUniqueSlug],
    beforeDelete: [
      preventDependentDeletion(
        'timeSlots',
        'clinic',
        'This room still has time slots. Open Time Slots and move each one to another room or delete it (move or delete a slot\'s bookings first). Then delete the room.',
      ),
    ],
  },
  fields: [
    {
      name: 'name',
      type: 'text',
      required: true,
    },
    slug,
    day,
    startTime,
    {
      name: 'endTime',
      type: 'text',
      required: true,
      admin: {
        description: 'Use the 24-hour clock, for example 17:00.',
      },
    },
    {
      name: 'summary',
      type: 'textarea',
      required: true,
      admin: {
        description: 'A short description of the room: what it offers and who it suits.',
      },
    },
    // Add new room fields here, above the time slots list, so they also show above it in /admin.
    {
      name: 'capacity',
      type: 'number',
      min: 1,
      admin: { description: 'How many people fit in the room.' },
    },

    // The reverse side (a join) of the one-to-many: one room has many time slots. The link is stored
    // once, in each time slot's "clinic" field.
    {
      name: 'timeSlots',
      type: 'join',
      collection: 'timeSlots',
      on: 'clinic',
    },
  ],
}
