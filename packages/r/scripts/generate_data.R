#!/usr/bin/env Rscript
# Refresh only the R bundle from the repository root after running npm run build.
status <- system2("node", c("scripts/sync-catalog.mjs", "r"))
if (status != 0L) quit(status = status)
