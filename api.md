<!-- AURO-GENERATED-CONTENT:START (FILE:src=./../docs/api.md) -->
<!-- The below content is automatically added from ./../docs/api.md -->

# auro-banner

Highlights a short message with an image and a call to action, to draw attention or point people to more information.

**Key capabilities**:
- **Billboard layout**: Set `billboard` to show centered content over a large image.
- **Hero layout**: Set `hero` to show the text beside a large image, with short text above the title.
- **Icon layout**: Set `iconic` to show an icon in a circle below the text and image.
- **Marquee layout**: Set `marquee` to show the text beside a large image, with a smaller title.
- **Solid background**: Set `solid` with `marquee` to fill the banner with a dark color.
- **Bordered layout**: Set `roundedBorder` to show the content in a box with a thin, rounded border.
- **Dark backgrounds**: Set `appearance="inverse"` to show the text in light colors.

**Example:**
<pre class="language-html"><code class="language-html">&lt;auro-banner billboard&gt;
  &lt;img slot="displayImage" src="banner.jpg" alt=""&gt;
  &lt;span slot="title"&gt;Save on your next trip&lt;/span&gt;
  &lt;p slot="description"&gt;Book by Friday to get the lowest fares.&lt;/p&gt;
  &lt;auro-hyperlink type="cta" href="/deals" slot="action"&gt;See deals&lt;/auro-hyperlink&gt;
&lt;/auro-banner&gt;</code></pre>

### Properties and attributes

| Properties    | Attributes    | Modifiers | Type                   | Default   | Category | Relevant when | Description                                                                                                                                                                                                                                                                                                |
| ------------- | ------------- | --------- | ---------------------- | --------- | -------- | ------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| alignLeft     | alignleft     |           | boolean                |           | ui       |               | Aligns the banner's content, such as the title, text, and call to action, to the left.                                                                                                                                                                                                                     |
| alignRight    | alignright    |           | boolean                |           | ui       |               | Aligns the banner's content, such as the title, text, and call to action, to the right.                                                                                                                                                                                                                    |
| appearance    | appearance    |           | `default` \| `inverse` | `default` | ui       |               | Sets the text colors for the background behind the banner. Use `default` on light backgrounds and `inverse` on dark backgrounds, such as a dark image, to show the title and body text in light colors.                                                                                                    |
| billboard     | billboard     |           | boolean                |           | ui       |               | Shows centered content over the `displayImage` slot's image. This is the most common banner layout.                                                                                                                                                                                                        |
| hero          | hero          |           | boolean                |           | ui       |               | Shows the text on the left and the display image on the right, or the image above the text on small screens. Also shows the `prefix` slot above the title.                                                                                                                                                 |
| iconbg        | iconbg        |           | string                 |           | ui       | `iconic`      | Sets the background color of the circle behind the icon, for example `var(--ds-basic-color-surface-neutral-medium)`. Applies only when `iconic` is set. Uses `--ds-auro-banner-icon-container-color` when not set.                                                                                         |
| iconic        | iconic        |           | boolean                |           | ui       |               | Shows the text on the left and the display image on the right, like `hero`, with the `icon` slot's content in a circle centered below the banner. Hides the display image on small screens and doesn't show the `prefix` slot. The `title` slot isn't wrapped in a heading, so put your own heading in it. |
| marquee       | marquee       |           | boolean                |           | ui       |               | Shows the text on the left and the display image on the right, like `hero`, with a smaller title and no `prefix` slot. Add `solid` for a dark background.                                                                                                                                                  |
| roundedBorder | roundedborder |           | boolean                |           | ui       |               | Shows the content in a box with a thin, rounded border, with the `contentImage` slot's image beside the text on larger screens. Doesn't show the `displayImage` slot.                                                                                                                                      |
| slim          | slim          |           | boolean                |           | ui       |               | Reduces the padding on the left and right of the text in a `billboard` banner on larger screens, so the text can run wider. In other layouts, it changes the padding around the text instead.                                                                                                              |
| solid         | solid         |           | boolean                |           | ui       | `marquee`     | Fills the banner's background with a dark color and shows the text in light colors. Applies only when `marquee` is set.                                                                                                                                                                                    |
| onDark        | ondark        |           | boolean                |           | ui       |               | Deprecated: Use `appearance="inverse"` instead.<br>Shows the title and body text in light colors for dark backgrounds.                                                                                                                                                                                     |

