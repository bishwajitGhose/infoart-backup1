---
title: Mastering ggplot2: Beyond the Defaults
date: Oct 12, 2023
readTime: 8 min read
category: Visualization
excerpt: How to strip away chart junk and create publication-ready visual narratives using R's premier visualization library.
---

## The Problem with Default Charts

Every ggplot2 beginner produces the same chart: grey background, default font, auto-scaled axes, legend in the wrong place. It communicates data — barely — but it doesn't *say* anything. The difference between a chart that informs and one that persuades is almost entirely aesthetic discipline.

This post is about developing that discipline.

---

## Start with a Story, Not a Geom

Before writing a single line of R, write one sentence: **"This chart shows X compared to Y for audience Z."** If you can't write that sentence, you don't know what you're making yet.

Good charts are arguments. They have a point of view. The visual choices — colour, typography, annotation — should all reinforce that argument.

---

## Remove Before You Add

The first step is subtraction. Strip the defaults:

```r
library(ggplot2)

theme_minimal_clean <- theme_minimal(base_size = 13) +
  theme(
    panel.grid.minor   = element_blank(),
    panel.grid.major.x = element_blank(),
    axis.ticks         = element_blank(),
    legend.position    = "top",
    legend.justification = "left",
    plot.title         = element_text(face = "bold", size = 16, hjust = 0),
    plot.subtitle      = element_text(colour = "grey50", hjust = 0, margin = margin(b = 12)),
    plot.caption       = element_text(colour = "grey60", size = 9),
    plot.margin        = margin(20, 20, 20, 20)
  )
```

Save this as your default and apply it globally:

```r
theme_set(theme_minimal_clean)
```

---

## Colour is Meaning

Use colour to encode data, not to decorate. Three rules:

1. **Sequential data** → sequential palette (light to dark one hue)
2. **Diverging data** → diverging palette (two hues from a neutral midpoint)
3. **Categorical data** → qualitative palette (perceptually distinct hues)

```r
# Categorical — avoid the default rainbow
scale_colour_manual(values = c("#2D6A9F", "#E85D3A", "#3AAE7E", "#9B59B6"))

# Sequential — viridis is colourblind-safe
scale_colour_viridis_c(option = "plasma")

# Diverging
scale_colour_gradient2(low = "#2166AC", mid = "white", high = "#D6604D", midpoint = 0)
```

---

## Direct Labelling Beats Legends

A legend forces the reader's eye to travel. Direct labels keep attention on the data.

```r
library(ggrepel)

p <- ggplot(data, aes(x = year, y = value, colour = country, group = country)) +
  geom_line(linewidth = 1.1) +
  geom_text_repel(
    data        = data %>% filter(year == max(year)),
    aes(label   = country),
    nudge_x     = 0.5,
    direction   = "y",
    segment.colour = "grey70"
  ) +
  guides(colour = "none")   # remove the legend
```

---

## Annotations Are Arguments

Don't let the reader figure out the takeaway. Spell it out.

```r
p + annotate(
  "text",
  x = 2020, y = 85,
  label = "COVID-19 shock:\ndemand fell 40% in Q2",
  size = 3.5, colour = "grey40",
  hjust = 0, fontface = "italic"
) +
annotate("segment",
  x = 2020, xend = 2020,
  y = 0, yend = 78,
  linetype = "dashed", colour = "grey60"
)
```

---

## Typography is the Last Mile

Nobody notices good typography. But bad typography — mismatched sizes, inconsistent weights — quietly undermines credibility.

```r
library(showtext)
font_add_google("Inter", "inter")
showtext_auto()

theme_update(
  text       = element_text(family = "inter"),
  plot.title = element_text(family = "inter", face = "bold")
)
```

---

## The Checklist

Before you export any chart, run through this:

- [ ] Does the title state the conclusion, not just the topic?
- [ ] Is every colour load-bearing (encoding data)?
- [ ] Are grid lines earning their ink?
- [ ] Would a legend be better replaced with direct labels?
- [ ] Is the aspect ratio appropriate for the data's shape?
- [ ] Would a colourblind reader see the same story?

Saving to high-resolution PNG for print or slides:

```r
ggsave("chart.png", width = 10, height = 6, dpi = 300, bg = "white")
```

The details matter. They're the difference between a chart people glance at and one they remember.
