import assert from 'node:assert/strict';
import { BaseWebPage } from '@core/pages/BaseWebPage';
import { TestDataFactory } from '@core/testdata/TestDataFactory';

import { WaitVisible } from '@core/actions/playwright/WaitVisible';
import { FindIndexByText } from '@core/actions/playwright/FindIndexByText';
import { Count } from '@core/actions/playwright/Count';

export class CartPageWeb extends BaseWebPage {
  // ✅ SauceDemo cart page
  private readonly cartTitle = `[data-test='title']`;     // "Your Cart"
  private readonly cartItemList = `.cart_item`;           // each cart line item
  private readonly cartItemNameList = `.inventory_item_name`;

  async waitForLoaded(): Promise<void> {
    // Cart can be empty, so don't wait for cart items.
    await this.run<void>(new WaitVisible(), this.cartTitle, 10_000);
  }

  async countItems(): Promise<number> {
    // Fast: works even if cart is empty.
    return Number(await this.run<number>(new Count(), this.cartItemList));
  }

  async expectContains(productKey: string): Promise<number> {
    const titles = TestDataFactory.acceptableProductTitles(productKey);
    await this.waitForLoaded();

    const idx = Number(
      await this.run<number>(
        new FindIndexByText(),
        this.cartItemNameList,
        titles,
        { match: 'includes' }
      )
    );

    assert.ok(idx >= 0, `Cart does not contain "${productKey}". Tried: ${titles.join(' | ')}`);
    return idx;
  }
}