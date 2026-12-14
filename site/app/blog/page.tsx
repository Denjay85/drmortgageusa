import type { Metadata } from "next";
import { PageShell } from "../site-components";
import BlogLibrary from "./BlogLibrary";
import { blogCollectionSchema } from "../entity-schema";

export const metadata: Metadata = {
  title: "Florida Mortgage Blog",
  alternates: { canonical: "/blog" },
  description:
    "Search recent Florida mortgage answers from Dennis Ross, including VA, FHA, self-employed, homebuying, and homeowner guidance.",
};

export default function BlogPage() {
  return (
    <PageShell>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(blogCollectionSchema),
        }}
      />
      <BlogLibrary full />
    </PageShell>
  );
}
