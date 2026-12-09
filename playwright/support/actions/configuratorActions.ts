import { Page, expect, type Locator } from '@playwright/test'

export type WheelTypeOption = 'aero' | 'sport'
export type OptionalFeatureOption = 'precision-park' | 'flux-capacitor'

export function createConfiguratorActions(page: Page) {
  const wheels: Record<WheelTypeOption, Locator> = {
    aero: page.getByRole('button', { name: /Aero Wheels/i }),
    sport: page.getByRole('button', { name: /Sport Wheels/i }),
  }

  const optionals: Record<OptionalFeatureOption, Locator> = {
    'precision-park': page.getByRole('checkbox', { name: /Precision Park/i }),
    'flux-capacitor': page.getByRole('checkbox', { name: /Flux Capacitor/i }),
  }

  const totalPrice = page.getByTestId('total-price')

  return {
    elements: {
      wheels,
      optionals,
      totalPrice,
    },

    async validateLoaded(): Promise<void> {
      await expect(page).toHaveURL(/\/configure$/)
      await expect(page.getByRole('heading', { name: 'Velô Motors', level: 2 })).toBeVisible()
      await expect(page.getByRole('heading', { name: 'Velô Sprint', level: 1 })).toBeVisible()
      await expect(page.getByRole('heading', { name: 'Cor', level: 3 })).toBeVisible()
      await expect(page.getByRole('heading', { name: 'Rodas', level: 3 })).toBeVisible()
      await expect(page.getByRole('heading', { name: 'Opcionais', level: 3 })).toBeVisible()
      await expect(page.getByRole('button', { name: 'Monte o Seu' })).toBeEnabled()
    },

    async validateInitialState(): Promise<void> {
      await expect(page.getByRole('img', { name: /with aero wheels/i })).toBeVisible()
      await expect(optionals['precision-park']).not.toBeChecked()
      await expect(optionals['flux-capacitor']).not.toBeChecked()
      await expect(totalPrice).toHaveText('R$ 40.000,00')
    },

    async selectWheel(wheel: WheelTypeOption): Promise<void> {
      const wheelButton = wheels[wheel]
      await expect(wheelButton).toBeVisible()
      await wheelButton.click()
      await expect(page.getByRole('img', { name: new RegExp(`with ${wheel} wheels`, 'i') })).toBeVisible()
    },

    async toggleOptional(optional: OptionalFeatureOption): Promise<void> {
      const checkbox = optionals[optional]
      await expect(checkbox).toBeVisible()
      await checkbox.click()
    },

    async validateOptionalChecked(optional: OptionalFeatureOption, checked: boolean): Promise<void> {
      const checkbox = optionals[optional]
      if (checked) {
        await expect(checkbox).toBeChecked()
      } else {
        await expect(checkbox).not.toBeChecked()
      }
    },

    async validateTotalPrice(expectedPrice: string): Promise<void> {
      await expect(totalPrice).toHaveText(expectedPrice)
    },
  }
}