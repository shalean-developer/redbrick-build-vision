import http from "node:http";
import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "@playwright/test";

type Mail = { to: string[]; subject: string; text: string };
const mail: Mail[] = [];
let provider: http.Server;
test.beforeAll(async () => {
  provider = http.createServer((q, r) => { let b = ""; q.on("data", (d) => (b += d)); q.on("end", () => { mail.push(JSON.parse(b)); r.end("{}"); }); });
  await new Promise<void>((done) => provider.listen(3211, done));
});
test.afterAll(() => { provider.close(); });

const signIn = async (page: Page, who: "admin" | "staff") => {
  await page.goto("/admin/login");
  await page.getByLabel("Email address").fill(`${who}@example.test`);
  await page.getByLabel("Password").fill(`browser-test-${who}`);
  await page.getByRole("button", { name: "Sign in" }).click();
  await expect(page.getByRole("heading", { name: "Overview" })).toBeVisible();
};
const png = Buffer.from("iVBORw0KGgoAAAANSUhEUgAAAyAAAAJYCAMAAACtqHJCAAAAA1BMVEW0Mh8FVTKSAAAACXBIWXMAAAPoAAAD6AG1e1JrAAAB6ElEQVR4nO3BAQ0AAADCoPdPbQ8HFAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAHRjVcEAAcINxqsAAAAASUVORK5CYII=", "base64");

test("every page works: links, titles, headings, images, widths and console", async ({ page, request }) => {
  test.setTimeout(240_000);
  const problems: string[] = [];
  page.on("console", (m) => { if (m.type() === "error") problems.push(`${page.url()}: ${m.text()}`); });
  page.on("pageerror", (e) => problems.push(`${page.url()}: ${e.message}`));
  const queue = ["/"], seen = new Set<string>(), titles = new Map<string, string>(), descriptions = new Map<string, string>(), headings = new Map<string, string>(), shares = new Set<string>();
  while (queue.length) {
    const url = queue.pop()!;
    if (seen.has(url)) continue;
    seen.add(url);
    const response = await page.goto(url);
    if (response?.status() !== 200 || new URL(page.url()).pathname !== url) { problems.push(`${url}: status ${response?.status()}, ended at ${page.url()}`); continue; }
    const info = await page.evaluate(async () => {
      for (const i of document.images) { i.loading = "eager"; if (i.offsetParent) await i.decode().catch(() => {}); }
      const heads = [...document.querySelectorAll("h1,h2,h3,h4")].map((h) => +h.tagName[1]);
      const ids = [...document.querySelectorAll("[id]")].map((e) => e.id);
      return {
        title: document.title, description: document.querySelector<HTMLMetaElement>("meta[name=description]")?.content ?? "",
        canonical: document.querySelector<HTMLLinkElement>("link[rel=canonical]")?.href, og: document.querySelector<HTMLMetaElement>("meta[property='og:image']")?.content,
        heading: document.querySelector("h1")?.textContent ?? "",
        h1: heads.filter((h) => h === 1).length, jump: heads.some((h, i) => i > 0 && h > heads[i - 1] + 1), dup: ids.filter((x, i) => ids.indexOf(x) !== i),
        broken: [...document.images].filter((i) => i.offsetParent && !i.naturalWidth).map((i) => i.src), noAlt: [...document.images].filter((i) => !i.hasAttribute("alt")).length,
        links: [...document.querySelectorAll<HTMLAnchorElement>("a[href]")].map((a) => a.href),
        schema: [...document.querySelectorAll("script[type='application/ld+json']")].map((s) => JSON.parse(s.textContent!)["@type"] ?? "graph"),
      };
    });
    const bad = (what: string) => problems.push(`${url}: ${what}`);
    if (info.h1 !== 1) bad(`${info.h1} h1 headings`);
    if (info.jump) bad("skipped heading level");
    if (info.dup.length) bad(`duplicate ids ${info.dup}`);
    if (info.broken.length || info.noAlt) bad(`images ${info.broken} without alt ${info.noAlt}`);
    if (info.canonical !== `https://teamedlick.co.za${url === "/" ? "/" : url}`) bad(`canonical ${info.canonical}`);
    if (!info.og || !info.schema.includes("graph")) bad("sharing image or business data missing");
    if (info.description.length < 100 || info.description.length > 160) bad(`description has ${info.description.length} characters`);
    if (info.title.length > 65) bad(`title has ${info.title.length} characters`);
    for (const [map, value] of [[titles, info.title], [descriptions, info.description], [headings, info.heading]] as const) { if (map.has(value)) bad(`same title, description or heading as ${map.get(value)}`); map.set(value, url); }
    if (info.og) shares.add(new URL(info.og).pathname);
    for (const width of [320, 390, 768, 1024, 1141, 1440, 1920]) {
      await page.setViewportSize({ width, height: 800 });
      if (await page.evaluate(() => document.documentElement.scrollWidth > document.documentElement.clientWidth)) bad(`wider than a ${width}px screen`);
    }
    for (const link of info.links) { const u = new URL(link); if (u.host === new URL(page.url()).host) queue.push(u.pathname); }
  }
  expect(problems).toEqual([]);
  for (const icon of ["/favicon.ico", "/apple-touch-icon.png", ...shares]) expect([icon, (await request.get(icon)).status()]).toEqual([icon, 200]);
  expect(shares.size).toBeGreaterThan(9);
  expect(seen.size).toBeGreaterThan(62);
  const sitemap = await (await request.get("/sitemap.xml")).text();
  const listed = [...sitemap.matchAll(/<loc>https:\/\/teamedlick\.co\.za(.*?)<\/loc>/g)].map((m) => m[1] || "/");
  expect(listed.sort()).toEqual([...seen].sort());
  // The Cape Town page was once reachable from the Areas page only.
  await page.goto("/services/tiling");
  expect(await page.locator('a[href="/locations/cape-town"]').count()).toBeGreaterThan(0);
});

