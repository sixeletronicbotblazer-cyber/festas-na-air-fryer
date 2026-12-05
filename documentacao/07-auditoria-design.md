# Auditoria de design e conteúdo

## Arquitetura

Preservados hero, prova visual, mecanismo, pitch de amplitude, bônus, oferta, FAQ e fecho na sequência do starter. Introdução curta de desejo substitui agitação longa. Omitidos urgência, comparador, prova social, garantia comercial, etapas pós-compra e cenas encenadas por falta de dados ou necessidade.

## Integridade

150 receitas e R$19,90 vêm do usuário. Quatro bônus nomeados em cards, oferta e FAQ. Sem avaliações fictícias, testes culinários alegados, descontos, vendas, escassez ou nome de chef inventado. Conteúdo integral ainda pendente. Checkout vazio abre aviso, sem captura de pagamento.

## Implementação

React e Vite do starter. Fira Sans local. Carrossel do starter com controles, swipe e acesso por teclado. FAQ em details e summary. Diálogo nativo de ampliação com Escape e fechamento por botão. Foco visível, texto alternativo e movimento reduzido. Imagens completas, sem cortes no conteúdo. CSS responsivo com breakpoints em 900 e 600px. Prévias em uma linha com peek no celular.

## Verificação

Build e arquivos de mídia serão verificados antes do envio. Validação visual no navegador depende da disponibilidade da ferramenta de navegação nesta sessão. Checkout e fluxo de cobrança não podem ser testados sem link.

## Resultado dos checks

Build Vite concluído. Os sete ativos novos e a capa estão presentes na saída. Arquivos de origem do produto e número de bônus conferidos. Campos comerciais em src/comercial.js. Preço único de R$19,90 sincronizado. Removidos conteúdo, imagens e nomes do produto anterior. Sem referências ao Enem nos arquivos ativos.

Ferramenta de navegador indisponível nesta sessão. Responsividade, contraste e interação implementados e revisados no código, mas sem inspeção visual de desktop/tablet/celular, console em execução ou Lighthouse. Não alegar esses testes como concluídos.

Dials 4/2/5. Cores verde-floresta #153d2c, verde escuro #102d24, cobre #ae633b, creme #f8f1e3 e vinho #742d36. Sombras reservadas aos livros e à oferta, raio 6px em controles, 16px em cards e 12px em diálogo. Marca e título oficial no topo. Rótulos funcionais nos quatro bônus. Navegação comercial em prévias, oferta e diálogo de compra.

## Rebranding solicitado

| Antes | Depois | Motivo |
| --- | --- | --- |
| Georgia e Fira Sans | Bricolage Grotesque, DM Sans e Instrument Serif locais | Dar personalidade aos títulos e preservar leitura compacta |
| Seções com 58px mobile e 96px desktop | Base mobile em 44px, desktop em 60px | Reduzir vazios e manter proximidade entre argumentos |
| Bônus com capa grande acima de cada descrição | Cards horizontais com capa menor e ampliação | Reduzir a extensão da página no celular sem perder conteúdo |
| Capa isolada no topo | Capa oficial acompanhada das páginas reais em leque | Tornar a vitrine mais rica mantendo o produto reconhecível |
| Hover em qualquer dispositivo | Hover restrito a ponteiro fino, feedback no pressionar | Evitar estados presos depois do toque |

Interações usam transições curtas de 140ms, diálogo de 180ms, curva ease-out especificada e modo de movimento reduzido. Native scroll-snap preserva física do navegador no carrossel. Zoom do navegador disponível, botões com altura mínima de 44px, viewport-fit cover e safe areas nos extremos da página. Sem gestos customizados que bloqueiam scroll vertical.

Fontes e glifos de português verificados no arquivo. Preload apenas das duas fontes mais importantes. Miniaturas dedicadas com srcset para capas de bônus e capa principal. As amostras completas continuam disponíveis na ampliação.

Limite desta revisão, ferramenta de navegador e dispositivo físico indisponíveis. Não foram medidos screenshots, layout em execução, Lighthouse ou comportamento em hardware. Build e integridade de recursos verificáveis no ambiente. Nenhuma alegação de teste em aparelho real.

