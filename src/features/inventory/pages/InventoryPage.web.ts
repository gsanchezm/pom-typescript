import assert from 'node:assert/strict';
import { BaseWebPage } from '@core/pages/BaseWebPage';
import { TestDataFactory } from '@core/testdata/TestDataFactory';

import { WaitVisible } from '@core/actions/playwright/WaitVisible';
import { ClickNth } from '@core/actions/playwright/ClickNth';
import { AssertCountGreaterThan } from '@core/actions/playwright/AssertCountGreaterThan';

export class InventoryPageWeb extends BaseWebPage {
  private readonly productTitle = `[data-test='title']`;
  private readonly productCardList = `[data-test='inventory-item']`;
  private readonly itemName = `[data-test='inventory-item-name']`;
  private readonly addToCartButton = `button[data-test^='add-to-cart']`;
  private readonly removeButton = `button[data-test^='remove']`;

  async waitForLoaded(): Promise<void> {
    await this.run<void>(new WaitVisible(), this.productTitle, 5000);
    await this.page.locator(this.productCardList).first().waitFor({ state: 'visible', timeout: 5000 });
  }

  async expectProductListVisible(): Promise<void> {
    await this.waitForLoaded();
    await this.run<void>(new AssertCountGreaterThan(), this.productCardList, 0);
  }

  async addProductToCart(productKey: string): Promise<void> {
    const titles = TestDataFactory.acceptableProductTitles(productKey);
    await this.addProductToCartByTitles(titles);
  }

  async addProductToCartByTitles(titles: string[]): Promise<void> {
    await this.waitForLoaded();

    const cards = this.page.locator(this.productCardList);
    const count = await cards.count();

    for (let i = 0; i < count; i++) {
      const card = cards.nth(i);
      const name = (await card.locator(this.itemName).first().innerText()).trim();

      if (titles.some((t) => name.includes(t))) {
        const addBtn = card.locator(this.addToCartButton).first();

        if ((await addBtn.count()) === 0) {
          assert.fail(`Product "${name}" is already in cart or Add button not found in card.`);
        }

        // Minimal explicit wait (prevents transient "not visible/clickable")
        await addBtn.waitFor({ state: 'visible', timeout: 6000 });
        await addBtn.click();
        return;
      }
    }

    assert.fail(`Product not found. Tried: ${titles.join(' | ')}`);
  }

  async removeNthFromCart(idx: number): Promise<void> {
    await this.run<void>(new ClickNth(), this.removeButton, idx, 6000);
  }
}