### Methods

| Name     | Parameters                                                    | Return | Description                                                     |
| -------- | ------------------------------------------------------------- | ------ | --------------------------------------------------------------- |
| register | `name` (string) - The tag name to register the element under. |        | Registers the element with the browser under a custom tag name. |

### Slots

| Name         | Category | Relevant when | Description                                                                                                                                |
| ------------ | -------- | ------------- | ------------------------------------------------------------------------------------------------------------------------------------------ |
| action       | ui       |               | A call to action, such as an `auro-hyperlink` with `type="cta"`.                                                                           |
| contentImage | ui       |               | A smaller image, such as a logo, shown above the description. In a `roundedBorder` banner, it sits beside the text on larger screens.      |
| description  | ui       |               | The main text of the banner.                                                                                                               |
| disclaimer   | ui       |               | Fine print, shown in small text below the call to action.                                                                                  |
| displayImage | ui       |               | A large `<picture>` or `<img>` element, shown behind or beside the text depending on the layout. A `roundedBorder` banner doesn't show it. |
| icon         | ui       | `iconic`      | An icon shown in a circle below the banner.                                                                                                |
| prefix       | ui       |               | Short text shown above the title. Only `hero` and `roundedBorder` banners show it.                                                         |
| title        | ui       |               | The banner's title, shown as a heading. An `iconic` banner doesn't wrap it in a heading, so add your own.                                  |

### CSS custom properties

| Name                                     | Relevant when   | Description                                                                                                                                                |
| ---------------------------------------- | --------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------- |
| --ds-auro-banner-text-color              |                 | Color of the banner's text. `appearance="inverse"` and `marquee` with `solid` change it to a light color.                                                  |
| --ds-auro-banner-title-text-color        |                 | Color of the title and the `prefix` text. `appearance="inverse"` and `marquee` with `solid` change it to a light color. An `iconic` banner doesn't use it. |
| --ds-auro-banner-disclaimer-text-color   |                 | Color of the `disclaimer` slot text. `appearance="inverse"` and `marquee` with `solid` change it to a light, muted color.                                  |
| --ds-auro-banner-icon-container-color    | `iconic`        | Background color of the circle behind the icon. The `iconbg` attribute overrides it.                                                                       |
| --ds-auro-banner-wrapper-container-color | `solid`         | Background color of a `marquee` banner with `solid` set.                                                                                                   |
| --ds-auro-banner-wrapper-border-color    | `roundedBorder` | Color of the border around a `roundedBorder` banner.                                                                                                       |
<!-- AURO-GENERATED-CONTENT:END -->
<!-- AURO-GENERATED-CONTENT:START (FILE:src=./../docs/pages/examples.md) -->
<!-- The below content is automatically added from ./../docs/pages/examples.md -->

## Property and attribute examples

### Billboard

The `billboard` layout shows centered content over the `displayImage` slot's image, with optional `contentImage`, `title`, `description`, `action`, and `disclaimer` slots. It's the most common banner layout.

<div class="exampleWrapper">
<!-- AURO-GENERATED-CONTENT:START (FILE:src=../apiExamples/basic.html) -->
<!-- The below content is automatically added from ../apiExamples/basic.html -->
<auro-banner billboard>
<picture slot="displayImage">
<source srcset="https://picsum.photos/id/196/1124/800" media="(min-width: 1024px)">
<source srcset="https://picsum.photos/id/196/1124/1000" media="(min-width: 768px)">
<source srcset="https://picsum.photos/id/196/736/750" media="(min-width: 736px)">
<source srcset="https://picsum.photos/id/196/736/1400" media="(min-width: 375px)">
<source srcset="https://picsum.photos/id/196/320/700" media="(min-width: 320px)">
<img src="https://picsum.photos/id/196/225/550" alt="" />
</picture>
<img
    slot="contentImage"
    src="https://images.contentstack.io/v3/assets/blt2cefe12c88e9dd91/bltc1fa673bb196d177/6633f3de693c294c708b20de/oneworld-travel-bright-Horizontal-300.png"
    alt="oneworld"/>
