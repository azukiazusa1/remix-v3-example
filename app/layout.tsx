import type { Remix } from "@remix-run/dom";

import { routes } from "../routes.ts";

export function Document({
  title = "my remix app",
  children,
}: {
  title?: string;
  children?: Remix.RemixNode;
}) {
  return (
    <html lang="en">
      <head>
        <meta charSet="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <script
          type="module"
          async
          src={routes.assets.href({ path: "entry.js" })}
        />
        <title>{title}</title>
      </head>
      <body
        css={{
          margin: 0,
          padding: 0,
          fontFamily:
            '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',
          backgroundColor: "#ffffff",
          color: "#1f2937",
          lineHeight: 1.6,
        }}
      >
        {children}
      </body>
    </html>
  );
}

export function Layout({ children }: { children?: Remix.RemixNode }) {
  return (
    <Document>
      <header
        css={{
          backgroundColor: "#1f2937",
          borderBottom: "4px solid #2563eb",
          boxShadow: "0 2px 4px rgba(0, 0, 0, 0.1)",
        }}
      >
        <nav
          css={{
            maxWidth: "1200px",
            margin: "0 auto",
            padding: "1rem 2rem",
            display: "flex",
            gap: "2rem",
            alignItems: "center",
          }}
        >
          <a
            href={routes.about.href()}
            css={{
              color: "#f9fafb",
              textDecoration: "none",
              fontSize: "1rem",
              fontWeight: "500",
              padding: "0.5rem 1rem",
              borderRadius: "0.375rem",
              transition: "all 0.2s ease",
              "&:hover": {
                backgroundColor: "#374151",
                color: "#60a5fa",
              },
            }}
          >
            About
          </a>
          <a
            href={routes.posts.index.href()}
            css={{
              color: "#f9fafb",
              textDecoration: "none",
              fontSize: "1rem",
              fontWeight: "500",
              padding: "0.5rem 1rem",
              borderRadius: "0.375rem",
              transition: "all 0.2s ease",
              "&:hover": {
                backgroundColor: "#374151",
                color: "#60a5fa",
              },
            }}
          >
            Posts
          </a>
          <a
            href={routes.posts.new.href()}
            css={{
              color: "#f9fafb",
              textDecoration: "none",
              fontSize: "1rem",
              fontWeight: "500",
              padding: "0.5rem 1rem",
              borderRadius: "0.375rem",
              transition: "all 0.2s ease",
              "&:hover": {
                backgroundColor: "#374151",
                color: "#60a5fa",
              },
            }}
          >
            New Post
          </a>
        </nav>
      </header>
      <main
        css={{
          maxWidth: "1200px",
          margin: "0 auto",
          padding: "2rem",
        }}
      >
        <div>{children}</div>
      </main>
    </Document>
  );
}