test("old addresses redirect once, and security headers are set", async ({ request }) => {
  for (const [from, to] of [["/services/tiling/cape-town", "/services/tiling"], ["/services/paving/johannesburg", "/services/paving"], ["/locations/johannesburg", "/locations/cape-town"], ["/privacy", "/privacy-policy"], ["/projects/flat-roof-bitumen-coating", "/projects/torch-on-roof-membrane"], ["/request-a-quote", "/contact"]]) {
    const r = await request.get(from, { maxRedirects: 0 });
    expect([r.status(), r.headers().location]).toEqual([308, to]);
  }
  // LiteSpeed adds a slash to /projects. The app must not take it away again.
  const slash = await request.get("/projects/", { maxRedirects: 0 });
  expect(slash.status()).toBe(200);
  expect(await slash.text()).toContain('rel="canonical" href="https://teamedlick.co.za/projects"');
  for (const [from, to] of [["/about/", "/about"], ["/projects/paved-courtyard/", "/projects/paved-courtyard"], ["/services/tiling/", "/services/tiling"]]) {
    const r = await request.get(from, { maxRedirects: 0 });
    expect([r.status(), r.headers().location]).toEqual([308, to]);
  }
  const headers = (await request.get("/")).headers();
  expect(headers["content-security-policy"]).toContain("frame-ancestors 'none'");
  expect(headers["x-content-type-options"]).toBe("nosniff");
  expect(headers["x-powered-by"]).toBeUndefined();
  expect((await request.get("/no-such-page")).status()).toBe(404);
});

test("phone menu opens, closes with Escape and navigates", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  const nav = page.getByRole("navigation", { name: "Main" }), menu = page.getByRole("button", { name: "Menu" });
  await expect(nav).toBeHidden();
  await menu.click();
  await expect(nav).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(nav).toBeHidden();
  await expect(menu).toBeFocused();
  await menu.click();
  await nav.getByRole("button", { name: "Services" }).click();
  await nav.getByRole("link", { name: "Paving" }).click();
  await expect(page).toHaveURL("/services/paving");
  await expect(nav).toBeHidden();
});

