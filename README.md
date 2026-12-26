# Spinning PNG

Site estático para GitHub Pages: cada URL no formato `/nome.png` exibe
`images/nome.png` girando continuamente.

## Como adicionar imagens

Coloque seus arquivos PNG dentro de `images/`, por exemplo:

- `images/gato.png`
- `images/logo.png`

Depois acesse:

- `https://SEU-USUARIO.github.io/SEU-REPOSITORIO/gato.png`
- `https://SEU-USUARIO.github.io/SEU-REPOSITORIO/logo.png`

## Publicar no GitHub Pages

1. Envie todos os arquivos e a pasta `images/` para um repositório.
2. Abra **Settings → Pages**.
3. Em **Build and deployment**, escolha **Deploy from a branch**.
4. Selecione a branch `main` e a pasta `/ (root)`.
5. Salve e aguarde a publicação.

## Observação sobre URLs

No GitHub Pages, o `404.html` redireciona o caminho solicitado para o app.
O script então procura o PNG correspondente em `images/`.
Se publicar em um domínio próprio na raiz, as URLs ficam exatamente como
`seudominio.com/gato.png`.
