import { chromium } from "@playwright/test";

const errors = [];
const browser = await chromium.launch({ channel: "msedge", headless: true });

// Cupo: login real contra Neon
const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });
page.on("pageerror", (e) => errors.push(`cupo pageerror: ${e.message}`));
page.on("console", (m) => {
  if (m.type() === "error") errors.push(`cupo console: ${m.text()}`);
});

await page.goto("https://cupo-pi-opal.vercel.app/login", { waitUntil: "domcontentloaded" });
await page.fill('input[type="email"]', "demo@cupo.app");
await page.fill('input[type="password"]', "demo1234");
await page.click('button[type="submit"]');
await page.waitForURL(/\/app/, { timeout: 30000 });
const dashboardTitle = await page.locator("h1").first().innerText();

const booking = await browser.newPage();
booking.on("pageerror", (e) => errors.push(`booking pageerror: ${e.message}`));
await booking.goto("https://cupo-pi-opal.vercel.app/b/barberia-el-centro", { waitUntil: "domcontentloaded" });
const serviceCount = await booking.locator("button").count();

const portfolio = await browser.newPage();
portfolio.on("pageerror", (e) => errors.push(`portfolio pageerror: ${e.message}`));
await portfolio.goto("https://portafolio-gamma-ten-49.vercel.app/es", { waitUntil: "domcontentloaded" });
const h1 = await portfolio.locator("h1").first().innerText();

const acta = await browser.newPage();
acta.on("pageerror", (e) => errors.push(`acta pageerror: ${e.message}`));
await acta.goto("https://acta-theta.vercel.app/?q=cuanto+es+el+viatico+nacional", { waitUntil: "domcontentloaded" });
const hasCitation = (await acta.content()).includes("35");

const radar = await browser.newPage();
radar.on("pageerror", (e) => errors.push(`radar pageerror: ${e.message}`));
await radar.goto("https://radar-nica.vercel.app/?i=remesas&p=nic", { waitUntil: "domcontentloaded" });
const radarValue = await radar.locator("body").innerText();

console.log(
  JSON.stringify(
    {
      dashboardTitle,
      serviceButtons: serviceCount,
      portfolioH1: h1,
      actaMentions35: hasCitation,
      radarShows266: radarValue.includes("26,6"),
      errors,
    },
    null,
    2,
  ),
);

await browser.close();
