# Umbundu

**A língua dos avós, na boca dos netos.**

Dicionário vivo e app para aprender umbundu a brincar. Para crianças, jovens e famílias. Funciona sem internet, não
pede conta e não guarda dados fora do telefone.

<p align="center">
  <img src="docs/prints/inicio.png" width="200" alt="Início">
  <img src="docs/prints/licao-escolha.png" width="200" alt="Lição">
  <img src="docs/prints/dicionario.png" width="200" alt="Dicionário">
  <img src="docs/prints/conversa.png" width="200" alt="Conversa">
</p>

## O que tem

| Parte           | O que faz                                                                                 |
| --------------- | ----------------------------------------------------------------------------------------- |
| Dicionário vivo | 351 palavras e frases com fonte, voz e emoji. A família junta palavras e grava a sua voz. |
| Lições          | 15 temas e 45 lições de 5 minutos: ouvir, escolher, juntar pares, escrever.               |
| Ditado          | Ouvir e escrever, com letras para tocar no modo criança.                                  |
| Conversa        | 6 diálogos com o Mbeu. Gravas a tua voz e comparas.                                       |
| Revisão         | As palavras voltam ao fim de 1, 3, 7, 14, 30 e 60 dias.                                   |
| Prémios         | Sementes, níveis com nomes em umbundu, fogueira de dias seguidos, missões, 12 medalhas.   |
| Tesouros        | As sementes abrem provérbios, histórias e roupa para o Mbeu.                              |
| Modo criança    | Imagens grandes, 3 opções, sem teclado. Ações sensíveis pedem um adulto.                  |

O guia completo, ecrã a ecrã, está em [docs/FUNCIONALIDADES.md](docs/FUNCIONALIDADES.md).

## Começar

```bash
cp .env.example .env
pnpm install          # na raiz do repositório
pnpm start            # ou, na raiz: pnpm mobile
```

Depois de mexer no `tailwind.config.js` ou no `global.css`, arranca o Metro com `pnpm start -c`.

| Script           | O que faz                                      |
| ---------------- | ---------------------------------------------- |
| `pnpm start`     | Arranca o Metro                                |
| `pnpm ios`       | Compila e corre no iOS                         |
| `pnpm android`   | Compila e corre no Android                     |
| `pnpm web`       | Corre no browser (útil para tirar prints)      |
| `pnpm check`     | Tipos e ESLint de uma vez                      |
| `pnpm typecheck` | Só os tipos                                    |
| `pnpm lint`      | Só o ESLint (`lint:fix` para corrigir)         |
| `pnpm format`    | Prettier                                       |
| `pnpm emojis`    | Volta a desenhar os emojis da app (ver abaixo) |
| `pnpm build:apk` | APK de pré-visualização com EAS                |

As pastas `ios/` e `android/` são geradas com `npx expo prebuild`. Depois de mudar o ícone, a imagem de abertura ou o
`app.json`, volta a gerá-las.

## Mexer no conteúdo

| Ficheiro                 | O que tem                                               |
| ------------------------ | ------------------------------------------------------- |
| `src/data/dictionary.ts` | O dicionário, uma linha por palavra                     |
| `src/data/course.ts`     | Os temas e as palavras de cada um; as lições saem daqui |
| `src/data/talks.ts`      | As conversas com o Mbeu                                 |
| `src/data/culture.ts`    | Níveis, provérbios, histórias e roupa do Mbeu           |
| `src/data/badges.ts`     | As medalhas                                             |
| `src/data/mbeu-says.ts`  | O que o Mbeu diz em cada momento                        |

Cada linha do dicionário segue a ordem `umbundu | português | emoji | plural | fonte | outras grafias | nota`. Um `?`
antes da fonte marca a palavra como «por confirmar» e deixa-a fora das lições. **Não se inventa umbundu**: o que não
tiver fonte fica de fora ou leva `?`.

Os emojis vão dentro da app como imagens (Twemoji), porque há telefones sem a fonte de emojis. Se usares um emoji novo
em `src/`, corre `pnpm emojis`.

## Mais

- [docs/FUNCIONALIDADES.md](docs/FUNCIONALIDADES.md): todas as funcionalidades, com prints
- [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md): stack, pastas, rotas, regras do jogo, voz e dados
