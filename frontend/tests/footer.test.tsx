import { render, screen } from "@testing-library/react";

import { Footer } from "@/components/footer";

describe("Footer", () => {
  it("renders SmartMart support links", () => {
    render(<Footer />);

    expect(screen.getByText("SmartMart")).toBeInTheDocument();
    expect(screen.getByText("support@smartmart.local")).toBeInTheDocument();
  });
});