test("the dashboard and private files are closed to visitors", async ({ request, page }) => {
  for (const url of ["/admin", "/admin/enquiries", "/admin/enquiries/1", "/admin/enquiries/export", "/admin/customers", "/admin/quotations", "/admin/quotations/1", "/admin/projects", "/admin/testimonials", "/admin/posts", "/admin/posts/1", "/admin/settings", "/admin/files/x"]) {
    const r = await request.get(url, { maxRedirects: 0 });
    expect([url, r.status(), r.headers().location]).toEqual([url, 307, "/admin/login"]);
  }
  expect((await request.get("/api/media/1")).status()).toBe(404);
  await page.goto("/admin/login");
  await page.getByLabel("Email address").fill("admin@example.test");
  await page.getByLabel("Password").fill("wrong-password");
  await page.getByRole("button", { name: "Sign in" }).click();
  await expect(page.getByRole("alert").first()).toContainText("not correct");
});

test("customer journey: browse, request a quote, staff follow up, customer is answered", async ({ page, browser }) => {
  test.setTimeout(90_000);
  await page.goto("/services");
  await page.locator("main").getByRole("link", { name: /^Paving/ }).first().click();
  await page.goto("/projects/paved-courtyard");
  await page.getByRole("link", { name: "Ask about similar work" }).click();
  await expect(page.getByLabel("Service", { exact: true })).toHaveValue("Paving");

  await page.getByRole("button", { name: "Send my request" }).click();
  await expect(page.getByText("Enter the suburb or address of the property.")).toBeVisible();
  await expect(page.getByLabel("Where is the property?")).toBeFocused();
  await page.getByLabel("Where is the property?").fill("Bellville");
  await page.getByLabel("Describe the project").fill("Pave a driveway of about 40 square metres.\n<script>alert(1)</script>");
  await page.getByLabel("Photos or drawings (optional)").setInputFiles({ name: "driveway.png", mimeType: "image/png", buffer: png });
  await page.getByLabel("Name").fill("Browser Test");
  await page.getByLabel("Phone number").fill("082 000 0000");
  await page.getByLabel("Email address").fill("customer@example.test");
  await page.getByRole("button", { name: "Send my request" }).click();
  await expect(page.getByRole("heading", { name: "We have your request" })).toBeVisible();
  const reference = (await page.locator("strong").filter({ hasText: /^TE-/ }).textContent())!;
  await expect.poll(() => mail.map((m) => m.to[0])).toContain("customer@example.test");
  expect(mail[0].text).toContain("Pave a driveway");
  const receipt = mail.find((m) => m.to[0] === "customer@example.test")!;
  expect(receipt.text).toContain(reference);
  expect(receipt.text).not.toContain("script");

  const staff = await browser.newPage();
  await signIn(staff, "staff");
  await staff.getByRole("link", { name: "Browser Test" }).click();
  await expect(staff.getByText("<script>alert(1)</script>")).toBeVisible();
  const [download] = await Promise.all([staff.waitForEvent("download"), staff.getByRole("link", { name: "driveway.png" }).click()]);
  expect(download.suggestedFilename()).toBe("driveway.png");
  await staff.getByLabel("Add a note").fill("Site visit on Friday");
  await staff.getByRole("button", { name: "Add note" }).click();
  await expect(staff.getByText("Site visit on Friday")).toBeVisible();
  await expect(staff.getByText("Delete this customer")).toHaveCount(0);
  expect((await staff.request.get("/admin/enquiries/export", { maxRedirects: 0 })).status()).toBe(307);

  await staff.getByText("New quotation").click();
  await staff.getByLabel("Lines").fill("Paving blocks");
  await staff.getByRole("button", { name: "Create draft" }).click();
  await expect(staff.locator("p[role=alert]")).toContainText("Line 1 should look like");
  await expect(staff.getByLabel("Lines")).toHaveValue("Paving blocks");
  await staff.getByLabel("Lines").fill("Paving blocks, supplied and laid | 40 | 285.50");
  await staff.getByLabel("Assumptions and exclusions").fill("Excludes new drains");
  await staff.getByRole("button", { name: "Create draft" }).click();
  await expect(staff.getByRole("heading", { name: /^Q-0/ })).toBeVisible();
  await expect(staff.locator(".quote-sheet")).toContainText("R11 420.00");
  await staff.getByRole("button", { name: "Email to customer@example.test" }).click();
  await expect(staff.getByText("Sent to customer@example.test.")).toBeVisible();
  expect(mail.at(-1)!.text).toContain("Total: R11 420.00");
  expect(mail.at(-1)!.text).toContain("not registered for VAT");
  await staff.getByRole("link", { name: reference }).click();
  await expect(staff.locator(".ahead .tag")).toHaveText("Quoted");
  await staff.close();
});

