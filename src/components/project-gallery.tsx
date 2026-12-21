"use client";

import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useRef, useState } from "react";

const photos = [
  { src: "/images/projects/deder/01.jpg", width: 591, height: 1280 },
  { src: "/images/projects/deder/02.jpg", width: 1280, height: 590 },
  { src: "/images/projects/deder/03.jpg", width: 1280, height: 591 },
  { src: "/images/projects/deder/04.jpg", width: 591, height: 1280 },
  { src: "/images/projects/deder/05.jpg", width: 1280, height: 591 },
  { src: "/images/projects/deder/06.jpg", width: 768, height: 1024 },
  { src: "/images/projects/deder/07.jpg", width: 768, height: 1024 },
  { src: "/images/projects/deder/08.jpg", width: 768, height: 1024 },
  { src: "/images/projects/deder/09.jpg", width: 768, height: 1024 },
  { src: "/images/projects/deder/10.jpg", width: 1280, height: 576 },
  { src: "/images/projects/deder/11.jpg", width: 1280, height: 576 },
];

export default function ProjectGallery() {
  const trackRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  function showPhoto(index: number) {
    const track = trackRef.current;
    if (!track) return;

    const nextIndex = Math.max(0, Math.min(photos.length - 1, index));
    track.scrollTo({ left: track.clientWidth * nextIndex, behavior: "smooth" });
    setActiveIndex(nextIndex);
  }

  function updateActivePhoto() {
    const track = trackRef.current;
    if (!track || track.clientWidth === 0) return;
    setActiveIndex(Math.round(track.scrollLeft / track.clientWidth));
  }

  return (
    <div className="project-gallery" aria-label="Deder project photo gallery">
      <div
        className="project-gallery-viewport"
        ref={trackRef}
        onScroll={updateActivePhoto}
        tabIndex={0}
        aria-label="Swipe or scroll through 11 project photos"
      >
        {photos.map((photo, index) => (
          <div
            className="project-gallery-slide"
            key={photo.src}
            role="group"
            aria-roledescription="slide"
            aria-label={`${index + 1} of ${photos.length}`}
          >
            <Image
              src={photo.src}
              alt={`Deder Town Water Supply Project site photo ${index + 1}`}
              width={photo.width}
              height={photo.height}
              sizes="(max-width: 900px) 100vw, 65vw"
            />
          </div>
        ))}
      </div>

      <div className="project-gallery-controls">
        <button
          type="button"
          aria-label="Previous project photo"
          onClick={() => showPhoto(activeIndex - 1)}
          disabled={activeIndex === 0}
        >
          <ChevronLeft size={20} />
        </button>
        <span aria-live="polite">Photo {activeIndex + 1} of {photos.length}</span>
        <button
          type="button"
          aria-label="Next project photo"
          onClick={() => showPhoto(activeIndex + 1)}
          disabled={activeIndex === photos.length - 1}
        >
          <ChevronRight size={20} />
        </button>
      </div>

      <div className="project-gallery-dots" aria-label="Choose a project photo">
        {photos.map((photo, index) => (
          <button
            type="button"
            key={photo.src}
            className={index === activeIndex ? "project-gallery-dot is-active" : "project-gallery-dot"}
            aria-label={`Show project photo ${index + 1}`}
            aria-current={index === activeIndex ? "true" : undefined}
            onClick={() => showPhoto(index)}
          />
        ))}
      </div>
    </div>
  );
}
