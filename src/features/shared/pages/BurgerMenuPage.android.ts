import assert from 'node:assert/strict';
import { BaseMobilePage } from '@core/pages/BaseMobilePage';

import { Tap } from '@core/actions/appium/Tap';
import { FindIndexByText } from '@core/actions/appium/FindIndexByText';
import { ClickNth } from '@core/actions/appium/ClickNth';
import { WaitVisible } from '@core/actions/appium/WaitVisible';

export class BurgerMenuPageAndroid extends BaseMobilePage {
  private readonly burgerMenuButton = `accessibility id:View menu`;
  private readonly menuItemList = `id:com.saucelabs.mydemoapp.android:id/itemTV`;

  async openMenu(): Promise<void> {
    await this.run<void>(new Tap(), this.burgerMenuButton);
    await this.run<void>(new WaitVisible(), this.menuItemList, 6000);
  }

  async clickMenuItem(label: string): Promise<void> {
    const idx = Number(
      await this.run<number>(
        new FindIndexByText(),
        this.menuItemList,
        label,
        { match: 'includes', timeoutMs: 5000, allowEmpty: true }
      )
    );

    assert.ok(idx >= 0, `Menu item not found: "${label}"`);
    await this.run<void>(new ClickNth(), this.menuItemList, idx, 6000);
  }
}
