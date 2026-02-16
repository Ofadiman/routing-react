import { Spinner } from "./Spinner";

describe("Spinner", () => {
  beforeEach(() => {
    cy.mount(<Spinner />);
  });

  it("renders with the correct test id", () => {
    cy.get("[data-test-id='spinner']").should("exist");
  });
});
