const { chromium } = require("playwright");
const assert = require("node:assert/strict");
(async () => {
  const b = await chromium.launch({ executablePath: process.env.CHROME_PATH });
  try {
    for (const width of [320, 390, 1440]) {
      const p = await b.newPage({ viewport: { width, height: 844 } });
      p.setDefaultTimeout(4500);
      const errors = [];
      p.on("pageerror", (e) => errors.push(e.message));
      p.on("request", (r) => {
        if (!r.url().startsWith("http://localhost:5194"))
          errors.push("external request " + r.url());
      });
      const button = (name) => p.getByRole("button", { name, exact: true });
      const cards = p.locator(".card");
      const assertFit = async () =>
        assert.equal(
          await p.evaluate(() => document.documentElement.scrollWidth),
          width,
        );
      await p.goto("http://localhost:5194/");
      await assertFit();
      if (width < 940) await button("Menu").click();
      await p.getByRole("navigation").getByText("Shop by mood").click();
      await p.locator(".mood").first().click();
      await p.waitForURL("**/collection?mood=Playful");
      assert.equal(await cards.count(), 2);
      await p.locator("select").first().selectOption("Ochre");
      await p.getByText(/No mugs match/).waitFor();
      await p.getByText("Clear filters").click();
      assert.equal(await cards.count(), 8);
      await assertFit();
      assert(
        await p
          .locator(".card .art")
          .first()
          .evaluate((el) => el.offsetWidth > 115),
      );
      await p.locator("select").first().selectOption("Blue");
      await p.waitForURL("**/collection?colour=Blue");
      assert.equal(await cards.count(), 5);
      await p.locator("select").last().selectOption("450 ml");
      await p.waitForURL(/size=450/);
      assert.equal(await cards.count(), 2);
      await cards.first().click();
      await p.waitForURL("**/product/cosmos*");
      assert.equal(await button("Blue").getAttribute("aria-pressed"), "true");
      assert.equal(await button("450 ml").getAttribute("aria-pressed"), "true");
      await assertFit();
      await button("Add to bag").click();
      await assertFit();
      await p.getByText("Subtotal £24").waitFor();
      await button("Increase Cosmos").click();
      await p.getByText("Subtotal £48").waitFor();
      await p.keyboard.press("Escape");
      await button("Plum").click();
      await button("350 ml").click();
      await button("Add to bag").click();
      await p.getByText("Subtotal £72").waitFor();
      assert.equal(await p.locator(".line").count(), 2);
      await button("Continue browsing").click();
      await p.locator("header .brand").click();
      await button("Shopping bag, 3 items").click();
      await button("Remove").first().click();
      await button("Decrease Cosmos").click();
      await p.getByText("Your bag is empty.").waitFor();
      if (width === 390) {
        await p.goto("http://localhost:5194/collection");
        const links = await cards.evaluateAll((nodes) =>
          nodes.map((a) => a.href),
        );
        assert.equal(new Set(links).size, 8);
        for (const link of links) {
          await p.goto(link);
          await button("Add to bag").waitFor();
          await assertFit();
          const artwork = p.locator("main svg[role=img]");
          assert.equal(await artwork.count(), 1);
          assert(
            await artwork.evaluate(
              (svg) => svg.getBoundingClientRect().height > 100,
            ),
          );
        }
      }
      assert.deepEqual(errors, []);
      console.log(width, "passed");
      await p.close();
    }
  } finally {
    await b.close();
  }
})();
