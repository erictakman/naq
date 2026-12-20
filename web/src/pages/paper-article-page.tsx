import { getRouteApi } from "@tanstack/react-router";

import { ArticlePage } from "@/components/blocks/paper/article-page";
import { relatedArticles, upcomingEvents } from "@/lib/paper";

const routeApi = getRouteApi("/paper/$articleSlug");

export function PaperArticlePage() {
  const article = routeApi.useLoaderData();

  return (
    <ArticlePage
      article={article}
      relatedArticles={relatedArticles}
      upcomingEvents={upcomingEvents}
    />
  );
}
