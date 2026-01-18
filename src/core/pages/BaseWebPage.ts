import type { Locator, Page } from '@playwright/test';
import { DriverFactory } from '@core/drivers/DriverFactory';
import type { ActionHandler } from '@core/actions/ActionHandler';

export abstract class BaseWebPage {
  protected get page(): Page {
    return DriverFactory.getPage();
  }

  protected $(selector: string): Locator {
    return this.page.locator(selector);
  }

  // Minimal bridge: no registry, no intelligence, just execute()
  protected async run<T>(handler: ActionHandler, selector: string, ...args: unknown[]): Promise<T> {
    return (await handler.execute({ selector, args })) as T;
  }
}