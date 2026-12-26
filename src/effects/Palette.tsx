import { useState } from "react";
import { Command } from "cmdk";
import {
  Search,
  Check,
  X,
  Star,
  Sun,
  Moon,
  Heart,
  Cloud,
  Home,
} from "lucide-react";
const sets = {
  pages: ["工作台 home /", "文档 docs /docs", "设置 settings /settings"],
  tags: ["设计", "前端", "研究", "运营"],
  people: ["小林 设计师", "小夏 工程师", "小雨 产品经理"],
  theme: ["浅色", "深色", "紫色"],
  recent: ["移动端规范", "原型设计", "组件文档"],
  actions: ["剪切", "粘贴", "复制链接", "邀请成员"],
  icons: [
    "星形 star",
    "太阳 sun",
    "月亮 moon",
    "爱心 heart",
    "云朵 cloud",
    "主页 home",
  ],
};
const icons = [Star, Sun, Moon, Heart, Cloud, Home];
export function Palette({
  preset = "pages",
  onSelect,
}: {
  preset?: keyof typeof sets;
  onSelect?: (name: string) => void;
}) {
  // cmdk scrolls the selected option into view on mount. Wait for user focus in the gallery.
  const [highlight, highlightItem] = useState("__idle__");
  const [query, set] = useState("");
  const [items, update] = useState(sets[preset]);
  const [picked, choose] = useState<string[]>([]);
  const selected = picked[0] || "";
  const Icon = icons[items.indexOf(selected)];
  function select(name: string) {
    if (preset === "recent") update([name, ...items.filter((x) => x !== name)]);
    choose(
      preset === "tags"
        ? picked.includes(name)
          ? picked.filter((x) => x !== name)
          : [...picked, name]
        : [name],
    );
    set("");
    onSelect?.(name);
  }
  const item = (name: string) => {
    const i = items.indexOf(name),
      Glyph = icons[i],
      [label, sub, path] = name.split(" ");
    return (
      <Command.Item key={name} value={name} onSelect={() => select(name)}>
        {preset === "icons" ? (
          <Glyph size={17} />
        ) : preset === "theme" ? (
          <i style={{ background: ["#ddd", "#343140", "#9064ed"][i] }} />
        ) : preset === "people" ? (
          <i>{label.slice(-1)}</i>
        ) : null}
        {label}
        {picked.includes(name) ? (
          <Check size={13} />
        ) : (
          <small>{path || sub}</small>
        )}
        {preset === "recent" && (
          <button
            aria-label={"移除" + name}
            onClick={(e) => {
              e.stopPropagation();
              update(items.filter((x) => x !== name));
              choose([]);
            }}
          >
            <X size={14} />
          </button>
        )}
      </Command.Item>
    );
  };
  return (
    <Command
      value={highlight}
      onValueChange={highlightItem}
      onFocus={() => {
        if (highlight === "__idle__") highlightItem(items[0] || "");
      }}
      className="fx command"
      data-view={preset}
      data-color={preset === "theme" ? selected : ""}
      loop
      label="搜索面板"
    >
      <div className="row">
        <Search size={15} />
        <Command.Input
          value={query}
          onValueChange={set}
          placeholder={
            preset === "recent"
              ? "最近访问"
              : preset === "icons"
                ? "搜索图标 / star"
                : "输入关键词…"
          }
        />
      </div>
      {picked.length > 0 && (
        <div className="row">
          {preset === "icons" && Icon && <Icon size={22} />}
          {preset === "people" ? "负责人" : "已选"}
          {picked.map((x) => (
            <em key={x}>
              {preset === "pages" ? x.split(" ").pop() : x.split(" ")[0]}
            </em>
          ))}
        </div>
      )}
      <Command.List>
        <Command.Empty>
          {items.length ? "未找到结果" : "暂无记录"}
        </Command.Empty>
        {preset === "actions"
          ? ["编辑", "分享"].map((g, i) => (
              <Command.Group key={g} heading={g}>
                {items.slice(i * 2, i * 2 + 2).map(item)}
              </Command.Group>
            ))
          : items.map(item)}
      </Command.List>
    </Command>
  );
}
