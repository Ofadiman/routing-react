describe("Navigation", () => {
  it("renders 10 users on the home page", () => {
    cy.visit("/");
    cy.contains("h1", "Users").should("be.visible");
    cy.get("a[href*='/users/']").should("have.length", 10);
  });

  it("navigates to a user's posts and renders 10 posts", () => {
    cy.visit("/");
    cy.contains("Leanne Graham").click();
    cy.contains("h1", "Leanne Graham's Posts").should("be.visible");
    cy.get("h2").should("have.length", 10);
  });

  it("navigates back to the home page using the Home button", () => {
    cy.visit("/");
    cy.contains("Leanne Graham").click();
    cy.contains("h1", "Leanne Graham's Posts").should("be.visible");
    cy.contains("a", "Home").click();
    cy.contains("h1", "Users").should("be.visible");
    cy.get("a[href*='/users/']").should("have.length", 10);
  });
});
