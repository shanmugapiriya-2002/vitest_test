import { describe, it, expect, vi, afterEach } from "vitest";

import {
  render,
  screen,
  fireEvent,
  cleanup,
  waitFor,
} from "@testing-library/react";

import Home from "../app/page";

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
  vi.unstubAllGlobals();
});

describe("Login Page Tests", () => {
  it("should display Login heading", () => {
    render(<Home />);

    expect(
      screen.getByRole("heading", {
        name: "Welcome Back!",
      }),
    ).toBeDefined();
  });

  it("should navigate to Dashboard after Login", async () => {
    render(<Home />);

    fireEvent.change(screen.getByLabelText("Email Address"), {
      target: { value: "test@example.com" },
    });

    fireEvent.change(screen.getByLabelText("Password"), {
      target: { value: "password123" },
    });

    fireEvent.click(screen.getByRole("button", { name: "Login" }));

    await waitFor(() => {
      expect(mockPush).toHaveBeenCalledWith("/dashboard");
    });
  });
});
