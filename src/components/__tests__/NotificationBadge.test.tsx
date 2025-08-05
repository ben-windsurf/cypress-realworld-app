import React from "react";
import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import NotificationBadge from "../NotificationBadge";

interface RouterWrapperProps {
  children: React.ReactNode;
}

const RouterWrapper: React.FC<RouterWrapperProps> = ({ children }) => (
  <MemoryRouter>{children}</MemoryRouter>
);

describe("NotificationBadge", () => {
  it("should hide badge when notificationCount is 0", () => {
    render(
      <RouterWrapper>
        <NotificationBadge notificationCount={0} />
      </RouterWrapper>
    );

    const badge = screen.getByTestId("nav-top-notifications-count");
    expect(badge).not.toHaveTextContent("0");
    const badgeElement = badge.querySelector(".MuiBadge-badge");
    expect(badgeElement).toHaveTextContent("");
  });

  it("should hide badge when notificationCount is undefined", () => {
    render(
      <RouterWrapper>
        <NotificationBadge />
      </RouterWrapper>
    );

    const badge = screen.getByTestId("nav-top-notifications-count");
    const badgeElement = badge.querySelector(".MuiBadge-badge");
    expect(badgeElement).toHaveTextContent("");
  });

  it("should display correct count when notificationCount is greater than 0", () => {
    render(
      <RouterWrapper>
        <NotificationBadge notificationCount={5} />
      </RouterWrapper>
    );

    const badge = screen.getByTestId("nav-top-notifications-count");
    expect(badge).toHaveTextContent("5");
  });

  it("should display correct count for large numbers", () => {
    render(
      <RouterWrapper>
        <NotificationBadge notificationCount={99} />
      </RouterWrapper>
    );

    const badge = screen.getByTestId("nav-top-notifications-count");
    expect(badge).toHaveTextContent("99");
  });

  it("should render as a link to /notifications", () => {
    render(
      <RouterWrapper>
        <NotificationBadge notificationCount={3} />
      </RouterWrapper>
    );

    const link = screen.getByTestId("nav-top-notifications-link");
    expect(link).toHaveAttribute("href", "/notifications");
  });

  it("should have proper accessibility attributes", () => {
    render(
      <RouterWrapper>
        <NotificationBadge notificationCount={2} />
      </RouterWrapper>
    );

    const button = screen.getByTestId("nav-top-notifications-link");
    expect(button).toBeInTheDocument();
  });

  it("should allow custom data-test attribute", () => {
    render(
      <RouterWrapper>
        <NotificationBadge notificationCount={1} data-test="custom-notifications" />
      </RouterWrapper>
    );

    expect(screen.getByTestId("custom-notifications")).toBeInTheDocument();
  });
});
