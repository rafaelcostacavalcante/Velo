import { test } from '../support/fixtures'

// AAA - Arrange, Act, Assert

test.describe('Configurador de Veículo - Precificação', () => {
  test.beforeEach(async ({ app }) => {
    await app.landing.open()
    await app.landing.clickCta('header')
    await app.configurator.validateLoaded()
    await app.configurator.validateInitialState()
  })

  test('CT12 - Combinação múltipla de rodas e opcionais com valor acumulado', async ({ app }) => {
    // Passo 1: Selecionar as rodas "Sport Wheels" (+ R$ 2.000,00)
    await app.configurator.selectWheel('sport')
    await app.configurator.validateTotalPrice('R$ 42.000,00')

    // Passo 2: Marcar o opcional "Precision Park" (+ R$ 5.500,00)
    await app.configurator.toggleOptional('precision-park')
    await app.configurator.validateOptionalChecked('precision-park', true)
    await app.configurator.validateTotalPrice('R$ 47.500,00')

    // Passo 3: Marcar o opcional "Flux Capacitor" (+ R$ 5.000,00)
    await app.configurator.toggleOptional('flux-capacitor')
    await app.configurator.validateOptionalChecked('flux-capacitor', true)
    await app.configurator.validateTotalPrice('R$ 52.500,00')

    // Passo 4: Desmarcar as rodas Sport voltando para "Aero Wheels" (- R$ 2.000,00)
    await app.configurator.selectWheel('aero')
    await app.configurator.validateOptionalChecked('precision-park', true)
    await app.configurator.validateOptionalChecked('flux-capacitor', true)
    await app.configurator.validateTotalPrice('R$ 50.500,00')

    // Passo 5: Remarcar as rodas "Sport Wheels" (+ R$ 2.000,00)
    await app.configurator.selectWheel('sport')
    await app.configurator.validateTotalPrice('R$ 52.500,00')
  })
})
