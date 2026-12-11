# Umbundu — Arquitectura

Dicionário vivo de umbundu. A app funciona sem servidor: o dicionário vem dentro dela e tudo o que a pessoa faz fica no telefone.

## 1. Stack

A mesma base de `clique-aqui/azulinho/driver`:

Expo SDK 58 / React Native 0.88 / React 19.2, `expo-router` com rotas tipadas, NativeWind v4, TanStack Query v5, Zustand v5 (AsyncStorage), Axios, Zod v4, React Hook Form, Hugeicons, Geist, expo-speech, expo-audio, expo-file-system, EAS Build, React Compiler.

Ficaram de fora peças só do motorista: mapas, localização, câmara, documentos, Socket.IO e QR. Entram se o dicionário precisar delas.

O patch em `patches/expo-dev-launcher@58.0.21.patch` é o mesmo do driver (contexto React antigo no Android e compilação do dev launcher no Xcode 27).

## 2. Pastas

O repositório é `thekitumba/umbundu`. Esta app vive em `mobile/`. O cliente HTTP fica em `mobile/src/api`; o servidor do dicionário, quando existir, fica na pasta `api/` da raiz.

```
mobile/
├── app.json, eas.json, babel/metro/tailwind/postcss, global.css
├── docs/ARCHITECTURE.md
└── src/
    ├── app/                         # Rotas
    ├── components/
    │   ├── mascot/                  # Mbeu, a tartaruga, e o balão de fala
    │   ├── lesson/                  # Player das lições, exercícios, conversa, ecrã final
    │   ├── words/, ui/, icon/
    ├── data/                        # Dicionário, percurso, conversas, tesouros, medalhas
    ├── engine/                      # Regras puras: exercícios, memória, fogueira, missões, ortografia, partilha
    ├── stores/                      # Zustand + AsyncStorage: progresso, ajustes, palavras juntadas, aparência
    ├── lib/                         # Voz, pronúncia, gravações, haptics, logger
    ├── hooks/
    ├── theme/                       # colors.js é a fonte das cores (repetida em global.css), dark mode, movimento
    └── api/, queries/, config/      # Cliente HTTP do scaffold, por usar enquanto não houver servidor
```

## 3. Camadas

O ESLint (`eslint.config.js`) impede que isto se desfaça:

```
Ecrã (src/app) → Componentes (src/components) → Hooks (src/queries) → Serviços (src/api/services) → api
```

Hoje só as três primeiras camadas estão em uso. Ecrãs não importam `axios`, `@/api/lib/api` nem serviços. A camada de API não importa UI, rotas, queries nem hooks.

## 4. Rotas

| Rota                 | Para quê                                                         |
| -------------------- | ---------------------------------------------------------------- |
| `onboarding`         | Quem aprende (criança ou adulto) e a meta diária                 |
| `(tabs)/index`       | Início: anel do dia, missões, palavra do dia, fogueira da semana |
| `(tabs)/dicionario`  | Procurar, filtrar, partilhar e receber palavras                  |
| `(tabs)/aprender`    | O percurso de unidades e lições                                  |
| `(tabs)/eu`          | Nível, números, medalhas                                         |
| `licao/[id]`         | Uma lição, ou `revisao` com as palavras do dia                   |
| `ditado`             | Ouvir e escrever                                                 |
| `conversa`           | Conversas com o Mbeu, com gravação da própria voz                |
| `palavra/[id]`       | A palavra, a voz dela, o plural, frases                          |
| `contribuir`         | Juntar uma palavra                                               |
| `tesouros`           | Provérbios e trajes em troca de sementes                         |
| `ajustes`, `sobre`   | Ajustes; fontes e limites                                        |

## 5. Regras do jogo

- **Sementes**: 5 por terminar e 2 por cada resposta certa à primeira. Fazem o nível e compram tesouros.
- **Fogueira**: dias seguidos. Cada falta gasta uma lenha (começa com 2, ganha-se 1 a cada 4 dias, até 3).
- **Sem castigo nem rankings**: o que se erra volta no fim da lição. A investigação sobre rankings não é favorável.
- **Memória** (`engine/memory.ts`): cada palavra volta ao fim de 1, 3, 7, 14, 30 e 60 dias.
- **Ortografia** (`engine/spelling.ts`): «ombwa» vale por «ombua», e um til a menos conta como certo com aviso.

## 6. Voz

Não existe voz sintética de umbundu. `lib/pronounce.ts` escreve a palavra de forma a que a voz mais próxima do telefone
a diga bem (suaíli, italiano, espanhol, português, por esta ordem). Uma gravação feita na página da palavra substitui-a.

## 7. Dados da língua

Cada palavra traz a fonte. Não se inventa umbundu: o que não se confirmou leva `?` na tabela e não entra nas lições.
