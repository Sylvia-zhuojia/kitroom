import { useState, useEffect } from "react";
import useEmblaCarousel from "embla-carousel-react";
import { ChevronLeft, ChevronRight } from "lucide-react";

export function Carousel({
  images = [
    "./landscapes/peaks.jpg",
    "./landscapes/lake.jpg",
    "./landscapes/dunes.jpg",
  ],
}: {
  images?: string[];
}) {
  const [ref, api] = useEmblaCarousel({ loop: true });
  const [index, set] = useState(0);
  useEffect(() => {
    if (!api) return;
    const sync = () => set(api.selectedScrollSnap());
    sync();
    api.on("select", sync);
    return () => {
      api.off("select", sync);
    };
  }, [api]);
  return (
    <div className="kr-carousel" role="region" aria-label="风景轮播">
      <div ref={ref}>
        <div className="kr-track">
          {images.map((src, i) => (
            <div key={src}>
              <img alt={"风景 " + (i + 1)} src={src} />
            </div>
          ))}
        </div>
      </div>
      <button aria-label="上一张" onClick={() => api?.scrollPrev()}>
        <ChevronLeft size={17} />
      </button>
      <button aria-label="下一张" onClick={() => api?.scrollNext()}>
        <ChevronRight size={17} />
      </button>
      <div>
        {images.map((src, i) => (
          <button
            key={src}
            aria-label={"第 " + (i + 1) + " 张"}
            aria-pressed={index === i}
            onClick={() => api?.scrollTo(i)}
          />
        ))}
      </div>
    </div>
  );
}