test("a project appears on the website only after it is verified, has a photo and is published", async ({ browser, request }) => {
  const page = await browser.newPage();
  await signIn(page, "admin");
  await page.goto("/admin/projects");
  await page.getByLabel("Title").fill("Test bathroom");
  await page.getByLabel("Service").selectOption("tiling");
  await page.getByRole("button", { name: "Save and add photos" }).click();
  await expect(page.getByRole("heading", { name: "Test bathroom" })).toBeVisible();
  await page.getByLabel("Show on the website").check();
  await page.getByRole("button", { name: "Save project" }).click();
  await expect(page.locator("p[role=alert]")).toContainText("Confirm that this is our own work");
  await page.getByLabel("This is our own work").check();
  await page.getByRole("button", { name: "Save project" }).click();
  await expect(page.locator("p[role=alert]")).toContainText("Add at least one photo");
  await page.getByLabel("What do they show?").fill("Finished bathroom floor");
  await page.getByLabel("Choose photos").setInputFiles({ name: "a.png", mimeType: "image/png", buffer: png });
  await page.getByRole("button", { name: "Add photos" }).click();
  await expect(page.getByText("Photos added.")).toBeVisible();
  expect((await request.get("/projects/test-bathroom")).status()).toBe(404);
  expect((await request.get("/api/media/1")).status()).toBe(404);
  await page.getByRole("button", { name: "Save project" }).click();
  await expect(page.getByText("The project is on the website.")).toBeVisible();
  await expect.poll(async () => (await request.get("/projects/test-bathroom")).status()).toBe(200);
  expect(await (await request.get("/projects")).text()).toContain("Test bathroom");
  expect((await request.get("/api/media/1")).headers()["content-type"]).toBe("image/webp");
  await page.getByLabel("Delete this project").check();
  await page.getByRole("button", { name: "Delete project" }).click();
  await expect(page).toHaveURL("/admin/projects");
  await expect.poll(async () => (await request.get("/projects/test-bathroom")).status()).toBe(404);
  await page.close();
});

test("testimonials need permission, and publishing shows them on the homepage", async ({ browser, request }) => {
  const page = await browser.newPage();
  await signIn(page, "admin");
  await page.goto("/admin/testimonials");
  await page.getByLabel("The client's own words").fill("Automated test text, not a real review.");
  await page.getByLabel("Name to show").fill("Test only");
  await page.getByLabel("Where it came from").fill("Browser test");
  await page.getByRole("button", { name: "Add testimonial" }).click();
  await expect(page.locator("p[role=alert]")).toContainText("client has agreed");
  await page.getByLabel("The client agreed").check();
  await page.getByRole("button", { name: "Add testimonial" }).click();
  await expect(page.getByText("It is hidden until you publish it.")).toBeVisible();
  expect(await (await request.get("/")).text()).not.toContain("Automated test text");
  await page.getByRole("button", { name: "Publish" }).click();
  await expect.poll(async () => (await request.get("/")).text()).toContain("Automated test text");
  await page.getByRole("button", { name: "Delete" }).click();
  await expect.poll(async () => (await request.get("/")).text()).not.toContain("Automated test text");
  await page.close();
});

