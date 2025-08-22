import React from "react";
import { interpret } from "xstate";
import { MemoryRouter } from "react-router-dom";
import NavBar from "./NavBar";
import { notificationsMachine } from "../machines/notificationsMachine";

describe("NavBar NotificationBadge", () => {
  let notificationsService;

  beforeEach(() => {
    notificationsService = interpret(notificationsMachine);
    notificationsService.start();
  });

  it("hides notification badge when there are 0 notifications", () => {
    const mockToggleDrawer = cy.stub();
    notificationsService.state.context.results = [];

    cy.mount(
      <MemoryRouter>
        <NavBar
          drawerOpen={false}
          toggleDrawer={mockToggleDrawer}
          notificationsService={notificationsService}
        />
      </MemoryRouter>
    );

    cy.get("[data-test=nav-top-notifications-count]")
      .find(".MuiBadge-badge")
      .should("have.class", "MuiBadge-invisible");
  });

  it("shows notification badge with count when there are notifications", () => {
    const mockToggleDrawer = cy.stub();
    const mockNotifications = [
      { id: 1, type: "payment" },
      { id: 2, type: "like" },
      { id: 3, type: "comment" },
    ];
    notificationsService.state.context.results = mockNotifications;

    cy.mount(
      <MemoryRouter>
        <NavBar
          drawerOpen={false}
          toggleDrawer={mockToggleDrawer}
          notificationsService={notificationsService}
        />
      </MemoryRouter>
    );

    cy.get("[data-test=nav-top-notifications-count]")
      .find(".MuiBadge-badge")
      .should("not.have.class", "MuiBadge-invisible")
      .and("contain.text", "3");
  });

  it("hides notification badge when notifications array is undefined", () => {
    const mockToggleDrawer = cy.stub();
    notificationsService.state.context.results = undefined;

    cy.mount(
      <MemoryRouter>
        <NavBar
          drawerOpen={false}
          toggleDrawer={mockToggleDrawer}
          notificationsService={notificationsService}
        />
      </MemoryRouter>
    );

    cy.get("[data-test=nav-top-notifications-count]")
      .find(".MuiBadge-badge")
      .should("have.class", "MuiBadge-invisible");
  });
});
