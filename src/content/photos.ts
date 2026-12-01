// The photos on the site and where each one comes from. The files are in public/images. Every photo
// shows an empty room (no people), and every one is shared under an open licence: the licences ask that
// the photo is named with its photographer and licence, which the About page does (PhotoCredits).
//
// To add a photo: put the file in public/images, add it to PHOTOS below with its source, and use it
// where a page needs it. A photo that is not in PHOTOS is not credited.
import type { Activity } from '@/payload-types'

export type Photo = {
  src: string
  // What the photo shows, for people who cannot see it (a screen reader reads it out).
  alt: string
  width: number
  height: number
  credit: { title: string; page: string; photographer: string; licence: string; licenceUrl?: string }
}

const CC0 = { licence: 'CC0 1.0', licenceUrl: 'https://creativecommons.org/publicdomain/zero/1.0/' }
const BREATHER = 'Breather'

const commons = (file: string) => `https://commons.wikimedia.org/wiki/File:${file}`

export const PHOTOS = {
  libraryStudyRoom: {
    src: '/images/library-study-room.jpg',
    alt: 'A quiet library study room with wooden desks, green reading lamps, bookcases and tall windows',
    width: 1280,
    height: 960,
    credit: {
      title: 'Huron University Library Quiet Study Area.jpg',
      page: commons('Huron_University_Library_Quiet_Study_Area.jpg'),
      photographer: 'Gogerr',
      licence: 'CC BY 4.0',
      licenceUrl: 'https://creativecommons.org/licenses/by/4.0/',
    },
  },
  smallWhiteboard: {
    src: '/images/room-small-whiteboard.jpg',
    alt: 'A small meeting room with a white table, white chairs and a whiteboard on the wall',
    width: 1280,
    height: 853,
    credit: { title: 'White conference room (Unsplash).jpg', page: commons('White_conference_room_(Unsplash).jpg'), photographer: BREATHER, ...CC0 },
  },
  screenTable: {
    src: '/images/room-screen-table.jpg',
    alt: 'A meeting room with a light wooden table, dark chairs and a screen on the wall',
    width: 1280,
    height: 853,
    credit: { title: 'Quiet meeting room (Unsplash).jpg', page: commons('Quiet_meeting_room_(Unsplash).jpg'), photographer: BREATHER, ...CC0 },
  },
  largeBright: {
    src: '/images/room-large-bright.jpg',
    alt: 'A large bright meeting room with a long table, many chairs, a screen and two whiteboards',
    width: 1280,
    height: 854,
    credit: { title: 'Bright conference room (Unsplash).jpg', page: commons('Bright_conference_room_(Unsplash).jpg'), photographer: BREATHER, ...CC0 },
  },
  longTable: {
    src: '/images/room-long-table.jpg',
    alt: 'A bright room with tall windows and a long white table with black chairs',
    width: 1280,
    height: 853,
    credit: { title: 'Minimalist meeting room (Unsplash).jpg', page: commons('Minimalist_meeting_room_(Unsplash).jpg'), photographer: BREATHER, ...CC0 },
  },
  studyTables: {
    src: '/images/study-tables-bright.jpg',
    alt: 'A bright room with white tables and chairs and a small sitting corner at the back',
    width: 1280,
    height: 844,
    credit: { title: 'Stylish meeting room (Unsplash).jpg', page: commons('Stylish_meeting_room_(Unsplash).jpg'), photographer: BREATHER, ...CC0 },
  },
  lectureHall: {
    src: '/images/lecture-hall.jpg',
    alt: 'A large lecture hall with rows of wooden seats and desks',
    width: 1280,
    height: 854,
    credit: { title: 'Gfp-lecture-hall.jpg', page: commons('Gfp-lecture-hall.jpg'), photographer: 'Yinan Chen', licence: 'Public domain' },
  },
  classroom: {
    src: '/images/classroom-curved-table.jpg',
    alt: 'A classroom with a curved table, white chairs and a projector on the ceiling',
    width: 1280,
    height: 960,
    credit: {
      title: 'Edwards School of Business classroom 2016.jpg',
      page: commons('Edwards_School_of_Business_classroom_2016.jpg'),
      photographer: 'Canadian2006',
      licence: 'CC BY-SA 4.0',
      licenceUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
    },
  },
  readingRoom: {
    src: '/images/reading-room-books.jpg',
    alt: 'A wooden table and chairs in an old library, with bookcases all around',
    width: 1280,
    height: 854,
    credit: { title: 'The John Rylands Library Study Area (165433775).jpeg', page: commons('The_John_Rylands_Library_Study_Area_(165433775).jpeg'), photographer: 'Michael D Beckwith', ...CC0 },
  },
} satisfies Record<string, Photo>

/** The photo next to the home page's title. */
export const HOME_PHOTO: Photo = PHOTOS.libraryStudyRoom

// A room's photo, found by the room's address (its slug). A room an editor adds later gets the default.
const ROOM_PHOTOS: Record<string, Photo> = {
  'room-schelde': PHOTOS.smallWhiteboard,
  'room-leie': PHOTOS.screenTable,
  'room-durme': PHOTOS.largeBright,
}
export const DEFAULT_ROOM_PHOTO: Photo = PHOTOS.longTable

export function roomPhoto(slug: string): Photo {
  return ROOM_PHOTOS[slug] ?? DEFAULT_ROOM_PHOTO
}

// An activity's photo, by its kind: every kind has one, so a new activity always has a photo too.
const ACTIVITY_PHOTOS: Record<Activity['kind'], Photo> = {
  lecture: PHOTOS.lectureHall,
  tutoring: PHOTOS.studyTables,
  workshop: PHOTOS.classroom,
  'book-club': PHOTOS.readingRoom,
}
export const ACTIVITIES_PHOTO: Photo = PHOTOS.lectureHall

export function activityPhoto(kind: Activity['kind']): Photo {
  return ACTIVITY_PHOTOS[kind]
}

/** Every photo the site uses, for the credits. */
export const ALL_PHOTOS: readonly Photo[] = Object.values(PHOTOS)
