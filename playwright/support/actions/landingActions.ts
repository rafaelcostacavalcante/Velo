import { Page, expect } from '@playwright/test'

export type LandingCta = 'header' | 'hero' | 'ctaSection' | 'footer'

export function createLandingActions(page: Page) {
    const ctas = {
        header: page.getByRole('banner').getByRole('link', { name: 'Configure o Seu' }),
        hero: page.getByRole('link', { name: 'Configure Agora' }),
        ctaSection: page.getByRole('link', { name: 'Monte o Seu Agora' }),
        footer: page.getByRole('contentinfo').getByRole('link', { name: 'Velô Sprint' }),
    }
    const orderLockupLink = page.getByRole('link', { name: 'Consultar Pedido' })

    async function validateLoaded() {
        await expect(page).toHaveURL(/\/$/)
        await expect(page.getByRole('heading', { name: 'Velô Sprint', level: 1 })).toBeVisible()
        await expect(page.getByRole('heading', { name: 'Pronto para o Futuro?', level: 2 })).toBeVisible()
    }

    return {
        elements: { ctas, orderLockupLink },

        validateLoaded,

        async open() {
            await page.goto('/')
            await validateLoaded()
        },

        async clickCta(cta: LandingCta) {
            await expect(ctas[cta]).toBeVisible()
            await ctas[cta].click()
        },

        async goToOrderLockup() {
            await orderLockupLink.click()
        },
    }
}