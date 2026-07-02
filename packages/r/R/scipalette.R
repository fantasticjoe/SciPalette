## scipalette: publication-ready scientific color palettes.
## Companion to the SciPalette web library and Python package.

.sp_cache <- new.env(parent = emptyenv())

.sp_load <- function() {
  if (is.null(.sp_cache$palettes)) {
    path <- system.file("extdata", "palettes.json", package = "scipalette")
    if (!nzchar(path)) stop("scipalette data file not found; reinstall the package.")
    doc <- jsonlite::fromJSON(path, simplifyVector = TRUE, simplifyDataFrame = FALSE, simplifyMatrix = FALSE)
    .sp_cache$palettes <- doc$palettes
  }
  .sp_cache$palettes
}

#' All bundled palettes
#' @return A list of palette records (each a named list with id, name, category,
#'   colors, and metadata).
#' @export
sp_palettes <- function() {
  .sp_load()
}

#' Browse palettes as a data frame
#'
#' @param category Optional palette category to keep: one of "categorical",
#'   "sequential", "diverging", "heatmap".
#' @param colorblind_safe If TRUE, keep only colorblind-safe palettes.
#' @param min_colors Optional minimum number of colors.
#' @param source Optional substring matched against the palette source.
#' @return A data frame with one row per palette (name, category, n_colors,
#'   colorblind_safe, colorblind_score, source).
#' @export
sp_list <- function(category = NULL, colorblind_safe = FALSE, min_colors = NULL, source = NULL) {
  pals <- .sp_load()
  keep <- vapply(pals, function(p) {
    if (!is.null(category) && !identical(p$category, category)) return(FALSE)
    if (isTRUE(colorblind_safe) && !isTRUE(p$colorblindSafe)) return(FALSE)
    if (!is.null(min_colors) && length(p$colors) < min_colors) return(FALSE)
    if (!is.null(source) && !grepl(source, if (is.null(p$source)) "" else p$source, ignore.case = TRUE, fixed = FALSE)) return(FALSE)
    TRUE
  }, logical(1))
  pals <- pals[keep]
  data.frame(
    name = vapply(pals, function(p) p$name, character(1)),
    category = vapply(pals, function(p) p$category, character(1)),
    n_colors = vapply(pals, function(p) length(p$colors), integer(1)),
    colorblind_safe = vapply(pals, function(p) isTRUE(p$colorblindSafe), logical(1)),
    colorblind_score = vapply(pals, function(p) as.numeric(p$colorblindScore), numeric(1)),
    source = vapply(pals, function(p) if (is.null(p$source)) NA_character_ else p$source, character(1)),
    stringsAsFactors = FALSE
  )
}

#' Look up one palette
#'
#' Matches by exact id, then case-insensitive exact name, then a unique
#' case-insensitive substring of the name.
#'
#' @param name_or_id Palette name or id.
#' @return The palette record (a named list).
#' @export
sp_palette <- function(name_or_id) {
  pals <- .sp_load()
  key <- tolower(trimws(name_or_id))
  ids <- tolower(vapply(pals, function(p) p$id, character(1)))
  names_lc <- tolower(vapply(pals, function(p) p$name, character(1)))
  hit <- which(ids == key)
  if (!length(hit)) hit <- which(names_lc == key)
  if (!length(hit)) {
    partial <- which(grepl(key, names_lc, fixed = TRUE))
    if (length(partial) == 1L) {
      hit <- partial
    } else if (length(partial) > 1L) {
      stop(sprintf("Ambiguous name '%s'. Matches: %s", name_or_id,
                   paste(vapply(pals[partial][seq_len(min(12L, length(partial)))], function(p) p$name, character(1)), collapse = ", ")))
    }
  }
  if (!length(hit)) stop(sprintf("No palette matching '%s'. Browse with sp_list().", name_or_id))
  pals[[hit[1]]]
}

#' Colors of a palette
#' @param name_or_id Palette name or id.
#' @return A character vector of hex colors.
#' @export
sp_colors <- function(name_or_id) {
  sp_palette(name_or_id)$colors
}

## ---- perceptual (OKLab) resampling ----------------------------------------

.sp_cbrt <- function(x) sign(x) * abs(x)^(1 / 3)

.sp_lin <- function(c) {
  v <- pmax(0, pmin(255, c)) / 255
  ifelse(v <= 0.04045, v / 12.92, ((v + 0.055) / 1.055)^2.4)
}

