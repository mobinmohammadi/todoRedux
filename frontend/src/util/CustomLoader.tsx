import React from "react";

interface ICustomLoaderProps {
  title: string;
}

export default function CustomLoader({ title }: ICustomLoaderProps) {
  return (
    <div className="flex font-Dana h-screen items-center justify-center gap-2 ">
      <span>{title}</span>
      <span className="loader"></span>
    </div>
  );
}
