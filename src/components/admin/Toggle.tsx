"use client";

export default function Toggle({
  checked,
  onChange,
  label,
  disabled,
}: {
  checked: boolean;
  onChange: (v: boolean) => void;
  label?: string;
  disabled?: boolean;
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      disabled={disabled}
      onClick={() => onChange(!checked)}
      className={`relative inline-flex h-11 w-[68px] shrink-0 items-center rounded-full transition-colors disabled:opacity-50 ${
        checked ? "bg-forest" : "bg-sage-light"
      }`}
    >
      <span
        className={`inline-block h-8 w-8 transform rounded-full bg-white shadow transition-transform ${
          checked ? "translate-x-[30px] rtl:-translate-x-[30px]" : "translate-x-1.5 rtl:-translate-x-1.5"
        }`}
      />
    </button>
  );
}
