import { useId, useState } from "react";
import { toast, Toaster } from "sonner";
import {
  Star,
  Cloud,
  TriangleAlert,
  FileDown,
  Trash2,
  Users,
  WifiOff,
} from "lucide-react";
const actions = {
  undo: [Trash2, "项目草稿", "删除"],
  retry: [WifiOff, "网络连接失败", "重新连接"],
  sync: [Cloud, "云端同步", "开始同步"],
  warning: [TriangleAlert, "存储空间", "清理"],
  queue: [FileDown, "3 份文件", "批量导出"],
  dark: [Star, "阅读清单", "添加书签"],
  invite: [Users, "设计工作区", "发出邀请"],
} as const;
export function Notice({ preset = "undo" }: { preset?: keyof typeof actions }) {
  const uid = useId();
  const [Icon, name, action] = actions[preset];
  const [status, set] = useState("");
  const busy = status === "处理中…";
  const opts = { id: uid, toasterId: uid };
  const done = (s: string) => {
    set(s);
    toast.success(s, opts);
  };
  function run() {
    switch (preset) {
      case "undo":
        set("已移除");
        toast("已删除草稿", {
          ...opts,
          duration: 5000,
          action: { label: "撤销", onClick: () => done("已恢复") },
        });
        break;
      case "sync":
      case "retry": {
        const retry = preset === "retry";
        set("处理中…");
        toast.loading(retry ? "正在连接…" : "同步中…", opts);
        setTimeout(() => done(retry ? "连接已恢复" : "已同步"), 1500);
        break;
      }
      case "warning":
        done("清理完成");
        break;
      case "dark": {
        const next = status ? "" : "已添加";
        set(next);
        toast(next || "已取消书签", {
          ...opts,
          invert: true,
          position: "bottom-center",
        });
        break;
      }
      case "queue":
        ["原型.pdf", "图标.svg", "规范.pdf"].forEach((file, i) =>
          setTimeout(
            () =>
              toast.success(file + " 已导出", { toasterId: uid, id: uid + i }),
            i * 300,
          ),
        );
        break;
      case "invite":
        set("等待回应");
        toast("邀请你加入设计工作区", {
          ...opts,
          duration: Infinity,
          action: { label: "接受", onClick: () => set("已接受") },
          cancel: { label: "忽略", onClick: () => set("已忽略") },
          onDismiss: () => set("已关闭"),
        });
        break;
    }
  }
  const removed = status === "已移除";
  return (
    <div className="fx toast-demo">
      <Toaster id={uid} closeButton richColors />
      <div className="row">
        <Icon
          color={
            preset === "retry" && !status
              ? "#e15350"
              : preset === "warning"
                ? "#e9a12c"
                : "#7250e5"
          }
          fill={preset === "dark" && status ? "#7250e5" : "none"}
          size={21}
        />
        <b>
          {removed
            ? "暂无草稿"
            : preset === "retry" && status
              ? "网络连接"
              : name}
        </b>
        <small>{status}</small>
      </div>
      {preset === "warning" && <progress max={100} value={status ? 36 : 94} />}
      <button
        className="primary"
        disabled={busy}
        onClick={removed ? () => set("") : run}
      >
        {removed
          ? "重置示例"
          : preset === "dark" && status
            ? "取消书签"
            : preset === "warning"
              ? status
                ? "已用 36%"
                : "已用 94% · 清理"
              : action}
      </button>
      {preset === "warning" && (
        <button
          onClick={() => {
            set("");
            toast.warning("空间已用 94%", {
              ...opts,
              action: { label: "清理", onClick: run },
            });
          }}
        >
          触发预警
        </button>
      )}
      {preset === "retry" && (
        <button
          onClick={() => {
            set("");
            toast.error("连接失败", {
              ...opts,
              action: { label: "重试", onClick: run },
            });
          }}
        >
          模拟失败
        </button>
      )}
    </div>
  );
}
