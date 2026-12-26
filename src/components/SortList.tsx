import { useState } from "react";
import { DragDropProvider } from "@dnd-kit/react";
import { isSortable, useSortable } from "@dnd-kit/react/sortable";
import { GripVertical, FileText, PanelsTopLeft, CodeXml } from "lucide-react";

const entries = [
  { label: "需求文档", Icon: FileText, color: "#527dff" },
  { label: "界面设计", Icon: PanelsTopLeft, color: "#8953ef" },
  { label: "前端开发", Icon: CodeXml, color: "#ee9344" },
];

function Row({
  id,
  index,
  raised,
}: {
  id: number;
  index: number;
  raised: boolean;
}) {
  const { ref, isDragging, handleRef } = useSortable({ id, index });
  const { label, Icon, color } = entries[id];
  return (
    <div ref={ref} style={{ zIndex: isDragging ? 3 : raised ? 1 : 0 }}>
      <button ref={handleRef} className={isDragging || raised ? "raised" : ""}>
        <GripVertical size={16} />
        <Icon size={16} color={color} />
        {label}
      </button>
    </div>
  );
}
export function SortList() {
  const [items, set] = useState([0, 1, 2]);
  const [active, setActive] = useState(false);
  return (
    <div className="kr-sort">
      <DragDropProvider
        onDragStart={() => setActive(true)}
        onDragEnd={({ operation, canceled }) => {
          setActive(false);
          const { source } = operation;
          if (
            canceled ||
            !isSortable(source) ||
            source.initialIndex === source.index
          )
            return;
          const next = items.slice();
          const [moved] = next.splice(source.initialIndex, 1);
          next.splice(source.index, 0, moved);
          set(next);
        }}
      >
        {items.map((id, index) => (
          <Row key={id} id={id} index={index} raised={index === 1 && !active} />
        ))}
      </DragDropProvider>
    </div>
  );
}
