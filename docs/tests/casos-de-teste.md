# Documento de Casos de Teste - Velô Sprint

## 1. Informações do Sistema

- **Nome do Sistema:** Velô Sprint - Configurador de Veículo Elétrico
- **Versão:** 1.0.0
- **Tipo de Aplicação:** Single Page Application (SPA) Web em React com Vite e Supabase
- **Papel do Autor:** Analista de Qualidade Sênior
- **Perfil de Usuário Testado:** Cliente (Usuário Comum)

### Regras de Negócio Chave
1. **Precificação Base e Opcionais:**
   - Preço base do veículo: **R$ 40.000,00** (inclui rodas Aero Wheels e cores padrão).
   - Rodas Sport Wheels: **+ R$ 2.000,00**.
   - Opcional Precision Park: **+ R$ 5.500,00**.
   - Opcional Flux Capacitor: **+ R$ 5.000,00**.
2. **Financiamento:**
   - Parcelamento fixo em 12 vezes (12x).
   - Taxa de juros de 2% ao mês (a.m.) sobre o saldo financiado (composto): `Parcela = (Saldo / 12) * 1.02`.
   - Permite informar valor de entrada (`0 <= entrada <= valor total`).
3. **Análise de Crédito Automática (apenas para Financiamento):**
   - **Score > 700:** Aprovado (`APROVADO`).
   - **Score 501 a 700:** Em análise (`EM_ANALISE`).
   - **Score <= 500:** Reprovado (`REPROVADO`).
   - **Exceção de Entrada Alta:** Se o valor da entrada for maior ou igual a 50% do valor total do veículo (`Entrada >= 50%`), o pedido é **APROVADO automaticamente**, desconsiderando o score de crédito.
   - Pagamento **À Vista** não passa por análise de crédito e é aprovado imediatamente.
4. **Segurança e Consulta:**
   - A consulta de pedidos (`/lookup`) exige o número do pedido (`order_number` no formato `VLO-XXXXXX`).

---

## 2. Matriz de Rastreabilidade e Cobertura

| Módulo | Casos de Teste | Tipo / Foco |
| :--- | :--- | :--- |
| **Landing Page** | CT01 a CT06 | Navegação, CTAs, Mobile, Links institucionais, Erro 404 |
| **Configurador de Veículo** | CT07 a CT13 | Cores, Rodas, Opcionais, Precificação Dinâmica, Persistência |
| **Checkout / Pedido** | CT14 a CT21 | Fluxo Feliz À Vista, Validação de Campos Obrigatórios, Máscaras, Formatos |
| **Simulação e Análise de Crédito** | CT22 a CT28 | Financiamento 12x, Score >700, Score 501-700, Score <=500, Exceção Entrada >=50%, Falha de API |
| **Confirmação (Sucesso)** | CT29 a CT31 | Pedido Aprovado, Pedido Reprovado, Proteção contra acesso direto |
| **Consulta de Pedidos** | CT32 a CT37 | Consulta por Status (Aprovado, Em Análise, Reprovado), Validação de Input, Não Encontrado, Segurança |

---

## 3. Especificação dos Casos de Teste

---

### CT01 - Visualização inicial e carregamento da Landing Page

#### Objetivo
Validar que a Landing Page do sistema Velô Sprint é carregada com sucesso exibindo todos os elementos institucionais, cabeçalho, hero section, especificações e chamada para ação.

#### Pré-Condições
- Conexão ativa com a internet.
- Navegador web compatível (Chrome, Firefox, Edge, Safari) aberto.

#### Passos

| Id | Ação | Resultado Esperado |
|----|------|--------------------|
| 1  | Acessar a URL base da aplicação (`/`). | A página carrega rapidamente com status 200 e título contendo "Velô". |
| 2  | Verificar o cabeçalho superior. | O logotipo "Velô", o link "Consultar Pedido" e o botão "Configure o Seu" estão visíveis. |
| 3  | Verificar a Hero Section. | Título "Velô Sprint", selo "Novo Modelo 2026", descrição, especificações rápidas (450 km autonomia, 3.2s 0-100 km/h, 500 cv) e botão "Configure Agora" estão presentes e visíveis. |
| 4  | Rolar a página até a seção de especificações e CTA final. | As especificações do veículo são detalhadas e o botão "Monte o Seu Agora" com valor "A partir de R$ 40.000" é apresentado. |
| 5  | Verificar o rodapé (Footer). | Links para redes sociais, modelos, FAQ, Termos de Uso e Política de Privacidade são exibidos. |

#### Resultados Esperados
- Todos os componentes da Landing Page são renderizados com layout consistente e sem erros visuais ou de console.

#### Critérios de Aceitação
- A página principal deve estar acessível na rota raiz `/`.
- Todos os botões principais de conversão devem estar visíveis e habilitados.

---

### CT02 - Redirecionamento para o Configurador via CTAs da Landing Page

#### Objetivo
Validar se todos os botões de Chamada para Ação (CTA) da Landing Page redirecionam corretamente o usuário para a página do Configurador (`/configure`).

#### Pré-Condições
- Usuário localizado na Landing Page (`/`).

#### Passos

| Id | Ação | Resultado Esperado |
|----|------|--------------------|
| 1  | Clicar no botão "Configure o Seu" no cabeçalho superior. | A aplicação navega para a rota `/configure` e carrega o Configurador. |
| 2  | Retornar à Landing Page (`/`) e clicar no botão "Configure Agora" na Hero Section. | A aplicação navega para a rota `/configure` e carrega o Configurador. |
| 3  | Retornar à Landing Page (`/`), rolar até a CTASection e clicar em "Monte o Seu Agora". | A aplicação navega para a rota `/configure` e carrega o Configurador. |
| 4  | Retornar à Landing Page (`/`), rolar até o rodapé e clicar no link "Velô Sprint" em Modelos. | A aplicação navega para a rota `/configure` e carrega o Configurador. |

#### Resultados Esperados
- Todos os pontos de conversão direcionam o usuário de forma fluida para a rota `/configure` sem recarregar a página inteira (comportamento SPA).

#### Critérios de Aceitação
- A URL do navegador deve ser atualizada para `/configure` em todos os cliques de CTA.
- A tela do configurador deve ser renderizada imediatamente.

---

### CT03 - Navegação para a Consulta de Pedidos a partir do Header

#### Objetivo
Garantir que o cliente consiga acessar a tela de busca de pedidos a partir de qualquer ponto com o cabeçalho padrão.

#### Pré-Condições
- Aplicação aberta na Landing Page (`/`).

#### Passos

| Id | Ação | Resultado Esperado |
|----|------|--------------------|
| 1  | Localizar o link "Consultar Pedido" no menu de navegação do cabeçalho. | O link está legível e interativo. |
| 2  | Clicar no link "Consultar Pedido". | O sistema navega para a rota `/lookup`. |
| 3  | Verificar o conteúdo da página carregada. | É exibido o formulário de consulta com o campo "Número do Pedido" e botão "Buscar Pedido". |

#### Resultados Esperados
- O usuário é levado diretamente à página de consulta de pedidos.

#### Critérios de Aceitação
- A rota deve ser alterada para `/lookup`.
- O formulário de consulta deve estar pronto para digitação.

---

