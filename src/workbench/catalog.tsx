import * as kit from "../components";
import {
  Layers,
  Bell,
  Search,
  RectangleEllipsis,
  ChartNoAxesCombined,
  GalleryHorizontal,
  Grip,
  CalendarDays,
  CloudUpload,
  Table2,
  MessageSquareText,
} from "lucide-react";
import versions from "../../package.json";
import styles from "../components/kit.css?raw";

const files = import.meta.glob<string>("../components/*.tsx", {
  query: "?raw",
  import: "default",
  eager: true,
});
export const groups = ["全部", "反馈提示", "输入选择", "数据展示", "交互操作"];
import { presets } from "./effects";
import extra from "../effects/effects.css?raw";
import type { ComponentType } from "react";
const sources = import.meta.glob<string>("../effects/*.tsx", {
  query: "?raw",
  import: "default",
  eager: true,
});
const previews = import.meta.glob<
  Record<
    string,
    ComponentType<{ preset?: string; images?: string[]; initial?: string }>
  >
>("../effects/*.tsx", { eager: true });
const items = [
  ["Notice", "消息通知", "Sonner", 1, "sonner", Bell],
  ["Palette", "搜索命令面板", "cmdk", 4, "cmdk", Search],
  ["Passcode", "验证码输入", "Input OTP", 2, "input-otp", RectangleEllipsis],
  [
    "Counter",
    "数字动画",
    "Number Flow",
    3,
    "@number-flow/react",
    ChartNoAxesCombined,
  ],
  [
    "Carousel",
    "轮播图",
    "Embla Carousel",
    3,
    "embla-carousel-react",
    GalleryHorizontal,
  ],
  ["SortList", "拖拽排序", "dnd kit", 4, "@dnd-kit/react", Grip],
  [
    "Calendar",
    "日期选择器",
    "React DayPicker",
    2,
    "react-day-picker",
    CalendarDays,
  ],
  [
    "DropArea",
    "拖放文件上传",
    "React Dropzone",
    2,
    "react-dropzone",
    CloudUpload,
  ],
  [
    "DataTable",
    "数据表格",
    "TanStack Table",
    3,
    "@tanstack/react-table",
    Table2,
  ],
  [
    "Tooltip",
    "浮动提示",
    "Floating UI",
    1,
    "@floating-ui/react",
    MessageSquareText,
  ],
  ["Controls", "表单控件", "Radix UI", 2, "radix-ui", RectangleEllipsis],
  ["Panels", "导航布局", "Radix UI", 4, "radix-ui", Layers],
] as const;
type Family = keyof typeof presets;
export const libraries = Array.from(new Set(items.map((row) => row[2])));
const adapters: Partial<Record<Family, string>> = {
  Counter: "Vue 用 @number-flow/vue，Svelte 用 @number-flow/svelte。",
  Carousel: "Vue 用 embla-carousel-vue，Svelte 用 embla-carousel-svelte。",
  SortList: "新架构提供 @dnd-kit/vue 和 @dnd-kit/svelte。",
  DataTable: "Vue 用 @tanstack/vue-table，Svelte 用 @tanstack/svelte-table。",
  Tooltip: "Vue 用 @floating-ui/vue，其他框架可用 @floating-ui/dom 处理定位。",
};
const shadcnItems: Partial<Record<Family, string>> = {
  Notice: "sonner",
  Palette: "command",
  Passcode: "input-otp",
  Carousel: "carousel",
  Calendar: "calendar",
  DataTable: "table",
};

function cssFor(css: string, name: string) {
  const [base, ...sections] = css.split(/\/\* @component /);
  const section = sections.find((s) => s.startsWith(name + " "));
  if (!section) throw Error("Missing styles for " + name);
  return base + "/* @component " + section;
}
const radixNames: Record<string, string> = {
  volume: "slider",
  budget: "slider",
  switches: "switch",
  plan: "radio-group",
  tasks: "checkbox progress",
  meter: "progress",
  align: "toggle-group",
  style: "toggle-group",
  size: "toggle-group",
  favorite: "toggle",
  faq: "accordion",
  sections: "accordion",
  tabs: "tabs",
  billing: "tabs",
  details: "collapsible",
  bio: "collapsible",
  files: "scroll-area",
  colors: "radio-group",
  density: "toggle-group",
  view: "toggle-group",
};
const families = items.map(([family, category, lib, group, deps, Icon]) =>
  presets[family].split("\n").map((line) => {
    const [preset, title, hint, effect] = line.split("|");
    const basic = preset === "base";
    const key = basic ? family : family + "-" + preset;
    const path = "../effects/" + family + ".tsx";
    const code = basic
      ? files["../components/" + family + ".tsx"]
      : sources[path].replace(
          /preset\s*=\s*"[^"]+"/,
          'preset = "' + preset + '"',
        );
    const Demo = basic
      ? kit[family as keyof typeof kit]
      : previews[path][family];
    const adapter = adapters[family] ?? "此包仅支持 React。";
    const ui = shadcnItems[family] ?? radixNames[preset];
    const shadcn = ui ? "npx shadcn@latest add " + ui : "";
    const install =
      "npm install " +
      [
        deps,
        ...(code.includes("lucide-react") ? ["lucide-react" as const] : []),
      ]
        .map((p) => p + "@" + versions.dependencies[p])
        .join(" ");
    const css =
      (basic || family === "Calendar" ? cssFor(styles, family) : "") +
      (!basic ? cssFor(extra, family) : "");
    const version = versions.dependencies[deps];
    const business =
      family === "DropArea"
        ? "文件只在本地处理，未经确认不要发送到服务器。"
        : family === "Passcode"
          ? "使用虚构输入测试，不记录真实验证码。"
          : family === "Notice"
            ? "没有业务接口时用明确标注的本地模拟操作演示。"
            : "";
    const prompt = [
      "请在当前项目中实现「" + title + "」。" + effect + business,
      "沿用项目的字体、配色和圆角，兼容手机和桌面，支持键盘操作及减少动态效果偏好。",
      "先确认技术栈，优先复用成熟组件。React 项目优先用 " +
        deps +
        "。" +
        (ui
          ? "React 项目已用 shadcn/ui 时先复用现有组件，缺少时可执行 " +
            shadcn +
            "。"
          : "") +
        (adapters[family] ?? "其他框架请用对应的原生适配库。"),
      "写代码前查询 npm 最新稳定版，核对本地安装版本，阅读实际 .d.ts 声明。直接完成接入并验证上述交互。",
    ].join("\n");
    return {
      key,
      family,
      category,
      preset,
      title,
      lib,
      group,
      deps,
      hint,
      effect,
      Icon,
      code,
      install,
      css,
      Demo,
      adapter,
      shadcn,
      version,
      prompt,
    };
  }),
);
// Interleave families so the first screen samples different interactions.
export const catalog = Array.from(
  { length: Math.max(...families.map((f) => f.length)) },
  (_, i) => families.flatMap((f) => f.slice(i, i + 1)),
).flat();
export type Item = (typeof catalog)[number];
