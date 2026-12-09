import { test } from '../support/fixtures'
import type { LandingCta } from '../support/actions/landingActions'

interface CtaTarget {
  step: string
  description: string
  cta: LandingCta
}

const ctaTargets: CtaTarget[] = [
  {
    step: 'Passo 1',
    description: 'deve redirecionar para /configure ao clicar em "Configure o Seu" no cabeçalho',
    cta: 'header',
  },
  {
    step: 'Passo 2',
    description: 'deve redirecionar para /configure ao clicar em "Configure Agora" na Hero Section',
    cta: 'hero',
  },
  {
    step: 'Passo 3',
    description: 'deve redirecionar para /configure ao clicar em "Monte o Seu Agora" na CTASection',
    cta: 'ctaSection',
  },
  {
    step: 'Passo 4',
    description: 'deve redirecionar para /configure ao clicar em "Velô Sprint" no rodapé',
    cta: 'footer',
  },
]

// AAA - Arrange, Act, Assert

test.describe('Redirecionamento para o Configurador via CTAs da Landing Page', () => {

  test.beforeEach(async ({ app }) => {
    // Arrange
    await app.landing.open()
  })

  test('Passo 1 - deve redirecionar para /configure ao clicar em "Configure o Seu" no cabeçalho', async ({ app }) => {
    // Act
    await app.landing.clickCta('header')

    // Assert
    await app.configurator.validateLoaded()
  })

  test('Passo 2 - deve redirecionar para /configure ao clicar em "Configure Agora" na Hero Section', async ({ app }) => {
    await app.landing.clickCta('hero')
    await app.configurator.validateLoaded()
  })

  test('Passo 3 - deve redirecionar para /configure ao clicar em "Monte o Seu Agora" na CTASection', async ({ app }) => {
    await app.landing.clickCta('ctaSection')
    await app.configurator.validateLoaded()
  })

  test('Passo 4 - deve redirecionar para /configure ao clicar em "Velô Sprint" no rodapé', async ({ app }) => {
    await app.landing.clickCta('footer')
    await app.configurator.validateLoaded()
  })
})
