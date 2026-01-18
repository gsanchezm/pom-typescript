import assert from 'node:assert/strict';
import { BaseMobilePage } from '@core/pages/BaseMobilePage';
import { TestDataFactory } from '@core/testdata/TestDataFactory';

import { WaitVisible } from '@core/actions/appium/WaitVisible';
import { FindIndexByText } from '@core/actions/appium/FindIndexByText';
import { ClickNth } from '@core/actions/appium/ClickNth';
import { Tap } from '@core/actions/appium/Tap';
import { Swipe } from '@core/actions/appium/Swipe';
import { AssertCountGreaterThan } from '@core/actions/appium/AssertCountGreaterThan';

export class InventoryPageIOS extends BaseMobilePage {
  private readonly catalogCollection = `-ios class chain:**/XCUIElementTypeOther[\`name == "Catalog-screen"\`]/**/XCUIElementTypeCollectionView`;
  private readonly productTitle = `-ios class chain:**/XCUIElementTypeStaticText[\`name == 'title'\`]`;
  private readonly productCardList = `-ios class chain:**/XCUIElementTypeOther[\`name == 'Catalog-screen'\`]/**/XCUIElementTypeCollectionView/**/XCUIElementTypeCell`;
  private readonly itemName = `-ios class chain:**/XCUIElementTypeOther[\`name == "Catalog-screen"\`]/**/XCUIElementTypeStaticText[\`name == "Product Name"\`]`;
  private readonly addToCartButton = `-ios predicate string:name == 'AddToCart'`;
  private readonly removeButton = `-ios predicate string:name == 'Remove Item' AND label == 'Remove Item' AND type == 'XCUIElementTypeButton'`;

  async waitForLoaded(): Promise<void> {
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
        await this.run<void>(new ClickNth(), this.productCardList, idx, 6000);
        await this.run<void>(new Tap(), this.addToCartButton);
        return;
      }

      const container = (this as any).catalogCollection ? (this as any).catalogCollection : this.productCardList;
      await this.run<void>(new Swipe(), container, 'down', { times: 1, percent: 0.75, timeoutMs: 6000 });
    }

    assert.fail(`Product not found after scrolling. Tried: ${titles.join(' | ')}`);
  }

  async removeFromCartOnDetails(): Promise<void> {
    await this.run<void>(new Tap(), this.removeButton);
  }
}
