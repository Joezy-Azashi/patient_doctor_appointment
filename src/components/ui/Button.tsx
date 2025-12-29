import React from "react";

interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "outline";
}

export const Button: React.FC<ButtonProps> = ({
  variant,
  className,
  ...props
}) => {
  const base =
    "w-full rounded-md py-2 text-sm font-medium transition disabled:opacity-50 cursor-pointer";

  const styles =
    variant === "primary"
      ? "bg-blue-600 text-white hover:bg-blue-700"
      : "border border-gray-300 bg-gray-300";

  return (
    <button {...props} className={`${base} ${styles}`} />
  );
};
