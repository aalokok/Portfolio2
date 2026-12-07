import { defineConfig } from "sanity";
import { structureTool } from "sanity/structure";
import { visionTool } from "@sanity/vision";
import { muxInput } from "sanity-plugin-mux-input";
import { schemaTypes } from "./sanity/schemaTypes";

export default defineConfig({
  name: "default",
  title: "Portfolio",
  basePath: "/studio",
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID!,
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET!,
  plugins: [
    structureTool({
      // Projects list in their hand-set order by default; everything else as usual.
      structure: (S) =>
        S.list()
          .title("Content")
          .items([
            S.documentTypeListItem("project").child(
              S.documentTypeList("project")
                .title("Projects")
                .defaultOrdering([
                  { field: "order", direction: "asc" },
                  { field: "year", direction: "desc" },
                ]),
            ),
            ...S.documentTypeListItems().filter((item) => item.getId() !== "project"),
          ]),
    }),
    visionTool(),
    muxInput(),
  ],
  schema: { types: schemaTypes },
});
