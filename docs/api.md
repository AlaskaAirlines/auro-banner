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
```html
<auro-banner billboard>
  <img slot="displayImage" src="banner.jpg" alt="">
  <span slot="title">Save on your next trip</span>
  <p slot="description">Book by Friday to get the lowest fares.</p>
  <auro-hyperlink type="cta" href="/deals" slot="action">See deals</auro-hyperlink>
</auro-banner>
```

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