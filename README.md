# NIVY Tecnologia — site institucional

Site estático (HTML + CSS + JS puro, sem build). Pode ser publicado em qualquer hospedagem estática.

```
index.html      estrutura e textos
styles.css      visual (tokens de cor no topo, em :root)
main.js         carrossel de exemplos do hero (lista EXEMPLOS), luz do hero e formulário → WhatsApp
favicon.svg     ícone
dev-server.mjs  servidor local (só para desenvolvimento)
```

## Antes de publicar

Os contatos (WhatsApp e e-mail) ficam no objeto `CONFIG`, no topo de `main.js`, embaralhados para não aparecerem em texto puro. O comentário logo acima de `CONFIG` mostra como gerar um valor novo.

## Rodar localmente

```
node dev-server.mjs
```

Abre em http://localhost:4321

## Colocar no ar

**Vercel (recomendado)**
1. Suba esta pasta para um repositório no GitHub.
2. Em vercel.com → Add New → Project → importe o repositório.
3. Framework preset: **Other**. Sem build command. Deploy.
4. Em Settings → Domains, adicione `nivy.com.br` e aponte o DNS no Registro.br conforme a Vercel indicar.

**Netlify (sem GitHub)**
Acesse app.netlify.com/drop e arraste a pasta do projeto. Depois configure o domínio em Domain settings.

## Próximos passos sugeridos

- Registrar o domínio `nivy.com.br` no Registro.br (no CNPJ da empresa).
- Criar o e-mail `contato@` (Google Workspace ou Zoho Mail).
- Gerar uma imagem de compartilhamento `og-image.png` (1200×630) e adicionar `<meta property="og:image">` no `index.html`.
- Adicionar uma seção de portfólio quando os primeiros projetos forem entregues.
