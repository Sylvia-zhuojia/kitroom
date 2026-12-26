import { useState } from "react";
import { OTPInput, REGEXP_ONLY_DIGITS } from "input-otp";

export function Passcode({
  initial = "",
  onComplete,
}: {
  initial?: string;
  onComplete?: (code: string) => void;
}) {
  const [value, change] = useState(initial);
  return (
    <div className="kr-otp">
      <OTPInput
        aria-label="六位数字验证码"
        value={value}
        onChange={change}
        onComplete={onComplete}
        maxLength={6}
        pattern={REGEXP_ONLY_DIGITS}
        inputMode="numeric"
        pushPasswordManagerStrategy="none"
        render={({ slots, isFocused }) => (
          <div className="kr-digits">
            {slots.map(({ char, isActive }, i) => (
              <span
                key={i}
                className={
                  isActive || (!isFocused && i === value.length && !!initial)
                    ? "current"
                    : ""
                }
              >
                {char}
              </span>
            ))}
          </div>
        )}
      />
      {value.length === 6 && (
        <button onClick={() => change("")}>重新输入</button>
      )}
    </div>
  );
}