<p slot="description">
    We’ll explain any additional costs before you book your car rental. More details on what’s included? Just check the terms and conditions of any car.
</p>
<auro-hyperlink
    type="cta"
    variant="secondary"
    href="/"
    slot="action"
    target="_blank">
    More info
</auro-hyperlink>
</auro-banner>
<!-- AURO-GENERATED-CONTENT:END -->
</div>
<auro-accordion alignRight>
<span slot="trigger">See code</span>
<!-- AURO-GENERATED-CONTENT:START (CODE:src=../apiExamples/basic.html) -->
<!-- The below code snippet is automatically added from ../apiExamples/basic.html -->
<pre class="language-html"><code class="language-html">&lt;auro-banner billboard&gt;
  &lt;picture slot="displayImage"&gt;
    &lt;source srcset="https://picsum.photos/id/196/1124/800" media="(min-width: 1024px)"&gt;
    &lt;source srcset="https://picsum.photos/id/196/1124/1000" media="(min-width: 768px)"&gt;
    &lt;source srcset="https://picsum.photos/id/196/736/750" media="(min-width: 736px)"&gt;
    &lt;source srcset="https://picsum.photos/id/196/736/1400" media="(min-width: 375px)"&gt;
    &lt;source srcset="https://picsum.photos/id/196/320/700" media="(min-width: 320px)"&gt;
    &lt;img src="https://picsum.photos/id/196/225/550" alt="" /&gt;
  &lt;/picture&gt;
  &lt;img
    slot="contentImage"
    src="https://images.contentstack.io/v3/assets/blt2cefe12c88e9dd91/bltc1fa673bb196d177/6633f3de693c294c708b20de/oneworld-travel-bright-Horizontal-300.png"
    alt="oneworld"/&gt;
  &lt;p slot="description"&gt;
    We’ll explain any additional costs before you book your car rental. More details on what’s included? Just check the terms and conditions of any car.
  &lt;/p&gt;
  &lt;auro-hyperlink
    type="cta"
    variant="secondary"
    href="/"
    slot="action"
    target="_blank"&gt;
    More info
  &lt;/auro-hyperlink&gt;
&lt;/auro-banner&gt;</code></pre>
<!-- AURO-GENERATED-CONTENT:END -->
</auro-accordion>

### Hero

The `hero` layout shows the text on the left and the display image on the right, or the image above the text on small screens. It also shows the `prefix` slot above the title.

<div class="exampleWrapper">
<!-- AURO-GENERATED-CONTENT:START (FILE:src=../apiExamples/hero.html) -->
<!-- The below content is automatically added from ../apiExamples/hero.html -->
<auro-banner hero>
<picture slot="displayImage">
<source srcset="https://picsum.photos/id/369/2048/2000" media="(min-width: 1024px)">
<source srcset="https://picsum.photos/id/369/736/1400" media="(min-width:660px)">
<img src="https://picsum.photos/id/369/660/420" alt="">
</picture>
<span slot="prefix">Duis aute irure dolor</span>
<span slot="title">Duis aute irure dolor.<br>Excepteur sint occaecat.</span>
<p slot="description">
    Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
</p>
<auro-hyperlink
    type="cta"
    href="/"
    slot="action"
    target="_blank">
    More info
</auro-hyperlink>
</auro-banner>
<!-- AURO-GENERATED-CONTENT:END -->
</div>
<auro-accordion alignRight>
<span slot="trigger">See code</span>
<!-- AURO-GENERATED-CONTENT:START (CODE:src=../apiExamples/hero.html) -->
<!-- The below code snippet is automatically added from ../apiExamples/hero.html -->
<pre class="language-html"><code class="language-html">&lt;auro-banner hero&gt;
  &lt;picture slot="displayImage"&gt;
    &lt;source srcset="https://picsum.photos/id/369/2048/2000" media="(min-width: 1024px)"&gt;
    &lt;source srcset="https://picsum.photos/id/369/736/1400" media="(min-width:660px)"&gt;
    &lt;img src="https://picsum.photos/id/369/660/420" alt=""&gt;
  &lt;/picture&gt;
  &lt;span slot="prefix"&gt;Duis aute irure dolor&lt;/span&gt;
  &lt;span slot="title"&gt;Duis aute irure dolor.&lt;br&gt;Excepteur sint occaecat.&lt;/span&gt;
  &lt;p slot="description"&gt;
    Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
  &lt;/p&gt;
  &lt;auro-hyperlink
    type="cta"
    href="/"
    slot="action"
    target="_blank"&gt;
    More info
  &lt;/auro-hyperlink&gt;
