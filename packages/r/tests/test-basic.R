library(scipalette)

## catalog loads
stopifnot(length(sp_palettes()) == 800L)

## colors
okabe <- sp_colors("Okabe-Ito")
stopifnot(is.character(okabe), length(okabe) >= 8L, all(grepl("^#[0-9A-Fa-f]{6}$", okabe)))

## lookup by id round-trips to the same palette
first <- sp_palettes()[[1L]]
stopifnot(identical(sp_palette(first$id)$name, first$name))

## resample returns exactly n valid hex colors
r <- sp_resample("Viridis Heatmap", 12L)
stopifnot(length(r) == 12L, all(grepl("^#[0-9A-F]{6}$", r)))
stopifnot(length(sp_resample("Okabe-Ito", 1L)) == 1L)

## ramp is a function of n
stopifnot(length(sp_ramp("Viridis Heatmap")(5L)) == 5L)

## list filters
div <- sp_list(category = "diverging")
stopifnot(is.data.frame(div), nrow(div) > 0L, all(div$category == "diverging"))
cbs <- sp_list(colorblind_safe = TRUE)
stopifnot(all(cbs$colorblind_safe))

## unknown palette errors
stopifnot(inherits(try(sp_palette("definitely-not-a-real-palette"), silent = TRUE), "try-error"))

## ggplot2 scales (only when ggplot2 is available)
if (requireNamespace("ggplot2", quietly = TRUE)) {
  sc <- scale_colour_scipalette("Nature NPG Classic")
  stopifnot(inherits(sc, "Scale"))
  scc <- scale_fill_scipalette("Viridis Heatmap", discrete = FALSE)
  stopifnot(inherits(scc, "Scale"))
}

cat("scipalette tests passed\n")
