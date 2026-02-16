import { Post, type PostProps } from "./Post";

const post: PostProps = {
  title: "Octopuses have three hearts and blue blood",
  body: "Two of their hearts pump blood to the gills, while the third pumps it to the rest of the body.",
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
