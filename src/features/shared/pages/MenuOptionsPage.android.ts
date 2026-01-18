import { BaseMobilePage } from '@core/pages/BaseMobilePage';

import { WaitVisible } from '@core/actions/appium/WaitVisible';
import { Tap } from '@core/actions/appium/Tap';

export class MenuOptionsPageAndroid extends BaseMobilePage {
  private readonly logoAndNameImage = `~App logo and name`;
  private readonly cartIcon = `id=com.saucelabs.mydemoapp.android:id/cartIV`;

  async waitForReady(): Promise<void> {
    await this.run<void>(new WaitVisible(), this.logoAndNameImage, 6000);
  }

  async openCart(): Promise<void> {
    await this.run<void>(new Tap(), this.cartIcon);
  }
}
