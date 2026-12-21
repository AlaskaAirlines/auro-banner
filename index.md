<!--
 THIS PAGE'S CONTENT SHOULD BE KEPT MINIMAL.
 ONLY ADD EXAMPLES THAT ARE TRULY NECESSARY FOR THE INDEX PAGE — THE BASIC EXAMPLE IS USUALLY ENOUGH.
 ALL OTHER EXAMPLES SHOULD GO IN docs/pages/examples.md.
-->

# Banner

<!-- AURO-GENERATED-CONTENT:START (FILE:src=./../docs/partials/description.md) -->
<!-- The below content is automatically added from ./../docs/partials/description.md -->
The `<auro-banner>` element highlights a short message to draw attention or point people to more information. A banner combines an image with text, and the layout decides which parts it shows.

The text goes in the `prefix`, `title`, `description`, `action`, and `disclaimer` slots.
<!-- AURO-GENERATED-CONTENT:END -->

## Use cases

<!-- AURO-GENERATED-CONTENT:START (FILE:src=./../docs/partials/useCases.md) -->
<!-- The below content is automatically added from ./../docs/partials/useCases.md -->
Use the `<auro-banner>` element to:

* grab the attention of a user
* direct your user to another resource for further information
<!-- AURO-GENERATED-CONTENT:END -->

## Examples

### Basic

The basic example uses the `billboard` layout, with content in the `displayImage`, `contentImage`, `description`, and `action` slots.

Set one of these layout attributes: `billboard`, `hero`, `iconic`, `marquee`, or `roundedBorder`. Without one, the banner has no layout styles. `billboard` is the most common.

**Note**: See the [auro-banner API page](https://auro.alaskaair.com/components/auro/banner/api) for more information on how to use this component's slots and attributes.

<div class="exampleWrapper">
<!-- AURO-GENERATED-CONTENT:START (FILE:src=./../apiExamples/basic.html) -->
<!-- The below content is automatically added from ./../apiExamples/basic.html -->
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
<!-- AURO-GENERATED-CONTENT:START (CODE:src=./../apiExamples/basic.html) -->
<!-- The below code snippet is automatically added from ./../apiExamples/basic.html -->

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
