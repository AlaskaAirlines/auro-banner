// Copyright (c) 2025 Alaska Airlines. All right reserved. Licensed under the Apache-2.0 license
// See LICENSE in the project root for license information.

// ---------------------------------------------------------------------

/* eslint-disable lit/binding-positions, lit/no-invalid-html */

import { AuroHeader } from "@aurodesignsystem/auro-header/class";
import { AuroDependencyVersioning } from "@aurodesignsystem/auro-library/scripts/runtime/dependencyTagVersioning.mjs";
import AuroLibraryRuntimeUtils from "@aurodesignsystem/auro-library/scripts/utils/runtimeUtils.mjs";
import { LitElement } from "lit";
import { ifDefined } from "lit/directives/if-defined.js";
import { html } from "lit/static-html.js";
import headerVersion from "./headerVersion.js";
import colorCss from "./styles/color.scss";
import styleCss from "./styles/style.scss";
import tokensCss from "./styles/tokens.scss";

// See https://git.io/JJ6SJ for "How to document your components using JSDoc"
/**
 * Highlights a short message with an image and a call to action, to draw attention or point people to more information.
 *
 * **Key capabilities**:
 * - **Billboard layout**: Set `billboard` to show centered content over a large image.
 * - **Hero layout**: Set `hero` to show the text beside a large image, with short text above the title.
 * - **Icon layout**: Set `iconic` to show an icon in a circle below the text and image.
 * - **Marquee layout**: Set `marquee` to show the text beside a large image, with a smaller title.
 * - **Solid background**: Set `solid` with `marquee` to fill the banner with a dark color.
 * - **Bordered layout**: Set `roundedBorder` to show the content in a box with a thin, rounded border.
 * - **Dark backgrounds**: Set `appearance="inverse"` to show the text in light colors.
 *
 * **Example:**
 * ```html
 * <auro-banner billboard>
 *   <img slot="displayImage" src="banner.jpg" alt="">
 *   <span slot="title">Save on your next trip</span>
 *   <p slot="description">Book by Friday to get the lowest fares.</p>
 *   <auro-hyperlink type="cta" href="/deals" slot="action">See deals</auro-hyperlink>
 * </auro-banner>
 * ```
 *
 * @summary A banner that highlights a short message with an image, title, and call to action, in several layouts.
 * @customElement auro-banner
 *
 * @slot action - A call to action, such as an `auro-hyperlink` with `type="cta"`. {@category ui}
 * @slot contentImage - A smaller image, such as a logo, shown above the description. In a `roundedBorder` banner, it sits beside the text on larger screens. {@category ui}
 * @slot description - The main text of the banner. {@category ui}
 * @slot disclaimer - Fine print, shown in small text below the call to action. {@category ui}
 * @slot displayImage - A large `<picture>` or `<img>` element, shown behind or beside the text depending on the layout. A `roundedBorder` banner doesn't show it. {@category ui}
 * @slot icon - An icon shown in a circle below the banner. {@relevantWhen iconic} {@category ui}
 * @slot prefix - Short text shown above the title. Only `hero` and `roundedBorder` banners show it. {@category ui}
 * @slot title - The banner's title, shown as a heading. An `iconic` banner doesn't wrap it in a heading, so add your own. {@category ui}
 *
 * @cssprop {Color} --ds-auro-banner-text-color - Color of the banner's text. `appearance="inverse"` and `marquee` with `solid` change it to a light color.
 * @cssprop {Color} --ds-auro-banner-title-text-color - Color of the title and the `prefix` text. `appearance="inverse"` and `marquee` with `solid` change it to a light color. An `iconic` banner doesn't use it.
 * @cssprop {Color} --ds-auro-banner-disclaimer-text-color - Color of the `disclaimer` slot text. `appearance="inverse"` and `marquee` with `solid` change it to a light, muted color.
 * @cssprop {Color} --ds-auro-banner-icon-container-color - Background color of the circle behind the icon. The `iconbg` attribute overrides it. {@relevantWhen iconic}
 * @cssprop {Color} --ds-auro-banner-wrapper-container-color - Background color of a `marquee` banner with `solid` set. {@relevantWhen solid}
 * @cssprop {Color} --ds-auro-banner-wrapper-border-color - Color of the border around a `roundedBorder` banner. {@relevantWhen roundedBorder}
 */
export class AuroBanner extends LitElement {
  constructor() {
    super();

    this._initializeDefaults();
  }

  /**
   * Sets the starting values for the component's properties and internal helpers.
   * @returns {void}
   * @private
   */
  _initializeDefaults() {
    this.appearance = "default";
    this.hero = false;
    this.iconic = false;
    this.marquee = false;
    this.roundedBorder = false;

    const versioning = new AuroDependencyVersioning();

    /**
     * @private
     */
    this.headerTag = versioning.generateTag(
      "auro-header",
      headerVersion,
      AuroHeader,
    );

    /**
     * @private
     */
    this.runtimeUtils = new AuroLibraryRuntimeUtils();
  }

  /**
   * Registers the element with the browser under a custom tag name.
   * @param {string} [name="auro-banner"] - The tag name to register the element under.
   *
   * @example
   * AuroBanner.register("custom-banner") // Registers the element as <custom-banner>
   *
   */
  static register(name = "auro-banner") {
    AuroLibraryRuntimeUtils.prototype.registerComponent(name, AuroBanner);
  }

  firstUpdated() {
    // Add the tag name as an attribute if it is different than the component name
    this.runtimeUtils.handleComponentTagRename(this, "auro-banner");

    const slotNodes = this.shadowRoot.querySelectorAll(".bannerWrapper slot");

    for (const item of slotNodes) {
      this.slt = item.assignedNodes();

      if (this.slt.length === 0) {
        item.removeAttribute("class");
      }
    }
  }

