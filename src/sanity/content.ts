import { cacheLife } from "next/cache";
import { sanityFetch } from "./live";
import { SITE_CONTENT_QUERY } from "./queries";

export async function getPublishedSiteContent() {
  "use cache";
  cacheLife("seconds");

  return sanityFetch({
    query: SITE_CONTENT_QUERY,
    perspective: "published",
    stega: false,
  });
}