.sp_hex_to_oklab <- function(hex) {
  hex <- sub("^#", "", hex)
  rgb <- c(strtoi(substr(hex, 1, 2), 16L), strtoi(substr(hex, 3, 4), 16L), strtoi(substr(hex, 5, 6), 16L))
  r <- .sp_lin(rgb[1]); g <- .sp_lin(rgb[2]); b <- .sp_lin(rgb[3])
  l <- 0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b
  m <- 0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b
  s <- 0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b
  lr <- .sp_cbrt(l); mr <- .sp_cbrt(m); sr <- .sp_cbrt(s)
  c(
    0.2104542553 * lr + 0.793617785 * mr - 0.0040720468 * sr,
    1.9779984951 * lr - 2.428592205 * mr + 0.4505937099 * sr,
    0.0259040371 * lr + 0.7827717662 * mr - 0.808675766 * sr
  )
}

.sp_oklab_to_hex <- function(lab) {
  L <- lab[1]; a <- lab[2]; b <- lab[3]
  lr <- (L + 0.3963377774 * a + 0.2158037573 * b)^3
  mr <- (L - 0.1055613458 * a - 0.0638541728 * b)^3
  sr <- (L - 0.0894841775 * a - 1.291485548 * b)^3
  del <- function(v) {
    v <- pmax(0, pmin(1, v))
    ch <- ifelse(v <= 0.0031308, 12.92 * v, 1.055 * v^(1 / 2.4) - 0.055)
    round(ch * 255)
  }
  rgb <- c(
    del(4.0767416621 * lr - 3.3077115913 * mr + 0.2309699292 * sr),
    del(-1.2684380046 * lr + 2.6097574011 * mr - 0.3413193965 * sr),
    del(-0.0041960863 * lr - 0.7034186147 * mr + 1.707614701 * sr)
  )
  sprintf("#%02X%02X%02X", rgb[1], rgb[2], rgb[3])
}

#' Resample a palette to exactly n colors
#'
#' Interpolates perceptually (OKLab) along the ordered color stops, preserving
#' endpoints. Best suited to sequential/diverging ramps.
#'
#' @param name_or_id Palette name or id.
#' @param n Number of colors to return (>= 1).
#' @return A character vector of n hex colors.
#' @export
sp_resample <- function(name_or_id, n) {
  colors <- sp_colors(name_or_id)
  n <- as.integer(n)
  if (is.na(n) || n < 1L) stop("n must be a positive integer.")
  if (length(colors) == 0L) return(character(0))
  if (length(colors) == 1L) return(rep(toupper(colors), n))
  stops <- lapply(colors, .sp_hex_to_oklab)
  last <- length(stops) - 1L
  out <- character(n)
  for (i in seq_len(n)) {
    t <- if (n == 1L) 0 else (i - 1) / (n - 1)
    pos <- t * last
    lo <- floor(pos)
    hi <- min(lo + 1, last)
    f <- pos - lo
    a <- stops[[lo + 1]]; b <- stops[[hi + 1]]
    out[i] <- .sp_oklab_to_hex(a + (b - a) * f)
  }
  out
}

#' Color ramp function for a palette
#'
#' @param name_or_id Palette name or id.
#' @return A function of one argument \code{n} returning n interpolated hex
#'   colors (like \code{grDevices::colorRampPalette}).
#' @export
sp_ramp <- function(name_or_id) {
  force(name_or_id)
  function(n) sp_resample(name_or_id, n)
}

## ---- ggplot2 scales --------------------------------------------------------

.sp_need_ggplot2 <- function() {
  if (!requireNamespace("ggplot2", quietly = TRUE)) {
    stop("ggplot2 is required for scipalette scales. Install it with install.packages('ggplot2').")
  }
}

#' ggplot2 color/fill scales for a SciPalette palette
#'
#' @param name Palette name or id.
#' @param discrete If TRUE (default) a discrete scale using the palette's colors;
#'   if FALSE a continuous gradient across the palette.
#' @param ... Passed to the underlying ggplot2 scale.
#' @return A ggplot2 scale.
#' @export
scale_colour_scipalette <- function(name, discrete = TRUE, ...) {
  .sp_need_ggplot2()
  if (isTRUE(discrete)) {
    cols <- sp_colors(name)
    pal <- function(n) if (n <= length(cols)) cols[seq_len(n)] else sp_resample(name, n)
    ggplot2::discrete_scale(aesthetics = "colour", palette = pal, ...)
  } else {
    ggplot2::scale_colour_gradientn(colours = sp_colors(name), ...)
  }
}

#' @rdname scale_colour_scipalette
#' @export
scale_color_scipalette <- scale_colour_scipalette

#' @rdname scale_colour_scipalette
#' @export
scale_fill_scipalette <- function(name, discrete = TRUE, ...) {
  .sp_need_ggplot2()
  if (isTRUE(discrete)) {
    cols <- sp_colors(name)
    pal <- function(n) if (n <= length(cols)) cols[seq_len(n)] else sp_resample(name, n)
    ggplot2::discrete_scale(aesthetics = "fill", palette = pal, ...)
  } else {
    ggplot2::scale_fill_gradientn(colours = sp_colors(name), ...)
  }
}
