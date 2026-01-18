import { DriverFactory } from '@core/drivers/DriverFactory';
import type { ActionHandler } from '@core/actions/ActionHandler';

export abstract class BaseMobilePage {
  protected get driver(): WebdriverIO.Browser {
    return DriverFactory.getMobileDriver();
  }

  protected $(selector: string) {
    return this.driver.$(selector);
  }

  protected async run<T>(handler: ActionHandler, selector: string, ...args: unknown[]): Promise<T> {
    return (await handler.execute({ selector, args })) as T;
  }
}