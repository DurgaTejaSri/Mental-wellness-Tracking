"use client";

interface Props {
  title: string;
  value: string | number;
  color: string;
}

export default function SummaryCard({
  title,
  value,
  color,
}: Props) {
  return (
    <div
      className={`
        bg-white
        rounded-xl
        shadow-lg
        p-4
        sm:p-5
        lg:p-6
        border-l-8
        ${color}
        hover:scale-[1.02]
        transition
        duration-200
        min-w-0
        w-full
        overflow-hidden
      `}
    >
      <h2
        className="
          text-gray-500
          text-sm
          sm:text-base
          font-medium
          truncate
        "
      >
        {title}
      </h2>

      <h1
        className="
          text-3xl
          sm:text-4xl
          font-bold
          mt-3
          sm:mt-4
          text-gray-800
        "
      >
        {value}
      </h1>
    </div>
  );
}