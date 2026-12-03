# Imagic Repair — versão de avaliação (v3)

## Como visualizar
1. Extraia o ZIP.
2. Abra a pasta `imagic-repair-v3` no VS Code.
3. Abra `index.html` no navegador (ou use a extensão Live Server).

## O que já está incluído
- Navegação com abas/seções: Início, Serviços, Acessórios, Empresa e Localização.
- Seção de serviços com chamadas para consulta. A lista detalhada ainda precisa ser confirmada pela loja.
- Vitrine com os quatro anúncios/imagens enviados e preços identificados:
  - Fonte USB-C 35W — R$ 60,00
  - Fonte USB-C 20W — R$ 40,00
  - Fone Bluetooth com ANC — R$ 150,00
  - Fone Kaidi KNC5603 — R$ 75,00 à vista (anúncio também informa 3x sem juros)
- Botões de WhatsApp com mensagem pré-preenchida por serviço/produto.
- Leitura básica de UTM, gclid e fbclid; evento `whatsapp_click` preparado em `window.dataLayer`.
- Mapa incorporado do Google Maps e link para abrir rota.
- Layout responsivo para celular.

## Antes de publicar
- Confirmar com a loja se os quatro produtos, preços, estoque, garantias e condições continuam válidos.
- Confirmar autenticidade/origem dos adaptadores Apple antes de afirmar que são originais.
- Confirmar a lista real de serviços e reparos oferecidos; não publicar serviços não confirmados.
- Confirmar endereço e se o marcador do mapa aponta para a entrada correta. Idealmente, usar o link de compartilhamento do Perfil da Empresa no Google.
- Confirmar se nota 5,0 e 47 avaliações continuam atuais.
- Revisar as informações legais/comerciais e obter autorização para usar fotos e depoimentos.
- Configurar IDs reais do GA4, GTM, Google Ads e Meta Pixel. Nenhum ID foi inventado ou incluído.
- O evento de clique não comprova mensagem enviada, lead qualificado ou venda.

## Publicação no GitHub Pages
O site é estático e pode continuar hospedado gratuitamente no GitHub Pages. O endereço sem o nome da conta pessoal depende de publicar em uma organização GitHub chamada `imagic-repair` e configurar o repositório/site correspondente. Este ZIP não cria a organização nem publica o site automaticamente.

## Ajuste visual v3.1
- Imagens dos acessórios recortadas para destacar os produtos, removendo partes da captura de tela e textos promocionais que competiam com o produto.
- Imagens agora usam `object-fit: contain` e ficam centralizadas em uma área padronizada, sem cortar os acessórios.


## Atualização de 02/12/2026
- Logomarca oficial aplicada no cabeçalho, destaque inicial e rodapé.
- Galeria "Nosso trabalho" adicionada com uma foto enviada e quadros extraídos dos dois vídeos enviados.
- JavaScript atualizado com a mensagem padrão aprovada para os botões do WhatsApp.
- Para publicar, envie todos os arquivos e pastas desta versão para o repositório do site, mantendo a estrutura `assets`, `css` e `js`.


## Atualização 3.3 — 02/12/2026
- A imagem mais recente enviada foi aplicada como imagem de marca da Imagic Repair.
- A seção "Nosso trabalho" agora contém somente as duas fotografias enviadas pelo cliente.
- Foram removidos os quadros extraídos dos vídeos e seus arquivos da pasta assets.
- Fotografias reexportadas em WebP de alta qualidade e enquadramento ajustado para desktop e celular.
