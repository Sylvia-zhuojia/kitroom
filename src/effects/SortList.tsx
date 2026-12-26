import { useState } from "react";
import { DragDropProvider } from "@dnd-kit/react";
import { useSortable, isSortable } from "@dnd-kit/react/sortable";
import { GripVertical, X, Lock } from "lucide-react";

function Item({
  id,
  index,
  mode,
  remove,
  src,
  active,
  select,
}: {
  id: number;
  index: number;
  mode: string;
  remove: () => void;
  src: string;
  active: boolean;
  select: () => void;
}) {
  const { ref, handleRef } = useSortable({ id, index });
  const [done, check] = useState(id === 1);
  const name = ["设计稿", "文档", "原型"][id];
  const inline = ["grid", "photos", "tabs"].includes(mode);
  return (
    <div
      ref={ref}
      className="sortable-row"
      style={
        mode === "grid"
          ? { background: ["#ffffff", "#fffae3", "#eae8ff"][id % 3] }
          : undefined
      }
      data-active={active}
    >
      {inline ? (
        <button ref={handleRef} onClick={select}>
          {mode === "grid" ? (
            id + 1
          ) : mode === "tabs" ? (
            name
          ) : (
            <>
              <img src={src} alt={name} draggable={false} />
              {!index && <em>封面</em>}
            </>
          )}
        </button>
      ) : (
        <>
          {mode === "ranking" && <i>{index + 1}</i>}
          {mode === "checklist" && (
            <input
              type="checkbox"
              aria-label={"完成" + name}
              checked={done}
              onChange={(e) => check(e.target.checked)}
            />
          )}
          <span
            style={{
              textDecoration:
                mode === "checklist" && done ? "line-through" : "",
            }}
          >
            {mode === "lock" ? "方案 " + (id + 1) : name}
          </span>
          {mode === "ranking" && <small>{[95, 83, 78][id]} 分</small>}
          <button aria-label={"移动" + name} ref={handleRef}>
            <GripVertical size={16} />
          </button>
          {mode === "remove" && (
            <button aria-label={"移除" + name} onClick={remove}>
              <X size={15} />
            </button>
          )}
        </>
      )}
    </div>
  );
}
export function SortList({
  preset = "grid",
  images = [
    "./landscapes/peaks.jpg",
    "./landscapes/lake.jpg",
    "./landscapes/dunes.jpg",
  ],
}: {
  preset?: string;
  images?: string[];
}) {
  const [ids, set] = useState(
    preset === "grid" ? [0, 1, 2, 3, 4, 5, 6, 7, 8] : [0, 1, 2],
  );
  const [active, select] = useState(0);
  return (
    <div className="fx movable" data-view={preset}>
      {preset === "lock" && (
        <b>
          <Lock size={13} /> 默认方案
        </b>
      )}
      <div className="sortable-items">
        <DragDropProvider
          onDragEnd={({ operation: { source }, canceled }) => {
            if (
              canceled ||
              !isSortable(source) ||
              source.index === source.initialIndex
            )
              return;
            const next = ids.slice();
            next.splice(
              source.index,
              0,
              ...next.splice(source.initialIndex, 1),
            );
            set(next);
          }}
        >
          {ids.map((id, index) => (
            <Item
              key={id}
              id={id}
              index={index}
              mode={preset}
              src={images[id]}
              remove={() => set(ids.filter((x) => x !== id))}
              active={preset === "tabs" && active === id}
              select={() => select(id)}
            />
          ))}
        </DragDropProvider>
      </div>
      {preset === "tabs" && (
        <b>
          {["画板 · 12 个页面", "文档 · 8 个章节", "原型 · 3 条流程"][active]}
        </b>
      )}
      {preset === "remove" && (
        <button onClick={() => set([0, 1, 2])}>恢复全部</button>
      )}
    </div>
  );
}
