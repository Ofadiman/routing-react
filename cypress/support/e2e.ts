import "./commands";

Cypress.on("uncaught:exception", (err) => {
  if (
    err.message.includes("Hydration failed") ||
    err.message.includes("#418")
  ) {
    return false;
  }
});