### CT04 - Abertura e navegação através do Menu Mobile

#### Objetivo
Validar o funcionamento do menu de navegação responsivo em dispositivos móveis ou telas com largura reduzida (< 768px).

#### Pré-Condições
- Navegador com largura de viewport ajustada para resolução móvel (ex: 375x667 px).
- Acessar a rota `/`.

#### Passos

| Id | Ação | Resultado Esperado |
|----|------|--------------------|
| 1  | Observar o cabeçalho em visualização mobile. | Os links desktop estão ocultos e o botão de menu (hambúrguer) é visível. |
| 2  | Clicar no botão do menu hambúrguer. | O menu expande com animação suave, alternando o ícone para um "X" e exibindo os links "Consultar Pedido" e "Configure o Seu". |
| 3  | Clicar no link "Consultar Pedido" dentro do menu mobile. | O menu é fechado automaticamente e a rota `/lookup` é exibida. |
| 4  | Retornar à Home, reabrir o menu mobile e clicar em "Configure o Seu". | O menu fecha e a rota `/configure` é exibida. |

#### Resultados Esperados
- O menu mobile abre e fecha corretamente, permitindo navegação sem sobreposição indevida de elementos.

#### Critérios de Aceitação
- O menu não deve apresentar quebras de layout em telas de smartphones.
- Os links devem responder prontamente ao toque/clique.

---

### CT05 - Navegação para páginas legais e institucionais pelo rodapé

#### Objetivo
Validar se os links de rodapé direcionam corretamente para as páginas de Termos de Uso e Política de Privacidade.

#### Pré-Condições
- Aplicação aberta na Landing Page (`/`).

#### Passos

| Id | Ação | Resultado Esperado |
|----|------|--------------------|
| 1  | Rolar até o final da página (Footer). | A seção "Legal" com links "Termos de Uso" e "Política de Privacidade" é visível. |
| 2  | Clicar no link "Termos de Uso". | A rota `/termos` é carregada com o documento completo de termos de uso do serviço. |
| 3  | Retornar e clicar no link "Política de Privacidade". | A rota `/privacidade` é carregada com o documento da política de proteção de dados. |

#### Resultados Esperados
- Os documentos legais são acessíveis e exibem conteúdo formatado e legível.

#### Critérios de Aceitação
- URLs `/termos` e `/privacidade` respondem com o texto correspondente.
- Nenhum link quebrado ou tela em branco.

---

### CT06 - Tratamento de rota inexistente (Página 404 - Not Found)

#### Objetivo
Validar a resposta da aplicação quando o usuário tenta acessar uma rota que não existe no roteamento da SPA.

#### Pré-Condições
- Aplicação aberta no navegador.

#### Passos

| Id | Ação | Resultado Esperado |
|----|------|--------------------|
| 1  | Digitar na barra de endereços uma rota inexistente, ex: `/rota-invalida-teste`. | A página 404 é carregada na tela. |
| 2  | Verificar as mensagens em tela. | Exibe título "404", mensagem descritiva "Oops! Page not found" e link "Return to Home". |
| 3  | Clicar no link "Return to Home". | A aplicação redireciona para a rota `/` (Landing Page). |

#### Resultados Esperados
- A aplicação não trava nem exibe erro não tratado, apresentando a interface amigável de página não encontrada.

#### Critérios de Aceitação
- Qualquer URL não mapeada deve cair no componente NotFound.
- O link de retorno deve levar o usuário de volta à Landing Page.

---

### CT07 - Estado inicial do Configurador de Veículo e Preço Base

#### Objetivo
Validar os valores padrão de configuração e a precificação base inicial de R$ 40.000,00 ao abrir a tela de configuração do veículo.

#### Pré-Condições
- Acessar a aplicação e abrir a rota `/configure`.
- Limpar dados prévios de localStorage (`velo-configurator-storage`) se existirem.

#### Passos

| Id | Ação | Resultado Esperado |
|----|------|--------------------|
| 1  | Observar a área do palco do carro (CarStage) à esquerda. | É exibida a imagem do Velô Sprint na cor padrão "Glacier Blue" com rodas "Aero Wheels". |
| 2  | Observar o painel de configuração (ConfigPanel) à direita. | A cor "Glacier Blue" está selecionada; as rodas "Aero Wheels" estão selecionadas com custo R$ 0; nenhum opcional está marcado. |
| 3  | Observar a seção de preço no rodapé do painel. | O campo "Preço de Venda" exibe exatamente `R$ 40.000,00`. |
| 4  | Verificar a presença do botão "Monte o Seu". | O botão está visível, habilitado e pronto para ação. |

#### Resultados Esperados
- O veículo inicia configurado no modelo básico com valor total de R$ 40.000,00.

#### Critérios de Aceitação
- O valor inicial exibido no `data-testid="total-price"` deve ser estritamente `R$ 40.000,00`.
- Imagem correspondente à cor azul e rodas aerodinâmicas carregada sem falhas.

---

### CT08 - Troca de cores externas e atualização visual no palco (CarStage)

#### Objetivo
Validar que a alteração da cor externa no painel atualiza a imagem do veículo em tempo real e não altera o preço base.

#### Pré-Condições
- Usuário na página `/configure`.

#### Passos

| Id | Ação | Resultado Esperado |
|----|------|--------------------|
| 1  | Clicar na opção de cor "Midnight Black" (`color-option-midnight-black`). | A seleção ativa muda para "Midnight Black". A imagem do carro no CarStage atualiza imediatamente para o modelo preto. O preço permanece `R$ 40.000,00`. |
| 2  | Clicar na opção de cor "Lunar White" (`color-option-lunar-white`). | A seleção ativa muda para "Lunar White". A imagem no CarStage atualiza para o modelo branco. O preço permanece `R$ 40.000,00`. |
| 3  | Clicar novamente na opção "Glacier Blue" (`color-option-glacier-blue`). | A seleção ativa retorna para "Glacier Blue" e a imagem atualiza para o modelo azul original. O preço permanece `R$ 40.000,00`. |

#### Resultados Esperados
- Todas as três opções de cores funcionam e atualizam o visual do carro sem cobrança de taxa adicional.

#### Critérios de Aceitação
- Transição visual sem quebra de imagem (`alt` e `src` válidos).
- O preço total não deve sofrer alteração ao trocar apenas as cores externas.

---

### CT09 - Seleção e alternância de rodas e cálculo de precificação (+ R$ 2.000)

#### Objetivo
Validar a adição e remoção do pacote de rodas "Sport Wheels", conferindo o acréscimo de R$ 2.000,00 ao valor total e a alteração da imagem do carro.

#### Pré-Condições
- Usuário na página `/configure` com preço inicial em `R$ 40.000,00` e rodas "Aero Wheels".

#### Passos

| Id | Ação | Resultado Esperado |
|----|------|--------------------|
| 1  | Localizar a seção "Rodas" no painel. | Estão disponíveis "Aero Wheels" (Preço incluso / R$ 0) e "Sport Wheels" (+ R$ 2.000). |
| 2  | Clicar na opção "Sport Wheels" (`wheel-option-sport`). | A opção "Sport Wheels" fica destacada. A imagem do carro atualiza para a versão com rodas esportivas. O preço total é atualizado para `R$ 42.000,00`. |
| 3  | Clicar novamente na opção "Aero Wheels" (`wheel-option-aero`). | A opção "Aero Wheels" volta a ser destacada. A imagem do carro atualiza para rodas aero. O preço total retorna para `R$ 40.000,00`. |

