import { StrictMode, useState, useEffect, useRef, type ReactNode } from "react";
import { createRoot } from "react-dom/client";
import {
  Heart,
  Sparkle,
  FileDown,
  Sparkles,
  ChevronDown,
  ArrowUp,
  BookOpen,
  Layers,
  Star,
  Moon,
  Sun,
  Download,
  Search,
  X,
  LayoutGrid,
  List,
  CodeXml,
  Maximize2,
  Play,
  Pause,
  Copy,
  Check,
  RotateCcw,
  ArrowUpRight,
  Terminal,
  ChevronRight,
} from "lucide-react";
import { toast, Toaster } from "sonner";
import { catalog, groups, libraries, type Item } from "./workbench/catalog";
import "./components/kit.css";
import "./effects/effects.css";
import "./workbench/ui.css";

const assets: Record<string, string> = JSON.parse(
  document.getElementById("embedded")?.textContent || "{}",
);
const asset = (path: string) => assets[path] ?? "./" + path;
const images = ["peaks", "lake", "dunes"].map((name) =>
  asset("landscapes/" + name + ".jpg"),
);
const notices = assets.notices
  ? URL.createObjectURL(
      new Blob([assets.notices], { type: "text/plain;charset=utf-8" }),
    )
  : asset("THIRD_PARTY_NOTICES.txt");

function useSaved<T>(key: string, initial: T) {
  const [value, set] = useState<T>(() => {
    try {
      return JSON.parse(localStorage.getItem("kr:" + key) ?? "null") ?? initial;
    } catch {
      return initial;
    }
  });
  useEffect(() => {
    try {
      localStorage.setItem("kr:" + key, JSON.stringify(value));
    } catch {
      /* Browsers can disable storage. */
    }
  }, [key, value]);
  return [value, set] as const;
}

function Preview({ item }: { item: Item }) {
  const { family, Demo, preset } = item;
  return (
    <div className={"canvas " + family}>
      <Demo
        {...(preset === "base" ? {} : { preset })}
        {...(family === "Passcode" && preset === "base"
          ? { initial: "428" }
          : {})}
        {...(family === "Carousel" || family === "SortList" ? { images } : {})}
      />
    </div>
  );
}
function Clip({
  item,
  autoplay,
  suspended,
  open,
  list,
}: {
  item: Item;
  autoplay: boolean;
  suspended: boolean;
  open: () => void;
  list: boolean;
}) {
  const box = useRef<HTMLDivElement>(null);
  const player = useRef<HTMLVideoElement>(null);
  const [near, setNear] = useState(false);
  const [visible, setVisible] = useState(false);
  const [playing, setPlaying] = useState(autoplay);
  const [failed, setFailed] = useState(false);
  const path = "clips/" + item.key;
  const active = visible && !suspended && playing;
  useEffect(() => setPlaying(autoplay), [autoplay]);
  useEffect(() => {
    // Only keep a decoder near the viewport. Prefetch the still before scrolling in.
    const nearby = new IntersectionObserver(
      ([entry]) => setNear(entry.isIntersecting),
      { rootMargin: "400px 0px" },
    );
    const onscreen = new IntersectionObserver(([entry]) =>
      setVisible(entry.isIntersecting),
    );
    nearby.observe(box.current!);
    onscreen.observe(box.current!);
    return () => {
      nearby.disconnect();
      onscreen.disconnect();
    };
  }, []);
  useEffect(() => {
    const video = player.current;
    if (!video || !active) return;
    let current = true;
    video.play().catch((error) => {
      if (current && error.name !== "AbortError") setPlaying(false);
    });
    return () => {
      current = false;
      video.pause();
    };
  }, [active, near, failed]);
  return (
    <div ref={box} className={"demo " + item.family}>
      <button className="watch" onClick={open} aria-label={"试用" + item.title}>
        {near &&
          (failed ? (
            <img alt="" src={asset(path + ".webp")} />
          ) : (
            <video
              ref={player}
              aria-hidden="true"
              poster={asset(path + ".webp")}
              src={asset(path + ".mp4")}
              muted
              loop
              playsInline
              autoPlay={active}
              preload="none"
              onError={() => setFailed(true)}
            />
          ))}
        {!list && (
          <span className="expand">
            <Maximize2 /> 试用
          </span>
        )}
      </button>
      {!failed && (
        <button
          className="clip-toggle icon"
          data-paused={!playing}
          aria-label={(playing ? "暂停视频 · " : "播放视频 · ") + item.title}
          onClick={() => setPlaying(!playing)}
        >
          {playing ? <Pause /> : <Play />}
        </button>
      )}
    </div>
  );
}

