import { BaseMobilePage } from '@core/pages/BaseMobilePage';

import { WaitVisible } from '@core/actions/appium/WaitVisible';
import { Tap } from '@core/actions/appium/Tap';

export class MenuOptionsPageIOS extends BaseMobilePage {
  private readonly logoAndNameImage = `-ios predicate string:type == 'XCUIElementTypeImage' AND name == 'AppTitle Icons'`;
  private readonly cartIcon = `~Cart-tab-item`;

  async waitForReady(): Promise<void> {
    await this.run<void>(new WaitVisible(), this.logoAndNameImage, 6000);
  }

  async openCart(): Promise<void> {
    await this.run<void>(new Tap(), this.cartIcon);
  }
}