#### Resultados Esperados
- O cálculo reflete a adição de R$ 2.000,00 na seleção de rodas esportivas e o abatimento imediato ao retornar para as rodas de série.

#### Critérios de Aceitação
- Com Sport Wheels: Preço deve ser exatamente `R$ 42.000,00`.
- Com Aero Wheels: Preço deve ser exatamente `R$ 40.000,00`.

---

### CT10 - Inclusão e exclusão do opcional Precision Park (+ R$ 5.500)

#### Objetivo
Validar a seleção individual do opcional "Precision Park" e a adição correta de R$ 5.500,00 ao preço total do veículo.

#### Pré-Condições
- Usuário na página `/configure` com preço base de `R$ 40.000,00`.

#### Passos

| Id | Ação | Resultado Esperado |
|----|------|--------------------|
| 1  | Localizar o item "Precision Park" na seção "Opcionais". | Exibe descrição do sistema autônomo e o valor `+ R$ 5.500,00` com checkbox desmarcado. |
| 2  | Clicar no checkbox de "Precision Park" (`opt-precision-park`). | O checkbox é marcado. O preço total passa imediatamente de `R$ 40.000,00` para `R$ 45.500,00`. |
| 3  | Clicar novamente no checkbox de "Precision Park" para desmarcá-lo. | O checkbox é desmarcado. O preço total retorna para `R$ 40.000,00`. |

#### Resultados Esperados
- O sistema calcula e reflete a adição e subtração de R$ 5.500,00 de maneira reativa e precisa.

#### Critérios de Aceitação
- Valor com Precision Park marcado: `R$ 45.500,00`.
- Valor com Precision Park desmarcado: `R$ 40.000,00`.

---

### CT11 - Inclusão e exclusão do opcional Flux Capacitor (+ R$ 5.000)

#### Objetivo
Validar a seleção individual do opcional "Flux Capacitor" e a adição correta de R$ 5.000,00 ao preço total do veículo.

#### Pré-Condições
- Usuário na página `/configure` com preço base de `R$ 40.000,00`.

#### Passos

| Id | Ação | Resultado Esperado |
|----|------|--------------------|
| 1  | Localizar o item "Flux Capacitor" na seção "Opcionais". | Exibe descrição da estação de recarga ultra-rápida e o valor `+ R$ 5.000,00` com checkbox desmarcado. |
| 2  | Clicar no checkbox de "Flux Capacitor" (`opt-flux-capacitor`). | O checkbox é marcado. O preço total passa imediatamente de `R$ 40.000,00` para `R$ 45.000,00`. |
| 3  | Clicar novamente no checkbox de "Flux Capacitor" para desmarcá-lo. | O checkbox é desmarcado. O preço total retorna para `R$ 40.000,00`. |

#### Resultados Esperados
- O sistema soma e subtrai corretamente o valor de R$ 5.000,00 referente ao Flux Capacitor.

#### Critérios de Aceitação
- Valor com Flux Capacitor marcado: `R$ 45.000,00`.
- Valor com Flux Capacitor desmarcado: `R$ 40.000,00`.

---

### CT12 - Combinação múltipla de rodas e opcionais com valor acumulado

#### Objetivo
Validar o cálculo de precificação com a seleção cumulativa de todos os adicionais disponíveis: rodas Sport (+ R$ 2.000), Precision Park (+ R$ 5.500) e Flux Capacitor (+ R$ 5.000).

#### Pré-Condições
- Usuário na página `/configure` com veículo na configuração base (`R$ 40.000,00`).

#### Passos

| Id | Ação | Resultado Esperado |
|----|------|--------------------|
| 1  | Selecionar as rodas "Sport Wheels". | Preço atualiza para `R$ 42.000,00` (40.000 + 2.000). |
| 2  | Marcar o opcional "Precision Park". | Preço atualiza para `R$ 47.500,00` (42.000 + 5.500). |
| 3  | Marcar o opcional "Flux Capacitor". | Preço atualiza para `R$ 52.500,00` (47.500 + 5.000). |
| 4  | Desmarcar as rodas Sport voltando para "Aero Wheels". | Preço subtrai R$ 2.000 e passa para `R$ 50.500,00`. |
| 5  | Remarcar as rodas "Sport Wheels". | Preço retorna para o valor completo com todos os adicionais: `R$ 52.500,00`. |

#### Resultados Esperados
- O preço total exibido corresponde fielmente à soma matemática das escolhas do cliente sem distorções de arredondamento.

#### Critérios de Aceitação
- Preço com todos os adicionais selecionados: `R$ 52.500,00`.
- O valor é formatado corretamente como moeda brasileira (`R$ 52.500,00`).

---

### CT13 - Transição para o Checkout com persistência da configuração escolhida

#### Objetivo
Validar que, ao clicar no botão "Monte o Seu", o sistema redireciona o cliente para a tela de checkout (`/order`) mantendo a configuração selecionada no resumo do pedido.

#### Pré-Condições
- Usuário na página `/configure`.
- Configuração selecionada: Cor "Midnight Black", rodas "Sport Wheels", opcional "Precision Park" (Total: R$ 47.500,00).

#### Passos

| Id | Ação | Resultado Esperado |
|----|------|--------------------|
| 1  | Conferir o preço total exibido no configurador: `R$ 47.500,00`. | O valor confere com a soma da configuração escolhida. |
| 2  | Clicar no botão "Monte o Seu" (`checkout-button`). | A aplicação navega para a rota `/order`. |
| 3  | Verificar o card lateral de "Resumo" na página de pedido. | A imagem do veículo exibe o carro preto com rodas esportivas. |
| 4  | Conferir os itens listados no Resumo. | Exibe: Cor "Midnight Black", Interior "Carbon black", Rodas "sport Wheels", Precision Park `+ R$ 5.500,00`. |
| 5  | Conferir o valor Total exibido no Resumo lateral. | Exibe exatamente `R$ 47.500,00`. |

#### Resultados Esperados
- Os dados configurados na etapa anterior são preservados via store Zustand/localStorage e refletidos com fidelidade na tela de Checkout.

#### Critérios de Aceitação
- Rota atual deve ser `/order`.
- O resumo deve conter todos os itens customizados e o total de `R$ 47.500,00`.

---

### CT14 - Finalização de pedido com pagamento À Vista e dados válidos (Fluxo Feliz)

#### Objetivo
Validar a conclusão de compra de um veículo com pagamento À Vista utilizando dados cadastrais válidos, resultando em aprovação direta do pedido.

#### Pré-Condições
- Veículo configurado no configurador com valor total de R$ 40.000,00.
- Usuário na página de Checkout (`/order`).

#### Passos

