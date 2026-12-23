# Personal Blog  Design Guide

Source: desktop and mobile homepage designs, Dec 2026. All sizes are in px.

## 1. Colors

### Semantic colors

Use these roles in code. CSS variable names follow the role, e.g. `Text/Primary` is `--color-text-primary`.

| Role | Light | Dark |
|---|---|---|
| Background/Page | #FFFAF2 | #201F1C |
| Background/Canvas | #FFFFFF | #FFFFFF |
| Background/Tag | #000000 | #FFFFFF |
| Text/Primary | #25241E | #FFFFFF |
| Text/Secondary | #625F57 | #CEC5B8 |
| Text/Category | #BB4214 | #FF9466 |
| Text/Accent | #F56832 | #F56832 |
| Text/Inverse | #FFFFFF | #FFFFFF |
| Text/Tag | #FFFFFF | #090808 |
| Text/On-dark-warm | #FFFAF2 | #090808 |
| Icon/Primary | #25241E | #FFFFFF |
| Icon/Article | #1A102B | #DFD0FA |
| Icon/Utility | #FFFFFF | #442F24 |
| Icon/Inverse | #FFFFFF | #FFFFFF |
| Action/Primary | #C54616 | #C54616 |
| Border/Accent | #F56832 | #F56832 |
| Border/Divider | #B9B9B9 | #B9B9B9 |
| Decoration/Accent | #F56832 | #F56832 |

### Primitives

| Primitive | Hex | Mode |
|---|---|---|
| Neutral/White | #FFFFFF | Both |
| Neutral/Cream | #FFFAF2 | Light |
| Neutral/Silver | #B9B9B9 | Both |
| Neutral/Stone | #625F57 | Light |
| Neutral/Ink | #25241E | Light |
| Neutral/Black | #000000 | Light |
| Neutral/Charcoal | #201F1C | Dark |
| Neutral/Sand | #CEC5B8 | Dark |
| Neutral/Near-black | #090808 | Dark |
| Neutral/Warm-brown | #442F24 | Dark |
| Orange/300 | #FF9466 | Dark |
| Orange/500 | #F56832 | Both |
| Orange/700 | #C54616 | Both |
| Orange/800 | #BB4214 | Light |
| Violet/200 | #DFD0FA | Dark |
| Violet/950 | #1A102B | Light |

## 2. Spacing and radius

| Token | Homepage use |
|---|---|
| Space/4 | Link underline offset |
| Space/5 | Category padding |
| Space/7 | Article text gap |
| Space/8 | Link icon gap |
| Space/12 | Metadata gap |
| Space/14 | Button padding |
| Space/18 | Featured title inset |
| Space/20 | Intro section gap |
| Space/24 | Article row padding |
| Space/27 | Intro bottom padding |
| Space/28 | Header padding |
| Space/29 | Featured top padding |
| Space/32 | Thumbnail gap |
| Space/36 | Navigation gap |
| Space/56 | Article list bottom padding |
| Space/87 | Featured bottom padding |

The number in each token is its value in px. `Radius/Tag`: 30px (featured category tag).

## 3. Responsive

### Layout

| Measurement | Mobile (402) | Desktop (1280) |
|---|---|---|
| Design frame | 402 × 1777 | 1280 × 1723 |
| Content width | about 366 | 1120 |
| Side margin | about 18 | 80 |
| Header height | 89 | 89 |

### Element sizes

| Element | Mobile | Desktop |
|---|---|---|
| Featured image | about 366 × 238 | 545 × 354 |
| Featured content width | about 366 | 519 |
| Featured button | 173 × 48 | 173 × 48 |
| Article thumbnail | about 80 × 80 | 144 × 144 |
| Article row | about 366 × 129 | 1120 × 193 |
| Thumbnail to text gap | 16 | 32 |
| Portrait container | 190 × 106 | 340 × 190 |

### Type (size / line height)