function Modal({
  title,
  close,
  children,
}: {
  title: string;
  close: () => void;
  children: ReactNode;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const modal = ref.current!;
    modal.showModal();
    return () => modal.close();
  }, []);
  return (
    <dialog
      ref={ref}
      aria-label={title}
      onCancel={close}
      onClick={(e) => {
        if (e.target === e.currentTarget) close();
      }}
    >
      <div className="modal">
        <header>
          <h2>{title}</h2>
          <button aria-label="关闭窗口" className="icon" onClick={close}>
            <X />
          </button>
        </header>
        {children}
      </div>
    </dialog>
  );
}

function CopyButton({
  value,
  label = "复制",
  name = "",
}: {
  value: string;
  label?: string;
  name?: string;
}) {
  const [copied, set] = useState(false);
  useEffect(() => set(false), [value]);
  const manual = useRef<HTMLDialogElement>(null);
  const prompt = !!name;
  useEffect(() => {
    if (copied) {
      const id = setTimeout(() => set(false), 1800);
      return () => clearTimeout(id);
    }
  }, [copied]);
  async function copy() {
    try {
      await navigator.clipboard.writeText(value);
    } catch {
      const field = document.createElement("textarea");
      field.value = value;
      field.style.cssText = "position:fixed;left:-9999px;top:0";
      const last = document.activeElement;
      (document.querySelector("dialog[open]") ?? document.body).append(field);
      field.select();
      let ok = false;
      try {
        ok = document.execCommand("copy");
      } catch {
        ok = false;
      }
      field.remove();
      if (last instanceof HTMLElement) last.focus({ preventScroll: true });
      if (!ok) {
        manual.current?.showModal();
        manual.current?.querySelector("textarea")?.select();
        return;
      }
    }
    set(true);
  }
  return (
    <>
      <button
        disabled={!value.trim()}
        className={"action" + (prompt ? " prompt-copy" : "")}
        aria-label={prompt ? "复制提示词 · " + name : label}
        data-copied={copied}
        onClick={copy}
      >
        {copied ? <Check /> : prompt ? <Sparkles /> : <Copy />}
        <span aria-live="polite">
          {copied ? "已复制" : prompt ? "复制提示词" : label}
        </span>
      </button>
      <dialog ref={manual} className="manual">
        <form method="dialog" className="modal">
          <p>浏览器未允许自动复制，请手动复制下方内容。</p>
          <textarea readOnly value={value} />
          <button className="action">关闭</button>
        </form>
      </dialog>
    </>
  );
}
function Detail({
  item,
  initial,
  close,
}: {
  item: Item;
  initial: string;
  close: () => void;
}) {
  const [text, edit] = useState(item.prompt);
  const [tab, select] = useState(initial);
  const [revision, restart] = useState(0);
  const source = tab === "TSX" ? item.code : item.css;
  return (
    <Modal close={close} title={item.title + " · " + item.lib}>
      <div className="tabs" role="group" aria-label="组件详情">
        {["预览", "TSX", "CSS", "接入"].map((t) => (
          <button key={t} aria-pressed={tab === t} onClick={() => select(t)}>
            {t}
          </button>
        ))}
        {tab === "接入" ? null : tab === "预览" ? (
          <button className="action" onClick={() => restart(revision + 1)}>
            <RotateCcw />
            重置
          </button>
        ) : (
          <CopyButton key={tab} label="复制代码" value={source} />
        )}
      </div>
      {tab === "接入" ? (
        <div className="guide">
          <h3>
            React · {item.deps} {item.version}
          </h3>
          <p>工作台示例使用 React 19 和 TypeScript。{item.adapter}</p>
          {item.shadcn && (
            <>
              <h3>已使用 shadcn/ui</h3>
              <p>优先复用项目已有组件。缺少时，在项目根目录运行以下命令。</p>
              <div className="install">
                <code>{item.shadcn}</code>
                <CopyButton value={item.shadcn} />
              </div>
              {item.family === "DataTable" && (
                <p>
                  CLI 添加的是基础 Table。完整 Data Table 还需要下方的 TanStack
                  Table 依赖、列定义和排序逻辑。
                </p>
              )}
            </>
          )}
          <h3>直接使用工作台示例</h3>
          <p>
            复制下方命令安装依赖，再保存 TSX 和 CSS。接入前请核对 npm
            最新版本和项目已安装的类型声明。
          </p>
        </div>
      ) : tab === "预览" ? (
        <>
          <Preview key={revision} item={item} />
          <p className="hint">{item.hint}</p>
          <div className="prompt-label">
            <b>
              <Sparkles size={16} /> AI 提示词
            </b>
            {text !== item.prompt && (
              <button onClick={() => edit(item.prompt)}>恢复原文</button>
            )}
            <CopyButton value={text} name={item.title} />
          </div>
          <textarea
            aria-label="编辑 AI 提示词"
            spellCheck={false}
            value={text}
            onChange={(e) => edit(e.target.value)}
          />
        </>
      ) : (
        <>
          <pre tabIndex={0}>
            <code>{source}</code>
          </pre>
          <p>
            保存为 {tab === "TSX" ? item.family + ".tsx" : "kit.css"}
            ，在入口导入 kit.css。
            {item.family === "Carousel" || item.preset === "photos"
              ? "通过 images 传入图片地址。"
              : ""}
          </p>
        </>
      )}
      {tab !== "预览" && (
        <div className="install">
          <Terminal size={17} />
          <code>{item.install}</code>
          <CopyButton value={item.install} />
        </div>
      )}
    </Modal>
  );
}

