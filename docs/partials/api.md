<!-- AURO-GENERATED-CONTENT:START (FILE:src=./../docs/api.md) -->
<!-- AURO-GENERATED-CONTENT:END -->

## Property and attribute examples

### Billboard

The `billboard` layout shows centered content over the `displayImage` slot's image, with optional `contentImage`, `title`, `description`, `action`, and `disclaimer` slots. It's the most common banner layout.

<div class="exampleWrapper">
  <!-- AURO-GENERATED-CONTENT:START (FILE:src=../apiExamples/basic.html) -->
  <!-- AURO-GENERATED-CONTENT:END -->
</div>

<auro-accordion alignRight>
  <span slot="trigger">See code</span>

<!-- AURO-GENERATED-CONTENT:START (CODE:src=../apiExamples/basic.html) -->
<!-- AURO-GENERATED-CONTENT:END -->

</auro-accordion>

### Hero

The `hero` layout shows the text on the left and the display image on the right, or the image above the text on small screens. It also shows the `prefix` slot above the title.

<div class="exampleWrapper">
  <!-- AURO-GENERATED-CONTENT:START (FILE:src=../apiExamples/hero.html) -->
  <!-- AURO-GENERATED-CONTENT:END -->
</div>

<auro-accordion alignRight>
  <span slot="trigger">See code</span>

<!-- AURO-GENERATED-CONTENT:START (CODE:src=../apiExamples/hero.html) -->
<!-- AURO-GENERATED-CONTENT:END -->

</auro-accordion>

### Iconic

The `iconic` layout shows an icon in a circle below the banner and hides the `displayImage` slot's image on small screens.

Use the `iconbg` attribute to change the circle's background color.

<div class="exampleWrapper">
  <!-- AURO-GENERATED-CONTENT:START (FILE:src=../apiExamples/iconic.html) -->
  <!-- AURO-GENERATED-CONTENT:END -->
</div>

<auro-accordion alignRight>
  <span slot="trigger">See code</span>

<!-- AURO-GENERATED-CONTENT:START (CODE:src=../apiExamples/iconic.html) -->
<!-- AURO-GENERATED-CONTENT:END -->

</auro-accordion>

### Marquee

The `marquee` layout shows the text on the left and the display image on the right, like `hero`, with a smaller title. It also works with `slim` and `appearance="inverse"`.

<div class="exampleWrapper">
  <!-- AURO-GENERATED-CONTENT:START (FILE:src=../apiExamples/marquee.html) -->
  <!-- AURO-GENERATED-CONTENT:END -->
</div>

<auro-accordion alignRight>
  <span slot="trigger">See code</span>

<!-- AURO-GENERATED-CONTENT:START (CODE:src=../apiExamples/marquee.html) -->
<!-- AURO-GENERATED-CONTENT:END -->

</auro-accordion>

### Solid marquee

This `marquee` banner also sets `solid`, which shows its text in light colors, just as `appearance="inverse"` does.

The banner doesn't change the appearance of other components you put in its slots, so set `appearance="inverse"` on each one, such as the `auro-hyperlink` and `auro-alaska` in this example.

<div class="exampleWrapper">
  <!-- AURO-GENERATED-CONTENT:START (FILE:src=../apiExamples/marquee-solid.html) -->
  <!-- AURO-GENERATED-CONTENT:END -->
</div>

<auro-accordion alignRight>
  <span slot="trigger">See code</span>

<!-- AURO-GENERATED-CONTENT:START (CODE:src=../apiExamples/marquee-solid.html) -->
<!-- AURO-GENERATED-CONTENT:END -->

</auro-accordion>

### Rounded border

The `roundedBorder` layout adds a thin border with rounded corners around the banner. It doesn't show the `displayImage` slot; instead, the `contentImage` slot's image sits beside the text on larger screens.

<div class="exampleWrapper">
  <!-- AURO-GENERATED-CONTENT:START (FILE:src=../apiExamples/rounded-border.html) -->
  <!-- AURO-GENERATED-CONTENT:END -->
</div>

<auro-accordion alignRight>
  <span slot="trigger">See code</span>

<!-- AURO-GENERATED-CONTENT:START (CODE:src=../apiExamples/rounded-border.html) -->
<!-- AURO-GENERATED-CONTENT:END -->

</auro-accordion>

## Slot examples

#### Display image slot for background

The `displayImage` slot works with the HTML [`<picture>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/picture) element.

```html
<picture slot="displayImage">
  <source srcset="https://picsum.photos/id/430/1024/600" media="(min-width: 736px)">
  <source srcset="https://picsum.photos/id/430/736/1400" media="(min-width: 375px)">
  <source srcset="https://picsum.photos/id/430/320/1200" media="(min-width: 320px)">
  <img src="https://picsum.photos/id/430/225/550" alt="" />
</picture>
```

Use it to show a differently cropped image at each breakpoint. The `<img>` element shows when the screen is narrower than the smallest `media` breakpoint.

`<img>` elements are inline by default, which adds a few pixels of space below the image. To remove it, set `display: block` on the `<img>` element, or add the [WCSS `picture` selector](https://alaskaairlines.github.io/WebCoreStyleSheets/#core-css-#{manageScope.$sym}#{manageScope.$prefix}picture#{manageScope.$scope}), which sets `display: block` on images inside `<picture>` elements, to your project.<br><br>

## Common usage patterns and functional examples

#### Right-aligned `billboard` with `slim` and `appearance`

Add `slim`, `alignRight`, and `appearance="inverse"` to a `billboard` banner to reduce its side padding, align the content to the right, and show the text in light colors over a dark image.

<div class="exampleWrapper">
  <!-- AURO-GENERATED-CONTENT:START (FILE:src=../apiExamples/billboard-series.html) -->
  <!-- AURO-GENERATED-CONTENT:END -->
</div>

<auro-accordion alignRight>
  <span slot="trigger">See code</span>

<!-- AURO-GENERATED-CONTENT:START (CODE:src=../apiExamples/billboard-series.html) -->
<!-- AURO-GENERATED-CONTENT:END -->

</auro-accordion>

#### Left-aligned `billboard` with `slim` and `appearance`

Use `alignLeft` to align the content to the left, with `slim` to reduce the side padding and `appearance="inverse"` to show the text in light colors.

<div class="exampleWrapper">
  <!-- AURO-GENERATED-CONTENT:START (FILE:src=../apiExamples/billboard-series-left.html) -->
  <!-- AURO-GENERATED-CONTENT:END -->
</div>

<auro-accordion alignRight>
  <span slot="trigger">See code</span>

<!-- AURO-GENERATED-CONTENT:START (CODE:src=../apiExamples/billboard-series-left.html) -->
<!-- AURO-GENERATED-CONTENT:END -->

</auro-accordion>

## Restyle with CSS custom properties

Restyle the component by changing the values of these tokens.

<!-- Remove section if component does not have any component specific tokens -->

<!-- AURO-GENERATED-CONTENT:START (CODE:src=./../src/styles/tokens.scss) -->
<!-- AURO-GENERATED-CONTENT:END -->
