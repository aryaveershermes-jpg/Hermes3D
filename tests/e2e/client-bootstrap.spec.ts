import { expect, test } from "@playwright/test";

const EMPTY_STUDIO_SETTINGS = {
  version: 1,
  gateway: null,
  focused: {},
  avatars: {},
  taskBoard: {},
};

test("client_mounts_and_bootstraps_studio_settings", async ({ page }) => {
  let studioSettingsLoads = 0;
  await page.route("**/api/studio", async (route) => {
    if (route.request().method() === "GET") {
      studioSettingsLoads += 1;
    }
    await route.fulfill({
      status: 200,
      contentType: "application/json",
      body: JSON.stringify({ settings: EMPTY_STUDIO_SETTINGS }),
    });
  });

  await page.goto("/office");

  await expect.poll(() => studioSettingsLoads).toBeGreaterThan(0);
  await expect(page.getByLabel("Upstream URL")).toBeVisible();
  await expect(page.getByLabel("Upstream token")).toBeVisible();
});
