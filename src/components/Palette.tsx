import { useState } from "react";
import { Command } from "cmdk";
import { Search, FilePlus2, FolderOpen, Settings, Check } from "lucide-react";

const actions = [
  { name: "新建文件", icon: FilePlus2, key: "N" },
  { name: "打开项目", icon: FolderOpen, key: "O" },
  { name: "偏好设置", icon: Settings, key: "," },
];
export function Palette({ onSelect }: { onSelect?: (name: string) => void }) {
  // cmdk scrolls the selected option into view on mount. Wait for user focus in the gallery.
  const [highlight, highlightItem] = useState("__idle__");
  const [search, query] = useState("");
  const [chosen, choose] = useState("");
  function run(name: string) {
    query("");
    choose(name);
    onSelect?.(name);
  }
  return (
    <Command
      value={highlight}
      onValueChange={highlightItem}
      onFocus={() => {
        if (highlight === "__idle__") highlightItem(actions[0].name || "");
      }}
      className="kr-palette"
      label="命令面板"
      loop
      onKeyDown={(e) => {
        if (e.key === "Escape") {
          query("");
          choose("");
        }
        const action = actions.find((a) => a.key === e.key.toUpperCase());
        if (action && (e.ctrlKey || e.metaKey)) {
          e.preventDefault();
          run(action.name);
        }
      }}
    >
      <div>
        <Search size={16} />
        <Command.Input
          value={search}
          onValueChange={(v) => {
            query(v);
            choose("");
          }}
          placeholder="搜索命令或输入…"
        />
        <kbd>ESC</kbd>
      </div>
      <Command.List>
        <Command.Empty>未找到命令</Command.Empty>
        {actions.map(({ name, key, icon: Icon }) => (
          <Command.Item key={name} value={name} onSelect={() => run(name)}>
            <Icon size={15} />
            {name}
            {chosen === name ? <Check size={15} /> : <span>⌘ {key}</span>}
          </Command.Item>
        ))}
      </Command.List>
    </Command>
  );
}
