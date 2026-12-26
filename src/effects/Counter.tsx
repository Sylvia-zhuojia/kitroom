import { useState, useEffect } from "react";
import NumberFlow from "@number-flow/react";
import { Heart, Minus, Plus, EyeOff, Eye, RotateCcw } from "lucide-react";
const defaults = {
  price: 0,
  stepper: 2,
  timer: 65,
  percent: 60,
  heart: 999,
  balance: 1874.25,
  temperature: 24,
};
export function Counter({
  preset = "price",
}: {
  preset?: keyof typeof defaults;
}) {
  const [v, set] = useState(defaults[preset]);
  const [active, toggle] = useState(false);
  useEffect(() => {
    if (preset !== "timer" || !active || !v) return;
    const timer = setTimeout(() => {
      set(v - 1);
      if (v === 1) toggle(false);
    }, 1000);
    return () => clearTimeout(timer);
  }, [active, v, preset]);
  const money = { style: "currency", currency: "CNY" } as const;
  const pad = { minimumIntegerDigits: 2 };
  const temp = preset === "temperature";
  const add = (x: number) => set(v + x);
  const number = (value: number, suffix = "") => (
    <NumberFlow value={value} suffix={suffix} locales="en-US" />
  );
  if (preset === "percent")
    return (
      <button
        className="fx ring"
        aria-label="推进进度"
        onClick={() => set((v + 20) % 120)}
        style={{ background: "conic-gradient(#7950ed " + v + "%,#fff 0)" }}
      >
        <b>{number(v, "%")}</b>
      </button>
    );
  return (
    <div className="fx flow" data-view={preset}>
      {preset === "price" ? (
        <>
          <div className="segments">
            {["月付", "年付"].map((s, i) => (
              <button key={s} aria-pressed={v === i} onClick={() => set(i)}>
                {s}
              </button>
            ))}
          </div>
          <b>
            <NumberFlow value={v ? 299 : 32} prefix="¥" />
            <small> / {v ? "年" : "月"}</small>
          </b>
        </>
      ) : preset === "timer" ? (
        <>
          <b>
            <NumberFlow value={Math.floor(v / 60)} format={pad} />:
            <NumberFlow value={v % 60} format={pad} />
          </b>
          <div className="row">
            <button
              className="primary"
              onClick={() => {
                if (!v) set(65);
                toggle(!active);
              }}
            >
              {active ? "暂停" : v === 65 ? "开始" : "继续"}
            </button>
            <button
              aria-label="重置"
              onClick={() => {
                set(65);
                toggle(false);
              }}
            >
              <RotateCcw size={17} />
            </button>
          </div>
        </>
      ) : preset === "heart" ? (
        <button
          className="row"
          aria-label="点赞"
          aria-pressed={active}
          onClick={() => {
            add(active ? -1 : 1);
            toggle(!active);
          }}
        >
          <Heart
            size={32}
            fill={active ? "#ee476d" : "none"}
            color={active ? "#ee476d" : "#ada7b9"}
          />
          <b>{number(v)}</b>
        </button>
      ) : preset === "balance" ? (
        <>
          <div className="row">
            钱包余额
            <button aria-label="切换余额可见性" onClick={() => toggle(!active)}>
              {active ? <EyeOff size={17} /> : <Eye size={17} />}
            </button>
          </div>
          <b>
            {active ? (
              "****"
            ) : (
              <NumberFlow locales="zh-CN" value={v} format={money} />
            )}
          </b>
          <button onClick={() => add(128.5)}>模拟入账 +128.50</button>
        </>
      ) : (
        <>
          <div className="row">
            <button
              aria-label="减少"
              disabled={v <= (temp ? 16 : 1)}
              onClick={() => add(-1)}
            >
              <Minus size={17} />
            </button>
            <b>
              {temp
                ? number(
                    active ? +(v * 1.8 + 32).toFixed(1) : v,
                    active ? "°F" : "°C",
                  )
                : number(v)}
            </b>
            <button
              aria-label="增加"
              disabled={v >= (temp ? 30 : 9)}
              onClick={() => add(1)}
            >
              <Plus size={17} />
            </button>
          </div>
          {temp ? (
            <button onClick={() => toggle(!active)}>
              切换为 {active ? "摄氏" : "华氏"}
            </button>
          ) : (
            <span>
              合计{" "}
              <NumberFlow value={v * 29.9} locales="zh-CN" format={money} />
            </span>
          )}
        </>
      )}
    </div>
  );
}
