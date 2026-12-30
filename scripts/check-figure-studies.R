# Optional release check. From the repository root after npm run build:
# Rscript scripts/check-figure-studies.R   (requires colorspace and jsonlite)
source("packages/r/R/scipalette.R")
read_studies <- function(collection, expected = 30L) {
  path <- file.path("dist", "research", collection, "palettes.json")
  studies <- jsonlite::fromJSON(path, simplifyVector = FALSE)
  stopifnot(length(studies) == expected)
  studies
}
studies <- c(read_studies("figure-studies"), read_studies("muted-journals"), read_studies("figure-notes", 10L))
stopifnot(!anyDuplicated(vapply(studies, function(p) p$id, "")))
models <- list(protan = colorspace::protan, deutan = colorspace::deutan, tritan = colorspace::tritan)
oklab <- function(hex) t(vapply(hex, .sp_hex_to_oklab, numeric(3), USE.NAMES = FALSE))
grayscale <- function(hex) {
  rgb <- grDevices::col2rgb(hex)
  floor(drop(c(0.299, 0.587, 0.114) %*% rgb) + 0.5)
}

# Match the intended shape independently of the simulated values. When the
# center represents zero, both arms must remain ordered up to that point.
smallest_gap <- Inf
smallest_step <- Inf
for (palette in studies) {
  colors <- unlist(palette$colors)
  categorical <- palette$scale == "categorical"
  direction <- sign(diff(oklab(colors)[, 1]))
  if (!categorical) {
    runs <- rle(direction)
    expected <- if (palette$scale == "diverging") c(4L, 4L) else 8L
    stopifnot(identical(runs$lengths, expected), all(direction != 0))
  }
  for (model in names(models)) {
    for (severity in seq(0, 1, 0.1)) {
      simulated <- models[[model]](colors, severity = severity, linear = TRUE)
      lab <- oklab(simulated)
      context <- sprintf("%s (%s %.1f)", palette$name, model, severity)
      if (categorical) {
        gap <- min(stats::dist(lab))
        if (gap < 0.06) stop(context, " has a pair closer than 0.06 in OKLab")
        smallest_gap <- min(smallest_gap, gap)
      } else {
        step <- min(diff(lab[, 1]) * direction)
        if (step <= 0 || any(diff(grayscale(simulated)) * direction <= 0)) {
          stop(context, " lost lightness or grayscale order")
        }
        smallest_step <- min(smallest_step, step)
      }
    }
  }
}
cat(sprintf("%d designs, %d models, 11 severities. Min group gap %.4f. Min ordered L step %.4f.\n",
            length(studies), length(models), smallest_gap, smallest_step))
