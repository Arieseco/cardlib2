import { expect, test } from "@playwright/test";

let createdCardIds = [];
let createdRelicIds = [];

function extractIdFromPath(pathname) {
  const parts = pathname.split("/").filter(Boolean);
  const maybeId = parts[parts.length - 1];
  return Number(maybeId);
}

test.beforeEach(() => {
  createdCardIds = [];
  createdRelicIds = [];
});

test.afterEach(async ({ request }) => {
  for (const id of createdCardIds) {
    try {
      const res = await request.delete(`http://localhost:3000/api/cards/${id}`);
      if (!res.ok() && res.status() !== 404) {
        const bodyText = await res.text();
        // eslint-disable-next-line no-console
        console.warn(
          `[cleanup] cards delete failed: id=${id} status=${res.status()} body=${bodyText}`
        );
      }
    } catch (err) {
      // eslint-disable-next-line no-console
      console.warn(`[cleanup] cards delete exception: id=${id} error=${String(err)}`);
    }
  }
  for (const id of createdRelicIds) {
    try {
      const res = await request.delete(`http://localhost:3000/api/relics/${id}`);
      if (!res.ok() && res.status() !== 404) {
        const bodyText = await res.text();
        // eslint-disable-next-line no-console
        console.warn(
          `[cleanup] relics delete failed: id=${id} status=${res.status()} body=${bodyText}`
        );
      }
    } catch (err) {
      // eslint-disable-next-line no-console
      console.warn(`[cleanup] relics delete exception: id=${id} error=${String(err)}`);
    }
  }
});

test("トップページから一覧へ遷移できる", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { name: "Slay the Spire 2 ライブラリ" })).toBeVisible();
  await page.getByRole("link", { name: "カード一覧へ" }).click();
  await expect(page.getByRole("heading", { name: "カード一覧" })).toBeVisible();
});

test("カードの 一覧 → 詳細 → CRUD が動作する", async ({ page }) => {
  const createdName = "E2E Card Name";
  const updatedName = "E2E Card Name Updated";

  await page.goto("/cards");
  await page.getByRole("link", { name: "カード登録へ" }).click();
  await expect(page.getByRole("heading", { name: "カード登録" })).toBeVisible();

  await page.getByPlaceholder("名前").fill(createdName);
  await page.getByPlaceholder("説明").fill("E2E card description");
  await page.getByRole("button", { name: "登録" }).click();
  await page.waitForURL(/\/cards\/\d+$/);
  createdCardIds.push(extractIdFromPath(new URL(page.url()).pathname));

  await expect(page.getByRole("heading", { name: createdName })).toBeVisible();

  await page.getByRole("link", { name: "カード一覧へ戻る" }).click();
  await page.getByRole("link", { name: createdName }).click();
  await expect(page.getByRole("heading", { name: createdName })).toBeVisible();

  await page.getByRole("link", { name: "編集" }).click();
  await expect(page.getByRole("heading", { name: "カード更新" })).toBeVisible();
  await page.locator("form input").first().fill(updatedName);
  await page.getByRole("button", { name: "更新" }).click();
  await expect(page.getByRole("heading", { name: updatedName })).toBeVisible();

  page.once("dialog", (dialog) => dialog.accept());
  await page.getByRole("button", { name: "削除" }).click();
  await expect(page.getByRole("heading", { name: "カード一覧" })).toBeVisible();
  await expect(page.getByRole("link", { name: updatedName })).toHaveCount(0);
});

test("レリックの 一覧 → 詳細 → CRUD が動作する", async ({ page }) => {
  const createdName = "E2E Relic Name";
  const updatedName = "E2E Relic Name Updated";

  await page.goto("/relics");
  await page.getByRole("link", { name: "レリック登録へ" }).click();
  await expect(page.getByRole("heading", { name: "レリック登録" })).toBeVisible();

  await page.getByPlaceholder("名前").fill(createdName);
  await page.getByPlaceholder("説明").fill("E2E relic description");
  await page.getByRole("button", { name: "登録" }).click();
  await page.waitForURL(/\/relics\/\d+$/);
  createdRelicIds.push(extractIdFromPath(new URL(page.url()).pathname));

  await expect(page.getByRole("heading", { name: createdName })).toBeVisible();

  await page.getByRole("link", { name: "レリック一覧へ戻る" }).click();
  await page.getByRole("link", { name: createdName }).click();
  await expect(page.getByRole("heading", { name: createdName })).toBeVisible();

  await page.getByRole("link", { name: "編集" }).click();
  await expect(page.getByRole("heading", { name: "レリック更新" })).toBeVisible();
  await page.locator("form input").first().fill(updatedName);
  await page.getByRole("button", { name: "更新" }).click();
  await expect(page.getByRole("heading", { name: updatedName })).toBeVisible();

  page.once("dialog", (dialog) => dialog.accept());
  await page.getByRole("button", { name: "削除" }).click();
  await expect(page.getByRole("heading", { name: "レリック一覧" })).toBeVisible();
  await expect(page.getByRole("link", { name: updatedName })).toHaveCount(0);
});

