import { useState } from "react";
import {
  Accordion,
  Collapsible,
  Tabs,
  ScrollArea,
  RadioGroup,
  ToggleGroup,
} from "radix-ui";
import { ChevronDown, FileText, Check, LayoutGrid, List } from "lucide-react";
export function Panels({ preset = "faq" }: { preset?: string }) {
  const [color, pick] = useState("#7653ed");
  const [current, choose] = useState(0);
  const [view, change] = useState("网格");
  const [density, adjust] = useState("标准");
  const faq = preset === "faq",
    tabs = preset === "tabs",
    bill = preset === "details";
  const questions = faq
    ? [
        ["可以离线使用吗？", "可以，双击离线文件即可。"],
        ["如何收藏？", "点击卡片上的星标。"],
        ["怎么查看源码？", "在详情中切换到 TSX。"],
      ]
    : [
        ["消息设置", "接收工作区内的新消息提醒。"],
        ["外观设置", "可切换浅色或深色主题。"],
      ];
  const options = tabs ? ["概览", "进度", "动态"] : ["月付", "年付"];
  const names = ["设计", "研发", "运营", "市场"];
  return (
    <div className="fx panels" data-view={preset}>
      {faq || preset === "sections" ? (
        <Accordion.Root
          {...(faq
            ? { type: "single" as const, collapsible: true, defaultValue: "0" }
            : { type: "multiple" as const, defaultValue: ["0"] })}
        >
          {questions.map(([title, text], i) => (
            <Accordion.Item key={i} value={String(i)}>
              <Accordion.Trigger>
                {title}
                <ChevronDown size={16} />
              </Accordion.Trigger>
              <Accordion.Content>{text}</Accordion.Content>
            </Accordion.Item>
          ))}
        </Accordion.Root>
      ) : tabs || preset === "billing" ? (
        <Tabs.Root defaultValue={options[0]}>
          <Tabs.List className={tabs ? "tabs-line" : "segments"}>
            {options.map((s) => (
              <Tabs.Trigger key={s} value={s}>
                {s}
              </Tabs.Trigger>
            ))}
          </Tabs.List>
          {options.map((s, i) => (
            <Tabs.Content key={s} value={s}>
              {tabs ? (
                [
                  "移动端改版 · 共 12 项任务",
                  "已完成 8 项，剩余 4 项",
                  "刚刚更新了配色方案",
                ][i]
              ) : (
                <>
                  <strong>{i ? "¥288 / 年" : "¥30 / 月"}</strong>
                  <small>{i ? "年付享八折" : "按月支付"}</small>
                </>
              )}
            </Tabs.Content>
          ))}
        </Tabs.Root>
      ) : bill || preset === "bio" ? (
        <Collapsible.Root>
          <b>{bill ? "订单合计　¥ 128" : "山谷笔记"}</b>
          <p>{bill ? "共 2 件商品" : "雾散开时，山谷里露出了一条小径。"}</p>
          <Collapsible.Content>
            {bill
              ? "商品 ¥140 + 配送 ¥8 − 优惠 ¥20"
              : "沿着石阶往下走，耳边只剩下风声。远处的湖面倒映着白色的山顶。"}
          </Collapsible.Content>
          <Collapsible.Trigger>
            <span>{bill ? "费用明细" : "展开全文"}</span>
            <span>收起</span>
            <ChevronDown size={14} />
          </Collapsible.Trigger>
        </Collapsible.Root>
      ) : preset === "files" ? (
        <ScrollArea.Root type="always">
          <ScrollArea.Viewport className="scroll-box">
            {[
              "项目计划",
              "需求文档",
              "交互标注",
              "发布说明",
              "会议记录",
              "问题清单",
              "验收报告",
              "后续迭代",
            ].map((s, i) => (
              <button
                key={s}
                aria-pressed={i === current}
                onClick={() => choose(i)}
              >
                <FileText size={15} />
                {s}.pdf
              </button>
            ))}
          </ScrollArea.Viewport>
          <ScrollArea.Scrollbar orientation="vertical" className="scroll-bar">
            <ScrollArea.Thumb />
          </ScrollArea.Scrollbar>
        </ScrollArea.Root>
      ) : preset === "colors" ? (
        <>
          <div className="sample" style={{ background: color + "19", color }}>
            <b>主题色</b>
            <span style={{ background: color }}>预览</span>
          </div>
          <RadioGroup.Root
            orientation="horizontal"
            className="row"
            value={color}
            onValueChange={pick}
          >
            {["#7653ed", "#1678db", "#108566", "#cf4463", "#94561f"].map(
              (s, i) => (
                <RadioGroup.Item
                  key={s}
                  value={s}
                  aria-label={["紫色", "蓝色", "绿色", "红色", "棕色"][i]}
                  style={{ background: s }}
                >
                  <RadioGroup.Indicator>
                    <Check size={15} />
                  </RadioGroup.Indicator>
                </RadioGroup.Item>
              ),
            )}
          </RadioGroup.Root>
        </>
      ) : preset === "density" ? (
        <>
          <ToggleGroup.Root
            type="single"
            className="segments"
            value={density}
            onValueChange={(v) => v && adjust(v)}
          >
            {["紧凑", "标准", "宽松"].map((s) => (
              <ToggleGroup.Item key={s} value={s}>
                {s}
              </ToggleGroup.Item>
            ))}
          </ToggleGroup.Root>
          {names.slice(0, 3).map((s) => (
            <div
              className="density"
              key={s}
              style={{
                paddingBlock:
                  density === "紧凑" ? 1 : density === "标准" ? 5 : 8,
              }}
            >
              {s}工作区
            </div>
          ))}
        </>
      ) : (
        <>
          <ToggleGroup.Root
            type="single"
            className="segments"
            value={view}
            onValueChange={(s) => s && change(s)}
          >
            <ToggleGroup.Item value="网格" aria-label="网格">
              <LayoutGrid size={16} />
            </ToggleGroup.Item>
            <ToggleGroup.Item value="列表" aria-label="列表">
              <List size={16} />
            </ToggleGroup.Item>
          </ToggleGroup.Root>
          <div
            className="views"
            style={{ gridTemplateColumns: view === "网格" ? "1fr 1fr" : "1fr" }}
          >
            {names.map((s, i) => (
              <button
                key={s}
                aria-pressed={current === i}
                onClick={() => choose(i)}
              >
                {s}
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
