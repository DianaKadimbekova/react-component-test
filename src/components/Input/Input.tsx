import React, { useState } from "react";
import type { ChangeEvent, InputHTMLAttributes } from "react";

type InputType = "text" | "password" | "number";

interface InputProps
  extends Omit<
    InputHTMLAttributes<HTMLInputElement>,
    "type" | "onChange" | "value"
  > {
  type?: InputType;
  value: string | number;
  onChange: (e: ChangeEvent<HTMLInputElement>) => void;
  clearable?: boolean;
}

export const Input: React.FC<InputProps> = ({
  type = "text",
  value,
  onChange,
  clearable = false,
  placeholder,
  disabled,
  ...rest
}) => {
  const [showPassword, setShowPassword] = useState(false);

  const toggleShowPassword = () => {
    setShowPassword((prev) => !prev);
  };

  const clearInput = () => {
    if (!disabled) {
      const event = {
        target: { value: "" },
      } as ChangeEvent<HTMLInputElement>;
      onChange(event);
    }
  };

  const inputType =
    type === "password" ? (showPassword ? "text" : "password") : type;

  return (
    <div style={{ position: "relative", display: "inline-block" }}>
      <input
        type={inputType}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        disabled={disabled}
        {...rest}
        style={{
          paddingRight:
            (type === "password" ? 30 : 0) + (clearable && value ? 25 : 0) + 8,
        }}
      />
      {clearable && value && !disabled && (
        <button
          type="button"
          onClick={clearInput}
          aria-label="Clear input"
          style={{
            position: "absolute",
            right: 4,
            top: "50%",
            transform: "translateY(-50%)",
            border: "none",
            background: "transparent",
            cursor: "pointer",
            fontSize: 14,
            padding: "0 4px",
            userSelect: "none",
          }}
        >
          &#10005;
        </button>
      )}

      {type === "password" && (
        <button
          type="button"
          onClick={toggleShowPassword}
          aria-label={showPassword ? "Hide password" : "Show password"}
          style={{
            position: "absolute",
            right: clearable && value ? 25 : 4,
            top: "50%",
            transform: "translateY(-50%)",
            border: "none",
            background: "transparent",
            cursor: "pointer",
            fontSize: 16,
            userSelect: "none",
          }}
        >
          {showPassword ? "🙈" : "👁️"}
        </button>
      )}
    </div>
  );
};