| Id | Ação | Resultado Esperado |
|----|------|--------------------|
| 1  | Preencher o campo "Nome" (`checkout-name`) com `Carlos`. | Campo preenchido. |
| 2  | Preencher o campo "Sobrenome" (`checkout-surname`) com `Eduardo`. | Campo preenchido. |
| 3  | Preencher o campo "Email" (`checkout-email`) com `carlos.eduardo@teste.com`. | Campo preenchido. |
| 4  | Preencher o campo "Telefone" (`checkout-phone`) com `(11) 98765-4321`. | A máscara aplica a formatação telefônica brasileira. |
| 5  | Preencher o campo "CPF" (`checkout-cpf`) com `123.456.789-00`. | A máscara aplica a formatação de CPF. |
| 6  | Selecionar uma opção no campo "Loja para Retirada" (`checkout-store`), ex: `Velô Paulista - Av. Paulista, 1000`. | Opção selecionada exibida no campo. |
| 7  | Manter a forma de pagamento selecionada como "À Vista" (`payment-avista`). | Botão "À Vista" está ativo exibindo `R$ 40.000,00`. |
| 8  | Marcar o checkbox dos termos (`checkout-terms`). | Checkbox marcado como aceito. |
| 9  | Clicar no botão "Confirmar Pedido" (`checkout-submit`). | O botão exibe o loader "Processando..." e, em seguida, o sistema navega para a rota `/success`. |
| 10 | Conferir a tela de confirmação (`/success`). | Exibe título "Pedido Aprovado!", número do pedido no padrão `VLO-XXXXXX`, dados do cliente e valor `R$ 40.000,00`. |

#### Resultados Esperados
- O pedido é gravado no banco de dados com status `APROVADO` e o usuário visualiza o recibo com o código do pedido gerado.

#### Critérios de Aceitação
- Não há consulta à API de crédito para compras à vista.
- Status do pedido deve ser `APROVADO`.
- Código do pedido deve seguir o padrão `VLO-[A-Z0-9]{6}`.

---

### CT15 - Validação de envio com campos obrigatórios vazios (Cenário Negativo)

#### Objetivo
Garantir que o formulário de pedido impeça a submissão quando nenhum campo obrigatório for preenchido, exibindo as devidas mensagens de validação.

#### Pré-Condições
- Usuário na tela de Checkout (`/order`).
- Nenhum campo preenchido no formulário.

#### Passos

| Id | Ação | Resultado Esperado |
|----|------|--------------------|
| 1  | Clicar diretamente no botão "Confirmar Pedido" (`checkout-submit`). | O formulário bloqueia a submissão e não navega para outra tela. |
| 2  | Verificar os alertas de erro abaixo de cada campo. | São exibidas mensagens em texto vermelho: <br>- "Nome deve ter pelo menos 2 caracteres"<br>- "Sobrenome deve ter pelo menos 2 caracteres"<br>- "Email inválido"<br>- "Telefone inválido"<br>- "CPF inválido"<br>- "Selecione uma loja"<br>- "Aceite os termos" |
| 3  | Verificar o estilo visual dos inputs com erro. | Os campos com inconsistência recebem borda avermelhada de destaque (`border-destructive`). |

#### Resultados Esperados
- Nenhuma requisição de criação de pedido é disparada e o usuário é orientado a corrigir os campos destacados.

#### Critérios de Aceitação
- A navegação para `/success` não deve ocorrer.
- Todas as 7 mensagens de validação devem estar visíveis simultaneamente.

---

### CT16 - Validação de tamanho mínimo para campos de Nome e Sobrenome

#### Objetivo
Validar que os campos "Nome" e "Sobrenome" rejeitem entradas com apenas 1 caractere, exigindo no mínimo 2 caracteres.

#### Pré-Condições
- Usuário na tela de Checkout (`/order`).

#### Passos

| Id | Ação | Resultado Esperado |
|----|------|--------------------|
| 1  | Preencher o campo "Nome" apenas com o caractere `A`. | Caractere inserido no campo. |
| 2  | Preencher o campo "Sobrenome" apenas com o caractere `B`. | Caractere inserido no campo. |
| 3  | Preencher os demais campos com dados válidos e clicar em "Confirmar Pedido". | A submissão é bloqueada. |
| 4  | Verificar as mensagens de erro nos campos de nome. | É exibida a mensagem "Nome deve ter pelo menos 2 caracteres" e "Sobrenome deve ter pelo menos 2 caracteres". |
| 5  | Corrigir o Nome para `Ana` e Sobrenome para `Borges`. | As mensagens de erro sob os campos desaparecem. |

#### Resultados Esperados
- O sistema valida a regra de tamanho mínimo (>= 2 caracteres) para nome e sobrenome.

#### Critérios de Aceitação
- Nomes com 1 caractere geram erro de validação.
- Nomes com 2 ou mais caracteres são aceitos.

---

### CT17 - Validação de formato incorreto de E-mail

#### Objetivo
Garantir que o campo "Email" rejeite formatos que não atendam aos critérios de endereço eletrônico válido.

#### Pré-Condições
- Usuário na tela de Checkout (`/order`).

#### Passos

| Id | Ação | Resultado Esperado |
|----|------|--------------------|
| 1  | Informar no campo Email o valor `usuario.invalido.sem.arroba`. | Valor inserido. |
| 2  | Tentar confirmar o pedido. | A submissão falha e exibe a mensagem "Email inválido". |
| 3  | Alterar o campo Email para `usuario@teste`. | A submissão falha com a mensagem "Email inválido" por falta de domínio/TLD completo. |
| 4  | Digitar um email válido: `cliente@velo.com.br`. | A mensagem de erro é removida imediatamente. |

#### Resultados Esperados
- Somente e-mails sintaticamente válidos são aceitos pelo formulário.

#### Critérios de Aceitação
- Endereços sem formato `nome@dominio.extensao` devem ser bloqueados com a mensagem "Email inválido".

---

### CT18 - Validação de preenchimento incompleto de Telefone e CPF

#### Objetivo
Validar que os campos de Telefone e CPF exijam o preenchimento de todos os dígitos estipulados pelas máscaras de entrada.

#### Pré-Condições
- Usuário na tela de Checkout (`/order`).

#### Passos

| Id | Ação | Resultado Esperado |
|----|------|--------------------|
| 1  | Digitar apenas 5 dígitos no campo Telefone: `11999`. | O campo exibe a máscara parcial: `(11) 999  -    `. |
| 2  | Digitar apenas 6 dígitos no campo CPF: `123456`. | O campo exibe a máscara parcial: `123.456.   -  `. |
| 3  | Tentar enviar o formulário clicando em "Confirmar Pedido". | Submissão é impedida. |
| 4  | Verificar as mensagens de erro exibidas. | Exibe "Telefone inválido" e "CPF inválido". |
| 5  | Completar o telefone para `(11) 99999-8888` e o CPF para `123.456.789-10`. | As mensagens de erro desaparecem. |

#### Resultados Esperados
- As máscaras garantem a consistência visual e o validador Zod assegura o preenchimento completo dos 14 caracteres de telefone e 14 caracteres de CPF.

#### Critérios de Aceitação
- Telefone com menos de 14 caracteres gera erro "Telefone inválido".
- CPF com menos de 14 caracteres gera erro "CPF inválido".

---

### CT19 - Validação de obrigatoriedade da Loja de Retirada

#### Objetivo
Garantir que o pedido não possa ser concluído sem a seleção explícita de uma das lojas da rede Velô Motors.

#### Pré-Condições
- Usuário na tela de Checkout (`/order`).