  static get properties() {
    return {
      ...LitElement.properties,

      /**
       * Aligns the banner's content, such as the title, text, and call to action, to the left.
       * @category ui
       */
      alignLeft: {
        type: Boolean,
        reflect: true,
        attribute: "alignleft",
      },

      /**
       * Aligns the banner's content, such as the title, text, and call to action, to the right.
       * @category ui
       */
      alignRight: {
        type: Boolean,
        reflect: true,
        attribute: "alignright",
      },


      /**
       * Sets the text colors for the background behind the banner. Use `default` on light backgrounds and `inverse` on dark backgrounds, such as a dark image, to show the title and body text in light colors.
       * @type {'default' | 'inverse'}
       * @default 'default'
       * @category ui
       */
      appearance: {
        type: String,
        reflect: true
      },


      /**
       * Shows centered content over the `displayImage` slot's image. This is the most common banner layout.
       * @category ui
       */
      billboard: {
        type: Boolean,
        reflect: true,
      },

      /**
       * Shows the text on the left and the display image on the right, or the image above the text on small screens. Also shows the `prefix` slot above the title.
       * @category ui
       */
      hero: {
        type: Boolean,
        reflect: true,
      },

      /**
       * Sets the background color of the circle behind the icon, for example `var(--ds-basic-color-surface-neutral-medium)`. Applies only when `iconic` is set. Uses `--ds-auro-banner-icon-container-color` when not set.
       * @relevantWhen iconic
       * @category ui
       */
      iconbg: {
        type: String,
      },

      /**
       * Shows the text on the left and the display image on the right, like `hero`, with the `icon` slot's content in a circle centered below the banner. Hides the display image on small screens and doesn't show the `prefix` slot. The `title` slot isn't wrapped in a heading, so put your own heading in it.
       * @category ui
       */
      iconic: {
        type: Boolean,
        reflect: true,
      },

      /**
       * Shows the text on the left and the display image on the right, like `hero`, with a smaller title and no `prefix` slot. Add `solid` for a dark background.
       * @category ui
       */
      marquee: {
        type: Boolean,
        reflect: true,
      },

      /**
       * Deprecated: Use `appearance="inverse"` instead.
       * Shows the title and body text in light colors for dark backgrounds.
       * @deprecated Use `appearance="inverse"` instead.
       * @category ui
       */
      onDark: {
        type: Boolean,
        reflect: true,
        attribute: "ondark",
      },

      /**
       * Shows the content in a box with a thin, rounded border, with the `contentImage` slot's image beside the text on larger screens. Doesn't show the `displayImage` slot.
       * @category ui
       */
      roundedBorder: {
        type: Boolean,
        reflect: true,
        attribute: "roundedborder",
      },

      /**
       * Reduces the padding on the left and right of the text in a `billboard` banner on larger screens, so the text can run wider. In other layouts, it changes the padding around the text instead.
       * @category ui
       */
      slim: {
        type: Boolean,
        reflect: true,
      },

      /**
       * Fills the banner's background with a dark color and shows the text in light colors. Applies only when `marquee` is set.
       * @relevantWhen marquee
       * @category ui
       */
      solid: {
        type: Boolean,
        reflect: true,
      },
    };
  }

  static get styles() {
    return [styleCss, colorCss, tokensCss];
  }

  // function that renders the HTML and CSS into  the scope of the component
  render() {
    return html`
      <div class="bannerWrapper">
      ${
        !this.roundedBorder
          ? html`
        <slot name="displayImage" class="displayImage"></slot>`
          : html``
      }
        <div class="bodyWrapper">
          ${
            this.iconic
              ? html`
             <slot name="title"></slot>`
              : html``
          }
          ${
            this.hero
              ? html`
              <${this.headerTag} level="2" display="300" margin="top" size="none" class="title prefix">
                <slot name="prefix"></slot>
              </${this.headerTag}>

              <${this.headerTag} level="2" display="600" margin="both" size="none" class="title">
                <slot name="title"></slot>
              </${this.headerTag}>`
              : html``
          }

          ${
            this.marquee
              ? html`
              <${this.headerTag} level="2" display="400" margin="both" size="none" class="title marquee">
                <slot name="title"></slot>
              </${this.headerTag}>`
              : html``
          }

          ${
            !this.marquee && !this.hero && !this.iconic && !this.roundedBorder
              ? html`
              <${this.headerTag} level="2" display="600" margin="both" size="none" class="title">
                <slot name="title"></slot>
              </${this.headerTag}>`
              : html``
          }

          <slot name="contentImage" class="imageWrapper"></slot>

          <div class="contentWrapper">
          ${
            this.roundedBorder
              ? html`
              <${this.headerTag} level="2" display="300" margin="both" size="none" class="title prefix">
                <slot name="prefix"></slot>
              </${this.headerTag}>

              <${this.headerTag} level="2" display="600" margin="both" size="none" class="title">
                <slot name="title"></slot>
              </${this.headerTag}>`
              : html``
          }
            <slot name="description" class="description body-default"></slot>
            <slot name="action" class="action"></slot>
            <slot name="disclaimer" class="disclaimer body-xs"></slot>
          </div>
        </div>
      </div>
      ${
        this.iconic
          ? html`
        <div class="iconContainer">
          <div class="roundIconBg" style="background: ${ifDefined(!this.iconbg ? undefined : this.iconbg)}">
            <slot name="icon" class="icon"></slot>
          </div>
        </div>`
          : html``
      }
    `;
  }
}