function Guide({ close }: { close: () => void }) {
  return (
    <Modal title="使用指南" close={close}>
      <div className="guide">
        <h3>把效果交给 AI</h3>
        <p>
          点击卡片上的「复制提示词」，粘贴给 Codex
          等编程助手。点击效果名称或预览背景可以先编辑提示词，补充你的业务场景。编辑仅保留到关闭详情，复制不会发送任何数据。顶部导出按钮会把当前筛选结果中的原始提示词保存成
          Markdown 文件。
        </p>
        <h3>试用组件</h3>
        <p>
          卡片静音循环播放操作演示。点击视频或名称即可试用真实组件。用「暂停全部」统一暂停，或点视频左上角单独控制。系统开启减少动态效果时默认暂停。按
          ⌘ K 或 Ctrl K 搜索组件，点击星标收藏到当前浏览器。
        </p>
        <h3>选择框架</h3>
        <p>
          本工作台使用 React 19。Sonner、cmdk、input-otp、react-day-picker 和
          react-dropzone 这五个包仅适用于
          React。其他框架的适配包可在各组件的「接入」页查看。
        </p>
        <h3>已有 shadcn/ui 的项目</h3>
        <p>
          在「接入」页复制对应 CLI 命令，按需添加
          Command、Sonner、Calendar、Carousel 和 Input OTP。Data Table 先添加
          Table，再接入 TanStack Table。
        </p>
        <h3>在 React 项目中使用</h3>
        <p>
          点击代码图标，复制下方的安装命令并在项目中运行。分别保存 TSX 和 CSS
          文件，在入口引入样式。以数字动画为例，两个文件放在同一目录。
        </p>
        <pre>{`import './kit.css'
import { Counter } from './Counter'

export default function App() {
  return <Counter />
}`}</pre>
        <h3>启动完整工作台</h3>
        <p>
          下载源码并解压，在项目目录中使用 Node.js 22.12
          或更高版本运行以下命令。
        </p>
        <div className="install">
          <code>npm ci && npm run dev</code>
          <CopyButton value="npm ci && npm run dev" />
        </div>
        <p>
          工作台代码使用 MIT
          许可。兔不乖的角色形象、头像和插画不在代码许可范围内。第三方库和图片按各自许可使用。
        </p>
        <a href={notices} target="_blank" rel="noreferrer">
          第三方许可声明 <ArrowUpRight size={15} />
        </a>
      </div>
    </Modal>
  );
}

function exportPrompts(items: Item[]) {
  const markdown = [
    "# 兔不乖的组件工作台 · " + items.length + " 个交互效果",
    ...items.map(
      ({ title, lib, prompt }) => "## " + title + " · " + lib + "\n\n" + prompt,
    ),
  ].join("\n\n");
  const url = URL.createObjectURL(
    new Blob([markdown], { type: "text/markdown;charset=utf-8" }),
  );
  const a = document.createElement("a");
  a.download = "兔不乖的组件工作台-提示词-" + items.length + ".md";
  a.href = url;
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 30000);
}

