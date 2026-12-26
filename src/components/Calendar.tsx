import { useState } from "react";
import { DayPicker } from "react-day-picker";
import { zhCN } from "react-day-picker/locale";
import "react-day-picker/style.css";

export function Calendar() {
  const [date, set] = useState<Date | undefined>(() => new Date());
  return (
    <div className="kr-calendar">
      <DayPicker
        locale={zhCN}
        mode="single"
        selected={date}
        onSelect={set}
        showOutsideDays
        fixedWeeks
      />
    </div>
  );
}