&lt;/auro-banner&gt;</code></pre>
<!-- AURO-GENERATED-CONTENT:END -->
</auro-accordion>

### Iconic

The `iconic` layout shows an icon in a circle below the banner and hides the `displayImage` slot's image on small screens.

Use the `iconbg` attribute to change the circle's background color.

<div class="exampleWrapper">
<!-- AURO-GENERATED-CONTENT:START (FILE:src=../apiExamples/iconic.html) -->
<!-- The below content is automatically added from ../apiExamples/iconic.html -->
<auro-banner iconic iconbg="var(--ds-basic-color-surface-neutral-medium)">
<picture slot="displayImage">
<source srcset="https://picsum.photos/id/452/2800/2000.jpg" media="(min-width: 1054px)">
<source srcset="https://picsum.photos/id/452/1500/2000" media="(min-width:660px)">
<img src="https://picsum.photos/id/452/2800/2000.jpg" alt="">
</picture>
<span slot="icon">
<auro-icon category="social" name="instagram" customSize customColor style="color: var(--ds-basic-color-texticon-inverse); --ds-auro-icon-size: 5rem;"></auro-icon>
</span>
<span slot="title">
<auro-header level="2" display="800" margin="both" size="none">Lorem ipsum title</auro-header>
<auro-header level="3" display="300" margin="top" size="none">Add more headings here</auro-header>
</span>
<p slot="description">
    Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam possimus, quod aperiam a aut fuga qui eos reprehenderit facilis vero.
</p>
</auro-banner>
<!-- AURO-GENERATED-CONTENT:END -->
</div>
<auro-accordion alignRight>
<span slot="trigger">See code</span>
<!-- AURO-GENERATED-CONTENT:START (CODE:src=../apiExamples/iconic.html) -->
<!-- The below code snippet is automatically added from ../apiExamples/iconic.html -->
<pre class="language-html"><code class="language-html">&lt;auro-banner iconic iconbg="var(--ds-basic-color-surface-neutral-medium)"&gt;
  &lt;picture slot="displayImage"&gt;
    &lt;source srcset="https://picsum.photos/id/452/2800/2000.jpg" media="(min-width: 1054px)"&gt;
    &lt;source srcset="https://picsum.photos/id/452/1500/2000" media="(min-width:660px)"&gt;
    &lt;img src="https://picsum.photos/id/452/2800/2000.jpg" alt=""&gt;
  &lt;/picture&gt;
  &lt;span slot="icon"&gt;
    &lt;auro-icon category="social" name="instagram" customSize customColor style="color: var(--ds-basic-color-texticon-inverse); --ds-auro-icon-size: 5rem;"&gt;&lt;/auro-icon&gt;
  &lt;/span&gt;
  &lt;span slot="title"&gt;
    &lt;auro-header level="2" display="800" margin="both" size="none"&gt;Lorem ipsum title&lt;/auro-header&gt;
    &lt;auro-header level="3" display="300" margin="top" size="none"&gt;Add more headings here&lt;/auro-header&gt;
  &lt;/span&gt;
  &lt;p slot="description"&gt;
    Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam possimus, quod aperiam a aut fuga qui eos reprehenderit facilis vero.
  &lt;/p&gt;
&lt;/auro-banner&gt;</code></pre>
<!-- AURO-GENERATED-CONTENT:END -->
</auro-accordion>

### Marquee

The `marquee` layout shows the text on the left and the display image on the right, like `hero`, with a smaller title. It also works with `slim` and `appearance="inverse"`.

<div class="exampleWrapper">
<!-- AURO-GENERATED-CONTENT:START (FILE:src=../apiExamples/marquee.html) -->
<!-- The below content is automatically added from ../apiExamples/marquee.html -->
<auro-banner marquee>
<picture slot="displayImage">
<source srcset="https://picsum.photos/id/154/2048/2000" media="(min-width: 1024px)">
<source srcset="https://picsum.photos/id/154/736/1400" media="(min-width:660px)">
<img src="https://picsum.photos/id/154/660/420" alt="">
</picture>
<span slot="title">Duis aute irure dolor.<br>Excepteur sint occaecat.</span>
<p slot="description">
    Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
