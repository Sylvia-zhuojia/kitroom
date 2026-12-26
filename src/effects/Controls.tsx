import { useEffect, useState } from "react";
import {
  Slider,
  Switch,
  RadioGroup,
  Checkbox,
  Progress,
  ToggleGroup,
  Toggle,
} from "radix-ui";
import {
  Check,
  Bookmark,
  AlignLeft,
  AlignCenter,
  AlignRight,
  Bold,
  Italic,
  Underline,
} from "lucide-react";
export function Controls({ preset = "volume" }: { preset?: string }) {
  const budget = preset === "budget";
  const [values, set] = useState(budget ? [120, 360] : [65]);
  const [list, update] = useState(["完成原型"]);
  const [percent, move] = useState(35);
  const [flag, toggle] = useState(false);
  const [option, pick] = useState(preset === "size" ? "M" : "left");
  const [format, style] = useState(["bold"]);
  useEffect(() => {
    if (preset !== "meter" || !flag) return;
    const timer = setTimeout(() => {
      move(percent + 1);
      if (percent === 99) toggle(false);
    }, 65);
    return () => clearTimeout(timer);
  }, [flag, percent, preset]);
  const bar = (n: number) => (
    <Progress.Root className="meter" value={n}>
      <Progress.Indicator style={{ width: n + "%" }} />
    </Progress.Root>
  );
  const align = preset === "align";
  return (
    <div className="fx controls" data-view={preset}>
      {budget || preset === "volume" ? (
        <>
          <div className="row">
            <b>{budget ? "预算范围" : "音量"}</b>
            <em>{budget ? "¥" + values.join(" – ¥") : values[0] + "%"}</em>
          </div>
          <Slider.Root
            className="slider"
            value={values}
            onValueChange={set}
            max={budget ? 500 : 100}
            step={budget ? 10 : 1}
            minStepsBetweenThumbs={1}
          >
            <Slider.Track>
              <Slider.Range />
            </Slider.Track>
            {values.map((_, i) => (
              <Slider.Thumb
                key={i}
                aria-label={budget ? (i ? "上限" : "下限") : "音量"}
              />
            ))}
          </Slider.Root>
        </>
      ) : preset === "switches" ? (
        ["推送通知", "电子邮件", "短信提醒"].map((s, i) => (
          <label key={s} className="row">
            {s}
            <Switch.Root className="switcher" defaultChecked={i !== 1}>
              <Switch.Thumb />
            </Switch.Root>
          </label>
        ))
      ) : preset === "plan" ? (
        <RadioGroup.Root defaultValue="专业版">
          {["基础版", "专业版"].map((s, i) => (
            <label key={s} className="row">
              <b>{s}</b> ¥{i ? 39 : 9} / 月{" "}
              <RadioGroup.Item value={s}>
                <RadioGroup.Indicator />
              </RadioGroup.Item>
            </label>
          ))}
        </RadioGroup.Root>
      ) : preset === "tasks" ? (
        <>
          {bar((list.length / 3) * 100)}
          <small>已完成 {list.length} / 3</small>
          {["完成原型", "确认配色", "发布更新"].map((s) => (
            <label key={s}>
              <Checkbox.Root
                checked={list.includes(s)}
                onCheckedChange={(v) =>
                  update(v ? [...list, s] : list.filter((x) => x !== s))
                }
              >
                <Checkbox.Indicator>
                  <Check size={13} />
                </Checkbox.Indicator>
              </Checkbox.Root>{" "}
              {s}
            </label>
          ))}
        </>
      ) : preset === "meter" ? (
        <>
          <div className="row">
            <b>上传演示</b>
            {percent}%
          </div>
          {bar(percent)}
          <button
            className="primary"
            onClick={() => {
              if (percent >= 100) move(0);
              toggle(!flag);
            }}
          >
            {flag ? "暂停" : percent === 100 ? "重播" : "开始"}
          </button>
        </>
      ) : preset === "favorite" ? (
        <Toggle.Root
          className="bookmark"
          pressed={flag}
          onPressedChange={toggle}
        >
          <Bookmark size={19} fill={flag ? "currentColor" : "none"} />
          {flag ? "已收藏" : "收藏"}
        </Toggle.Root>
      ) : preset === "style" ? (
        <>
          <ToggleGroup.Root
            className="segments"
            type="multiple"
            value={format}
            onValueChange={style}
          >
            {[Bold, Italic, Underline].map((Icon, i) => (
              <ToggleGroup.Item
                key={i}
                aria-label={["粗体", "斜体", "下划线"][i]}
                value={["bold", "italic", "underline"][i]}
              >
                <Icon size={17} />
              </ToggleGroup.Item>
            ))}
          </ToggleGroup.Root>
          <span
            style={{
              fontSize: 18,
              fontWeight: format.includes("bold") ? 700 : 400,
              fontStyle: format.includes("italic") ? "italic" : "normal",
              textDecoration: format.includes("underline")
                ? "underline"
                : "none",
            }}
          >
            Kitroom Studio
          </span>
        </>
      ) : (
        <>
          <ToggleGroup.Root
            className="segments"
            type="single"
            value={option}
            onValueChange={(s) => s && pick(s)}
          >
            {(align ? ["left", "center", "right"] : ["S", "M", "L", "XL"]).map(
              (s, i) => {
                const Icon = [AlignLeft, AlignCenter, AlignRight][i];
                return (
                  <ToggleGroup.Item
                    key={s}
                    value={s}
                    disabled={s === "XL"}
                    aria-label={align ? ["左对齐", "居中", "右对齐"][i] : s}
                  >
                    {align ? <Icon size={17} /> : s}
                  </ToggleGroup.Item>
                );
              },
            )}
          </ToggleGroup.Root>
          {align ? (
            <span style={{ textAlign: option as "left" | "center" | "right" }}>
              山间的风
              <br />
              吹过清晨的湖面。
            </span>
          ) : (
            <small>已选 {option} · XL 缺货</small>
          )}
        </>
      )}
    </div>
  );
}