#### Passos

| Id | Ação | Resultado Esperado |
|----|------|--------------------|
| 1  | Preencher todos os dados pessoais e aceitar os termos, deixando o campo "Loja para Retirada" com o placeholder "Selecione uma loja". | Campo permanece não selecionado. |
| 2  | Clicar em "Confirmar Pedido". | O formulário não é enviado e exibe a mensagem "Selecione uma loja" abaixo do seletor. |
| 3  | Clicar no seletor de loja e inspecionar as opções listadas. | São exibidas: "Velô Paulista", "Velô Faria Lima", "Velô Morumbi" e "Velô Ibirapuera". |
| 4  | Selecionar "Velô Faria Lima - Av. Faria Lima, 2500". | A mensagem de erro é removida e a loja selecionada é gravada no estado do formulário. |

#### Resultados Esperados
- O sistema obriga a indicação da concessionária onde o veículo será retirado.

#### Critérios de Aceitação
- Campo de loja não pode ser enviado nulo ou vazio.
- Mensagem de erro deve ser "Selecione uma loja".

---

### CT20 - Validação de obrigatoriedade do aceite dos Termos de Uso e Privacidade

#### Objetivo
Validar que a finalização do pedido seja impossibilitada caso o checkbox de termos e privacidade não esteja marcado.

#### Pré-Condições
- Usuário na tela de Checkout (`/order`) com todos os campos de dados preenchidos.

#### Passos

| Id | Ação | Resultado Esperado |
|----|------|--------------------|
| 1  | Deixar o checkbox dos termos desmarcado. | O checkbox permanece em estado false. |
| 2  | Clicar em "Confirmar Pedido". | O sistema bloqueia a submissão e exibe "Aceite os termos" em vermelho ao lado do checkbox. |
| 3  | Clicar nos links "Termos de Uso" e "Política de Privacidade" exibidos no texto do label. | Os links abrem as respectivas páginas de termos e políticas. |
| 4  | Marcar o checkbox de aceite dos termos (`checkout-terms`). | A mensagem de erro desaparece e o checkbox fica marcado. |

#### Resultados Esperados
- O consentimento legal do cliente é mandatório para submeter o pedido.

#### Critérios de Aceitação
- Sem o aceite marcado, o sistema não avança.
- Mensagem de erro "Aceite os termos" exibida.

---

### CT21 - Navegação de retorno ao Configurador sem perda de dados

#### Objetivo
Validar se o cliente pode retornar do Checkout para o Configurador através do botão de voltar sem perder a customização realizada.

#### Pré-Condições
- Veículo configurado com cor "Lunar White", rodas "Sport Wheels" e opcional "Flux Capacitor" (Total: R$ 47.000,00).
- Usuário na página de Checkout (`/order`).

#### Passos

| Id | Ação | Resultado Esperado |
|----|------|--------------------|
| 1  | Localizar o botão de seta "Voltar" no cabeçalho do Checkout ao lado de "Finalizar Pedido". | O botão está interativo. |
| 2  | Clicar no botão de seta voltar. | O sistema navega de volta para `/configure`. |
| 3  | Verificar o estado do configurador. | A cor "Lunar White" continua selecionada, as rodas "Sport Wheels" continuam selecionadas, o opcional "Flux Capacitor" permanece marcado e o total exibe `R$ 47.000,00`. |

#### Resultados Esperados
- O estado da configuração é preservado ao navegar entre as páginas de customização e checkout.

#### Critérios de Aceitação
- Nenhuma escolha do cliente é resetada ao utilizar o botão voltar.

---

### CT22 - Simulação de Financiamento em 12x com juros de 2% a.m. sem entrada

#### Objetivo
Validar a alternância para a modalidade "Financiamento", confirmando o cálculo de parcelamento fixado em 12 vezes com juros compostos de 2% ao mês sobre o valor total.

#### Pré-Condições
- Veículo configurado no valor de R$ 40.000,00.
- Usuário na tela de Checkout (`/order`).

#### Passos

| Id | Ação | Resultado Esperado |
|----|------|--------------------|
| 1  | Observar a seção "Forma de Pagamento". Por padrão, "À Vista" está selecionado com valor de R$ 40.000,00. | Opção à vista selecionada. |
| 2  | Clicar no botão "Financiamento" (`payment-financiamento`). | A opção Financiamento é selecionada, exibindo o campo de entrada e o bloco detalhado de cálculo. |
| 3  | Manter o "Valor da Entrada" com `0` (R$ 0,00). | Valor a financiar permanece R$ 40.000,00. |
| 4  | Verificar o valor da parcela exibido no botão e no quadro de resumo. | A parcela exibida é de `12x de R$ 3.400,00` (cálculo: `(40000 / 12) * 1.02 = 3.400,00`). |
| 5  | Verificar os detalhes financeiros no bloco de financiamento. | Exibe:<br>- Valor a financiar: `R$ 40.000,00`<br>- Parcela (12x): `R$ 3.400,00`<br>- Taxa de juros: `2% a.m.`<br>- Total financiado: `R$ 40.800,00` (12 * 3.400)<br>- Juros totais: `R$ 800,00` |
| 6  | Verificar o valor total no Resumo lateral da página (`summary-total-price`). | O valor total atualiza para `R$ 40.800,00`. |

#### Resultados Esperados
- A aplicação apresenta com clareza todos os custos decorrentes do parcelamento em 12x com 2% de juros ao mês.

#### Critérios de Aceitação
- A taxa de juros exibida deve ser de 2% a.m.
- O total financiado para R$ 40.000 sem entrada deve ser de R$ 40.800,00 em 12 parcelas de R$ 3.400,00.

---

### CT23 - Simulação de Financiamento com entrada e recálculo dinâmico das parcelas

#### Objetivo
Validar que a inserção de um valor de entrada deduz o montante a ser financiado e recalcula proporcionalmente as parcelas e os juros.

#### Pré-Condições
- Veículo no valor de R$ 40.000,00 com modalidade Financiamento ativa.
- Usuário na tela de Checkout (`/order`).

#### Passos

| Id | Ação | Resultado Esperado |
|----|------|--------------------|
| 1  | Localizar o campo "Valor da Entrada" (`input-entry-value`). | Campo habilitado para digitação com placeholder `R$ 0,00`. |
| 2  | Digitar o valor `10000` (R$ 10.000,00) no campo de entrada. | O valor de entrada é atualizado para R$ 10.000,00. |
| 3  | Verificar o recálculo dos valores na tela. | O sistema atualiza instantaneamente:<br>- Valor a financiar: `R$ 30.000,00` (40.000 - 10.000)<br>- Parcela (12x): `R$ 2.550,00` (`(30000 / 12) * 1.02`)<br>- Total financiado: `R$ 30.600,00`<br>- Juros totais: `R$ 600,00` |
| 4  | Verificar o valor no card de Resumo lateral. | Total financiado atualiza para `R$ 30.600,00`. |

#### Resultados Esperados
- O valor da entrada é subtraído com sucesso do total a financiar e a nova parcela é calculada e exibida em tempo real.

#### Critérios de Aceitação
- Para entrada de R$ 10.000 em carro de R$ 40.000, o saldo a financiar deve ser R$ 30.000 e a parcela em 12x de R$ 2.550,00.

