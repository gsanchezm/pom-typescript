import assert from 'node:assert/strict';
import { BaseWebPage } from '@core/pages/BaseWebPage';

import { Click } from '@core/actions/playwright/Click';
import { FindIndexByText } from '@core/actions/playwright/FindIndexByText';
import { ClickNth } from '@core/actions/playwright/ClickNth';

export class BurgerMenuPageWeb extends BaseWebPage {
  private readonly burgerMenuButton = `#react-burger-menu-btn`;
  private readonly menuItemList = `.bm-item.menu-item`;

  async openMenu(): Promise<void> {
    await this.run<void>(new Click(), this.burgerMenuButton);
  }

  async clickMenuItem(label: string): Promise<void> {
    const idx = Number(
      await this.run<number>(
        new FindIndexByText(),
        this.menuItemList,
        label,
        { match: 'includes' }
      )
    );

    assert.ok(idx >= 0, `Menu item not found: "${label}"`);
    await this.run<void>(new ClickNth(), this.menuItemList, idx, 5000);
  }
}
