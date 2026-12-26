import { useState } from "react";
import { DayPicker, type DateRange } from "react-day-picker";
import { zhCN } from "react-day-picker/locale";
import "react-day-picker/style.css";

export function Calendar({ preset = "range" }: { preset?: string }) {
  const today = new Date();
  const date = (day: number) =>
    new Date(today.getFullYear(), today.getMonth(), day);
  const [single, set] = useState(
    preset === "events"
      ? date(12)
      : preset === "weekday" && [0, 6].includes(today.getDay())
        ? date(today.getDate() + (today.getDay() === 0 ? 1 : 2))
        : today,
  );
  const [many, pick] = useState<Date[]>([date(6), date(12)]);
  const [range, change] = useState<DateRange | undefined>(
    preset === "week" ? undefined : { from: date(8), to: date(13) },
  );
  const events: Record<number, string> = {
    3: "周会",
    12: "设计评审",
    22: "版本发布",
  };
  const common = { locale: zhCN, showOutsideDays: true, fixedWeeks: true };
  return (
    <div className="kr-calendar extra-date" data-view={preset}>
      {preset === "multi" ? (
        <DayPicker
          {...common}
          mode="multiple"
          max={3}
          selected={many}
          onSelect={(d) => pick(d || [])}
        />
      ) : preset === "range" || preset === "week" ? (
        <DayPicker
          {...common}
          mode="range"
          min={1}
          selected={range}
          onSelect={(r, day) => {
            if (preset === "range") {
              change(range?.to ? { from: day, to: undefined } : r);
              return;
            }
            const start = new Date(day);
            start.setDate(day.getDate() - ((day.getDay() + 6) % 7));
            const end = new Date(start);
            end.setDate(start.getDate() + 6);
            change({ from: start, to: end });
          }}
        />
      ) : (
        <DayPicker
          {...common}
          mode="single"
          required
          selected={single}
          onSelect={set}
          disabled={
            preset === "weekday"
              ? { dayOfWeek: [0, 6] }
              : preset === "future"
                ? { before: today }
                : undefined
          }
          captionLayout={preset === "month" ? "dropdown" : "label"}
          startMonth={new Date(today.getFullYear() - 10, 0)}
          endMonth={new Date(today.getFullYear() + 10, 11)}
          modifiers={{
            event: (d) => preset === "events" && !!events[d.getDate()],
          }}
          modifiersClassNames={{ event: "fx-event" }}
          footer={
            preset === "events"
              ? single.toLocaleDateString() +
                " · " +
                (events[single.getDate()] || "当天空闲")
              : undefined
          }
        />
      )}
    </div>
  );
}
