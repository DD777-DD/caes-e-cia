# Cães & Cia — Lauro de Freitas e Simões Filho

Portal de duas unidades com páginas próprias, HTML/CSS/JavaScript e GSAP 3.13.0/ScrollTrigger distribuídos localmente. Não há dependências de produção para instalar. A marca recebeu recorte transparente e versões WebP; a tipografia Outfit é hospedada no próprio site.

Produção: https://caes-e-cia-caji.vercel.app/ · Lauro: `/caji/` · Simões Filho: `/simoes-filho/`.

## Publicação na Vercel

Importar este diretório como um novo projeto, sem substituir outros sites. Framework: Other. Build: `npm run build`. Output: `dist`. Não há dependências para instalar. Definir `SITE_URL` com o domínio público definitivo (por exemplo, a URL atribuída pela Vercel) e publicar. Sem `SITE_URL`, o build usa `VERCEL_PROJECT_PRODUCTION_URL` ou `VERCEL_URL`. O script atualiza canonical, Open Graph, dados estruturados, sitemap e robots. A publicação por CLI também é possível com `vercel --prod` após autenticação na conta correta.

## Conteúdo confirmado

Cães & Cia; Unidade de Lauro no Caji; endereço e telefone fornecidos pelo responsável; banho e tosa; consultório aos sábados; produtos e acessórios; Ícaro como responsável pelo relacionamento. Instagram: https://www.instagram.com/caesecialaurodefreitas/ · WhatsApp: (71) 98186-6867.

A Unidade de Simões Filho tem WhatsApp (71) 98154-4651 e endereço Av. Elmo Serejo Farias, 34. As informações públicas já presentes no projeto foram mantidas, com orientação para confirmar horários e disponibilidade antes da visita. Instagram: https://www.instagram.com/caeseciapets/.

Fotos reais e documentos de comprovação ainda não foram fornecidos. Não foram criados depoimentos, avaliações, números de clientes ou imagens que se apresentem como registros das unidades. Os links de mapa consultam os endereços, sem coordenadas inventadas; a arte da localização de Lauro é ilustrativa.

## Mensuração e privacidade

Nenhum tracker é carregado com a configuração inicial. `dist/analytics-config.js` aceita IDs reais de GA4 e Meta Pixel. Após configurar, o aviso permite aceitar ou recusar; a escolha fica em localStorage e pode ser alterada no rodapé. Revogar recarrega a página sem reinicializar os scripts. Revisar aviso de privacidade e as configurações da hospedagem e dos provedores antes de ativar. Não há backend, captura de formulário ou integração com SimplesVet.

Eventos: `page_view`, `whatsapp_click`, `directions_click`, `service_interaction`, `service_view`. Eventos locais são expostos como `caes:interaction`, sem envio de rede enquanto não há configuração e consentimento. Clique no WhatsApp não é conversa iniciada: não há confirmação da mensagem nem callback de WhatsApp Business. `unit-navigation.js` mantém somente os cinco parâmetros UTM permitidos ao escolher ou trocar de unidade. Origem e campanha, quando presentes, acompanham o rascunho visível no WhatsApp. Não são copiados gclid, fbclid ou valores arbitrários.

A instalação de um Pixel pode criar cookies; revogar impede novas inicializações e novos eventos, mas não apaga cookies que já foram criados no domínio de terceiros. A exclusão de dados deve ser tratada também com os provedores quando aplicável.

## Verificação

`npm run check` valida a sintaxe. `npm test` cobre consentimento, atribuição e o ciclo de redução/pausa/retomada dos movimentos. Os testes de layout no navegador cobrem 320, 390, 768, 1024 e 1440 pixels. Esses tamanhos são viewports de navegador; não equivalem a uma medição de bateria ou teste em aparelhos físicos.

## Interatividade — 04/11/2026

`dist/motion-core.js` centraliza os contextos GSAP, redução de movimento, pausa manual, observação de visibilidade, revelações, indicador de progresso e botões magnéticos em dispositivos com ponteiro fino. Cada unidade usa um arquivo próprio: `lauro-motion.js` e `simoes-motion.js`. O portal usa `portal-motion.js`. O arquivo legado `interactions.js` não é mais carregado pelas páginas, para evitar efeitos concorrentes.

Lauro combina faixa contínua de serviços, título fixado por ScrollTrigger e cartões em camadas no desktop; em telas menores, os serviços seguem em fluxo vertical. Simões Filho usa composição gráfica, grade assimétrica e profundidade discreta nos cartões. As animações contínuas pausam fora da tela e em abas ocultas. O botão de pausa e `prefers-reduced-motion` revertem os contextos e mantêm o conteúdo visível. Os movimentos de scroll usam transformações e opacidade, sem animar dimensões ou desfoques de grandes áreas. Todos os destinos funcionam sem GSAP e os contatos de cada unidade permanecem separados.
