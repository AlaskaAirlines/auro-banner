<!--
The README.md file is a compiled document. No edits should be made directly to this file.

README.md is created by running `npm run build:docs`.

This file is generated based on a template fetched from
`https://raw.githubusercontent.com/AlaskaAirlines/auro-templates/main/templates/default/README.md`
and copied to `./componentDocs/README.md` each time the docs are compiled.

The following sections are editable by making changes to the following files:

| SECTION                | DESCRIPTION                                       | FILE LOCATION                       |
|------------------------|---------------------------------------------------|-------------------------------------|
| Description            | Description of the component                      | `./docs/partials/description.md`    |
| Use cases              | Examples for when to use this component           | `./docs/partials/useCases.md`       |
| Additional information | For use to add any component specific information | `./docs/partials/readmeAddlInfo.md` |
| Component example code | HTML sample code of the components use            | `./apiExamples/basic.html`          |
-->

# Banner

<!-- AURO-GENERATED-CONTENT:START (FILE:src=./docs/partials/description.md) -->
<!-- The below content is automatically added from ./docs/partials/description.md -->
The `<auro-banner>` element highlights a short message to draw attention or point people to more information. A banner combines an image with text, and the layout decides which parts it shows.

The text goes in the `prefix`, `title`, `description`, `action`, and `disclaimer` slots.
<!-- AURO-GENERATED-CONTENT:END -->
<!-- AURO-GENERATED-CONTENT:START (FILE:src=./docs/partials/readmeAddlInfo.md) -->
<!-- The below content is automatically added from ./docs/partials/readmeAddlInfo.md -->
<!-- AURO-GENERATED-CONTENT This file is to be used for any additional content that should be included in the README.md which is specific to this component. -->
**Don't** use `<auro-banner>` as the main source of information on a page.
<!-- AURO-GENERATED-CONTENT:END -->

## Use cases

<!-- AURO-GENERATED-CONTENT:START (FILE:src=./docs/partials/useCases.md) -->
<!-- The below content is automatically added from ./docs/partials/useCases.md -->
Use the `<auro-banner>` element to:

* grab the attention of a user
* direct your user to another resource for further information
<!-- AURO-GENERATED-CONTENT:END -->

## Install

<!-- AURO-GENERATED-CONTENT:START (REMOTE:url=https://raw.githubusercontent.com/AlaskaAirlines/auro-templates/main/templates/default/partials/usage/componentInstall.md) -->
[![Build Status](https://img.shields.io/github/actions/workflow/status/AlaskaAirlines/auro-banner/release.yml?style=for-the-badge)](https://github.com/AlaskaAirlines/auro-banner/actions/workflows/release.yml)
[![See it on NPM!](https://img.shields.io/npm/v/@aurodesignsystem/auro-banner?style=for-the-badge&color=orange)](https://www.npmjs.com/package/@aurodesignsystem/auro-banner)
[![License](https://img.shields.io/npm/l/@aurodesignsystem/auro-banner?color=blue&style=for-the-badge)](https://www.apache.org/licenses/LICENSE-2.0)
![ESM supported](https://img.shields.io/badge/ESM-compatible-FFE900?style=for-the-badge)

<pre class="language-shell"><code class="language-shell">$ npm i @aurodesignsystem/auro-banner</code></pre>

<!-- AURO-GENERATED-CONTENT:END -->

### Define dependency in project

<!-- AURO-GENERATED-CONTENT:START (REMOTE:url=https://raw.githubusercontent.com/AlaskaAirlines/auro-templates/main/templates/default/partials/usage/componentImportDescription.md) -->
Import the component in each project that uses `<auro-banner>`.

<!-- AURO-GENERATED-CONTENT:END -->
<!-- AURO-GENERATED-CONTENT:START (REMOTE:url=https://raw.githubusercontent.com/AlaskaAirlines/auro-templates/main/templates/default/partials/usage/componentImport.md) -->

<pre class="language-js"><code class="language-js">import "@aurodesignsystem/auro-banner";</code></pre>

<!-- AURO-GENERATED-CONTENT:END -->

### Use CDN

<!-- AURO-GENERATED-CONTENT:START (REMOTE:url=https://raw.githubusercontent.com/AlaskaAirlines/auro-templates/main/templates/default/partials/usage/bundleInstallDescription.md) -->
If your project can't process JS assets, use the pre-processed assets. Legacy browsers, such as IE11, aren't supported.

<pre class="language-html"><code class="language-html">&lt;script type="module" src="https://cdn.jsdelivr.net/npm/@aurodesignsystem/auro-banner@latest/+esm"&gt;&lt;/script&gt;</code></pre>

<!-- AURO-GENERATED-CONTENT:END -->

## Basic example

<!-- AURO-GENERATED-CONTENT:START (CODE:src=./apiExamples/basic.html) -->
<!-- The below code snippet is automatically added from ./apiExamples/basic.html -->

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

## Custom component registration for version management

Every Auro component has two key parts: the <a href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Classes">class</a> and the custom element definition.
The class defines the component’s behavior, while the custom element registers it under a specific name so it can be used in HTML.

Installing the component as described in the Install section imports the class and registers the component globally for you.

However, if you need to load multiple versions of the same component on a single page (for example, when two projects depend on different versions), register the class manually under a custom element name to avoid conflicts.

To do this, import only the component class and call the `register(name)` method with a unique name:

<!-- AURO-GENERATED-CONTENT:START (FILE:src=./docs/partials/customRegistration.md) -->
<!-- The below content is automatically added from ./docs/partials/customRegistration.md -->

<pre class="language-js"><code class="language-js">// Import the class only
import { AuroBanner } from '@aurodesignsystem/auro-banner/class';
&#10;// Register with a custom name if desired
AuroBanner.register('custom-banner');</code></pre>

This creates a `<custom-banner>` element that works exactly like `<auro-banner>`, so both can be used on the same page without affecting each other.
<!-- AURO-GENERATED-CONTENT:END -->
<div class="exampleWrapper exampleWrapper--flex">
<!-- AURO-GENERATED-CONTENT:START (FILE:src=./apiExamples/custom.html) -->
<!-- The below content is automatically added from ./apiExamples/custom.html -->
<custom-banner billboard>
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
</custom-banner>
<!-- AURO-GENERATED-CONTENT:END -->
</div>
<auro-accordion alignRight>
<span slot="trigger">See code</span>
<!-- AURO-GENERATED-CONTENT:START (CODE:src=./apiExamples/custom.html) -->
<!-- The below code snippet is automatically added from ./apiExamples/custom.html -->

<pre class="language-html"><code class="language-html">&lt;custom-banner billboard&gt;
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
&lt;/custom-banner&gt;</code></pre>
<!-- AURO-GENERATED-CONTENT:END -->
</auro-accordion>
