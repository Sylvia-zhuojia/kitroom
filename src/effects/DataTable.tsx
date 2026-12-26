import { useState } from "react";
import {
  useTable,
  tableFeatures,
  type ColumnDef,
  rowSelectionFeature,
  columnVisibilityFeature,
} from "@tanstack/react-table";
import { ChevronRight } from "lucide-react";
const entries = [
  "设计系统",
  "产品文档",
  "交互原型",
  "品牌设计",
  "视觉探索",
  "需求文档",
].map((name, i) => ({
  name,
  state: ["进行中", "已完成", "待开始"][i % 3],
  percent: [72, 100, 0, 36, 100, 0][i],
}));
const features = tableFeatures({
  rowSelectionFeature,
  columnVisibilityFeature,
});
const cols: ColumnDef<typeof features, (typeof entries)[number]>[] = [
  { accessorKey: "name", header: "项目" },
  { accessorKey: "state", header: "状态" },
  { accessorKey: "percent", header: "进度" },
];
export function DataTable({ preset = "search" }: { preset?: string }) {
  const [data, set] = useState(entries);
  const [filter, search] = useState("");
  const [page, jump] = useState(0);
  const [expanded, expand] = useState("");
  const select = preset === "select",
    detail = preset === "expand";
  const rows = data.filter((r) =>
    preset === "filter"
      ? r.state.includes(filter)
      : r.name.includes(filter.trim()),
  );
  const table = useTable({
    features,
    columns: cols,
    data: rows.slice(page * 3, page * 3 + 3),
    getRowId: (r) => r.name,
  });
  return (
    <div className="fx dataset">
      {preset === "search" && (
        <input
          type="search"
          aria-label="搜索项目名"
          placeholder="搜索项目名…"
          value={filter}
          onChange={(e) => search(e.target.value)}
        />
      )}
      {preset === "filter" && (
        <div className="segments">
          {["", "进行中", "已完成", "待开始"].map((s) => (
            <button
              key={s}
              aria-pressed={filter === s}
              onClick={() => search(s)}
            >
              {s || "全部"}
            </button>
          ))}
        </div>
      )}
      {preset === "columns" && (
        <div className="row">
          {["state", "percent"].map((s, i) => (
            <label key={s}>
              <input
                type="checkbox"
                checked={table.getColumn(s)?.getIsVisible()}
                onChange={() => table.getColumn(s)?.toggleVisibility()}
              />
              显示{["状态", "进度"][i]}
            </label>
          ))}
        </div>
      )}
      <table>
        <thead>
          <tr>
            {select && (
              <th>
                <input
                  type="checkbox"
                  aria-label="全选"
                  checked={table.getIsAllRowsSelected()}
                  onChange={() => table.toggleAllRowsSelected()}
                />
              </th>
            )}
            {table.getHeaderGroups()[0].headers.map((h) => (
              <th key={h.id}>
                <table.FlexRender header={h} />
              </th>
            ))}
          </tr>
        </thead>
        {table.getRowModel().rows.map((r) => (
          <tbody key={r.id}>
            <tr data-selected={r.getIsSelected()}>
              {select && (
                <td>
                  <input
                    type="checkbox"
                    aria-label={"选择" + r.id}
                    checked={r.getIsSelected()}
                    onChange={() => r.toggleSelected()}
                  />
                </td>
              )}
              {r.getVisibleCells().map((c) => (
                <td key={c.id}>
                  {c.column.id === "name" && detail ? (
                    <button
                      aria-expanded={expanded === r.id}
                      onClick={() => expand(expanded === r.id ? "" : r.id)}
                    >
                      <ChevronRight size={13} />
                      {r.id}
                    </button>
                  ) : c.column.id === "percent" ? (
                    preset === "edit" ? (
                      <input
                        type="number"
                        aria-label={r.id + "进度"}
                        min={0}
                        max={100}
                        defaultValue={r.original.percent}
                        onKeyDown={(e) => {
                          if (e.key === "Escape")
                            e.currentTarget.value = String(r.original.percent);
                          if (["Enter", "Escape"].includes(e.key))
                            e.currentTarget.blur();
                        }}
                        onBlur={(e) => {
                          const percent = Math.max(
                            0,
                            Math.min(100, Math.round(+e.target.value)),
                          );
                          e.target.value = String(percent);
                          set(
                            data.map((x) =>
                              x.name === r.id
                                ? {
                                    ...x,
                                    percent,
                                    state:
                                      percent === 100
                                        ? "已完成"
                                        : percent
                                          ? "进行中"
                                          : "待开始",
                                  }
                                : x,
                            ),
                          );
                        }}
                      />
                    ) : (
                      r.original.percent + "%"
                    )
                  ) : (
                    String(c.getValue())
                  )}
                </td>
              ))}
            </tr>
            {expanded === r.id && (
              <tr>
                <td colSpan={3}>
                  剩余 {100 - r.original.percent}% · {r.original.name} 小组
                </td>
              </tr>
            )}
          </tbody>
        ))}
      </table>
      {!rows.length && <small>暂无匹配项目</small>}
      {select && (
        <small>
          已选{" "}
          {table.getRowModel().rows.filter((r) => r.getIsSelected()).length} 项
        </small>
      )}
      {preset === "page" && (
        <div className="row">
          <button onClick={() => jump(0)} disabled={!page}>
            上页
          </button>
          {page + 1} / 2
          <button disabled={!!page} onClick={() => jump(1)}>
            下页
          </button>
        </div>
      )}
    </div>
  );
}
