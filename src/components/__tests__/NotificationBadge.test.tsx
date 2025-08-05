import React from "react";
import { describe, expect, test } from "vitest";
import { render, screen } from "@testing-library/react";
import { BrowserRouter } from "react-router-dom";
import NotificationBadge from "../NotificationBadge";

const renderWithRouter = (component: React.ReactElement) => {
  return render(<BrowserRouter>{component}</BrowserRouter>);
};

describe("NotificationBadge", () => {
  test("hides badge when count is 0", () => {
    renderWithRouter(<NotificationBadge count={0} />);

    const badgeContainer = screen.getByTestId("notification-badge");
    expect(badgeContainer).toBeInTheDocument();
    expect(badgeContainer).not.toHaveTextContent("0");
  });

  test("hides badge when count is undefined", () => {
    renderWithRouter(<NotificationBadge />);

    const badgeContainer = screen.getByTestId("notification-badge");
    expect(badgeContainer).toBeInTheDocument();
    expect(badgeContainer).not.toHaveTextContent(/\d/);
  });

  test("displays correct count for positive numbers", () => {
    renderWithRouter(<NotificationBadge count={5} />);

    const badgeContainer = screen.getByTestId("notification-badge");
    expect(badgeContainer).toBeInTheDocument();
    expect(badgeContainer).toHaveTextContent("5");
  });

  test("displays correct count for large numbers", () => {
    renderWithRouter(<NotificationBadge count={99} />);

    const badgeContainer = screen.getByTestId("notification-badge");
    expect(badgeContainer).toBeInTheDocument();
    expect(badgeContainer).toHaveTextContent("99");
  });

  test("renders with custom data-test attribute", () => {
    renderWithRouter(<NotificationBadge count={3} data-test="custom-badge" />);

    const badgeContainer = screen.getByTestId("custom-badge");
    expect(badgeContainer).toBeInTheDocument();
    expect(badgeContainer).toHaveTextContent("3");
  });

  test("renders notification icon and link", () => {
    renderWithRouter(<NotificationBadge count={1} />);

    const link = screen.getByRole("link");
    expect(link).toBeInTheDocument();
    expect(link).toHaveAttribute("href", "/notifications");

    const icon = screen.getByTestId("NotificationsIcon");
    expect(icon).toBeInTheDocument();
  });
});
