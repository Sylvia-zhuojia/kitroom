import { useState } from "react";
import {
  useFloating,
  useHover,
  useFocus,
  useDismiss,
  useRole,
  useInteractions,
  offset,
  flip,
  shift,
  autoUpdate,
} from "@floating-ui/react";
import { MousePointer2 } from "lucide-react";

export function Tooltip() {
  const [open, set] = useState(false);
  const { refs, floatingStyles, context, placement } = useFloating({
    open,
    onOpenChange: set,
    placement: "top",
    whileElementsMounted: autoUpdate,
    middleware: [offset(12), flip(), shift({ padding: 8 })],
  });
  const { getReferenceProps, getFloatingProps } = useInteractions([
    useHover(context, { mouseOnly: true }),
    useFocus(context),
    useDismiss(context),
    useRole(context, { role: "tooltip" }),
  ]);
  return (
    <div className="kr-tip">
      <button
        className="kr-trigger"
        ref={refs.setReference}
        {...getReferenceProps({
          onClick: () => set(true),
          onBlur: () => set(false),
        })}
      >
        <MousePointer2 size={16} />
        悬停查看
      </button>
      {open && (
        <div
          ref={refs.setFloating}
          style={floatingStyles}
          data-side={placement}
          {...getFloatingProps()}
        >
          提示会跟随按钮定位
        </div>
      )}
    </div>
  );
}
