import { useRef, useState, type CSSProperties } from 'react';
import { ChevronLeft, ChevronRight, Maximize2, X } from 'lucide-react';
import type { ProjectDetails, ProjectPhoto } from '../content/site';

export type GalleryCrop = ProjectPhoto & {
  source: string;
  crop: { left: number; top: number; size: number };
};

type ProjectGalleryProps = {
  projectId: string;
  photos: ProjectDetails['photos'];
  previewCrops?: GalleryCrop[];
};

function cropStyle(photo: ProjectPhoto | GalleryCrop, thumbnail = false): CSSProperties | undefined {
  if (!('crop' in photo)) return undefined;
  const { left, top, size } = photo.crop;
  // A square thumbnail shows three quarters of the portrait's height.
  const inset = Math.min(top, .25);
  const topOffset = thumbnail ? (top + size / 8 - inset) / .75 : top;
  return {
    objectPosition: thumbnail ? `center ${inset * 400}%` : undefined,
    transformOrigin: 'top left',
    transform: `scale(${1 / size}) translate(${-left * 100}%, ${-topOffset * 100}%)`,
  };
}

export function ProjectGallery({ projectId, photos, previewCrops }: ProjectGalleryProps) {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [expanded, setExpanded] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  const thumbnails = useRef<HTMLUListElement>(null);
  const frames = previewCrops ? [...photos, ...previewCrops] : photos;
  const photo = frames[selectedIndex];
  const hasScrollableThumbnails = frames.length > 4;
  const photoDirectory = `${import.meta.env.BASE_URL}images/projects/${projectId}`;
  const photoUrl = `${photoDirectory}/${'source' in photo ? photo.source : photo.id}.webp`;

  function openPhoto() {
    dialog.current?.showModal();
    setExpanded(true);
  }

  function showAdjacentPhoto(index: number) {
    setSelectedIndex(index);
    const strip = thumbnails.current;
    const thumbnail = strip?.children[index];
    if (!strip || !thumbnail) return;

    const visibleArea = strip.getBoundingClientRect();
    const thumbnailArea = thumbnail.getBoundingClientRect();
    strip.scrollBy({
      left: Math.min(0, thumbnailArea.left - visibleArea.left) + Math.max(0, thumbnailArea.right - visibleArea.right),
      top: Math.min(0, thumbnailArea.top - visibleArea.top) + Math.max(0, thumbnailArea.bottom - visibleArea.bottom),
    });
  }

  return (
    <div className="project-gallery">
      <figure className="project-gallery__figure">
        <div className="project-gallery__stage">
          <img src={photoUrl} width={960} height={1280} alt={photo.alt} fetchPriority="high" style={cropStyle(photo)} />
          {hasScrollableThumbnails && (
            <>
              <button
                type="button"
                className="project-gallery__step project-gallery__step--previous"
                aria-label="Предыдущий кадр"
                disabled={selectedIndex === 0}
                onClick={() => showAdjacentPhoto(selectedIndex - 1)}
              >
                <ChevronLeft size={23} aria-hidden="true" />
              </button>
              <button
                type="button"
                className="project-gallery__step project-gallery__step--next"
                aria-label="Следующий кадр"
                disabled={selectedIndex === frames.length - 1}
                onClick={() => showAdjacentPhoto(selectedIndex + 1)}
              >
                <ChevronRight size={23} aria-hidden="true" />
              </button>
            </>
          )}
        </div>
        <figcaption className="project-gallery__caption">
          <span className="project-gallery__current" aria-live="polite">
            {photo.label}
            {hasScrollableThumbnails && <span className="project-gallery__count">{selectedIndex + 1} из {frames.length}</span>}
          </span>
          <button type="button" className="project-gallery__expand" onClick={openPhoto}>
            <Maximize2 size={16} aria-hidden="true" /> Увеличить фото
          </button>
        </figcaption>
      </figure>

      <div className={hasScrollableThumbnails ? 'project-gallery__rail project-gallery__rail--scrollable' : 'project-gallery__rail'}>
        <ul ref={thumbnails} className="project-gallery__angles" aria-label="Ракурсы фигурки">
          {frames.map((angle, index) => (
            <li key={angle.id}>
              <button type="button" aria-pressed={index === selectedIndex} onClick={() => setSelectedIndex(index)}>
                <span className="project-gallery__thumbnail">
                  <img
                    src={`${photoDirectory}/${'source' in angle ? angle.source : angle.id}-thumb.webp`}
                    width={144}
                    height={192}
                    alt=""
                    loading={index >= 4 ? 'lazy' : undefined}
                    decoding="async"
                    style={cropStyle(angle, true)}
                  />
                </span>
                <span className="project-gallery__angle-label">{angle.label}</span>
              </button>
            </li>
          ))}
        </ul>
      </div>

      <dialog ref={dialog} className="project-gallery__dialog" aria-label={photo.alt} onClose={() => setExpanded(false)}>
        <form method="dialog">
          <button type="submit" className="project-gallery__close" aria-label="Закрыть фото">
            <X size={21} aria-hidden="true" />
          </button>
        </form>
        {expanded && (
          <div className="project-gallery__expanded">
            <img src={photoUrl} width={960} height={1280} alt={photo.alt} style={cropStyle(photo)} />
          </div>
        )}
      </dialog>
    </div>
  );
}
