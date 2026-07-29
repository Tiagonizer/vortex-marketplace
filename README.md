
# Vortex Marketplace — Desapego Universitário

Marketplace de economia circular voltado para a comunidade acadêmica da UNIFOR. A plataforma permite que estudantes cadastrem itens para doação ou venda (livros, calculadoras científicas, jalecos, componentes eletrônicos, entre outros), facilitando o acesso a materiais para quem está ingressando na universidade e incentivando o consumo consciente dentro do campus.

O projeto foi desenvolvido como uma aplicação full-stack composta por uma API RESTful (backend) e uma interface web responsiva instalável como PWA (frontend), como desafio técnico do processo seletivo de estágio do Laboratório Vortex (UNIFOR).

## Tecnologias utilizadas

**Backend**

- Node.js + Express
- lowdb (persistência de dados em arquivo JSON)
- CORS

**Frontend**

- React + Vite
- React Router DOM (navegação entre Landing Page e App Mobile)
- vite-plugin-pwa (geração de manifest e Service Worker)
- CSS puro (sem framework de UI)

## Como rodar o projeto localmente

### Pré-requisitos

- Node.js instalado (versão 18 ou superior recomendada)

### Backend

```bash
cd backend
npm install
npm run dev
```

O servidor sobe em `http://localhost:3000`.

### Frontend

Em um terminal separado:

```bash
cd frontend
npm install
npm run dev
```

A aplicação sobe em `http://localhost:5173`.

> **Observação:** o backend precisa estar rodando para que a Landing Page e o App Mobile consigam buscar e cadastrar itens.

### Testando o PWA

O Service Worker só é gerado no build de produção. Para testar a instalação do app:

```bash
cd frontend
npm run build
npm run preview
```

Acesse `http://localhost:4173`, abra o menu do navegador e selecione "Instalar app" (ou use o ícone de instalação na barra de endereço).

## Links em produção

- Frontend: https://vortex-marketplace-mauve.vercel.app
- Backend (API): https://vortex-marketplace.onrender.com

> **Nota:** o backend está hospedado no plano gratuito do Render, que "hiberna" após períodos de inatividade. A primeira requisição após um tempo sem uso pode levar de 30 a 50 segundos para responder enquanto o servidor "acorda".

## Decisões de arquitetura e limitações conhecidas

- **Identificação de usuário sem login:** para impedir que qualquer pessoa exclua anúncios de terceiros, cada item criado é vinculado a um identificador único gerado no navegador (`localStorage`), sem exigir cadastro ou senha. Isso resolve o problema de segurança básico dentro do prazo do desafio, mas tem uma limitação consciente: como não há autenticação real, o "dono" do item só é reconhecido no mesmo navegador/dispositivo onde ele foi criado. Uma evolução natural seria implementar autenticação real (ex: JWT), permitindo que o usuário gerencie seus anúncios a partir de qualquer aparelho.
- **Contato direto no anúncio:** como o escopo não previa um sistema de mensagens entre usuários, optamos por um campo de contato (WhatsApp, Instagram ou e-mail) exibido publicamente no card do item, permitindo que interessados falem diretamente com quem anunciou.
- **Persistência em arquivo (lowdb):** optamos por um banco de dados em arquivo JSON em vez de um banco relacional/não-relacional real, priorizando simplicidade e velocidade de desenvolvimento dentro do prazo — atende ao requisito mínimo do edital, que aceita persistência em arquivo.

## 🤖 Diário de Bordo da IA

Durante os 15 dias de desenvolvimento deste desafio, utilizei o **Claude (Anthropic)** como parceiro de desenvolvimento, principalmente no papel de par de programação (pair programming) — ele me guiou passo a passo na construção do backend e frontend, revisou meu código, me ajudou a debugar erros e questionou decisões de escopo e segurança ao longo do processo.

### Ferramentas utilizadas

- **Claude (Anthropic)** — principal ferramenta utilizada, do planejamento da arquitetura até o debug de erros específicos e revisão de decisões de produto.

### Estratégia de Engenharia de Prompts

Priorizei prompts que pedissem explicações simples e me guiassem passo a passo, em vez de simplesmente gerar o código pronto sem eu entender a lógica. Alguns exemplos reais que utilizei:

1. **Definindo a stack antes de começar:**

   > "Quero os mais simples e fáceis de entender e usar. Não quero algo muito complexo. Quero apenas bem feito e estruturado."
   >

   Esse prompt foi importante porque, em vez de a IA escolher a stack "mais robusta" ou "mais usada no mercado", ela adaptou a recomendação (Express + lowdb no lugar de um banco de dados relacional, por exemplo) ao meu nível de experiência e ao prazo do desafio.
2. **Pedindo ajuda para debugar um erro real:**
   Ao colar o erro `ReferenceError: app is not defined` diretamente do terminal, sem eu saber explicar a causa, recebi de volta não só a correção, mas a explicação da causa raiz: eu tinha colado as novas rotas do Express *antes* da linha que criava o `app`, quebrando a ordem de execução do arquivo.
3. **Questionando a segurança e o escopo do produto:**

   > "a pessoa está doando e está aparecendo no site, mas como vamos entrar em contato com a pessoa que está fazendo a venda/doação? [...] a parte de anunciar um item ser aberto para qualquer um anunciar não é um problema?"
   >

   Esse prompt não pedia código — pedia uma revisão crítica do próprio escopo do produto. A partir dele, identificamos uma falha de segurança real (qualquer pessoa podia excluir anúncios de terceiros) e implementamos uma solução de identificação por dispositivo, documentando conscientemente sua limitação (não substitui autenticação real) em vez de apresentá-la como uma solução completa.

### Reflexão crítica

Durante o desenvolvimento, um momento de confusão da IA aconteceu quando perguntei sobre o campo de URL de imagem no formulário, que eu tinha tentado testar e "não tinha dado em nada". A IA inicialmente não entendeu a que eu me referia (achou que era sobre o link "← Voltar" da navegação) e respondeu sobre o assunto errado. Precisei reformular a pergunta especificando que era sobre o campo "URL da imagem" do formulário de anúncio para que ela entendesse o problema real: o campo salvava o dado no backend, mas a interface ainda não estava configurada para *exibir* a imagem nos cartões — não era um bug, era uma funcionalidade que ainda não tínhamos implementado.

Esse episódio reforçou a importância de revisar cuidadosamente as respostas da IA e reformular perguntas quando a resposta não faz sentido com o que foi perguntado, em vez de aceitar a primeira explicação sem questionar.

### Link da conversa completa

[Conversa completa de desenvolvimento com a IA]

[claude.ai/share/be52dc00-1086-4a35-9669-6d51c97f1fc1](https://claude.ai/share/be52dc00-1086-4a35-9669-6d51c97f1fc1)

### Link do Vídeo

https://youtu.be/DgoDAz2_lkg
