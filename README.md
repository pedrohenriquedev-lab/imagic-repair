# Imagic Repair

Site institucional desenvolvido para a Imagic Repair, assistência técnica e loja de acessórios localizada no bairro do Barro, em Recife (PE).

O projeto foi criado para apresentar a empresa, facilitar o contato com a equipe e organizar os produtos disponíveis em uma vitrine simples de consultar pelo celular ou computador.

**Site:** https://imagic-repair.assisttec.workers.dev/

## O que foi desenvolvido

- Página inicial com apresentação da empresa e acesso rápido ao atendimento.
- Seção de serviços com consulta pelo WhatsApp.
- Galeria de registros de serviços realizados.
- Vitrine de acessórios com fotos, descrições e preços informados pela loja.
- Botões de contato que abrem uma conversa no WhatsApp com a mensagem relacionada ao item selecionado.
- Área de divulgação do plano iMagic Protect.
- Informações de localização e acesso ao Google Maps.
- Links para Instagram e WhatsApp.
- Layout adaptado para celulares, tablets e computadores.
- Menu mobile e opção para expandir a lista de acessórios.
- Página de privacidade e arquivos básicos para indexação e configuração do site.

## Tecnologias

- HTML5
- CSS3
- JavaScript
- Google Maps incorporado
- WhatsApp para atendimento
- Cloudflare Workers para hospedagem

O site não utiliza framework JavaScript nem depende de um processo de compilação. Os arquivos podem ser servidos diretamente por uma hospedagem de conteúdo estático.

## Organização dos arquivos

```text
imagic-repair/
├── assets/          # Logomarca e imagens dos produtos e serviços
├── css/
│   └── style.css    # Estilos, identidade visual e responsividade
├── js/
│   └── script.js    # Menu, vitrine e ações de contato
├── index.html       # Página principal
├── privacidade.html # Política de privacidade
├── robots.txt       # Orientações para mecanismos de busca
├── sitemap.xml      # Mapa do site
└── _headers         # Cabeçalhos HTTP da hospedagem
```

## Como executar localmente

1. Faça o download ou clone este repositório.
2. Abra a pasta do projeto no Visual Studio Code.
3. Inicie um servidor local, por exemplo, com a extensão Live Server.
4. Acesse o endereço local informado pela extensão.

Também é possível abrir o `index.html` diretamente no navegador para uma visualização simples. Para testar todos os recursos e caminhos como serão servidos em produção, prefira utilizar um servidor local.

## Atualização de conteúdo

Os produtos e serviços apresentados no site dependem das informações fornecidas pela loja. Antes de alterar preços, descrições, disponibilidade ou condições comerciais, confirme os dados com a equipe da Imagic Repair.

Para incluir ou editar um produto, atualize o card correspondente em `index.html` e adicione a imagem em `assets/`. Mantenha os caminhos das imagens e os textos alternativos (`alt`) atualizados.

Os links de atendimento utilizam o número comercial configurado no JavaScript e nos links da página. Se o contato da empresa mudar, revise os pontos correspondentes antes de publicar.

## Publicação

O site está hospedado no Cloudflare Workers. As alterações feitas neste repositório precisam ser publicadas no ambiente de hospedagem para aparecerem na versão acessada pelos clientes.

Após cada atualização, confira a página em computador e celular e teste os links de WhatsApp, Instagram, localização e assinatura.

## Medição de acessos

O JavaScript prepara o evento `whatsapp_click` em `window.dataLayer`, com informações do item ou botão selecionado. Para enviar esses eventos ao Google Analytics 4, Google Tag Manager ou Meta, é necessário configurar as respectivas tags e identificadores da conta da empresa.

O clique no botão representa uma intenção de contato; não confirma que a mensagem foi enviada, que o atendimento foi concluído ou que houve uma venda.

---

Projeto desenvolvido como trabalho freelancer para a Imagic Repair.
