---
title: Data Visualization with ggplot2
level: Intermediate
duration: 75 min
---

## The Grammar of Graphics

ggplot2 is built on a layered grammar: every chart is assembled from a **data** source, **aesthetic mappings** (which variables map to x, y, colour, size…), and one or more **geoms** (the visual marks).

```r
library(ggplot2)

ggplot(data = mpg, aes(x = displ, y = hwy)) +
  geom_point()
```

Each `+` adds a new layer. Layers share the same aesthetics unless you override them locally.

---

## 1. Aesthetic Mappings

```r
# Map a variable to colour and size
ggplot(mpg, aes(x = displ, y = hwy, colour = class, size = cyl)) +
  geom_point(alpha = 0.7)

# Fixed aesthetics go OUTSIDE aes()
ggplot(mpg, aes(x = displ, y = hwy)) +
  geom_point(colour = "steelblue", size = 3, alpha = 0.6)
```

---

## 2. Common Geoms

```r
# Scatter
geom_point()

# Line (time series)
geom_line()

# Smoothed trend
geom_smooth(method = "lm", se = TRUE)

# Bar (counts)
geom_bar()

# Bar (precomputed values)
geom_col()

# Histogram
geom_histogram(bins = 30)

# Box plot
geom_boxplot()

# Density
geom_density()

# Text labels
geom_text(aes(label = name))
geom_label(aes(label = name))
```

---

## 3. Facets — Small Multiples

```r
# Facet by one variable
ggplot(mpg, aes(x = displ, y = hwy)) +
  geom_point() +
  facet_wrap(~ class)

# Facet grid — rows × columns
ggplot(mpg, aes(x = displ, y = hwy)) +
  geom_point() +
  facet_grid(drv ~ cyl)
```

---

## 4. Scales and Colours

```r
# Continuous colour scale
ggplot(mpg, aes(x = displ, y = hwy, colour = cty)) +
  geom_point() +
  scale_colour_viridis_c()

# Discrete colour palette
ggplot(mpg, aes(x = class, fill = class)) +
  geom_bar() +
  scale_fill_brewer(palette = "Set2")

# Manual colours
scale_colour_manual(values = c("red", "blue", "green"))

# Axis limits and labels
scale_x_continuous(limits = c(1, 7), breaks = 1:7)
scale_y_continuous(labels = scales::comma)
```

---

## 5. Themes — Publication Quality

```r
p <- ggplot(mpg, aes(x = displ, y = hwy)) + geom_point()

p + theme_minimal()
p + theme_bw()
p + theme_classic()

# Fine-grained control
p + theme(
  text            = element_text(family = "sans", size = 12),
  plot.title      = element_text(face = "bold", size = 16),
  panel.grid.minor = element_blank(),
  legend.position = "bottom"
) +
  labs(
    title    = "Engine Size vs Highway MPG",
    subtitle = "Each point is one car model",
    x        = "Engine Displacement (L)",
    y        = "Highway MPG",
    caption  = "Source: EPA fuel economy data"
  )
```

---

## 6. Saving Plots

```r
ggsave("my_chart.png", width = 8, height = 5, dpi = 300)
ggsave("my_chart.pdf", width = 8, height = 5)
```

**Next step:** With your visualizations ready, move to **Statistical Modeling in R** to add inferential rigour.
