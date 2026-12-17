// scripts/shots.js  (npm i -D puppeteer)
const puppeteer = require("puppeteer");
const fs = require("fs");

const urls = {
  mock01: "https://hefnavalravn.itch.io/",
  // ...rest
};

(async () => {
  const browser = await puppeteer.launch();
  const page = await browser.newPage();
  await page.setViewport({ width: 1280, height: 800 });
  for (const [name, url] of Object.entries(urls)) {
    await page
      .goto(url, { waitUntil: "networkidle2", timeout: 30000 })
      .catch(() => {});
    await page.screenshot({ path: `src/assets/images/${name}.png` });
  }
  await browser.close();
})();
