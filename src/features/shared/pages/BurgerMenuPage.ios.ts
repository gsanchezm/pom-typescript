import assert from 'node:assert/strict';
import { BaseMobilePage } from '@core/pages/BaseMobilePage';

import { Tap } from '@core/actions/appium/Tap';
import { FindIndexByText } from '@core/actions/appium/FindIndexByText';
import { ClickNth } from '@core/actions/appium/ClickNth';

export class BurgerMenuPageIOS extends BaseMobilePage {
  private readonly burgerMenuButton = `-ios predicate string:type == 'XCUIElementTypeButton' AND name == 'More-tab-item'`;
  private readonly menuItemList = `-ios predicate string:type == 'XCUIElementTypeOther'`;

  async openMenu(): Promise<void> {
    await this.run<void>(new Tap(), this.burgerMenuButton);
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