| Style | Mobile | Desktop |
|---|---|---|
| Brand in header | 16 / 32 | 24 / 32 |
| Introduction | 26 / 32 | 30 / 36 |
| Section heading | 27 / 32.4 | 24 / 43.2 |
| Featured title | 40 / 40.8 | 54 / 56 |
| Featured body | 16 / 26 | 16 / 26 |
| Article title | 18 / 23 | 24 / 32 |
| Navigation and metadata | 12 / 16 | 12 / 16 |
| Primary button | 14 / 20 | 14 / 20 |

Font families may differ between the two designs. Check the screenshots and ask if unclear.

### Behavior

- **Mobile:** portrait above a centered introduction. Featured image stacks above its text. Article rows use small thumbnails and hide descriptions and dates.
- **Desktop:** introduction and portrait sit side by side. Featured image and text form two columns. Article rows show descriptions and metadata.
- **Breakpoints:** not defined by the designs. Ask before choosing them.


## Font families
 
| Token | Value | Use |
|---|---|---|
| --font-heading | "Alatsi", sans-serif | Headlines |
| --font-body | "Raleway", sans-serif | Paragraphs, descriptions, UI text |
 
## Weights
 
| Token | Value | Use |
|---|---|---|
| --weight-heading | 400 | All Alatsi text (its only weight) |
| --weight-body | 400 | Paragraphs, descriptions, metadata |
| --weight-action | 600 | Buttons, navigation |
 
## Type scale (size / line height, px)
 
| Token | Font | Mobile | Desktop |
|---|---|---|---|
| --text-brand | Heading | 16 / 32 | 24 / 32 |
| --text-intro | Heading | 26 / 32 | 30 / 36 |
| --text-section | Heading | 27 / 32.4 | 24 / 43.2 |
| --text-featured-title | Heading | 40 / 40.8 | 54 / 56 |
| --text-article-title | Heading | 18 / 23 | 24 / 32 |
| --text-body | Body | 16 / 26 | 16 / 26 |
| --text-meta | Body | 12 / 16 | 12 / 16 |
| --text-action | Body | 14 / 20 | 14 / 20 |
 
## Rules
 
- Never apply bold to Alatsi, because the browser would fake it.
- Define sizes in rem (16px = 1rem).
- Use `font-variant-numeric: lining-nums` on Raleway so digits line up.
- Self-host the fonts with `@fontsource/alatsi` and `@fontsource-variable/raleway`. The Raleway family name from that package is "Raleway Variable".## Font families
 
| Token | Value | Use |
|---|---|---|
| --font-heading | "Alatsi", sans-serif | Headlines |
| --font-body | "Raleway", sans-serif | Paragraphs, descriptions, UI text |
 
## Weights
 
| Token | Value | Use |
|---|---|---|
| --weight-heading | 400 | All Alatsi text (its only weight) |
| --weight-body | 400 | Paragraphs, descriptions, metadata |
| --weight-action | 600 | Buttons, navigation |
 
## Type scale (size / line height, px)
 
| Token | Font | Mobile | Desktop |
|---|---|---|---|
| --text-brand | Heading | 16 / 32 | 24 / 32 |
| --text-intro | Heading | 26 / 32 | 30 / 36 |
| --text-section | Heading | 27 / 32.4 | 24 / 43.2 |
| --text-featured-title | Heading | 40 / 40.8 | 54 / 56 |
| --text-article-title | Heading | 18 / 23 | 24 / 32 |
| --text-body | Body | 16 / 26 | 16 / 26 |
| --text-meta | Body | 12 / 16 | 12 / 16 |
| --text-action | Body | 14 / 20 | 14 / 20 |
 
## Rules
 
- Never apply bold to Alatsi, because the browser would fake it.
- Define sizes in rem (16px = 1rem).
- Use `font-variant-numeric: lining-nums` on Raleway so digits line up.
- Self-host the fonts with `@fontsource/alatsi` and `@fontsource-variable/raleway`. The Raleway family name from that package is "Raleway Variable"