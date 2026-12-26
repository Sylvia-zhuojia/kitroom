import { useEffect, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
const labels = ["暮色山巅", "湖畔小屋", "沙丘漫步"];
export function Carousel({
  preset = "thumbs",
  images = [
    "./landscapes/peaks.jpg",
    "./landscapes/lake.jpg",
    "./landscapes/dunes.jpg",
  ],
}: {
  preset?: string;
  images?: string[];
}) {
  const film = preset === "film",
    story = preset === "story",
    vertical = preset === "vertical",
    quote = preset === "quote";
  const [ref, api] = useEmblaCarousel({
    loop: !film && !story,
    axis: vertical ? "y" : "x",
    dragFree: film,
  });
  const [i, set] = useState(0);
  const [playing, play] = useState(false);
  const [pos, move] = useState(0);
  const slides = film ? [...images, ...images] : images;
  useEffect(() => {
    if (!api) return;
    const sync = () => set(api.selectedScrollSnap());
    const track = () => move(Math.min(1, Math.max(0, api.scrollProgress())));
    const stop = () => play(false);
    const timer = playing
      ? setInterval(() => api.scrollNext(), 3000)
      : undefined;
    api.on("select", sync).on("pointerDown", stop);
    if (film) api.on("scroll", track);
    return () => {
      clearInterval(timer);
      api.off("select", sync).off("pointerDown", stop).off("scroll", track);
    };
  }, [api, playing, film]);
  return (
    <div className="fx slides" data-view={preset}>
      <div ref={ref}>
        <div>
          {slides.map((src, n) => (
            <div className="slide" key={n}>
              {story ? (
                <>
                  <b>0{n + 1}</b>
                  <strong>{["创建项目", "选择组件", "分享成果"][n]}</strong>
                  <span>
                    {
                      [
                        "输入项目名称并选择模板",
                        "按功能挑选交互示例",
                        "复制提示词给你的 AI",
                      ][n]
                    }
                  </span>
                </>
              ) : quote ? (
                <>
                  <strong>
                    “
                    {
                      [
                        "找组件的时间少了一半。",
                        "键盘就能完成整个流程。",
                        "终于能直接预览动效了。",
                      ][n]
                    }
                    ”
                  </strong>
                  <span>
                    <i>{["林", "雨", "夏"][n]}</i>
                    {["小林 · 设计师", "小雨 · 产品经理", "小夏 · 工程师"][n]}
                  </span>
                </>
              ) : (
                <>
                  <img draggable={false} src={src} alt={labels[n % 3]} />
                  {["auto", "caption"].includes(preset) && (
                    <b>
                      0{n + 1}　{labels[n]}
                    </b>
                  )}
                </>
              )}
            </div>
          ))}
        </div>
      </div>
      {film ? (
        <progress value={pos} max="1" />
      ) : story ? (
        <div className="row">
          <button disabled={!i} onClick={() => api?.scrollPrev()}>
            上一步
          </button>
          <button
            className="primary"
            onClick={() => (i === 2 ? api?.scrollTo(0) : api?.scrollNext())}
          >
            {i === 2 ? "重新开始" : "下一步"}
          </button>
        </div>
      ) : preset === "thumbs" || quote ? (
        <div className="thumbs">
          {images.map((src, n) => (
            <button
              key={n}
              aria-label={"跳到第" + (n + 1) + "张"}
              aria-pressed={i === n}
              onClick={() => api?.scrollTo(n)}
            >
              {!quote && <img src={src} alt="" />}
            </button>
          ))}
        </div>
      ) : (
        <div className="arrows">
          <button aria-label="上一张" onClick={() => api?.scrollPrev()}>
            <ChevronLeft size={18} />
          </button>
          {preset === "auto" && (
            <button
              aria-label={playing ? "暂停" : "播放"}
              onClick={() => play(!playing)}
            >
              {playing ? <Pause size={16} /> : <Play size={16} />}
            </button>
          )}
          <button aria-label="下一张" onClick={() => api?.scrollNext()}>
            <ChevronRight size={18} />
          </button>
        </div>
      )}
    </div>
  );
}
