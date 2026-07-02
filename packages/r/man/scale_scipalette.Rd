\name{scale_scipalette}
\alias{scale_colour_scipalette}
\alias{scale_color_scipalette}
\alias{scale_fill_scipalette}
\title{ggplot2 color and fill scales for a SciPalette palette}
\description{
Use any SciPalette palette as a \pkg{ggplot2} scale. Requires the \pkg{ggplot2}
package (in \code{Suggests}).
}
\usage{
scale_colour_scipalette(name, discrete = TRUE, ...)

scale_color_scipalette(name, discrete = TRUE, ...)

scale_fill_scipalette(name, discrete = TRUE, ...)
}
\arguments{
\item{name}{A palette name or id (see \code{\link{sp_palette}}).}
\item{discrete}{If \code{TRUE} (default) a discrete scale drawn from the
  palette's colors; if \code{FALSE} a continuous gradient across the palette.}
\item{...}{Passed to the underlying \pkg{ggplot2} scale.}
}
\value{
A \pkg{ggplot2} scale that can be added to a plot with \code{+}.
}
\examples{
\dontrun{
library(ggplot2)
ggplot(mtcars, aes(wt, mpg, colour = factor(cyl))) +
  geom_point() +
  scale_colour_scipalette("Okabe-Ito")
}
}