---

### CT24 - Análise de Crédito: Aprovação por Score Alto (> 700) (Fluxo Feliz)

#### Objetivo
Validar que um pedido financiado associado a um CPF com Score superior a 700 na análise de crédito é automaticamente APROVADO.

#### Pré-Condições
- Modalidade de pagamento "Financiamento" selecionada.
- Todos os campos obrigatórios preenchidos com dados válidos.
- CPF utilizado: associado a score de crédito > 700 (ex: Score 850).
- Entrada inferior a 50% (ex: R$ 0,00).

#### Passos

| Id | Ação | Resultado Esperado |
|----|------|--------------------|
| 1  | Preencher os dados do comprador com o CPF de Score > 700. | Campos preenchidos e válidos. |
| 2  | Manter forma de pagamento "Financiamento". | Financiamento selecionado. |
| 3  | Clicar no botão "Confirmar Pedido". | Botão exibe estado de carregamento "Processando..." e a chamada para a função `credit-analysis` é disparada. |
| 4  | Aguardar o processamento da resposta da API de crédito. | A API retorna `{ score: 850 }`. Como 850 > 700, a regra de decisão classifica o status como `APROVADO`. |
| 5  | Verificar o redirecionamento. | O usuário é redirecionado para a tela `/success`. |
| 6  | Inspecionar os elementos da tela de sucesso. | Exibe ícone de check verde, título "Pedido Aprovado!", mensagem "Seu pedido foi processado com sucesso" e o código do pedido gerado. |

#### Resultados Esperados
- Pedido gravado no banco de dados com status `APROVADO` e confirmação positiva ao usuário.

#### Critérios de Aceitação
- Clientes com Score > 700 devem ter status `APROVADO` no financiamento.
- Interface deve exibir o badge e mensagens de aprovação verdes.

---

### CT25 - Análise de Crédito: Pedido Em Análise por Score Médio (501 a 700)

#### Objetivo
Validar que um pedido financiado associado a um CPF com Score entre 501 e 700 (inclusive) recebe a classificação de status "EM_ANALISE".

#### Pré-Condições
- Modalidade "Financiamento" selecionada com entrada inferior a 50%.
- CPF associado a score na faixa de 501 a 700 (ex: Score 620).

#### Passos

| Id | Ação | Resultado Esperado |
|----|------|--------------------|
| 1  | Preencher todos os campos do checkout com CPF de Score 620. | Dados validados. |
| 2  | Clicar em "Confirmar Pedido". | O sistema consulta a API de crédito, que retorna score 620. |
| 3  | Verificar o processamento da regra de negócio. | A condição `score >= 501 && score <= 700` é atendida; o pedido é gerado com status `EM_ANALISE`. |
| 4  | Aguardar a conclusão do pedido e consultar o pedido criado em `/lookup`. | Na consulta, o badge de status exibe `EM ANALISE` com fundo âmbar/amarelo (`bg-amber-100 text-amber-700`). |

#### Resultados Esperados
- O pedido não é recusado nem imediatamente aprovado, ficando sob análise manual da equipe de crédito.

#### Critérios de Aceitação
- Scores entre 501 e 700 devem gerar pedido com status `EM_ANALISE`.
- O pedido deve ser persistido no Supabase com este status.

---

### CT26 - Análise de Crédito: Reprovação por Score Baixo (<= 500) (Cenário Negativo)

#### Objetivo
Validar que um pedido financiado com CPF de Score menor ou igual a 500 e sem entrada expressiva (< 50%) é REPROVADO pelo sistema.

#### Pré-Condições
- Modalidade "Financiamento" selecionada.
- Entrada menor que 50% (ex: R$ 0,00).
- CPF associado a score de crédito <= 500 (ex: Score 320).

#### Passos

| Id | Ação | Resultado Esperado |
|----|------|--------------------|
| 1  | Preencher os dados do comprador com o CPF de Score 320. | Campos válidos. |
| 2  | Manter a entrada zerada e pagamento em Financiamento. | Financiamento ativo. |
| 3  | Clicar no botão "Confirmar Pedido". | A API de crédito retorna `{ score: 320 }`. Como o score <= 500 e entrada < 50%, a regra define o status como `REPROVADO`. |
| 4  | Verificar o redirecionamento para a tela `/success`. | A tela `/success` carrega com apresentação visual de reprovação. |
| 5  | Inspecionar a mensagem exibida na tela. | Exibe ícone de "X" vermelho, título "Crédito Reprovado" em vermelho e mensagem: "Infelizmente seu crédito não foi aprovado. Tente novamente com pagamento à vista." |

#### Resultados Esperados
- O pedido é registrado como `REPROVADO` e o usuário é formalmente orientado a optar pela modalidade à vista.

#### Critérios de Aceitação
- Score <= 500 sem entrada suficiente resulta no status `REPROVADO`.
- A tela de resultado deve deixar clara a recusa de crédito e a alternativa à vista.

---

### CT27 - Regra de Exceção: Aprovação Automática com Entrada >= 50% mesmo com Score Baixo

#### Objetivo
Validar a regra de negócio que garante a aprovação automática de crédito quando o valor da entrada for igual ou superior a 50% do valor total do veículo, mesmo que o score do cliente seja baixo (<= 500).

#### Pré-Condições
- Veículo configurado no total de R$ 40.000,00.
- Modalidade "Financiamento" selecionada.
- CPF de teste associado a score baixo (ex: Score 250, que normalmente seria reprovado).

#### Passos

| Id | Ação | Resultado Esperado |
|----|------|--------------------|
| 1  | Preencher os dados pessoais com o CPF de Score 250. | Dados preenchidos. |
| 2  | No campo "Valor da Entrada" (`input-entry-value`), inserir `20000` (R$ 20.000,00, exatamente 50% de R$ 40.000,00). | O valor a financiar passa para R$ 20.000,00. |
| 3  | Aceitar os termos e clicar em "Confirmar Pedido". | A requisição de crédito é executada e retorna score 250. |
| 4  | Avaliar a aplicação da regra de precedência: `entryPercentage >= 0.5`. | A regra da entrada alta sobrepõe o score baixo e classifica o pedido como `APROVADO`. |
| 5  | Conferir o redirecionamento para a tela `/success`. | A tela carrega com ícone verde e mensagem "Pedido Aprovado!". |
| 6  | Acessar `/lookup` e buscar pelo código do pedido gerado. | O pedido é exibido com o badge verde `APROVADO`. |

#### Resultados Esperados
- A exceção de entrada alta é respeitada com sucesso, garantindo aprovação comercial ao cliente com garantia substancial de entrada.

#### Critérios de Aceitação
- Para qualquer score, se `Entrada >= (Preço Total * 0.50)`, o status final deve ser obrigatoriamente `APROVADO`.

---

### CT28 - Tratamento de falha ou indisponibilidade na API de Análise de Crédito

#### Objetivo
Validar o comportamento e o tratamento de erro do sistema quando a API externa de análise de crédito estiver indisponível, retornar erro 502/503 ou resposta inválida.

#### Pré-Condições
- Usuário no Checkout com pagamento via Financiamento.
- Simular falha de rede ou configurar serviço de análise de crédito inacessível.

#### Passos

