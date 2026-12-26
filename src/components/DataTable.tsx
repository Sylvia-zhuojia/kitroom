import {
  useTable,
  tableFeatures,
  type ColumnDef,
  rowSortingFeature,
  createSortedRowModel,
  sortFn_basic,
} from "@tanstack/react-table";
import { ArrowUpDown, ArrowUp, ArrowDown } from "lucide-react";

const rows = [
  { name: "设计系统", state: "进行中", progress: 72 },
  { name: "组件文档", state: "已完成", progress: 100 },
  { name: "交互原型", state: "待开始", progress: 0 },
];
const features = tableFeatures({
  rowSortingFeature,
  sortedRowModel: createSortedRowModel(),
  sortFns: { basic: sortFn_basic },
});
const columns: ColumnDef<typeof features, (typeof rows)[number]>[] = [
  { accessorKey: "name", header: "项目", sortFn: "basic" },
  {
    accessorKey: "state",
    header: "状态",
    sortFn: "basic",
    cell: ({ row }) => (
      <span data-state={row.original.state}>{row.original.state}</span>
    ),
  },
  {
    accessorKey: "progress",
    header: "进度",
    sortFn: "basic",
    cell: ({ row }) => row.original.progress + "%",
  },
];
export function DataTable() {
  const table = useTable({ features, data: rows, columns });
  return (
    <table className="kr-table">
      <thead>
        {table.getHeaderGroups().map((group) => (
          <tr key={group.id}>
            {group.headers.map((h) => {
              const direction = h.column.getIsSorted();
              const Sort =
                direction === "asc"
                  ? ArrowUp
                  : direction === "desc"
                    ? ArrowDown
                    : ArrowUpDown;
              return (
                <th
                  key={h.id}
                  aria-sort={
                    direction === "asc"
                      ? "ascending"
                      : direction === "desc"
                        ? "descending"
                        : "none"
                  }
                >
                  <button onClick={h.column.getToggleSortingHandler()}>
                    <table.FlexRender header={h} />
                    <Sort size={12} />
                  </button>
                </th>
              );
            })}
          </tr>
        ))}
      </thead>
      <tbody>
        {table.getRowModel().rows.map((row) => (
          <tr key={row.id}>
            {row.getAllCells().map((c) => (
              <td key={c.id}>
                <table.FlexRender cell={c} />
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
}
