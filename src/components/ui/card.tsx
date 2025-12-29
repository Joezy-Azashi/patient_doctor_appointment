import React from "react";

interface CardProps extends React.HTMLAttributes<HTMLDivElement> { }

export const Card: React.FC<CardProps> = ({
  children,
  className,
  ...props
}) => {
  return (
    <div
      {...props}
      className={`rounded-lg border border-gray-200 bg-white p-3 shadow-sm ${className || ""}`}
    >
      {children}
    </div>
  );
};