test("カード一覧の絞り込み（q/cardType/character/rarity/upgraded）が動作する", async ({ page }) => {
  const suffix = Date.now().toString();
  const normalName = `E2E Filter Card Normal ${suffix}`;
  const upgradedName = `E2E Filter Card Upgraded ${suffix}`;

  await page.goto("/cards/new");
  await page.getByPlaceholder("名前").fill(normalName);
  await page.getByPlaceholder("説明").fill("filter by q");
  await page.getByRole("combobox").nth(0).selectOption("power");
  await page.getByPlaceholder("character").fill("silent");
  await page.getByPlaceholder("rarity").fill("rare");
  await page.getByRole("button", { name: "登録" }).click();
  await page.waitForURL(/\/cards\/\d+$/);
  createdCardIds.push(extractIdFromPath(new URL(page.url()).pathname));

  await page.goto("/cards/new");
  await page.getByPlaceholder("名前").fill(upgradedName);
  await page.getByPlaceholder("説明").fill("upgraded only");
  await page.getByRole("combobox").nth(0).selectOption("attack");
  await page.getByPlaceholder("character").fill("ironclad");
  await page.getByPlaceholder("rarity").fill("common");
  await page.getByLabel("isUpgraded").check();
  await page.getByRole("button", { name: "登録" }).click();
  await page.waitForURL(/\/cards\/\d+$/);
  createdCardIds.push(extractIdFromPath(new URL(page.url()).pathname));

  await page.goto("/cards");
  await page.getByPlaceholder("フリーワード検索").fill("Filter Card Normal");
  await expect(page.getByRole("link", { name: normalName })).toBeVisible();
  await expect(page.getByRole("link", { name: upgradedName })).toHaveCount(0);

  await page.getByRole("combobox").nth(0).selectOption("power");
  await page.getByRole("combobox").nth(1).selectOption("silent");
  await page.getByRole("combobox").nth(2).selectOption("rare");
  await expect(page.getByRole("link", { name: normalName })).toBeVisible();

  await page.getByPlaceholder("フリーワード検索").fill("");
  await page.getByRole("combobox").nth(0).selectOption("");
  await page.getByRole("combobox").nth(1).selectOption("");
  await page.getByRole("combobox").nth(2).selectOption("");
  await page.getByLabel("アップグレード表示").check();
  await expect(page.getByRole("link", { name: upgradedName })).toBeVisible();
  await expect(page.getByRole("link", { name: normalName })).toHaveCount(0);
});

test("レリック一覧の絞り込み（q/character/rarity）が動作する", async ({ page }) => {
  const suffix = Date.now().toString();
  const rareName = `E2E Filter Relic Rare ${suffix}`;
  const starterName = `E2E Filter Relic Starter ${suffix}`;

  await page.goto("/relics/new");
  await page.getByPlaceholder("名前").fill(rareName);
  await page.getByPlaceholder("説明").fill("relic filter q");
  await page.getByPlaceholder("character").fill("silent");
  await page.getByPlaceholder("rarity").fill("rare");
  await page.getByRole("button", { name: "登録" }).click();
  await page.waitForURL(/\/relics\/\d+$/);
  createdRelicIds.push(extractIdFromPath(new URL(page.url()).pathname));

  await page.goto("/relics/new");
  await page.getByPlaceholder("名前").fill(starterName);
  await page.getByPlaceholder("説明").fill("starter relic");
  await page.getByPlaceholder("character").fill("ironclad");
  await page.getByPlaceholder("rarity").fill("starter");
  await page.getByRole("button", { name: "登録" }).click();
  await page.waitForURL(/\/relics\/\d+$/);
  createdRelicIds.push(extractIdFromPath(new URL(page.url()).pathname));

  await page.goto("/relics");
  await page.getByPlaceholder("フリーワード検索").fill("Relic Rare");
  await expect(page.getByRole("link", { name: rareName })).toBeVisible();
  await expect(page.getByRole("link", { name: starterName })).toHaveCount(0);

  await page.getByRole("combobox").nth(0).selectOption("silent");
  await page.getByRole("combobox").nth(1).selectOption("rare");
  await expect(page.getByRole("link", { name: rareName })).toBeVisible();
  await expect(page.getByRole("link", { name: starterName })).toHaveCount(0);
});

test("カード登録でバリデーションエラーが表示される", async ({ page }) => {
  await page.goto("/cards/new");
  await page.getByRole("button", { name: "登録" }).click();
  await expect(page.getByText("エラー: 入力値が不正です")).toBeVisible();
});

test("レリック登録でバリデーションエラーが表示される", async ({ page }) => {
  await page.goto("/relics/new");
  await page.getByRole("button", { name: "登録" }).click();
  await expect(page.getByText("エラー: 入力値が不正です")).toBeVisible();
});