## Aplicação da referência visual recebida

A imagem de confeitaria chegou antes de concluir o rebranding. Aplicados título editorial em Instrument Serif regular, atmosfera creme quente, composição com fotografia gastronômica original e suportes de bônus em arco. Capa e páginas preservadas como ativos sobrepostos na vitrine, oferta de R$19,90 e os quatro bônus sincronizados. A fotografia é ilustrativa e foi criada para esta página. Publicação de revisão conserva o acesso privado existente.

## Atualização da oferta e galeria

Seis páginas internas no carrossel contínuo. Velocidade configurada como 2x, equivalente a 120 pixels CSS por segundo. Loop com duas cópias da mesma sequência e duração calculada pela largura real, sem pausa em hover ou toque. Sem setas ou botões no carrossel. Respeita a preferência de movimento reduzido do sistema, exibindo a sequência estática com rolagem nativa nesse caso.

Fotografia ilustrativa de família brasileira, preservada integralmente. Novo banner da coleção na oferta com as cinco capas. Bônus listados em uma caixa própria, com tipografia e tratamento diferentes do livro. Copy de aquisição hoje e inclusão dos quatro bônus, sem preço riscado ou prazo artificial.

Entrega por e-mail e PDF de acesso confirmada pelo usuário nesta atualização. Garantia comercial de 7 dias solicitada, aplicada à seção entre a oferta e o FAQ e adicionada às perguntas. Escudo próprio com transparência mantida em WebP.

Componente de avaliações com cards brancos, estrelas, nome e cidade implementado e condicionado aos dados reais em content.testimonials. A lista permanece vazia por ausência de relatos de clientes fornecidos. Sem atribuir experiências fictícias a pessoas.

Verificados build e presença dos recursos. Navegador e teste físico continuam indisponíveis na sessão.

## Aplicação da copy sazonal fornecida

Headline e subheadline substituídas pelo ângulo de levar o prato e receber elogios. Cena do grupo da família, transformação antes/depois, identidade, bônus, oferta, garantia, FAQ e fecho atualizados. Dados de preço e quantidade preservados. Âncora calculada a partir de 19,90 dividido por 150, formatada como R$0,13, sem comparação de preço de mercado não comprovada.

Calendário com datas civis no fuso America/Sao_Paulo. Alvos da edição 2026, Natal em 25/12 e Réveillon em 31/12. Em 05/12 são 20 e 26 dias. Atualização por minuto e ao retornar à aba. Após o Natal, fala apenas da virada. Após 31/12, some a contagem sem renovar para outro ano. Conferidos singular, virada do dia no fuso, Natal, Réveillon e fim de campanha.

Um único componente de carrossel de receitas, com cópia interna apenas para o loop. Receita gratuita em PDF com download direto. Texto isolado Consulte no celular substituído pela linha de garantia, e-mail e material digital junto do CTA. A alternativa de lançamento prevista na copy foi usada no lugar de relatos ainda não fornecidos.

FAQ de compatibilidade qualificado pela capacidade da cesta e pelas orientações do fabricante, evitando afirmar compatibilidade universal. Build e PDF de uma página conferidos.


## Revisão de leitura e movimento — 5 de dezembro de 2026

- Hero reduzido a promessa curta e uma linha de contexto; rótulos de edição, preço e lista de benefícios removidos do topo.
- Caixa com 150 receitas + 4 bônus, CTA principal e linha de segurança mantidos.
- Vermelho natalino #b51f2c aplicado a destaques, oferta e download da amostra.
- CTA repetido das amostras virou link de texto com seta; lançamento recebeu apenas seta para os bônus.
- Seção de método reforça o desejo de receber elogios; bônus com destaque próprio e “Comprando agora”.
- Botão da oferta antes do preço, depois da caixa de bônus e da âncora unitária.
- Entrada suave no hero e revelação única dos blocos ao rolar, interação nos botões e caixas, seta com movimento limitado. Respeita preferência de reduzir movimento e mantém carrossel existente.
- Build de produção aprovado. Conferência visual desta revisão indisponível: navegador recusou acesso à aba anterior por política de URL.
