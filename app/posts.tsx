import { redirect, type RouteHandlers } from "@remix-run/fetch-router";
import { routes } from "../routes";
import {
  deletePost,
  getAllPosts,
  getPostById,
  createPost,
  updatePost,
} from "./models/post";
import { render } from "./utils/render";
import { Layout } from "./layout";
import { DeletePostButton } from "./assets/DeletePostButton";

export const handlers: RouteHandlers<typeof routes.posts> = {
  // GET /posts
  index: () => {
    const posts = getAllPosts();

    return render(
      <Layout>
        <h1
          css={{
            fontSize: "2.5rem",
            fontWeight: "700",
            color: "#2563eb",
            marginBottom: "2rem",
            borderBottom: "3px solid #e5e7eb",
            paddingBottom: "0.5rem",
          }}
        >
          Posts
        </h1>

        <ul
          css={{
            listStyle: "none",
            padding: 0,
            margin: 0,
            display: "flex",
            flexDirection: "column",
            gap: "0.75rem",
          }}
        >
          {posts.map((post) => (
            <li
              key={post.id}
              css={{
                padding: "1rem",
                backgroundColor: "#f9fafb",
                borderRadius: "0.5rem",
                border: "1px solid #e5e7eb",
                transition: "all 0.2s ease",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                "&:hover": {
                  backgroundColor: "#f3f4f6",
                  borderColor: "#2563eb",
                  transform: "translateX(4px)",
                },
              }}
            >
              <a
                href={routes.posts.show.href({ postId: post.id })}
                css={{
                  color: "#1f2937",
                  textDecoration: "none",
                  fontSize: "1.125rem",
                  fontWeight: "500",
                  padding: "0.5rem",
                  flex: 1,
                  "&:hover": {
                    color: "#2563eb",
                  },
                }}
              >
                {post.title}
              </a>
              <div
                css={{ display: "flex", gap: "0.5rem", alignItems: "center" }}
              >
                <a
                  href={routes.posts.edit.href({ postId: post.id })}
                  css={{
                    padding: "0.5rem 1rem",
                    fontSize: "0.875rem",
                    fontWeight: "500",
                    color: "#2563eb",
                    backgroundColor: "#eff6ff",
                    border: "1px solid #2563eb",
                    borderRadius: "0.375rem",
                    textDecoration: "none",
                    transition: "all 0.2s ease",
                    "&:hover": {
                      backgroundColor: "#2563eb",
                      color: "#ffffff",
                    },
                  }}
                >
                  Edit
                </a>
                <DeletePostButton postId={post.id} />
              </div>
            </li>
          ))}
        </ul>
      </Layout>
    );
  },
  // GET /posts/:postId
  show: ({ params }) => {
    const post = getPostById(params.postId);

    if (!post) {
      return new Response("Post not found", { status: 404 });
    }

    return render(
      <Layout>
        <div css={{ maxWidth: "800px" }}>
          <div
            css={{
              marginBottom: "2rem",
              display: "flex",
              alignItems: "center",
              gap: "1rem",
            }}
          >
            <a
              href={routes.posts.index.href()}
              css={{
                color: "#6b7280",
                textDecoration: "none",
                fontSize: "0.875rem",
                "&:hover": {
                  color: "#2563eb",
                },
              }}
            >
              ← Back to Posts
            </a>
          </div>

          <article>
            <header css={{ marginBottom: "2rem" }}>
              <h1
                css={{
                  fontSize: "3rem",
                  fontWeight: "700",
                  color: "#1f2937",
                  marginBottom: "1rem",
                  lineHeight: 1.2,
                }}
              >
                {post.title}
              </h1>
              <div
                css={{
                  display: "flex",
                  gap: "1rem",
                  alignItems: "center",
                }}
              >
                <a
                  href={routes.posts.edit.href({ postId: post.id })}
                  css={{
                    padding: "0.5rem 1rem",
                    fontSize: "0.875rem",
                    fontWeight: "500",
                    color: "#2563eb",
                    backgroundColor: "#eff6ff",
                    border: "1px solid #2563eb",
                    borderRadius: "0.375rem",
                    textDecoration: "none",
                    transition: "all 0.2s ease",
                    "&:hover": {
                      backgroundColor: "#2563eb",
                      color: "#ffffff",
                    },
                  }}
                >
                  Edit
                </a>
                <DeletePostButton postId={post.id} />
              </div>
            </header>

            <div
              css={{
                padding: "2rem",
                backgroundColor: "#f9fafb",
                borderRadius: "0.5rem",
                border: "1px solid #e5e7eb",
              }}
            >
              <p
                css={{
                  fontSize: "1.125rem",
                  lineHeight: 1.8,
                  color: "#374151",
                  margin: 0,
                  whiteSpace: "pre-wrap",
                }}
              >
                {post.content}
              </p>
            </div>
          </article>
        </div>
      </Layout>
    );
  },
  // GET /posts/new
  new: () => {
    return render(
      <Layout>
        <h1
          css={{
            fontSize: "2.5rem",
            fontWeight: "700",
            color: "#2563eb",
            marginBottom: "2rem",
            borderBottom: "3px solid #e5e7eb",
            paddingBottom: "0.5rem",
          }}
        >
          New Post
        </h1>

        <form
          method="POST"
          action={routes.posts.create.href()}
          css={{
            display: "flex",
            flexDirection: "column",
            gap: "1.5rem",
            maxWidth: "600px",
          }}
        >
          <div
            css={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}
          >
            <label
              htmlFor="title"
              css={{
                fontSize: "1rem",
                fontWeight: "600",
                color: "#374151",
              }}
            >
              Title
            </label>
            <input
              type="text"
              id="title"
              name="title"
              required
              css={{
                padding: "0.75rem",
                fontSize: "1rem",
                border: "1px solid #e5e7eb",
                borderRadius: "0.375rem",
                "&:focus": {
                  outline: "none",
                  borderColor: "#2563eb",
                  boxShadow: "0 0 0 3px rgba(37, 99, 235, 0.1)",
                },
              }}
            />
          </div>

          <div
            css={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}
          >
            <label
              htmlFor="content"
              css={{
                fontSize: "1rem",
                fontWeight: "600",
                color: "#374151",
              }}
            >
              Content
            </label>
            <textarea
              id="content"
              name="content"
              required
              rows={10}
              css={{
                padding: "0.75rem",
                fontSize: "1rem",
                border: "1px solid #e5e7eb",
                borderRadius: "0.375rem",
                fontFamily: "inherit",
                resize: "vertical",
                "&:focus": {
                  outline: "none",
                  borderColor: "#2563eb",
                  boxShadow: "0 0 0 3px rgba(37, 99, 235, 0.1)",
                },
              }}
            />
          </div>

          <div css={{ display: "flex", gap: "1rem" }}>
            <button
              type="submit"
              css={{
                padding: "0.75rem 1.5rem",
                fontSize: "1rem",
                fontWeight: "600",
                color: "#ffffff",
                backgroundColor: "#2563eb",
                border: "none",
                borderRadius: "0.375rem",
                cursor: "pointer",
                transition: "background-color 0.2s ease",
                "&:hover": {
                  backgroundColor: "#1d4ed8",
                },
              }}
            >
              Create Post
            </button>
            <a
              href={routes.posts.index.href()}
              css={{
                padding: "0.75rem 1.5rem",
                fontSize: "1rem",
                fontWeight: "600",
                color: "#374151",
                backgroundColor: "#f3f4f6",
                border: "none",
                borderRadius: "0.375rem",
                textDecoration: "none",
                display: "inline-block",
                transition: "background-color 0.2s ease",
                "&:hover": {
                  backgroundColor: "#e5e7eb",
                },
              }}
            >
              Cancel
            </a>
          </div>
        </form>
      </Layout>
    );
  },
  // POST /posts
  create: async ({ formData }) => {
    const title = formData.get("title") as string;
    const content = formData.get("content") as string;

    if (!title || !content) {
      return new Response("Title and content are required", { status: 400 });
    }

    createPost(title, content);
    return redirect(routes.posts.index.href());
  },
  // GET /posts/:postId/edit
  edit: ({ params }) => {
    const post = getPostById(params.postId);

    if (!post) {
      return new Response("Post not found", { status: 404 });
    }

    return render(
      <Layout>
        <h1
          css={{
            fontSize: "2.5rem",
            fontWeight: "700",
            color: "#2563eb",
            marginBottom: "2rem",
            borderBottom: "3px solid #e5e7eb",
            paddingBottom: "0.5rem",
          }}
        >
          Edit Post
        </h1>

        <form
          method="POST"
          action={routes.posts.update.href({ postId: params.postId })}
          css={{
            display: "flex",
            flexDirection: "column",
            gap: "1.5rem",
            maxWidth: "600px",
          }}
        >
          <input type="hidden" name="_method" value="PUT" />

          <div
            css={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}
          >
            <label
              htmlFor="title"
              css={{
                fontSize: "1rem",
                fontWeight: "600",
                color: "#374151",
              }}
            >
              Title
            </label>
            <input
              type="text"
              id="title"
              name="title"
              required
              value={post.title}
              css={{
                padding: "0.75rem",
                fontSize: "1rem",
                border: "1px solid #e5e7eb",
                borderRadius: "0.375rem",
                "&:focus": {
                  outline: "none",
                  borderColor: "#2563eb",
                  boxShadow: "0 0 0 3px rgba(37, 99, 235, 0.1)",
                },
              }}
            />
          </div>

          <div
            css={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}
          >
            <label
              htmlFor="content"
              css={{
                fontSize: "1rem",
                fontWeight: "600",
                color: "#374151",
              }}
            >
              Content
            </label>
            <textarea
              id="content"
              name="content"
              required
              rows={10}
              css={{
                padding: "0.75rem",
                fontSize: "1rem",
                border: "1px solid #e5e7eb",
                borderRadius: "0.375rem",
                fontFamily: "inherit",
                resize: "vertical",
                "&:focus": {
                  outline: "none",
                  borderColor: "#2563eb",
                  boxShadow: "0 0 0 3px rgba(37, 99, 235, 0.1)",
                },
              }}
            >
              {post.content}
            </textarea>
          </div>

          <div css={{ display: "flex", gap: "1rem" }}>
            <button
              type="submit"
              css={{
                padding: "0.75rem 1.5rem",
                fontSize: "1rem",
                fontWeight: "600",
                color: "#ffffff",
                backgroundColor: "#2563eb",
                border: "none",
                borderRadius: "0.375rem",
                cursor: "pointer",
                transition: "background-color 0.2s ease",
                "&:hover": {
                  backgroundColor: "#1d4ed8",
                },
              }}
            >
              Update Post
            </button>
            <a
              href={routes.posts.index.href()}
              css={{
                padding: "0.75rem 1.5rem",
                fontSize: "1rem",
                fontWeight: "600",
                color: "#374151",
                backgroundColor: "#f3f4f6",
                border: "none",
                borderRadius: "0.375rem",
                textDecoration: "none",
                display: "inline-block",
                transition: "background-color 0.2s ease",
                "&:hover": {
                  backgroundColor: "#e5e7eb",
                },
              }}
            >
              Cancel
            </a>
          </div>
        </form>
      </Layout>
    );
  },
  // PUT /posts/:postId
  update: async ({ params, formData }) => {
    const title = formData.get("title") as string;
    const content = formData.get("content") as string;

    if (!title || !content) {
      return new Response("Title and content are required", { status: 400 });
    }

    const post = updatePost(params.postId, title, content);
    if (!post) {
      return new Response("Post not found", { status: 404 });
    }

    return redirect(routes.posts.index.href());
  },
  // DELETE /posts/:postId
  destroy: ({ params }) => {
    const success = deletePost(params.postId);
    if (success) {
      return new Response("Post deleted");
    } else {
      return new Response("Post not found", { status: 404 });
    }
  },
};
