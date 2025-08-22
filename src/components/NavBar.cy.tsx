import React from "react";
import { interpret } from "xstate";
import { MemoryRouter } from "react-router-dom";
import NavBar from "./NavBar";
import { dataMachine } from "../machines/dataMachine";

describe("NavBar NotificationBadge", () => {
  let mockNotificationsService;

  beforeEach(() => {
    const mockNotificationsMachine = dataMachine("notifications").withConfig({
      services: {
        fetchData: async () => ({ results: [], pageData: {} }),
      },
    });

    mockNotificationsService = interpret(mockNotificationsMachine);
    mockNotificationsService.start();
  });

  it("should hide notification badge when there are zero notifications", () => {
    mockNotificationsService.send("FETCH");

    cy.mount(
      <MemoryRouter>
        <NavBar
          drawerOpen={false}
          toggleDrawer={() => {}}
          notificationsService={mockNotificationsService}
        />
      </MemoryRouter>
    );

    cy.get("[data-test=nav-top-notifications-count]").should("not.have.text");
  });

  it("should show notification badge count when there are notifications", () => {
    const mockNotificationsMachineWithData = dataMachine("notifications").withConfig({
      services: {
        fetchData: async () => ({
          results: [
            { id: 1, message: "Test notification 1" },
            { id: 2, message: "Test notification 2" },
            { id: 3, message: "Test notification 3" },
          ],
          pageData: {},
        }),
      },
    });

    const serviceWithData = interpret(mockNotificationsMachineWithData);
    serviceWithData.start();
    serviceWithData.send("FETCH");

    cy.mount(
      <MemoryRouter>
        <NavBar drawerOpen={false} toggleDrawer={() => {}} notificationsService={serviceWithData} />
      </MemoryRouter>
    );

    cy.get("[data-test=nav-top-notifications-count]").should("have.text", "3");
  });
});
