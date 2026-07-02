\name{sp_query}
\alias{sp_palettes}
\alias{sp_list}
\alias{sp_palette}
\alias{sp_colors}
\title{Query SciPalette palettes}
\description{
Look up and browse the bundled library of 800+ scientific color palettes.
}
\usage{
sp_palettes()

sp_list(category = NULL, colorblind_safe = FALSE, min_colors = NULL, source = NULL)

sp_palette(name_or_id)

sp_colors(name_or_id)
}
\arguments{
\item{category}{Optional palette category to keep: one of \code{"categorical"},
  \code{"sequential"}, \code{"diverging"}, \code{"heatmap"}.}
\item{colorblind_safe}{If \code{TRUE}, keep only colorblind-safe palettes.}
\item{min_colors}{Optional minimum number of colors.}
\item{source}{Optional substring matched (case-insensitively) against the palette source.}
\item{name_or_id}{A palette name or id. Matching is by exact id, then
  case-insensitive exact name, then a unique case-insensitive substring of the name.}
}
\value{
\code{sp_palettes()} returns a list of palette records (each a named list).
\code{sp_list()} returns a data frame with one row per palette.
\code{sp_palette()} returns a single palette record (a named list).
\code{sp_colors()} returns a character vector of hex colors.
}
\examples{
sp_colors("Okabe-Ito")
head(sp_list(category = "diverging", colorblind_safe = TRUE))
sp_palette("Nature NPG Classic")$colors
}
