import { fireEvent, render, screen } from "@testing-library/react";

import { SearchBar } from "@/components/search-bar";

const push = jest.fn();

jest.mock("next/navigation", () => ({
  useRouter: () => ({ push }),
  useSearchParams: () => new URLSearchParams("")
}));

describe("SearchBar", () => {
  it("pushes a product search route", () => {
    render(<SearchBar />);

    fireEvent.change(screen.getByPlaceholderText(/search groceries/i), { target: { value: "milk" } });
    fireEvent.click(screen.getByRole("button", { name: /search/i }));

    expect(push).toHaveBeenCalledWith("/products?search=milk");
  });
});
