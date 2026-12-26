import { useEffect, useState } from "react";
import {
  OTPInput,
  REGEXP_ONLY_DIGITS,
  REGEXP_ONLY_DIGITS_AND_CHARS,
} from "input-otp";
import { Eye, EyeOff } from "lucide-react";
const samples = {
  pin: "39",
  invite: "A7B",
  line: "12",
  check: "",
  paste: "J7QX",
  resend: "",
  progress: "7381",
};
export function Passcode({
  preset = "pin",
  verify = (code: string) => code === "2468",
}: {
  preset?: keyof typeof samples;
  verify?: (code: string) => boolean;
}) {
  const [value, set] = useState(samples[preset]);
  const [seconds, tick] = useState(0);
  const [show, toggle] = useState(false);
  useEffect(() => {
    if (seconds) {
      const t = setTimeout(() => tick(seconds - 1), 1000);
      return () => clearTimeout(t);
    }
  }, [seconds]);
  const len =
    preset === "paste" ? 8 : ["pin", "line", "check"].includes(preset) ? 4 : 6;
  const alpha = preset === "paste" || preset === "invite";
  const full = value.length === len;
  const result =
    full && preset === "check" ? (verify(value) ? "正确" : "错误") : "";
  return (
    <div className="fx code-entry" data-view={preset} data-result={result}>
      <div className="row">
        <b>
          {
            {
              pin: "安全 PIN",
              invite: "邀请码",
              line: "快速验证",
              check: "模拟校验 · 2468",
              paste: "兑换码",
              resend: "短信验证码",
              progress: "验证进度",
            }[preset]
          }
        </b>
        {preset === "pin" ? (
          <button
            aria-label={show ? "隐藏" : "显示"}
            onClick={() => toggle(!show)}
          >
            {show ? <EyeOff size={17} /> : <Eye size={17} />}
          </button>
        ) : (
          <small>
            {value.length} / {len}
          </small>
        )}
      </div>
      <OTPInput
        aria-label={"模拟输入 " + preset}
        value={value}
        autoComplete="off"
        inputMode={alpha ? "text" : "numeric"}
        maxLength={len}
        pattern={alpha ? REGEXP_ONLY_DIGITS_AND_CHARS : REGEXP_ONLY_DIGITS}
        pasteTransformer={(s) => s.replace(/[\s-]/g, "").toUpperCase()}
        onChange={(s) => set(s.toUpperCase())}
        pushPasswordManagerStrategy="none"
        render={({ slots }) => (
          <div className="slots">
            {slots.map(({ isActive, char }, i) => (
              <span key={i} data-active={isActive || i === value.length}>
                {preset === "pin" && !show && char ? "●" : char}
              </span>
            ))}
          </div>
        )}
      />
      {preset === "progress" && <progress value={value.length} max={len} />}
      <div className="row" role="status">
        {result
          ? "校验" + result
          : full
            ? "已填满"
            : alpha
              ? "支持粘贴"
              : "仅限模拟数字"}
        {preset === "resend" ? (
          <button
            disabled={!!seconds}
            onClick={() => {
              tick(10);
              set("");
            }}
          >
            {seconds ? seconds + " 秒" : "发送验证码"}
          </button>
        ) : (
          <button onClick={() => set("")}>重填</button>
        )}
      </div>
    </div>
  );
}