</p>
<auro-hyperlink
    type="cta"
    variant="secondary"
    href="/"
    slot="action"
    target="_blank">
    More info
</auro-hyperlink>
</auro-banner>
<!-- AURO-GENERATED-CONTENT:END -->
</div>
<auro-accordion alignRight>
<span slot="trigger">See code</span>
<!-- AURO-GENERATED-CONTENT:START (CODE:src=../apiExamples/marquee.html) -->
<!-- The below code snippet is automatically added from ../apiExamples/marquee.html -->
<pre class="language-html"><code class="language-html">&lt;auro-banner marquee&gt;
  &lt;picture slot="displayImage"&gt;
    &lt;source srcset="https://picsum.photos/id/154/2048/2000" media="(min-width: 1024px)"&gt;
    &lt;source srcset="https://picsum.photos/id/154/736/1400" media="(min-width:660px)"&gt;
    &lt;img src="https://picsum.photos/id/154/660/420" alt=""&gt;
  &lt;/picture&gt;
  &lt;span slot="title"&gt;Duis aute irure dolor.&lt;br&gt;Excepteur sint occaecat.&lt;/span&gt;
  &lt;p slot="description"&gt;
    Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
  &lt;/p&gt;
  &lt;auro-hyperlink
    type="cta"
    variant="secondary"
    href="/"
    slot="action"
    target="_blank"&gt;
    More info
  &lt;/auro-hyperlink&gt;
&lt;/auro-banner&gt;</code></pre>
<!-- AURO-GENERATED-CONTENT:END -->
</auro-accordion>

### Solid marquee

This `marquee` banner also sets `solid`, which shows its text in light colors, just as `appearance="inverse"` does.

The banner doesn't change the appearance of other components you put in its slots, so set `appearance="inverse"` on each one, such as the `auro-hyperlink` and `auro-alaska` in this example.

<div class="exampleWrapper">
<!-- AURO-GENERATED-CONTENT:START (FILE:src=../apiExamples/marquee-solid.html) -->
<!-- The below content is automatically added from ../apiExamples/marquee-solid.html -->
<auro-banner marquee solid>
<picture slot="displayImage">
<source srcset="https://picsum.photos/id/1015/1048/2000" media="(min-width: 1024px)">
<source srcset="https://picsum.photos/id/1015/736/1400" media="(min-width:660px)">
<img src="https://picsum.photos/id/1015/660/660" alt="" style="display: block;">
</picture>
<auro-alaska official appearance="inverse" style="width: 192px" slot="contentImage"></auro-alaska>
<p slot="description">
    Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
</p>
<auro-hyperlink
    type="cta"
    appearance="inverse"
    href="/"
    slot="action"
    target="_blank">
    More info
</auro-hyperlink>
<p slot="disclaimer">
    * Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt.
</p>
</auro-banner>
<!-- AURO-GENERATED-CONTENT:END -->
</div>
<auro-accordion alignRight>
<span slot="trigger">See code</span>
<!-- AURO-GENERATED-CONTENT:START (CODE:src=../apiExamples/marquee-solid.html) -->
<!-- The below code snippet is automatically added from ../apiExamples/marquee-solid.html -->
<pre class="language-html"><code class="language-html">&lt;auro-banner marquee solid&gt;
  &lt;picture slot="displayImage"&gt;
    &lt;source srcset="https://picsum.photos/id/1015/1048/2000" media="(min-width: 1024px)"&gt;
    &lt;source srcset="https://picsum.photos/id/1015/736/1400" media="(min-width:660px)"&gt;
    &lt;img src="https://picsum.photos/id/1015/660/660" alt="" style="display: block;"&gt;
  &lt;/picture&gt;
  &lt;auro-alaska official appearance="inverse" style="width: 192px" slot="contentImage"&gt;&lt;/auro-alaska&gt;
  &lt;p slot="description"&gt;
    Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
  &lt;/p&gt;
  &lt;auro-hyperlink
    type="cta"
    appearance="inverse"
    href="/"
    slot="action"
    target="_blank"&gt;
    More info
  &lt;/auro-hyperlink&gt;
  &lt;p slot="disclaimer"&gt;
    * Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt.
  &lt;/p&gt;
