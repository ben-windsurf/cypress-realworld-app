import React from "react";
import { describe, expect, it, vi, beforeEach } from "vitest";
import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { ThemeProvider, createTheme } from "@mui/material/styles";
import NavBar from "../components/NavBar";

const mockUseActor = vi.fn();

vi.mock("@xstate/react", () => ({
  useActor: () => mockUseActor(),
}));

const theme = createTheme();

const renderNavBar = (notificationsContext: any) => {
  const mockNotificationsService = {
    state: {
      context: notificationsContext,
    },
  };

  mockUseActor.mockReturnValue([
    {
      context: notificationsContext,
    },
    vi.fn(),
  ]);

  return render(
    <MemoryRouter>
      <ThemeProvider theme={theme}>
        <NavBar
          drawerOpen={false}
          toggleDrawer={() => {}}
          notificationsService={mockNotificationsService as any}
        />
      </ThemeProvider>
    </MemoryRouter>
  );
};

describe("NotificationBadge", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("should hide badge when notifications are undefined", () => {
    const notificationsContext = {
      results: undefined,
    };

    renderNavBar(notificationsContext);

    const badgeContainer = document.querySelector('[data-test="nav-top-notifications-count"]');
    expect(badgeContainer).not.toBeNull();
    const badge = badgeContainer as HTMLElement;
    expect(badge).toBeDefined();

    // Material-UI Badge renders the badge element but hides it when badgeContent is undefined
    const badgeContent = badge.querySelector(".MuiBadge-badge");
    if (badgeContent) {
      const computedStyle = window.getComputedStyle(badgeContent);
      // Material-UI Badge uses transform scale(0) to hide the badge
      expect(
        computedStyle.display === "none" ||
          computedStyle.visibility === "hidden" ||
          computedStyle.opacity === "0" ||
          computedStyle.transform.includes("scale(0)")
      ).toBe(true);
    } else {
      expect(badgeContent).toBeNull();
    }
  });

  it("should hide badge when notifications array is empty", () => {
    const notificationsContext = {
      results: [],
    };

    renderNavBar(notificationsContext);

    const badgeContainer = document.querySelector('[data-test="nav-top-notifications-count"]');
    expect(badgeContainer).not.toBeNull();
    const badge = badgeContainer as HTMLElement;
    expect(badge).toBeDefined();

    const badgeContent = badge.querySelector(".MuiBadge-badge");
    if (badgeContent) {
      const computedStyle = window.getComputedStyle(badgeContent);
      // Material-UI Badge uses transform scale(0) to hide the badge
      expect(
        computedStyle.display === "none" ||
          computedStyle.visibility === "hidden" ||
          computedStyle.opacity === "0" ||
          computedStyle.transform.includes("scale(0)")
      ).toBe(true);
    } else {
      expect(badgeContent).toBeNull();
    }
  });

  it("should display notification count when notifications exist", () => {
    const mockNotifications = [
      { id: 1, type: "payment" },
      { id: 2, type: "like" },
      { id: 3, type: "comment" },
    ];

    const notificationsContext = {
      results: mockNotifications,
    };

    renderNavBar(notificationsContext);

    const badgeContainer = document.querySelector('[data-test="nav-top-notifications-count"]');
    expect(badgeContainer).not.toBeNull();
    const badge = badgeContainer as HTMLElement;
    expect(badge).toBeDefined();

    const badgeContent = badge.querySelector(".MuiBadge-badge");
    expect(badgeContent).not.toBeNull();
    expect(badgeContent?.textContent).toBe("3");
  });

  it("should display correct count for single notification", () => {
    const notificationsContext = {
      results: [{ id: 1, type: "payment" }],
    };

    renderNavBar(notificationsContext);

    const badgeContainer = document.querySelector('[data-test="nav-top-notifications-count"]');
    expect(badgeContainer).not.toBeNull();
    const badge = badgeContainer as HTMLElement;
    const badgeContent = badge.querySelector(".MuiBadge-badge");
    expect(badgeContent).not.toBeNull();
    expect(badgeContent?.textContent).toBe("1");
  });
});
