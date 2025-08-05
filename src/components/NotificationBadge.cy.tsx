import React from "react";
import NotificationBadge from "./NotificationBadge";

describe("NotificationBadge", () => {
  it("should hide badge when count is undefined", () => {
    cy.mount(<NotificationBadge />);
    cy.get("[data-test=notification-badge]").should("exist");
    cy.get("[data-test=notification-badge] .MuiBadge-badge").should(
      "have.class",
      "MuiBadge-invisible"
    );
  });

  it("should hide badge when count is 0", () => {
    cy.mount(<NotificationBadge count={0} />);
    cy.get("[data-test=notification-badge]").should("exist");
    cy.get("[data-test=notification-badge] .MuiBadge-badge").should(
      "have.class",
      "MuiBadge-invisible"
    );
  });

  it("should show badge with correct count when count is positive", () => {
    cy.mount(<NotificationBadge count={5} />);
    cy.get("[data-test=notification-badge]").should("exist");
    cy.get("[data-test=notification-badge] .MuiBadge-badge").should("contain", "5");
  });

  it("should show badge with large numbers", () => {
    cy.mount(<NotificationBadge count={99} />);
    cy.get("[data-test=notification-badge] .MuiBadge-badge").should("contain", "99");
  });

  it("should use custom data-test attribute", () => {
    cy.mount(<NotificationBadge count={3} dataTest="custom-badge" />);
    cy.get("[data-test=custom-badge]").should("exist");
    cy.get("[data-test=custom-badge] .MuiBadge-badge").should("contain", "3");
  });

  it("should apply custom className", () => {
    cy.mount(<NotificationBadge count={1} className="custom-badge-style" />);
    cy.get("[data-test=notification-badge] .MuiBadge-badge").should(
      "have.class",
      "custom-badge-style"
    );
  });
});
