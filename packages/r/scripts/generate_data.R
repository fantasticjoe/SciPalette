#!/usr/bin/env Rscript
# Regenerate packages/r/inst/extdata/palettes.json from the built site catalog.
#
# From the repo root, refresh the catalog first, then run this script:
#   npm run build
#   Rscript packages/r/scripts/generate_data.R

suppressMessages(library(jsonlite))

catalog <- fromJSON("dist/palettes/catalog.json", simplifyVector = TRUE, simplifyDataFrame = FALSE)
keep <- c("id", "name", "description", "category", "colors", "recommendedFor",
          "tags", "colorblindSafe", "colorblindScore", "background", "source")

out <- list(
  schemaVersion = catalog$schemaVersion,
  generatedAt = catalog$generatedAt,
  count = catalog$count,
  palettes = lapply(catalog$palettes, function(p) p[keep])
)

write_json(out, "packages/r/inst/extdata/palettes.json", auto_unbox = TRUE, null = "null")
cat("wrote", out$count, "palettes\n")
