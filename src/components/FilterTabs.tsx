import type { Filter } from "../models";

type FilterTabsProps = {
  filter: Filter;
  onChange: (next: Filter) => void;
};

export default function FilterTabs({ filter, onChange }: FilterTabsProps) {
  return (
    <div className="mt-4 flex gap-2">
      <button
        onClick={() => onChange("all")}
        aria-pressed={filter === "all"}
        className={[
          "rounded-full px-3 py-1.5 text-sm border transition-colors",
          filter === "all" ? "bg-gray-900 text-white border-gray-900" : "bg-white text-gray-700 hover:bg-gray-50 border-gray-300",
        ].join(" ")}
      >
        전체
      </button>
      <button
        onClick={() => onChange("active")}
        aria-pressed={filter === "active"}
        className={[
          "rounded-full px-3 py-1.5 text-sm border transition-colors",
          filter === "active" ? "bg-gray-900 text-white border-gray-900" : "bg-white text-gray-700 hover:bg-gray-50 border-gray-300",
        ].join(" ")}
      >
        진행중
      </button>
      <button
        onClick={() => onChange("completed")}
        aria-pressed={filter === "completed"}
        className={[
          "rounded-full px-3 py-1.5 text-sm border transition-colors",
          filter === "completed" ? "bg-gray-900 text-white border-gray-900" : "bg-white text-gray-700 hover:bg-gray-50 border-gray-300",
        ].join(" ")}
      >
        완료
      </button>
    </div>
  );
}
