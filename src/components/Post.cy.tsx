import { Post, type PostProps } from "./Post";

const post: PostProps = {
  title:
    "sunt aut facere repellat provident occaecati excepturi optio reprehenderit",
  body: "quia et suscipit suscipit recusandae consequuntur expedita",
};

describe("Post", () => {
  beforeEach(() => {
    cy.mount(<Post title={post.title} body={post.body} />);
  });

  it("renders the post title", () => {
    cy.contains("h2", post.title).should("be.visible");
  });

  it("renders the post body", () => {
    cy.contains(post.body).should("be.visible");
  });
});
