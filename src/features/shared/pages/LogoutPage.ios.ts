import { BaseMobilePage } from '@core/pages/BaseMobilePage';

import { Tap } from '@core/actions/appium/Tap';

export class LogoutPageIOS extends BaseMobilePage {
  private readonly logOutButton = `-ios predicate string:name == 'LogOut-menu-item'`;

  async tapLogoutMenuItem(): Promise<void> {
    await this.run<void>(new Tap(), this.logOutButton);
  }
}
