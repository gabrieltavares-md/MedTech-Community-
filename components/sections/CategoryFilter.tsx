"use client";

interface Category {
  id: string;
  label: string;
  count: number;
}

interface CategoryFilterProps {
  categories: Category[];
  active: string;
  onChange: (id: string) => void;
  accentColor: string;
}

function getChipClassName(isActive: boolean): string {
  const base =
    "inline-flex items-center gap-1.5 px-4 py-2 rounded-chip text-sm font-medium transition-all duration-200 cursor-pointer";
  const state = isActive
    ? "text-white"
    : "text-[#a3b8cc] hover:text-white bg-transparent hover:bg-white/5";
  return `${base} ${state}`;
}

function getChipStyle(
  isActive: boolean,
  accentColor: string
): React.CSSProperties | undefined {
  return isActive ? { backgroundColor: `${accentColor}20`, color: accentColor } : undefined;
}

export default function CategoryFilter({
  categories,
  active,
  onChange,
  accentColor,
}: CategoryFilterProps) {
  return (
    <div className="flex flex-wrap gap-2">
      {categories.map((category) => {
        const isActive = category.id === active;
        return (
          <button
            key={category.id}
            onClick={() => onChange(category.id)}
            className={getChipClassName(isActive)}
            style={getChipStyle(isActive, accentColor)}
          >
            {category.label}
            <span className={`text-xs ${isActive ? "opacity-70" : "opacity-40"}`}>
              {category.count}
            </span>
          </button>
        );
      })}
    </div>
  );
}