test("Google posts: plan ideas, change one, copy it, record it and write another", async ({ browser }) => {
  const context = await browser.newContext({ permissions: ["clipboard-read", "clipboard-write"] }), page = await context.newPage();
  await signIn(page, "staff");
  await page.getByRole("link", { name: "Google posts", exact: true }).click();
  await expect(page.getByText("does not send anything to Google")).toBeVisible();
  await page.getByRole("button", { name: "Plan the first 8, one a week" }).click();
  await expect(page.locator("tbody tr")).toHaveCount(8);
  await expect(page.getByRole("button", { name: /^Plan the first/ })).toHaveCount(0);
  await page.getByRole("link", { name: "Why does paving sink?" }).click();
  // The page with the plan has a text field of the same name.
  await expect(page.getByRole("heading", { name: "Why does paving sink?" })).toBeVisible();
  await page.getByLabel("Text of the post").fill("Call 068 594 3091 about paving.");
  await page.getByRole("button", { name: "Save post" }).click();
  await expect(page.locator("p[role=status]")).toContainText("Google may refuse");
  await page.getByLabel("Text of the post").fill("Paving that sinks\n\nAsk us why.");
  await page.getByRole("button", { name: "Save post" }).click();
  await expect(page.getByRole("region", { name: "Saved text" })).toContainText("Ask us why.");
  await page.getByRole("button", { name: "Copy text" }).click();
  await expect(page.getByText("Copied.")).toBeVisible();
  expect(await page.evaluate(() => navigator.clipboard.readText())).toBe("Paving that sinks\n\nAsk us why.");
  await page.getByLabel("Upload your own").setInputFiles({ name: "a.png", mimeType: "image/png", buffer: png });
  await page.getByRole("button", { name: "Use this photo" }).click();
  await expect(page.getByText("Photo changed.")).toBeVisible();
  const src = (await page.locator(".google-steps img").getAttribute("src"))!;
  expect((await page.request.get(src)).headers()["content-type"]).toBe("image/jpeg");
  const [download] = await Promise.all([page.waitForEvent("download"), page.getByRole("link", { name: "Download photo" }).click()]);
  expect(download.suggestedFilename()).toMatch(/^google-post-\d+\.jpg$/);
  await page.getByLabel("Or use one from the website").selectOption("paved-courtyard");
  await page.getByRole("button", { name: "Use this photo" }).click();
  await expect(page.locator(".google-steps img")).toHaveAttribute("src", /_next/);
  expect((await page.request.get(src)).status()).toBe(404);
  await page.getByRole("button", { name: "I scheduled it on Google" }).click();
  await expect(page.locator(".ahead .tag")).toHaveText("Scheduled on Google");
  await page.getByRole("button", { name: "I posted it on Google" }).click();
  await expect(page.locator(".ahead .tag")).toHaveText("Posted on Google");
  await page.goto("/admin/posts");
  await expect(page.getByRole("heading", { name: "Posted on Google" })).toBeVisible();
  await page.getByLabel("Topic").fill("Our own post");
  await page.getByLabel("Button", { exact: true }).selectOption("learn");
  await page.getByLabel("Post on").fill("2026-01-06");
  await page.getByRole("button", { name: "Save and add a photo" }).click();
  await expect(page.locator("p[role=alert]")).toContainText("Add the link");
  await page.getByLabel("Button", { exact: true }).selectOption("call");
  await page.getByRole("button", { name: "Save and add a photo" }).click();
  await expect(page.getByRole("heading", { name: "Our own post" })).toBeVisible();
  await expect(page.getByText("Late.")).toBeVisible();
  await page.goto("/admin");
  await expect(page.getByRole("link", { name: /^1\s*Google posts due$/ })).toBeVisible();
  await context.close();
});

