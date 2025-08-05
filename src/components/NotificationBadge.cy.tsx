import React from "react";
import NotificationBadge from "./NotificationBadge";

describe("NotificationBadge", () => {
  it("hides badge when count is zero", () => {
    cy.mount(<NotificationBadge count={0} />);
    cy.get("[data-test=nav-top-notifications-count]").should("not.contain.text");
  });

  it("hides badge when count is undefined", () => {
    cy.mount(<NotificationBadge />);
    cy.get("[data-test=nav-top-notifications-count]").should("not.contain.text");
  });

  it("hides badge when count is null", () => {
    cy.mount(<NotificationBadge count={null as any} />);
    cy.get("[data-test=nav-top-notifications-count]").should("not.contain.text");
  });

  it("displays correct count for positive numbers", () => {
    cy.mount(<NotificationBadge count={5} />);
    cy.get("[data-test=nav-top-notifications-count]").should("contain.text", "5");
  });

  it("displays correct count for single digit", () => {
    cy.mount(<NotificationBadge count={1} />);
    cy.get("[data-test=nav-top-notifications-count]").should("contain.text", "1");
  });

  it("displays correct count for large numbers", () => {
    cy.mount(<NotificationBadge count={99} />);
    cy.get("[data-test=nav-top-notifications-count]").should("contain.text", "99");
  });

  it("displays correct count for very large numbers", () => {
    cy.mount(<NotificationBadge count={999} />);
    cy.get("[data-test=nav-top-notifications-count]").should("contain.text", "99+");
  });

  it("calls onClick when clicked", () => {
    const onClickSpy = cy.spy().as("onClickSpy");
    cy.mount(<NotificationBadge count={3} onClick={onClickSpy} data-test="test-badge" />);
    cy.get("[data-test=test-badge]").click();
    cy.get("@onClickSpy").should("have.been.called");
  });

  it("applies custom styling classes", () => {
    const customClasses = { badge: "custom-badge-class" };
    cy.mount(<NotificationBadge count={1} badgeClasses={customClasses} />);
    cy.get(".MuiBadge-badge").should("have.class", "custom-badge-class");
  });

  it("renders with custom size", () => {
    cy.mount(<NotificationBadge count={5} size="small" data-test="small-badge" />);
    cy.get("[data-test=small-badge]").should("exist");
    cy.get(".MuiIconButton-sizeSmall").should("exist");
  });

  it("renders with custom color", () => {
    cy.mount(<NotificationBadge count={3} color="primary" data-test="primary-badge" />);
    cy.get("[data-test=primary-badge]").should("exist");
    cy.get(".MuiIconButton-colorPrimary").should("exist");
  });

  it("renders notification icon", () => {
    cy.mount(<NotificationBadge count={2} />);
    cy.get("svg[data-testid=NotificationsIcon]").should("exist");
  });
});
