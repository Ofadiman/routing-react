import { Counter, COUNTER_LABELS } from "./Counter";

describe(Counter.name, () => {
  it("should render initial count", () => {
    cy.mount(<Counter initialCount={5} />);

    cy.contains(COUNTER_LABELS.COUNT(5)).should("exist");
  });

  it("should increment counter by 1", () => {
    cy.mount(<Counter initialCount={0} />);

    cy.contains(COUNTER_LABELS.INCREMENT()).click();
    cy.contains(COUNTER_LABELS.COUNT(1)).should("exist");

    cy.contains(COUNTER_LABELS.INCREMENT()).click();
    cy.contains(COUNTER_LABELS.COUNT(2)).should("exist");

    cy.contains(COUNTER_LABELS.INCREMENT()).click();
    cy.contains(COUNTER_LABELS.COUNT(3)).should("exist");
  });

  it("should decrement counter by 1", () => {
    cy.mount(<Counter initialCount={0} />);

    cy.contains(COUNTER_LABELS.DECREMENT()).click();
    cy.contains(COUNTER_LABELS.COUNT(-1)).should("exist");

    cy.contains(COUNTER_LABELS.DECREMENT()).click();
    cy.contains(COUNTER_LABELS.COUNT(-2)).should("exist");

    cy.contains(COUNTER_LABELS.DECREMENT()).click();
    cy.contains(COUNTER_LABELS.COUNT(-3)).should("exist");
  });

  it("should reset counter to initial count", () => {
    cy.mount(<Counter initialCount={0} />);

    cy.contains(COUNTER_LABELS.INCREMENT()).click();
    cy.contains(COUNTER_LABELS.COUNT(1)).should("exist");

    cy.contains(COUNTER_LABELS.RESET()).click();
    cy.contains(COUNTER_LABELS.COUNT(0)).should("exist");

    cy.contains(COUNTER_LABELS.DECREMENT()).click();
    cy.contains(COUNTER_LABELS.COUNT(-1)).should("exist");

    cy.contains(COUNTER_LABELS.RESET()).click();
    cy.contains(COUNTER_LABELS.COUNT(0)).should("exist");
  });
});
