import { BaseWebPage } from '@core/pages/BaseWebPage';

import { WaitVisible } from '@core/actions/playwright/WaitVisible';
import { Click } from '@core/actions/playwright/Click';
import { Count } from '@core/actions/playwright/Count';
import { GetText } from '@core/actions/playwright/GetText';

export class MenuOptionsPageWeb extends BaseWebPage {
  private readonly logoAndNameImage = `.app_logo`;
  private readonly cartIcon = `[data-test='shopping-cart-link']`;
  private readonly cartBadge = `.shopping_cart_badge`;

  async waitForReady(): Promise<void> {
    await this.run<void>(new WaitVisible(), this.logoAndNameImage, 5000);
  }

  async openCart(): Promise<void> {
    await this.run<void>(new Click(), this.cartIcon);
  }

  async getCartBadgeText(): Promise<string> {
    const count = Number(await this.run<number>(new Count(), this.cartBadge));
    if (count <= 0) return '';
    return String(await this.run<string>(new GetText(), this.cartBadge)).trim();
  }
}