| Id | Ação | Resultado Esperado |
|----|------|--------------------|
| 1  | Preencher todos os dados do formulário de checkout. | Formulário válido. |
| 2  | Selecionar forma de pagamento "Financiamento". | Financiamento ativo. |
| 3  | Clicar em "Confirmar Pedido". | O sistema tenta consumir a função `credit-analysis`. |
| 4  | A API de crédito retorna erro (HTTP 502 / 503 / timeout). | O sistema captura a exceção sem quebrar a aplicação. |
| 5  | Verificar o feedback exibido ao usuário. | É disparado um Toast de erro destrutivo com título "Erro" e descrição: "Falha ao consultar análise de crédito. Verifique seus dados ou tente mais tarde." |
| 6  | Verificar o estado do botão de envio. | O loader de processamento é encerrado e o botão "Confirmar Pedido" volta ao estado habilitado. |
| 7  | Conferir a navegação. | O usuário permanece na página de Checkout, sem avançar para a tela de sucesso nem criar pedido espúrio no banco. |

#### Resultados Esperados
- O sistema lida com falhas da dependência externa de crédito de forma resiliente, alertando o usuário sem gerar pedidos inconsistentes.

#### Critérios de Aceitação
- Mensagem de Toast exibida com texto amigável.
- Nenhum pedido com status indefinido deve ser gravado.

---

### CT29 - Exibição de dados e ações na tela de Confirmação (Pedido Aprovado)

#### Objetivo
Validar a exibição completa dos detalhes da compra na tela de Confirmação (`/success`) após um pedido aprovado e o funcionamento dos botões de ação subsequentes.

#### Pré-Condições
- Pedido recém-concluído e aprovado com sucesso.
- Usuário na página `/success` recebendo o objeto `order` via navigation state.

#### Passos

| Id | Ação | Resultado Esperado |
|----|------|--------------------|
| 1  | Inspecionar o bloco de cabeçalho da confirmação. | Exibe logo da Velô com link para `/`, ícone de sucesso verde e título "Pedido Aprovado!". |
| 2  | Inspecionar o resumo do veículo aprovado. | Exibe a foto do veículo, especificações de cor, acabamento interno, tipo de rodas e o valor total. |
| 3  | Inspecionar os detalhes do pedido (`order-id`, cliente, email, loja). | O código do pedido no formato `VLO-XXXXXX`, o nome do cliente, e-mail cadastrado e loja de retirada coincidem com os dados inseridos. |
| 4  | Clicar no botão "Consultar Pedido" (`goto-consultar`). | O usuário é redirecionado para a página `/lookup`. |
| 5  | Retornar à tela de confirmação e clicar no botão "Configurar Outro" (`configure-another`). | O store de configuração é resetado para os valores padrão e a página navega para `/configure`. |

#### Resultados Esperados
- Todas as informações do pedido são apresentadas com clareza e as opções de continuidade de navegação operam perfeitamente.

#### Critérios de Aceitação
- Dados exibidos devem coincidir integralmente com o pedido salvo.
- Botão "Configurar Outro" deve resetar a configuração ativa.

---

### CT30 - Exibição de dados e ações na tela de Confirmação (Crédito Reprovado)

#### Objetivo
Validar que a tela de Confirmação (`/success`) apresente a interface visual de reprovação de crédito de forma clara e não ambígua.

#### Pré-Condições
- Pedido finalizado com modalidade Financiamento e reprovado pela análise de crédito.
- Usuário na rota `/success`.

#### Passos

| Id | Ação | Resultado Esperado |
|----|------|--------------------|
| 1  | Inspecionar o ícone central de status. | Exibe círculo com ícone "X" vermelho (`text-destructive`). |
| 2  | Verificar a mensagem principal (`success-status`). | Exibe título "Crédito Reprovado" em vermelho. |
| 3  | Verificar o parágrafo de orientação. | Exibe texto: "Infelizmente seu crédito não foi aprovado. Tente novamente com pagamento à vista." |
| 4  | Verificar o número do pedido gerado. | Um código de registro no padrão `VLO-XXXXXX` é exibido para referência. |
| 5  | Clicar em "Configurar Outro". | O sistema direciona o cliente para o Configurador para que possa tentar uma nova compra ou pagamento à vista. |

#### Resultados Esperados
- A comunicação de recusa de crédito é polida e objetiva, mantendo os botões de ação funcionais.

#### Critérios de Aceitação
- A tela deve destacar a reprovação com cores e textos adequados.
- Não deve haver menção de pedido aprovado.

---

### CT31 - Proteção de acesso direto à tela de Confirmação sem pedido ativo

#### Objetivo
Validar que a rota de confirmação (`/success`) bloqueie o acesso direto via URL quando não houver dados de pedido transmitidos no estado da navegação.

#### Pré-Condições
- Navegador aberto.
- Nenhuma compra finalizada nesta sessão.

#### Passos

| Id | Ação | Resultado Esperado |
|----|------|--------------------|
| 1  | Digitar diretamente na barra de endereços do navegador a URL: `/success` e pressionar Enter. | O componente detecta a ausência de `location.state?.order`. |
| 2  | Observar a resposta imediata da aplicação. | A aplicação executa o redirecionamento automático `<Navigate to="/" replace />`. |
| 3  | Conferir a rota final no navegador. | A URL atualizada é a raiz `/` (Landing Page). |

#### Resultados Esperados
- Usuários não conseguem acessar telas de sucesso órfãs sem ter submetido um pedido real.

#### Critérios de Aceitação
- Acesso não autorizado/órfão a `/success` deve redirecionar imediatamente para a rota raiz `/`.

---

### CT32 - Consulta de Pedido com status APROVADO via código do pedido (Fluxo Feliz)

#### Objetivo
Validar que a busca por um código de pedido existente com status "APROVADO" exiba todos os dados completos da compra e o badge de aprovação em verde.

#### Pré-Condições
- Existência de um pedido cadastrado no Supabase com `order_number = 'VLO-LAOTEO'` e `status = 'APROVADO'`.
- Usuário na página de consulta (`/lookup`).

#### Passos

| Id | Ação | Resultado Esperado |
|----|------|--------------------|
| 1  | Localizar o campo "Número do Pedido" (`#order-id`). | Campo pronto para digitação com placeholder "Ex: VLO-ABC123". |
| 2  | Digitar o código `VLO-LAOTEO` no campo. | O botão "Buscar Pedido" fica habilitado. |
| 3  | Clicar no botão "Buscar Pedido" (`search-order-button`). | O botão exibe brevemente o estado "Buscando..." com ícone de spinner e executa a consulta. |
| 4  | Verificar o card de resultado exibido (`order-result-VLO-LAOTEO`). | O card de detalhes do pedido é renderizado na tela. |
| 5  | Verificar o badge de status do pedido. | Exibe badge verde com texto `APROVADO` e ícone de check (`bg-green-100 text-green-700`). |
| 6  | Conferir os dados exibidos no card. | Exibe:<br>- Imagem do carro correspondente à cor e rodas do pedido<br>- Modelo: "Velô Sprint"<br>- Cor e Rodas registradas<br>- Dados do cliente (Nome, E-mail, Data)<br>- Dados de pagamento e valor total |

