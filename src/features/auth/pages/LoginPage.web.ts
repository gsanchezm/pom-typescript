import assert from 'node:assert/strict';
import { env } from '@core/config/env';
import { BaseWebPage } from '@core/pages/BaseWebPage';

import { WaitVisible } from '@core/actions/playwright/WaitVisible';
import { Type } from '@core/actions/playwright/Type';
import { Click } from '@core/actions/playwright/Click';
import { GetText } from '@core/actions/playwright/GetText';

export class LoginPageWeb extends BaseWebPage {
  private readonly userNameInput = `[data-test='username']`;
  private readonly passwordInput = `[data-test='password']`;
  private readonly loginButton = `[data-test='login-button']`;
  private readonly errorLabel = `[data-test='error']`;

  async open(): Promise<void> {
    await this.page.goto(env.baseUrl, { waitUntil: 'domcontentloaded' });
    await this.run<void>(new WaitVisible(), this.userNameInput, 10_000);
  }

  async login(username: string, password: string): Promise<void> {
    await this.run<void>(new WaitVisible(), this.userNameInput, 10_000);
    await this.run<void>(new Type(), this.userNameInput, username);
    await this.run<void>(new Type(), this.passwordInput, password);
    await this.run<void>(new Click(), this.loginButton);
  }

  async submitEmptyCredentials(): Promise<void> {
    await this.run<void>(new Click(), this.loginButton);
  }

  async getErrorMessage(): Promise<string> {
    await this.run<void>(new WaitVisible(), this.errorLabel);
    return String(await this.run<string>(new GetText(), this.errorLabel)).trim();
  }

  async expectError(expected: string): Promise<void> {
    const actual = await this.getErrorMessage();
    assert.strictEqual(actual, expected);
  }
}