&lt;/auro-banner&gt;</code></pre>
<!-- AURO-GENERATED-CONTENT:END -->
</auro-accordion>

### Rounded border

The `roundedBorder` layout adds a thin border with rounded corners around the banner. It doesn't show the `displayImage` slot; instead, the `contentImage` slot's image sits beside the text on larger screens.

<div class="exampleWrapper">
<!-- AURO-GENERATED-CONTENT:START (FILE:src=../apiExamples/rounded-border.html) -->
<!-- The below content is automatically added from ../apiExamples/rounded-border.html -->
<auro-banner roundedBorder alignLeft>
<img src="https://images.contentstack.io/v3/assets/blt2cefe12c88e9dd91/blt4f70efe198086558/6633f3defda0c7c6c769b86b/visa_signature.svg" alt="Visa Signature" slot="contentImage" />
<span slot="prefix">Prefix: Limited time</span>
<span slot="title">Title: Irure dolor.</span>
<p slot="description">
    Description: Lorem ipsum dolor sit amet, consectetur adipiscing elit.
</p>
<div slot="disclaimer">
    * Disclaimer: Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
</div>
<auro-hyperlink
    type="cta"
    variant="secondary"
    href="/"
    slot="action"
    target="_blank">
    More info
</auro-hyperlink>
</auro-banner>
<!-- AURO-GENERATED-CONTENT:END -->
</div>
<auro-accordion alignRight>
<span slot="trigger">See code</span>
<!-- AURO-GENERATED-CONTENT:START (CODE:src=../apiExamples/rounded-border.html) -->
<!-- The below code snippet is automatically added from ../apiExamples/rounded-border.html -->
<pre class="language-html"><code class="language-html">&lt;auro-banner roundedBorder alignLeft&gt;
  &lt;img src="https://images.contentstack.io/v3/assets/blt2cefe12c88e9dd91/blt4f70efe198086558/6633f3defda0c7c6c769b86b/visa_signature.svg" alt="Visa Signature" slot="contentImage" /&gt;
  &lt;span slot="prefix"&gt;Prefix: Limited time&lt;/span&gt;
  &lt;span slot="title"&gt;Title: Irure dolor.&lt;/span&gt;
  &lt;p slot="description"&gt;
    Description: Lorem ipsum dolor sit amet, consectetur adipiscing elit.
  &lt;/p&gt;
  &lt;div slot="disclaimer"&gt;
    * Disclaimer: Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
  &lt;/div&gt;
  &lt;auro-hyperlink
    type="cta"
    variant="secondary"
    href="/"
    slot="action"
    target="_blank"&gt;
    More info
  &lt;/auro-hyperlink&gt;
&lt;/auro-banner&gt;</code></pre>
<!-- AURO-GENERATED-CONTENT:END -->
</auro-accordion>

## Slot examples

#### Display image slot for background

