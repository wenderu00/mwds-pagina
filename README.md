# mwds-pagina

Template de página estática do hub. Cada página é um repositório próprio, feita com o [@mw/ui](https://mwds.marciowendell.com.br/) na versão fixa **v0.23.0** e publicada no GitHub Pages em `https://wenderu00.github.io/<repo>/`.

## Criar uma página nova

1. No GitHub, abra este repositório e clique em **Use this template > Create a new repository**. O nome do repo vira o endereço da página.
2. Em **Settings > Pages**, escolha **Source: GitHub Actions**.
3. Em **Settings > General > Topics**, adicione a topic `mwds-hub`. É ela que faz a página aparecer no hub.
4. Edite o `hub.json` com nome, descrição e status. Troque o status para `no-ar` quando quiser que a página apareça no hub.
5. Faça push na `main`. O workflow `Publicar no GitHub Pages` roda lint, tipos e build e publica.

## Desenvolver

```bash
npm install
npm run dev      # http://localhost:3000
npm run check    # lint estrito + tipos + build, igual ao CI
```

Localmente a página roda na raiz. No Pages, o workflow passa o `NEXT_PUBLIC_BASE_PATH` com `/<repo>`, então links internos devem usar `next/link` e arquivos de `/public` devem passar pelo `asset()` de `lib/site.ts`:

```tsx
import { asset } from "@/lib/site";

<img src={asset("foto.png")} alt="..." />
```

## O hub.json

```json
{
  "nome": "Catálogo de ônibus",
  "descricao": "Linhas de ônibus e micro-ônibus de Barra de Jangada.",
  "status": "no-ar",
  "tags": ["mobilidade", "jaboatão"]
}
```

| Campo | Uso |
|---|---|
| `nome` | Título no card do hub e `<title>` da página |
| `descricao` | Texto do card e meta description |
| `status` | `rascunho`, `no-ar` ou `arquivada`. Só `no-ar` aparece no hub |
| `tags` | Até 5, mostradas no card |

O formato está em `hub.schema.json`, então o editor completa e valida os campos.

## Regras do export estático

- Sem API routes, middleware, `cookies()` ou qualquer coisa que rode no servidor depois do build.
- Dado dinâmico vem de JSON versionado no repo (ex.: `data/linhas.json`) ou de uma API externa chamada no cliente.
- Rotas dinâmicas (`[slug]`) precisam de `generateStaticParams`.
- `next/image` funciona, mas sem otimização.

## @mw/ui

Os componentes ficam em `components/ui`, instalados pelo registry na versão fixa do `components.json`. Para adicionar um bloco ou componente de movimento:

```bash
npx shadcn@latest add @marcio/reveal
```

O modo estrito está ligado: `npm run lint` barra cores e tokens fora do DS. O workflow `mw-versao.yml` abre uma issue quando sair versão nova do @mw/ui.

Ao reinstalar o `@marcio/marcio-tokens` (ex.: para subir de versão), confira o `app/layout.tsx` depois: o CLI acrescenta as fontes de novo e pode duplicar as declarações que já existem.

## Aparecer no hub mais rápido

O hub se atualiza sozinho uma vez por dia. Para ver a página lá na hora, rode o workflow do repo `hub` na aba Actions.

## Domínio próprio

- **Caminho** (`seudominio.com.br/<repo>`): configure o domínio só no repo do portfólio. Nada muda aqui.
- **Subdomínio** (`<repo>.seudominio.com.br`): configure o domínio em Settings > Pages deste repo. O `configure-pages` passa a devolver base path vazio e o build se ajusta sozinho.