function App() {
  const [autoplay, setAutoplay] = useState(
    () => !window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  );
  const [hidden, setHidden] = useState(document.hidden);
  useEffect(() => {
    const update = () => setHidden(document.hidden);
    document.addEventListener("visibilitychange", update);
    return () => document.removeEventListener("visibilitychange", update);
  }, []);
  const [dark, setDark] = useSaved("dark", false);
  const [list, setList] = useSaved("list", false);
  const [stars, save] = useSaved<string[]>("stars", []);
  const [favorites, showStars] = useState(false);
  const [library, filter] = useState("");
  const [scrolled, mark] = useState(false);
  useEffect(() => {
    const onScroll = () => mark(window.scrollY > 700);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  const [group, setGroup] = useState(0);
  const [query, search] = useState("");
  const [detail, setDetail] = useState<{ item: Item; initial: string }>();
  const [guide, setGuide] = useState(false);
  const input = useRef<HTMLInputElement>(null);
  function view(onlyStars: boolean) {
    showStars(onlyStars);
    setGroup(0);
    filter("");
    search("");
    window.scrollTo({ top: 0 });
  }
  useEffect(() => {
    const handle = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        if (!document.querySelector("dialog[open]")) input.current?.select();
      }
    };
    window.addEventListener("keydown", handle);
    return () => window.removeEventListener("keydown", handle);
  }, []);
  const visible = catalog.filter(
    (item) =>
      (!library || item.lib === library) &&
      (!group || item.group === group) &&
      (!favorites || stars.includes(item.key)) &&
      [
        item.title,
        item.lib,
        item.deps,
        item.key,
        item.hint,
        item.category,
        item.effect,
        groups[item.group],
        item.family === "Notice" ? "toast 通知" : "",
      ]
        .join(" ")
        .toLowerCase()
        .includes(query.trim().toLowerCase()),
  );
  const Theme = dark ? Sun : Moon;
  return (
    <div className={"workspace" + (dark ? " dark" : "")}>
      <Toaster theme={dark ? "dark" : "light"} position="bottom-center" />
      <div className="top">
        <div className="shell">
          <button
            aria-label="兔不乖的组件工作台"
            className="brand"
            onClick={() => view(false)}
          >
            <img
              src={asset("rabbit-profile-avatar.webp")}
              width={49}
              height={49}
              alt=""
            />
            兔不乖
          </button>
          <nav aria-label="主导航">
            <button aria-pressed={!favorites} onClick={() => view(false)}>
              <Layers />
              组件库
            </button>
            <button aria-pressed={favorites} onClick={() => view(true)}>
              <Star />
              我的收藏{stars.length > 0 && <small>{stars.length}</small>}
            </button>
            <button onClick={() => setGuide(true)}>
              <BookOpen />
              使用指南
            </button>
          </nav>
          <button
            className="icon theme"
            aria-label={dark ? "切换浅色模式" : "切换深色模式"}
            onClick={() => setDark(!dark)}
          >
            <Theme />
          </button>
          <button
            className="export"
            disabled={!visible.length}
            onClick={() => exportPrompts(visible)}
            title={"导出当前 " + visible.length + " 条提示词"}
            aria-label="导出当前提示词"
          >
            <FileDown size={17} />
            <span>导出提示词</span>
          </button>
          <a
            className="download"
            download="kitroom.zip"
            href={asset("kitroom.zip")}
          >
            <Download />
            下载源码
          </a>
        </div>
      </div>
      <main className="shell">
        <section className="heading">
          <div className="rabbit-scene">
            <span className="keycap" aria-hidden="true">
              <CodeXml />
            </span>
            <span className="keycap" aria-hidden="true">
              <Heart />
            </span>
            <Sparkle aria-hidden="true" />
            <Sparkle aria-hidden="true" />
            <img
              className="mascot"
              src={asset("rabbit-profile.webp")}
              alt="兔不乖面朝左侧蹲坐，长耳向后舒展，露出粉色小翅膀和爱心尾巴"
              width={640}
              height={760}
              fetchPriority="high"
            />
          </div>
          <h1>
            {favorites ? (
              "我的收藏"
            ) : (
              <>
                <em>兔不乖</em>的组件工作台
              </>
            )}
          </h1>
          <p>
            {favorites ? (
              "收藏的效果保存在当前浏览器，随时回来试用。"
            ) : (
              <>
                {libraries.length} 个开源库，{catalog.length} 种效果。
                <span>点开试用，复制提示词给 AI。</span>
              </>
            )}
          </p>
          <label className="search">
            <Search size={18} />
            <input
              ref={input}
              type="text"
              placeholder="搜组件、效果或库名，比如「数字动画」"
              aria-label="搜索组件"
              value={query}
              onChange={(e) => search(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Escape") {
                  search("");
                  e.currentTarget.blur();
                }
              }}
            />
            {query ? (
              <button aria-label="清空搜索" onClick={() => search("")}>
                <X size={16} />
              </button>
            ) : (
              <kbd>
                {/Mac|iPhone|iPad/.test(navigator.platform) ? "⌘" : "Ctrl"} K
              </kbd>
            )}
          </label>
        </section>
        <section className="bar">
          <div className="filters" role="group" aria-label="按效果分类">
            {groups.map((name, i) => (
              <button
                key={name}
                aria-pressed={group === i}
                onClick={() => setGroup(i)}
              >
                {name}
                {i === group && (
                  <small aria-live="polite">{visible.length}</small>
                )}
              </button>
            ))}
          </div>
          <label className="lib-select">
            <select
              aria-label="按组件库筛选"
              value={library}
              onChange={(e) => {
                filter(e.target.value);
                setGroup(0);
              }}
            >
              <option value="">全部组件库</option>
              {libraries.map((lib) => (
                <option key={lib} value={lib}>
                  {lib}
                </option>
              ))}
            </select>
            <ChevronDown size={15} />
          </label>
          <button
            className="playback action"
            onClick={() => setAutoplay(!autoplay)}
            aria-label={autoplay ? "暂停全部视频" : "播放全部视频"}
            title={autoplay ? "暂停全部视频" : "播放全部视频"}
          >
            {autoplay ? <Pause /> : <Play />}
            <span>{autoplay ? "暂停全部" : "播放全部"}</span>
          </button>
          <div className="switch">
            <button
              aria-label="网格视图"
              aria-pressed={!list}
              onClick={() => setList(false)}
            >
              <LayoutGrid />
            </button>
            <button
              aria-label="列表视图"
              aria-pressed={list}
              onClick={() => setList(true)}
            >
              <List />
            </button>
          </div>
        </section>
        <div className={list ? "list" : "grid"}>
          {visible.map((item) => {
            const { key, title, lib } = item;
            const starred = stars.includes(key);
            function toggle() {
              save(starred ? stars.filter((k) => k !== key) : [...stars, key]);
              toast(starred ? "已取消收藏" : "已添加到我的收藏", {
                id: "favorite",
                duration: 1400,
              });
            }
            const open = () => setDetail({ item, initial: "预览" });
            return (
              <article key={key}>
                <Clip
                  item={item}
                  list={list}
                  open={open}
                  autoplay={autoplay}
                  suspended={hidden || !!detail || guide}
                />
                <div className="meta">
                  <button className="title" onClick={open}>
                    <strong>{title}</strong>
                    <span>{lib}</span>
                  </button>
                  {list && (
                    <span className="category">{groups[item.group]}</span>
                  )}
                  <button
                    className="icon star"
                    title={starred ? "取消收藏" : "收藏"}
                    aria-label={(starred ? "取消收藏" : "收藏") + title}
                    aria-pressed={starred}
                    onClick={toggle}
                  >
                    <Star />
                  </button>
                  <button
                    aria-label={title + "代码"}
                    className="icon source"
                    title="查看代码"
                    onClick={() => setDetail({ item, initial: "TSX" })}
                  >
                    <CodeXml />
                  </button>
                  <CopyButton name={title} value={item.prompt} />
                  {list && (
                    <button
                      aria-label={"查看" + title}
                      className="icon"
                      onClick={open}
                    >
                      <ChevronRight />
                    </button>
                  )}
                </div>
              </article>
            );
          })}
        </div>
        {!visible.length && (
          <div className="empty">
            {favorites && !stars.length ? <Star /> : <Search />}
            <h2>
              {favorites && !stars.length
                ? "还没有收藏组件"
                : "没有找到匹配的组件"}
            </h2>
            <button className="action" onClick={() => view(false)}>
              查看全部组件
            </button>
          </div>
        )}
        <footer>
          <span>
            兔不乖的组件工作台 · {catalog.length} 个效果 · {libraries.length}{" "}
            个组件库
          </span>
          <a href={notices} target="_blank" rel="noreferrer">
            开源许可 <ArrowUpRight size={14} />
          </a>
        </footer>
      </main>
      {detail && <Detail {...detail} close={() => setDetail(undefined)} />}
      {scrolled && (
        <button
          className="back-top icon"
          aria-label="返回顶部"
          onClick={() => window.scrollTo({ top: 0 })}
        >
          <ArrowUp />
        </button>
      )}
      {guide && <Guide close={() => setGuide(false)} />}
    </div>
  );
}
createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
