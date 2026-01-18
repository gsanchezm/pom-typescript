import { setWorldConstructor, World } from '@cucumber/cucumber';
import { env } from '@core/config/env';

class CustomWorld extends World {
  platform = env.platform;
  viewport = env.viewport;
  driver = env.driver;

  feature?: string;
  scenario?: string;

  __pages: Map<string, unknown> = new Map<string, unknown>();
  __currentUserKey?: string;
}

setWorldConstructor(CustomWorld);