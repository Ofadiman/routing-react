import { UserDetails, type UserDetailsProps } from "./UserDetails";

const user: UserDetailsProps = {
  name: "Leanne Graham",
  username: "Bret",
  email: "Sincere@april.biz",
  phone: "1-770-736-8031 x56442",
  website: "hildegard.org",
  address: {
    street: "Kulas Light",
    suite: "Apt. 556",
    city: "Gwenborough",
    zipcode: "92998-3874",
  },
  company: {
    name: "Romaguera-Crona",
  },
};

describe("UserDetails", () => {
  beforeEach(() => {
    cy.mount(
      <UserDetails
        name={user.name}
        username={user.username}
        email={user.email}
        phone={user.phone}
        website={user.website}
        address={user.address}
        company={user.company}
      />,
    );
  });

  it("renders the user name", () => {
    cy.contains("h2", "Leanne Graham").should("be.visible");
  });

  it("renders the username with @ prefix", () => {
    cy.contains("@Bret").should("be.visible");
  });

  it("renders the email", () => {
    cy.contains("Sincere@april.biz").should("be.visible");
  });

  it("renders the phone number", () => {
    cy.contains("1-770-736-8031 x56442").should("be.visible");
  });

  it("renders the website", () => {
    cy.contains("hildegard.org").should("be.visible");
  });

  it("renders the full address", () => {
    cy.contains("Kulas Light, Apt. 556, Gwenborough 92998-3874").should(
      "be.visible",
    );
  });

  it("renders the company name", () => {
    cy.contains("Romaguera-Crona").should("be.visible");
  });
});
