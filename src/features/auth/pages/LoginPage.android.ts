import assert from 'node:assert/strict';
import { BaseMobilePage } from '@core/pages/BaseMobilePage';

import { WaitVisible } from '@core/actions/appium/WaitVisible';
import { Type } from '@core/actions/appium/Type';
import { Tap } from '@core/actions/appium/Tap';
import { GetText } from '@core/actions/appium/GetText';

export class LoginPageAndroid extends BaseMobilePage {
  private readonly userNameInput = `id=com.saucelabs.mydemoapp.android:id/nameET`;
  private readonly passwordInput = `id=com.saucelabs.mydemoapp.android:id/passwordET`;
  private readonly loginButton = `~Tap to login with given credentials`;
  private readonly errorLabel = `id=com.saucelabs.mydemoapp.android:id/nameErrorTV`;
  private readonly lockedUserErrorLabel = `id=com.saucelabs.mydemoapp.android:id/passwordErrorTV`;

  async waitForReady(): Promise<void> {
    await this.run<void>(new WaitVisible(), this.userNameInput, 6000);
  }

  async login(username: string, password: string): Promise<void> {
    await this.waitForReady();
    await this.run<void>(new Type(), this.userNameInput, username);
    await this.run<void>(new Type(), this.passwordInput, password);
    await this.run<void>(new Tap(), this.loginButton);
  }

  async submitEmptyCredentials(): Promise<void> {
    await this.run<void>(new Tap(), this.loginButton);
  }

  async getErrorMessage(userKey?: string): Promise<string> {
    const isLocked = userKey === 'locked_out_user';
    const selector =
      isLocked && (this as any).lockedUserErrorLabel
        ? (this as any).lockedUserErrorLabel
        : (this as any).errorLabel;

    await this.run<void>(new WaitVisible(), selector, 6000);
    return String(await this.run<string>(new GetText(), selector)).trim();
  }

  async expectError(expected: string, userKey?: string): Promise<void> {
    const actual = await this.getErrorMessage(userKey);
    assert.strictEqual(actual, expected);
  }
}
