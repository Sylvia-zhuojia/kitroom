import { useId, useState } from "react";
import { toast, Toaster } from "sonner";
import { Check, X, BellRing } from "lucide-react";

export function Notice() {
  const id = useId();
  const [visible, setVisible] = useState(true);
  function show() {
    setVisible(true);
    toast.success("保存成功", {
      description: "你的更改已成功保存。",
      toasterId: id,
    });
  }
  return (
    <div className="kr-notify">
      <Toaster id={id} position="bottom-right" richColors closeButton />
      {visible ? (
        <div className="kr-notice">
          <button onClick={show} aria-label="触发保存成功通知">
            <i>
              <Check size={16} strokeWidth={3} />
            </i>
            <span>
              <strong>保存成功</strong>你的更改已成功保存。
            </span>
          </button>
          <button aria-label="关闭示例通知" onClick={() => setVisible(false)}>
            <X size={16} />
          </button>
        </div>
      ) : (
        <button className="kr-trigger" onClick={show}>
          <BellRing size={16} />
          显示通知
        </button>
      )}
    </div>
  );
}