test("a disabled account is signed out at once, and deleting a customer removes everything", async ({ browser }) => {
  const admin = await browser.newPage(), staffContext = await browser.newContext(), staff = await staffContext.newPage();
  await signIn(staff, "staff");
  await signIn(admin, "admin");
  await admin.goto("/admin/settings");
  await admin.getByRole("button", { name: "Disable Test Staff" }).click();
  await expect(admin.getByRole("button", { name: "Enable Test Staff" })).toBeVisible();
  await staff.goto("/admin/enquiries");
  await expect(staff).toHaveURL("/admin/login");
  await admin.goto("/admin/customers");
  await admin.getByRole("link", { name: "Browser Test" }).click();
  await admin.getByText("Delete this customer").click();
  await admin.getByLabel("Type the email address").fill("customer@example.test");
  await admin.getByRole("button", { name: "Delete permanently" }).click();
  await expect(admin).toHaveURL("/admin/customers");
  await expect(admin.getByText("Browser Test")).toHaveCount(0);
  await admin.goto("/admin/quotations");
  await expect(admin.getByText("Q-0")).toHaveCount(0);
  await admin.close(); await staffContext.close();
});

test("the careers form is really delivered", async ({ page }) => {
  await page.goto("/careers");
  await page.getByLabel("Tell us about your experience").fill("Ten years as a bricklayer.");
  await page.getByLabel("Name").fill("Applicant Test");
  await page.getByLabel("Phone number").fill("0830000000");
  await page.getByLabel("Email address").fill("applicant@example.test");
  await page.getByRole("button", { name: "Send my application" }).click();
  await expect(page.getByRole("heading", { name: "We have your application" })).toBeVisible();
  expect(mail.some((m) => m.subject.startsWith("New job application"))).toBe(true);
});

test("accessibility: no detectable WCAG A or AA problems, on the site or in the dashboard", async ({ page }) => {
  test.setTimeout(120_000);
  const found: string[] = [];
  const check = async (url: string) => {
    await page.goto(url);
    const { violations } = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"]).analyze();
    for (const v of violations) found.push(`${url} ${page.viewportSize()!.width}: ${v.id} ${v.nodes.slice(0, 3).map((n) => n.target).join(" | ")}`);
    if (await page.evaluate(() => document.documentElement.scrollWidth > document.documentElement.clientWidth)) found.push(`${url}: wider than the screen`);
  };
  const site = ["/", "/services", "/services/tiling", "/projects", "/projects/paved-courtyard", "/about", "/contact", "/faq", "/blog", "/blog/painting-cost-cape-town", "/locations", "/locations/bellville", "/locations/sea-point", "/careers", "/privacy-policy", "/admin/login"];
  for (const width of [390, 1280]) { await page.setViewportSize({ width, height: 800 }); for (const url of site) await check(url); }
  await signIn(page, "admin");
  for (const width of [390, 1280]) {
    await page.setViewportSize({ width, height: 800 });
    for (const url of ["/admin", "/admin/enquiries", "/admin/customers", "/admin/quotations", "/admin/projects", "/admin/testimonials", "/admin/posts", "/admin/posts/1", "/admin/settings"]) await check(url);
  }
  expect(found).toEqual([]);
});

test("password guessing is stopped after six attempts", async ({ page }) => {
  await page.goto("/admin/login");
  for (let i = 0; i < 7; i++) {
    await page.getByLabel("Email address").fill("target@example.test");
    await page.getByLabel("Password").fill(`guess-number-${i}`);
    await page.getByRole("button", { name: "Sign in" }).click();
    await expect(page.locator("p[role=alert]")).toContainText(i < 6 ? "not correct" : "Too many attempts");
    await expect(page.getByRole("button", { name: "Sign in" })).toBeEnabled();
  }
});
