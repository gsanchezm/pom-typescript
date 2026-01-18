import assert from 'node:assert/strict';
import { BaseMobilePage } from '@core/pages/BaseMobilePage';
import { TestDataFactory } from '@core/testdata/TestDataFactory';

import { WaitVisible } from '@core/actions/appium/WaitVisible';
import { FindIndexByText } from '@core/actions/appium/FindIndexByText';
import { ClickNth } from '@core/actions/appium/ClickNth';
import { Tap } from '@core/actions/appium/Tap';
import { Swipe } from '@core/actions/appium/Swipe';
import { AssertCountGreaterThan } from '@core/actions/appium/AssertCountGreaterThan';

export class InventoryPageAndroid extends BaseMobilePage {
  private readonly catalogCollection = `xpath=//androidx.recyclerview.widget.RecyclerView`;
  private readonly productTitle = `id=com.saucelabs.mydemoapp.android:id/productTV`;
  private readonly productCardList = `id=com.saucelabs.mydemoapp.android:id/productIV`;
  private readonly productImage = `id=com.saucelabs.mydemoapp.android:id/productIV`;
  private readonly itemName = `id=com.saucelabs.mydemoapp.android:id/titleTV`;
  private readonly addToCartButton = `id=com.saucelabs.mydemoapp.android:id/cartBt`;
  private readonly removeButton = `android=new UiSelector().textContains("Remove")`;

  async waitForLoaded(): Promise<void> {
    // Basic readiness: product title exists
    await this.run<void>(new WaitVisible(), this.productTitle, 6000);
    await this.run<void>(new AssertCountGreaterThan(), this.productCardList, 0);
  }

  async addProductToCart(productKey: string): Promise<void> {
    const titles = TestDataFactory.acceptableProductTitles(productKey);
    await this.waitForLoaded();

    const maxSwipes = 8;

    for (let i = 0; i < maxSwipes; i++) {
      const idx = Number(
        await this.run<number>(
          new FindIndexByText(),
          this.itemName,
          titles,
          { match: 'includes', timeoutMs: 5000, allowEmpty: true }
        )
      );

      if (idx >= 0) {
        // open details by clicking nth card, then add
        await this.run<void>(new ClickNth(), this.productCardList, idx, 6000);
        await this.run<void>(new Tap(), this.addToCartButton);
        return;
      }

      // scroll catalog container if present, else scroll list
      const container = (this as any).catalogCollection ? (this as any).catalogCollection : this.productCardList;
      await this.run<void>(new Swipe(), container, 'down', { times: 1, percent: 0.75, timeoutMs: 6000 });
    }

    assert.fail(`Product not found after scrolling. Tried: ${titles.join(' | ')}`);
  }

  async removeFromCartOnDetails(): Promise<void> {
    await this.run<void>(new Tap(), this.removeButton);
  }
}
