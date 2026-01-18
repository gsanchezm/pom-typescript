import { BaseMobilePage } from '@core/pages/BaseMobilePage';

import { WaitVisible } from '@core/actions/appium/WaitVisible';
import { Tap } from '@core/actions/appium/Tap';

export class LogoutPageAndroid extends BaseMobilePage {
  private readonly logOutLabel = `id=com.saucelabs.mydemoapp.android:id/alertTitle`;
  private readonly cancelButton = `id=android:id/button2`;
  private readonly logOutButton = `id=android:id/button1`;

  async confirmLogoutIfDialog(): Promise<void> {
    try {
      await this.run<void>(new WaitVisible(), this.logOutLabel, 4_000);
      await this.run<void>(new Tap(), this.logOutButton);
    } catch {
      // dialog not present
    }
  }

  async cancelLogoutIfDialog(): Promise<void> {
    try {
      await this.run<void>(new WaitVisible(), this.logOutLabel, 4_000);
      await this.run<void>(new Tap(), this.cancelButton);
    } catch {
      // dialog not present
    }
  }
}