The `displayImage` slot works with the HTML [`<picture>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/picture) element.

<pre class="language-html"><code class="language-html">&lt;picture slot="displayImage"&gt;
  &lt;source srcset="https://picsum.photos/id/430/1024/600" media="(min-width: 736px)"&gt;
  &lt;source srcset="https://picsum.photos/id/430/736/1400" media="(min-width: 375px)"&gt;
  &lt;source srcset="https://picsum.photos/id/430/320/1200" media="(min-width: 320px)"&gt;
  &lt;img src="https://picsum.photos/id/430/225/550" alt="" /&gt;
&lt;/picture&gt;</code></pre>

Use it to show a differently cropped image at each breakpoint. The `<img>` element shows when the screen is narrower than the smallest `media` breakpoint.

`<img>` elements are inline by default, which adds a few pixels of space below the image. To remove it, set `display: block` on the `<img>` element, or add the [WCSS `picture` selector](https://alaskaairlines.github.io/WebCoreStyleSheets/#core-css-#{manageScope.$sym}#{manageScope.$prefix}picture#{manageScope.$scope}), which sets `display: block` on images inside `<picture>` elements, to your project.<br><br>

## Common usage patterns and functional examples

#### Right-aligned `billboard` with `slim` and `appearance`

Add `slim`, `alignRight`, and `appearance="inverse"` to a `billboard` banner to reduce its side padding, align the content to the right, and show the text in light colors over a dark image.

<div class="exampleWrapper">
<!-- AURO-GENERATED-CONTENT:START (FILE:src=../apiExamples/billboard-series.html) -->
<!-- The below content is automatically added from ../apiExamples/billboard-series.html -->
<auro-banner billboard slim alignRight appearance="inverse">
<picture slot="displayImage">
<source srcset="https://picsum.photos/id/324/1124/800" media="(min-width: 1024px)">
<source srcset="https://picsum.photos/id/324/1124/1000" media="(min-width: 768px)">
<source srcset="https://picsum.photos/id/324/736/750" media="(min-width: 736px)">
<source srcset="https://picsum.photos/id/324/736/1400" media="(min-width: 375px)">
<source srcset="https://picsum.photos/id/324/320/700" media="(min-width: 320px)">
<img src="https://picsum.photos/id/324/225/550" alt="" />
</picture>
<auro-alaska official appearance="inverse" style="width: 192px" slot="contentImage"></auro-alaska>
<p slot="description">
<span style="max-width:320px; margin-left:auto; display:block">Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.</span>
</p>
<auro-hyperlink
    type="cta"
    variant="secondary"
    appearance="inverse"
    href="/"
    slot="action"
    target="_blank">
    Learn more
</auro-hyperlink>
</auro-banner>
<!-- AURO-GENERATED-CONTENT:END -->
</div>
<auro-accordion alignRight>
<span slot="trigger">See code</span>
<!-- AURO-GENERATED-CONTENT:START (CODE:src=../apiExamples/billboard-series.html) -->
<!-- The below code snippet is automatically added from ../apiExamples/billboard-series.html -->
<pre class="language-html"><code class="language-html">&lt;auro-banner billboard slim alignRight appearance="inverse"&gt;
  &lt;picture slot="displayImage"&gt;
    &lt;source srcset="https://picsum.photos/id/324/1124/800" media="(min-width: 1024px)"&gt;
    &lt;source srcset="https://picsum.photos/id/324/1124/1000" media="(min-width: 768px)"&gt;
    &lt;source srcset="https://picsum.photos/id/324/736/750" media="(min-width: 736px)"&gt;
    &lt;source srcset="https://picsum.photos/id/324/736/1400" media="(min-width: 375px)"&gt;
    &lt;source srcset="https://picsum.photos/id/324/320/700" media="(min-width: 320px)"&gt;
    &lt;img src="https://picsum.photos/id/324/225/550" alt="" /&gt;
  &lt;/picture&gt;
  &lt;auro-alaska official appearance="inverse" style="width: 192px" slot="contentImage"&gt;&lt;/auro-alaska&gt;
  &lt;p slot="description"&gt;
    &lt;span style="max-width:320px; margin-left:auto; display:block"&gt;Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.&lt;/span&gt;
  &lt;/p&gt;
  &lt;auro-hyperlink
    type="cta"
    variant="secondary"
    appearance="inverse"
    href="/"
    slot="action"
    target="_blank"&gt;
    Learn more
  &lt;/auro-hyperlink&gt;
&lt;/auro-banner&gt;</code></pre>
<!-- AURO-GENERATED-CONTENT:END -->
</auro-accordion>

#### Left-aligned `billboard` with `slim` and `appearance`

Use `alignLeft` to align the content to the left, with `slim` to reduce the side padding and `appearance="inverse"` to show the text in light colors.

<div class="exampleWrapper">
<!-- AURO-GENERATED-CONTENT:START (FILE:src=../apiExamples/billboard-series-left.html) -->
<!-- The below content is automatically added from ../apiExamples/billboard-series-left.html -->
<auro-banner billboard slim alignLeft appearance="inverse">
<picture slot="displayImage">
<source srcset="https://picsum.photos/id/42/1124/800" media="(min-width: 1024px)">
<source srcset="https://picsum.photos/id/42/1124/1000" media="(min-width: 768px)">
<source srcset="https://picsum.photos/id/42/736/750" media="(min-width: 736px)">
<source srcset="https://picsum.photos/id/42/736/1400" media="(min-width: 375px)">
<source srcset="https://picsum.photos/id/42/320/700" media="(min-width: 320px)">
<img src="https://picsum.photos/id/42/225/550" alt="" />
</picture>
<span slot="title">Beverages and cocktails</span>
<p slot="description">
<span style="max-width: 360px;display: block;">Enjoy soft drinks, Teavana® tea, and fresh Starbucks® coffee, including lattes and cappuccinos, while you relax. Or try our famous Bloody Mary.</span>
</p>
<auro-hyperlink
    type="cta"
    variant="secondary"
    appearance="inverse"
    href="/"
    slot="action"
    target="_blank">
    More info
</auro-hyperlink>
</auro-banner>
<!-- AURO-GENERATED-CONTENT:END -->
</div>
<auro-accordion alignRight>
<span slot="trigger">See code</span>
<!-- AURO-GENERATED-CONTENT:START (CODE:src=../apiExamples/billboard-series-left.html) -->
<!-- The below code snippet is automatically added from ../apiExamples/billboard-series-left.html -->
<pre class="language-html"><code class="language-html">&lt;auro-banner billboard slim alignLeft appearance="inverse"&gt;
  &lt;picture slot="displayImage"&gt;
    &lt;source srcset="https://picsum.photos/id/42/1124/800" media="(min-width: 1024px)"&gt;
    &lt;source srcset="https://picsum.photos/id/42/1124/1000" media="(min-width: 768px)"&gt;
    &lt;source srcset="https://picsum.photos/id/42/736/750" media="(min-width: 736px)"&gt;
    &lt;source srcset="https://picsum.photos/id/42/736/1400" media="(min-width: 375px)"&gt;
    &lt;source srcset="https://picsum.photos/id/42/320/700" media="(min-width: 320px)"&gt;
    &lt;img src="https://picsum.photos/id/42/225/550" alt="" /&gt;
  &lt;/picture&gt;
  &lt;span slot="title"&gt;Beverages and cocktails&lt;/span&gt;
  &lt;p slot="description"&gt;
    &lt;span style="max-width: 360px;display: block;"&gt;Enjoy soft drinks, Teavana® tea, and fresh Starbucks® coffee, including lattes and cappuccinos, while you relax. Or try our famous Bloody Mary.&lt;/span&gt;
  &lt;/p&gt;
  &lt;auro-hyperlink
    type="cta"
    variant="secondary"
    appearance="inverse"
    href="/"
    slot="action"
    target="_blank"&gt;
    More info
  &lt;/auro-hyperlink&gt;
&lt;/auro-banner&gt;</code></pre>
<!-- AURO-GENERATED-CONTENT:END -->
</auro-accordion>

## Restyle with CSS custom properties

Restyle the component by changing the values of these tokens.

<!-- Remove section if component does not have any component specific tokens -->
<!-- AURO-GENERATED-CONTENT:START (CODE:src=./../src/styles/tokens.scss) -->
<!-- The below code snippet is automatically added from ./../src/styles/tokens.scss -->
<pre class="language-scss"><code class="language-scss">@use "@aurodesignsystem/design-tokens/dist/themes/alaska/SCSSVariables--alaska" as v;
&#10;:host {
  --ds-auro-banner-text-color: var(--ds-basic-color-texticon-default, #{v.$ds-basic-color-texticon-default});
  --ds-auro-banner-disclaimer-text-color: var(--ds-basic-color-texticon-muted, #{v.$ds-basic-color-texticon-muted});
  --ds-auro-banner-title-text-color: var(--ds-basic-color-texticon-accent1, #{v.$ds-basic-color-texticon-accent1});
  --ds-auro-banner-icon-container-color: var(--ds-basic-color-surface-neutral-medium, #{v.$ds-basic-color-surface-neutral-medium});
  --ds-auro-banner-wrapper-container-color: var(--ds-basic-color-surface-inverse, #{v.$ds-basic-color-surface-inverse});
  --ds-auro-banner-wrapper-border-color: var(--ds-basic-color-border-default, #{v.$ds-basic-color-border-default});
}</code></pre>
<!-- AURO-GENERATED-CONTENT:END -->
<!-- AURO-GENERATED-CONTENT:END -->
