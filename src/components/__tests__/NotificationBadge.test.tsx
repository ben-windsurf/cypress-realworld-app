import React from "react";
import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { BrowserRouter } from "react-router-dom";
import NotificationBadge from "../NotificationBadge";

const renderWithRouter = (component: React.ReactElement) => {
  return render(<BrowserRouter>{component}</BrowserRouter>);
};

describe("NotificationBadge", () => {
  it("should hide badge when notification count is zero", () => {
    renderWithRouter(<NotificationBadge notificationCount={0} />);

    const badge = screen.getByTestId("nav-top-notifications-count");
    expect(badge).toBeInTheDocument();
    expect(badge).not.toHaveTextContent("0");
    const badgeElement = badge.querySelector(".MuiBadge-badge");
    expect(badgeElement).toHaveClass("MuiBadge-invisible");
  });

  it("should hide badge when notification count is undefined", () => {
    renderWithRouter(<NotificationBadge />);

    const badge = screen.getByTestId("nav-top-notifications-count");
    expect(badge).toBeInTheDocument();
    const badgeElement = badge.querySelector(".MuiBadge-badge");
    expect(badgeElement).toHaveClass("MuiBadge-invisible");
  });

  it("should display badge with count when notifications exist", () => {
    renderWithRouter(<NotificationBadge notificationCount={5} />);

    const badge = screen.getByTestId("nav-top-notifications-count");
    expect(badge).toBeInTheDocument();
    expect(badge.querySelector(".MuiBadge-badge")).toHaveTextContent("5");
  });

  it("should display badge with count of 1", () => {
    renderWithRouter(<NotificationBadge notificationCount={1} />);

    const badge = screen.getByTestId("nav-top-notifications-count");
    expect(badge).toBeInTheDocument();
    expect(badge.querySelector(".MuiBadge-badge")).toHaveTextContent("1");
  });

  it("should display badge with large count", () => {
    renderWithRouter(<NotificationBadge notificationCount={99} />);

    const badge = screen.getByTestId("nav-top-notifications-count");
    expect(badge).toBeInTheDocument();
    expect(badge.querySelector(".MuiBadge-badge")).toHaveTextContent("99");
  });

  it("should render notifications icon", () => {
    renderWithRouter(<NotificationBadge notificationCount={3} />);

    const icon = screen.getByTestId("nav-top-notifications-link");
    expect(icon).toBeInTheDocument();
    expect(icon).toHaveAttribute("href", "/notifications");
  });

  it("should have correct styling classes", () => {
    renderWithRouter(<NotificationBadge notificationCount={1} />);

    const badge = screen.getByTestId("nav-top-notifications-count");
    const badgeElement = badge.querySelector(".MuiBadge-badge");
    expect(badgeElement).toHaveClass("NotificationBadge-customBadge");
  });

  it("should accept custom data-testid attribute", () => {
    renderWithRouter(<NotificationBadge notificationCount={1} data-testid="custom-test-id" />);

    const link = screen.getByTestId("custom-test-id");
    expect(link).toBeInTheDocument();
  });
});
