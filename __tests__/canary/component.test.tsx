import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import CategoryFilter from "@/components/sections/CategoryFilter";

const categories = [
  { id: "ebooks", label: "Ebooks", count: 3 },
  { id: "cursos", label: "Cursos", count: 5 },
];

describe("CategoryFilter", () => {
  it("shows every category as an accessible button", () => {
    render(
      <CategoryFilter
        categories={categories}
        active="ebooks"
        onChange={vi.fn()}
        accentColor="#00f0ff"
      />
    );

    expect(screen.getByRole("button", { name: /ebooks/i })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /cursos/i })).toBeInTheDocument();
  });

  it("calls onChange with the selected category id when the user picks it", async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();

    render(
      <CategoryFilter
        categories={categories}
        active="ebooks"
        onChange={onChange}
        accentColor="#00f0ff"
      />
    );

    await user.click(screen.getByRole("button", { name: /cursos/i }));

    expect(onChange).toHaveBeenCalledWith("cursos");
  });
});
