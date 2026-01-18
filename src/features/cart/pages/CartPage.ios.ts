import assert from 'node:assert/strict';
import { BaseMobilePage } from '@core/pages/BaseMobilePage';
import { TestDataFactory } from '@core/testdata/TestDataFactory';

import { WaitVisible } from '@core/actions/appium/WaitVisible';
import { FindIndexByText } from '@core/actions/appium/FindIndexByText';

export class CartPageIOS extends BaseMobilePage {
  private readonly cartItemNameList = `-ios class chain:**/XCUIElementTypeOther[\`name == "Cart-screen"\`]/**/XCUIElementTypeStaticText[\`name BEGINSWITH "Sauce Labs"\`]`;

  async waitForLoaded(): Promise<void> {
    await this.run<void>(new WaitVisible(), this.cartItemNameList, 6000);
  }

  async expectContains(productKey: string): Promise<number> {
    const titles = TestDataFactory.acceptableProductTitles(productKey);
    await this.waitForLoaded();

    const idx = Number(
      await this.run<number>(
        new FindIndexByText(),
        this.cartItemNameList,
        titles,
        { match: 'includes', timeoutMs: 5000, allowEmpty: true }
      )
    );

    assert.ok(idx >= 0, `Cart does not contain "${productKey}". Tried: ${titles.join(' | ')}`);
    return idx;
  }
}
