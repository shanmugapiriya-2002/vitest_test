import { describe, it, expect, vi, afterEach } from "vitest";
import { render, screen, fireEvent, cleanup } from "@testing-library/react";

import Dashboard from "../app/dashboard/page";

const { mockPush } = vi.hoisted(() => ({
  mockPush: vi.fn(),
}));

vi.mock("next/navigation", () => ({
  useRouter: () => ({
    push: mockPush,
  }),
}));

afterEach(() => {
  cleanup();
  mockPush.mockClear();
});

describe("Dashboard Tests", () => {
  it("should display Dashboard heading", () => {
    render(<Dashboard />);

    expect(
      screen.getByRole("heading", {
        name: "Welcome to Dashboard!",
      }),
    ).toBeDefined();
  });

  it("should navigate to Login page after Logout", () => {
    render(<Dashboard />);

    fireEvent.click(
      screen.getByRole("button", {
        name: "Logout",
      }),
    );

    expect(mockPush).toHaveBeenCalledWith("/");
  });
});
