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
