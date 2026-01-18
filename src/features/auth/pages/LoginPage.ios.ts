import assert from 'node:assert/strict';
import { BaseMobilePage } from '@core/pages/BaseMobilePage';

import { WaitVisible } from '@core/actions/appium/WaitVisible';
import { Type } from '@core/actions/appium/Type';
import { Tap } from '@core/actions/appium/Tap';
import { GetText } from '@core/actions/appium/GetText';

export class LoginPageIOS extends BaseMobilePage {
  private readonly userNameInput = `-ios predicate string:type == 'XCUIElementTypeTextField'`;
  private readonly passwordInput = `-ios predicate string:type == 'XCUIElementTypeSecureTextField'`;
  private readonly loginButton = `~Login`;
  private readonly errorLabel = `-ios class chain:**/XCUIElementTypeStaticText[\`name CONTAINS 'required' OR label CONTAINS 'required'\`]`;
  private readonly okButton = `~OK`;

  private async dismissKeyboard(): Promise<void> {
    // Your proven workaround: tap username textbox to dismiss keyboard
    try {
      await this.run<void>(new Tap(), this.userNameInput);
    } catch {
      // ignore
    }

    // Optional fallback: sometimes works depending on keyboard type
    try {
      await this.driver.hideKeyboard();
    } catch {
      // ignore
    }
  }

  async waitForReady(): Promise<void> {
    await this.run<void>(new WaitVisible(), this.userNameInput, 6000);
  }

  async login(username: string, password: string): Promise<void> {
    await this.waitForReady();
    await this.run<void>(new Type(), this.userNameInput, username);
    await this.run<void>(new Type(), this.passwordInput, password);
    await this.dismissKeyboard();

    // Ensure button becomes “displayed” after keyboard dismissal
    await this.run<void>(new WaitVisible(), this.loginButton, 5000);
    await this.run<void>(new Tap(), this.loginButton);
  }

  async submitEmptyCredentials(): Promise<void> {
    await this.run<void>(new Tap(), this.loginButton);
  }

  async getErrorMessage(): Promise<string> {
    // Inline required-field label first
    try {
      await this.run<void>(new WaitVisible(), this.errorLabel, 5_000);
      return String(await this.run<string>(new GetText(), this.errorLabel)).trim();
    } catch {
      // Native alert fallback (not an action in your core)
      try {
        return String(await this.driver.getAlertText()).trim();
      } catch {
        return '';
      }
    } finally {
      await this.dismissAlertIfPresent();
    }
  }

  async expectError(expected: string): Promise<void> {
    const actual = await this.getErrorMessage();
    assert.strictEqual(actual, expected);
  }

  private async dismissAlertIfPresent(): Promise<void> {
    if (!(this as any).okButton) return;
    try {
      await this.run<void>(new Tap(), (this as any).okButton);
    } catch {
      // ignore
    }
  }
}
