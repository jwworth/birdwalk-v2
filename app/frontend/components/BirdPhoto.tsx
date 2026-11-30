import type { Photo } from '../api'
import PhotoAttribution from './PhotoAttribution'

type Props = {
  photo: Photo
  alt: string
  hideCredit?: boolean
}

export default function BirdPhoto({ photo, alt, hideCredit = false }: Props) {
  return (
    <figure className="bird-photo">
      <img src={photo.url} alt={alt} />
      <figcaption>
        {hideCredit ? (
          <details className="photo-credit">
            <summary>View photo credit (spoiler)</summary>
            <PhotoAttribution photo={photo} />
          </details>
        ) : (
          <PhotoAttribution photo={photo} />
        )}
      </figcaption>
    </figure>
  )
}
