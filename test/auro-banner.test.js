/* eslint-disable no-undef, sort-vars, no-implicit-coercion */

import { expect, fixture, html } from "@open-wc/testing";
import "../src/registered";

describe("auro-banner", () => {
  // it('auro-banner is accessible', async () => {
  //   const el = await fixture(html`
  //     <auro-banner></auro-banner>
  //   `);

  //   await expect(el).to.be.accessible();
  // });

  it("auro-banner custom element is defined", async () => {
    const el = await !!customElements.get("auro-banner");

    await expect(el).to.be.true;
  });

  it("displayImage slot when roundedBorder attribute is not", async () => {
    const el = await fixture(html`
      <auro-banner></auro-banner>
    `);

    const displayImage = el.shadowRoot.querySelector(
      'slot[name="displayImage"]',
    );

    await expect(displayImage).to.not.be.null;
  });

  it("title slot is present with iconic attribute", async () => {
    const el = await fixture(html`
      <auro-banner iconic></auro-banner>
    `);

    const title = el.shadowRoot.querySelector('slot[name="title"]');

    await expect(title).to.not.be.null;
  });

  it("auro-header is present with hero attribute", async () => {
    const el = await fixture(html`
      <auro-banner hero></auro-banner>
    `);

    const header = el.shadowRoot.querySelector("[auro-header]");

    await expect(header).to.not.be.null;
  });

  it("auro-header is present with marquee attribute", async () => {
    const el = await fixture(html`
      <auro-banner marquee></auro-banner>
    `);

    const header = el.shadowRoot.querySelector("[auro-header]");

    await expect(header).to.not.be.null;
  });

  it("auro-header is present with roundedBorder attribute", async () => {
    const el = await fixture(html`
      <auro-banner roundedBorder></auro-banner>
    `);

    const header = el.shadowRoot.querySelector("[auro-header]");

    await expect(header).to.not.be.null;
  });

  describe("disclaimer color on dark backgrounds", () => {
    const disclaimerColor = (el) =>
      getComputedStyle(el.shadowRoot.querySelector('slot[name="disclaimer"]'))
        .color;

    // --ds-basic-color-texticon-muted (#676767)
    const muted = "rgb(103, 103, 103)";
    // --ds-basic-color-texticon-inverse-muted (#ccd2db)
    const inverseMuted = "rgb(204, 210, 219)";

    it("uses the muted color by default", async () => {
      const el = await fixture(html`
        <auro-banner billboard><span slot="disclaimer">Terms apply</span></auro-banner>
      `);

      expect(disclaimerColor(el)).to.equal(muted);
    });

    it('uses the inverse muted color with appearance="inverse"', async () => {
      const el = await fixture(html`
        <auro-banner billboard appearance="inverse"><span slot="disclaimer">Terms apply</span></auro-banner>
      `);

      expect(disclaimerColor(el)).to.equal(inverseMuted);
    });

    it("uses the inverse muted color with onDark", async () => {
      const el = await fixture(html`
        <auro-banner billboard onDark><span slot="disclaimer">Terms apply</span></auro-banner>
      `);

      expect(disclaimerColor(el)).to.equal(inverseMuted);
    });

    it("uses the inverse muted color with marquee solid", async () => {
      const el = await fixture(html`
        <auro-banner marquee solid><span slot="disclaimer">Terms apply</span></auro-banner>
      `);

      expect(disclaimerColor(el)).to.equal(inverseMuted);
    });
  });
});
