\name{sp_resample}
\alias{sp_resample}
\alias{sp_ramp}
\title{Resample a palette to a fixed number of colors}
\description{
Interpolate a palette perceptually (in OKLab) along its ordered color stops,
preserving endpoints. Best suited to sequential and diverging ramps.
}
\usage{
sp_resample(name_or_id, n)

sp_ramp(name_or_id)
}
\arguments{
\item{name_or_id}{A palette name or id (see \code{\link{sp_palette}}).}
\item{n}{Number of colors to return; a positive integer.}
}
\value{
\code{sp_resample()} returns a character vector of \code{n} hex colors.
\code{sp_ramp()} returns a function of one argument \code{n} that produces
\code{n} interpolated hex colors, like \code{grDevices::colorRampPalette}.
}
\examples{
sp_resample("Viridis Heatmap", 7)
ramp <- sp_ramp("Viridis Heatmap")
ramp(3)
}