#### Resultados Esperados
- As informações do pedido aprovado são recuperadas do banco de dados e apresentadas de forma integral ao cliente.

#### Critérios de Aceitação
- O pedido correto deve ser localizado e apresentado.
- O badge de status deve ser estilizado em verde para status `APROVADO`.

---

### CT33 - Consulta de Pedido com status EM ANÁLISE via código do pedido (Fluxo Feliz)

#### Objetivo
Validar que a busca por um pedido com status "EM_ANALISE" exiba o badge amarelo/âmbar de status em análise e os dados cadastrais.

#### Pré-Condições
- Existência de um pedido com `order_number = 'VLO-Z3TXHK'` e `status = 'EM_ANALISE'` no banco de dados.
- Usuário na página `/lookup`.

#### Passos

| Id | Ação | Resultado Esperado |
|----|------|--------------------|
| 1  | Informar o código `VLO-Z3TXHK` no campo de busca. | Código inserido. |
| 2  | Clicar no botão "Buscar Pedido". | A busca é realizada no Supabase. |
| 3  | Verificar o badge de status no resultado. | Exibe badge com fundo âmbar e texto `EM ANALISE` (`bg-amber-100 text-amber-700`). |
| 4  | Verificar as informações financeiras e do cliente. | Dados do comprador e resumo do veículo são mostrados normalmente. |

#### Resultados Esperados
- O cliente visualiza que seu pedido está em fase de análise de crédito.

#### Critérios de Aceitação
- Badge de status deve ter classes visuais de atenção (âmbar/amarelo).
- Texto `EM ANALISE` ou `EM_ANALISE` presente.

---

### CT34 - Consulta de Pedido com status REPROVADO via código do pedido (Fluxo Feliz)

#### Objetivo
Validar que a busca por um pedido com status "REPROVADO" exiba o badge vermelho correspondente.

#### Pré-Condições
- Existência de um pedido com `order_number = 'VLO-USICXP'` e `status = 'REPROVADO'` no banco de dados.
- Usuário na página `/lookup`.

#### Passos

| Id | Ação | Resultado Esperado |
|----|------|--------------------|
| 1  | Digitar o código `VLO-USICXP` no campo "Número do Pedido". | Código inserido no input. |
| 2  | Clicar no botão "Buscar Pedido". | O sistema consulta os registros no banco. |
| 3  | Inspecionar o badge de status do pedido retornado. | O badge é exibido com fundo vermelho e texto `REPROVADO` (`bg-red-100 text-red-700`). |
| 4  | Verificar os detalhes do veículo e cliente. | Detalhes exibidos em conformidade com o pedido arquivado. |

#### Resultados Esperados
- O sistema apresenta com fidelidade o histórico do pedido que teve o crédito recusado.

#### Critérios de Aceitação
- Status `REPROVADO` renderizado com badge estilizado em vermelho.

---

### CT35 - Validação do botão de busca desabilitado com campo vazio ou espaços em branco

#### Objetivo
Garantir que o botão "Buscar Pedido" permaneça desabilitado caso o campo de código esteja vazio ou preenchido exclusivamente com espaços em branco.

#### Pré-Condições
- Usuário na tela de consulta (`/lookup`).

#### Passos

| Id | Ação | Resultado Esperado |
|----|------|--------------------|
| 1  | Acessar a tela com o campo "Número do Pedido" vazio. | O botão "Buscar Pedido" possui o atributo `disabled` e não permite clique. |
| 2  | Clicar no campo e digitar vários espaços em branco (`      `). | O sistema aplica `trim()`; como a string limpa é vazia, o botão "Buscar Pedido" permanece estritamente desabilitado (`disabled`). |
| 3  | Digitar um único caractere válido, ex: `V`. | O botão "Buscar Pedido" é imediatamente habilitado. |
| 4  | Apagar o caractere deixando o campo vazio novamente. | O botão "Buscar Pedido" volta imediatamente a ficar desabilitado. |

#### Resultados Esperados
- Impede o disparo de requisições inúteis ao banco de dados com entradas vazias ou compostas de whitespace.

#### Critérios de Aceitação
- Botão "Buscar Pedido" deve estar desabilitado para `orderId.trim() === ''`.

---

### CT36 - Tentativa de consulta com código de pedido inexistente ou formato inválido (Cenário Negativo)

#### Objetivo
Validar que a busca por um código de pedido que não conste na base de dados (ou com formato inválido) apresente a mensagem clara de "Pedido não encontrado".

#### Pré-Condições
- Usuário na página de consulta (`/lookup`).

#### Passos

| Id | Ação | Resultado Esperado |
|----|------|--------------------|
| 1  | Informar um código com formato fora do padrão no campo, ex: `ABC-123-INVALIDO`. | Código inserido. |
| 2  | Clicar em "Buscar Pedido". | O sistema realiza a busca e não encontra nenhum registro. |
| 3  | Verificar o retorno em tela. | Exibe card de alerta com borda avermelhada, ícone de "X" vermelho, título "Pedido não encontrado" e texto "Verifique o número do pedido e tente novamente". |
| 4  | Informar um código no formato padrão mas inexistente, ex: `VLO-999999`. | Código inserido. |
| 5  | Clicar em "Buscar Pedido". | É exibido novamente o card de "Pedido não encontrado". |

#### Resultados Esperados
- O sistema informa amigavelmente que o pedido não foi localizado sem expor erros técnicos de banco de dados.

#### Critérios de Aceitação
- Nenhum card de detalhes deve ser exibido.
- Mensagem "Pedido não encontrado" deve estar visível e em destaque.

---

### CT37 - Validação de segurança e restrição de acesso na consulta de pedidos

#### Objetivo
Validar a política de segurança que assegura que a consulta de pedidos seja estritamente pontual via `order_number`, sem expor listagem geral de pedidos de outros clientes ou permitir injeções na busca.

#### Pré-Condições
- Usuário atuando como Cliente comum na tela `/lookup`.
- Múltiplos pedidos de diferentes clientes gravados no banco de dados.

#### Passos

| Id | Ação | Resultado Esperado |
|----|------|--------------------|
| 1  | Inspecionar a interface da página `/lookup`. | Não existe nenhuma listagem aberta, tabela geral ou paginação de pedidos de terceiros. |
| 2  | Tentar enviar caracteres coringa ou de SQL injection no campo de busca (ex: `' OR '1'='1`, `*`, `%`). | A busca sanitiza o texto e busca literalmente pela string no Supabase (`.eq('order_number', ...)`), retornando "Pedido não encontrado". |
| 3  | Informar o código do pedido com letras minúsculas (ex: `vlo-laoteo`). | O sistema aplica conversão para caixa alta (`toUpperCase()`) e localiza com segurança o pedido correspondente sem falha de case sensitivity. |
| 4  | Verificar a visibilidade de dados sensíveis na resposta da consulta. | O sistema exibe apenas os dados pertinentes ao acompanhamento (nome, loja, itens, status); dados como CPF completo não são expostos abertamente no card. |

#### Resultados Esperados
- O sistema mantém a privacidade dos clientes, permitindo consulta apenas mediante a posse do código exato do pedido.

#### Critérios de Aceitação
- Apenas o pedido correspondente ao código é retornado.
- Injeções ou buscas genéricas não devem listar pedidos de terceiros.
