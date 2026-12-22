import { defineConfig } from "sanity";
import { structureTool } from "sanity/structure";
import { siteSettings } from "./src/sanity/schemaTypes/site-settings";

export default defineConfig({
  name: "rabira-website",
  title: "Rabira Website Content",
  projectId: "vo9lutw5",
  dataset: "production",
  plugins: [
    structureTool({
      structure: (S) =>
        S.list()
          .title("Website")
          .items([
            S.listItem()
              .title("Website content")
              .id("site-settings")
              .child(
                S.document()
                  .schemaType("siteSettings")
                  .documentId("site-settings"),
              ),
          ]),
    }),
  ],
  schema: {
    types: [siteSettings],
  },
});
