import React from "react";
import { describe, expect, it, beforeEach, afterEach, vi } from "vitest";
import { render } from "@testing-library/react";
import { interpret } from "xstate";
import { ThemeProvider } from "@mui/material/styles";
import { createTheme } from "@mui/material/styles";
import NavBar from "../components/NavBar";
import { dataMachine } from "../machines/dataMachine";

vi.mock("react-router-dom", () => ({
  Link: ({ children, ...props }: any) => <a {...props}>{children}</a>,
  useLocation: () => ({ pathname: "/" }),
  useRouteMatch: () => ({ path: "/", url: "/", isExact: true, params: {} }),
}));

const theme = createTheme();

describe("NavBar Notification Badge", () => {
  let notificationsService: any;
  const mockToggleDrawer = () => {};

  beforeEach(() => {
    notificationsService = interpret(dataMachine("notifications"));
    notificationsService.start();
  });

  afterEach(() => {
    notificationsService.stop();
  });

  const renderNavBar = (drawerOpen = false) => {
    return render(
      <ThemeProvider theme={theme}>
        <NavBar
          drawerOpen={drawerOpen}
          toggleDrawer={mockToggleDrawer}
          notificationsService={notificationsService}
        />
      </ThemeProvider>
    );
  };

  it("should hide notification badge when notifications array is empty", () => {
    notificationsService.send({
      type: "SUCCESS",
      data: {
        results: [],
        pageData: {},
      },
    });

    const { container } = renderNavBar();

    const notificationButton = container.querySelector('[data-test="nav-top-notifications-link"]');
    expect(notificationButton).not.toBeNull();
    const badge = notificationButton?.querySelector(".MuiBadge-badge");
    expect(badge?.classList.contains("MuiBadge-invisible")).toBe(true);
  });

  it("should hide notification badge when notifications is undefined", () => {
    notificationsService.send({
      type: "SUCCESS",
      data: {
        results: undefined,
        pageData: {},
      },
    });

    const { container } = renderNavBar();

    const notificationButton = container.querySelector('[data-test="nav-top-notifications-link"]');
    expect(notificationButton).not.toBeNull();
    const badge = notificationButton?.querySelector(".MuiBadge-badge");
    expect(badge?.classList.contains("MuiBadge-invisible")).toBe(true);
  });

  it("should hide notification badge when notifications context is null", () => {
    const { container } = renderNavBar();

    const notificationButton = container.querySelector('[data-test="nav-top-notifications-link"]');
    expect(notificationButton).not.toBeNull();
    const badge = notificationButton?.querySelector(".MuiBadge-badge");
    expect(badge?.classList.contains("MuiBadge-invisible")).toBe(true);
  });

  it("should show notification badge when notifications exist", () => {
    const mockNotifications = [
      { id: "1", type: "payment" },
      { id: "2", type: "like" },
    ];

    notificationsService.state.context.results = mockNotifications;

    const { container } = renderNavBar();

    const notificationButton = container.querySelector('[data-test="nav-top-notifications-link"]');
    expect(notificationButton).not.toBeNull();
    const badge = notificationButton?.querySelector(".MuiBadge-badge");
    expect(badge).not.toBeNull();
    expect(badge?.classList.contains("MuiBadge-invisible")).toBe(false);
    expect(badge?.textContent).toBe("2");
  });
});
