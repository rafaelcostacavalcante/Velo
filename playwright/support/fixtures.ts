import { test as base } from '@playwright/test'
import { createOrderLockupActions } from './actions/orderLockupActions'

import { createLandingActions } from './actions/landingActions'
import { createConfiguratorActions } from './actions/configuratorActions'


type App = {
  orderLockup: ReturnType<typeof createOrderLockupActions>
  configurator: ReturnType<typeof createConfiguratorActions>
  landing: ReturnType<typeof createLandingActions>
}

export const test = base.extend<{ app: App }>({
  app: async ({ page }, use) => {
    const landing = createLandingActions(page)
    const app: App = {
      landing,
      configurator: createConfiguratorActions(page),
      orderLockup: createOrderLockupActions(page, landing),
    }
    await use(app)
  },
})

export { expect } from '@playwright/test'
