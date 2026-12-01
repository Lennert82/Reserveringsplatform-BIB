// What this is: the photo credits at the end of the About page. Most open licences ask that a photo is
// named wherever it is used, with its photographer and its licence, so every photo on the site is listed
// here (src/content/photos.ts holds the list).
//
// What to change for your own site: nothing; add a photo to src/content/photos.ts and it is listed.
import { ALL_PHOTOS } from '@/content/photos'

export function PhotoCredits() {
  return (
    <section aria-labelledby="photo-credits" className="rich-text px-6 pb-6 sm:px-10 lg:px-14">
      <h2 id="photo-credits">Photo credits</h2>
      <p>The photos on this site come from Wikimedia Commons. Each one was resized from the original and is shared under its own licence:</p>
      <ul className="list-disc pl-6">
        {ALL_PHOTOS.map(({ credit }) => (
          <li key={credit.page}>
            <a href={credit.page}>{credit.title}</a> by {credit.photographer}, licence{' '}
            {credit.licenceUrl ? <a href={credit.licenceUrl}>{credit.licence}</a> : credit.licence}
          </li>
        ))}
      </ul>
    </section>
  )
}
