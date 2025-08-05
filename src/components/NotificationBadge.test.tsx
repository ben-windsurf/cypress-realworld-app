import React from "react";
import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import NotificationBadge from "./NotificationBadge";

const renderWithRouter = (component: React.ReactElement) => {
  return render(<MemoryRouter>{component}</MemoryRouter>);
};

describe("NotificationBadge", () => {
  it("should hide badge when count is undefined", () => {
    const { container } = renderWithRouter(<NotificationBadge />);

    const badge = container.querySelector('[data-test="nav-top-notifications-count"]');
    expect(badge).not.toHaveTextContent(/\d+/);
  });

  it("should hide badge when count is 0", () => {
    const { container } = renderWithRouter(<NotificationBadge count={0} />);

    const badge = container.querySelector('[data-test="nav-top-notifications-count"]');
    expect(badge).not.toHaveTextContent(/\d+/);
  });

  it("should display correct count when count is greater than 0", () => {
    const { container } = renderWithRouter(<NotificationBadge count={5} />);

    const badge = container.querySelector('[data-test="nav-top-notifications-count"]');
    expect(badge).toHaveTextContent("5");
  });

  it("should display correct count for large numbers", () => {
    const { container } = renderWithRouter(<NotificationBadge count={99} />);

    const badge = container.querySelector('[data-test="nav-top-notifications-count"]');
    expect(badge).toHaveTextContent("99");
  });

  it("should render notifications icon", () => {
    renderWithRouter(<NotificationBadge count={3} />);

    const icon = screen.getByRole("link");
    expect(icon).toBeInTheDocument();
  });

  it("should link to notifications page", () => {
    renderWithRouter(<NotificationBadge count={1} />);

    const link = screen.getByRole("link");
    expect(link).toHaveAttribute("href", "/notifications");
  });

  it("should accept custom data-test attribute", () => {
    renderWithRouter(<NotificationBadge count={2} data-test="custom-notifications" />);

    const element = screen.getByRole("link");
    expect(element).toHaveAttribute("data-test", "custom-notifications");
  });

  it("should have correct styling classes", () => {
    const { container } = renderWithRouter(<NotificationBadge count={1} />);

    const badge = container.querySelector('[data-test="nav-top-notifications-count"]');
    expect(badge).toBeInTheDocument();
    expect(badge?.querySelector(".NotificationBadge-customBadge")).toBeInTheDocument();
  });
});
