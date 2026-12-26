import { useState } from "react";
import {
  useFloating,
  useClick,
  useHover,
  useFocus,
  useDismiss,
  useInteractions,
  useClientPoint,
  autoUpdate,
  safePolygon,
  offset,
  shift,
  flip,
} from "@floating-ui/react";
import {
  Ellipsis,
  Trash2,
  Smile,
  Palette,
  MousePointer2,
  UserRound,
  Flag,
} from "lucide-react";
const examples = {
  menu: [Ellipsis, "更多操作"],
  profile: [UserRound, "小夏"],
  confirm: [Trash2, "删除草稿"],
  point: [MousePointer2, "移动鼠标"],
  emoji: [Smile, "添加回应"],
  color: [Palette, "选择颜色"],
  guide: [Flag, "开始引导"],
} as const;
export function Tooltip({
  preset = "menu",
}: {
  preset?: keyof typeof examples;
}) {
  const [open, set] = useState(false);
  const [val, change] = useState("");
  const [step, next] = useState(false);
  const point = preset === "point",
    profile = preset === "profile",
    guide = preset === "guide";
  const { refs, floatingStyles, context } = useFloating({
    open,
    onOpenChange: (v) => {
      set(v);
      if (!v) next(false);
    },
    placement: preset === "menu" ? "bottom" : "top",
    whileElementsMounted: autoUpdate,
    middleware: [offset(10), flip(), shift({ padding: 8 })],
  });
  const { getReferenceProps, getFloatingProps } = useInteractions([
    useClick(context, { enabled: !point && !guide && !val.includes("已删除") }),
    useHover(context, {
      enabled: profile || point,
      handleClose: profile ? safePolygon() : undefined,
    }),
    useFocus(context, { enabled: profile }),
    useDismiss(context),
    useClientPoint(context, { enabled: point }),
  ]);
  const Icon = examples[preset][0],
    label = examples[preset][1];
  const finish = (s: string) => {
    change(s);
    set(false);
    next(false);
  };
  return (
    <div className="fx float" data-view={preset}>
      {guide ? (
        <div className="row">
          {["新建", "发布"].map((s, i) => (
            <button
              key={i}
              ref={i === Number(step) ? refs.setReference : undefined}
              onClick={() => {
                next(!!i);
                set(true);
              }}
            >
              {s}
            </button>
          ))}
        </div>
      ) : (
        <button
          ref={refs.setReference}
          {...getReferenceProps({
            onClick: () => {
              if (val.includes("已删除")) change("");
            },
            onPointerMove: (e: React.PointerEvent) => {
              if (point) {
                const r = e.currentTarget.getBoundingClientRect();
                change(
                  "X " +
                    Math.round(e.clientX - r.left) +
                    " · Y " +
                    Math.round(e.clientY - r.top),
                );
              }
            },
          })}
        >
          <Icon color={preset === "color" && val ? val : "#7745e8"} size={18} />
          {point ? label : val || label}
        </button>
      )}
      {open && (
        <div
          className="fx-pop"
          ref={refs.setFloating}
          style={floatingStyles}
          {...getFloatingProps()}
        >
          {point ? (
            val
          ) : profile ? (
            <>
              <i>夏</i>小夏 · 设计师 <em>在线</em>
            </>
          ) : guide ? (
            <>
              {step ? "2/2 发布成果" : "1/2 新建项目"}
              <button onClick={() => (step ? finish("") : next(true))}>
                {step ? "完成" : "下一步"}
              </button>
            </>
          ) : preset === "confirm" ? (
            <>
              确认删除？<button onClick={() => finish("")}>取消</button>
              <button
                style={{ color: "#c33954" }}
                onClick={() => finish("已删除 · 恢复")}
              >
                删除
              </button>
            </>
          ) : (
            (preset === "color"
              ? ["#7151ed", "#dd475d", "#18ac88", "#3583ff", "#f3961d"]
              : preset === "emoji"
                ? ["👍", "🎉", "❤️", "😎", "👏"]
                : ["复制副本", "归档"]
            ).map((s) => (
              <button
                key={s}
                aria-label={s}
                onClick={() => finish(s)}
                style={
                  preset === "color"
                    ? { background: s, width: 23, height: 23 }
                    : {}
                }
              >
                {preset !== "color" && s}
              </button>
            ))
          )}
        </div>
      )}
    </div>
  );
}
