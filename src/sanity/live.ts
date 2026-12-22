import { createClient } from "next-sanity";
import { defineLive } from "next-sanity/live";

export const sanityClient = createClient({
  projectId: "vo9lutw5",
  dataset: "production",
  apiVersion: "2025-02-19",
  useCdn: true,
  perspective: "published",
});

export const { sanityFetch, SanityLive } = defineLive({
  client: sanityClient,
  browserToken: false,
});
