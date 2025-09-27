# Rotine – Organizador de Rotina Semanal

Aplicativo híbrido (Frontend React Native + Módulo nativo Android em Kotlin) para organizar tarefas semanais, visualizar estatísticas e receber lembretes.

## Visão Geral da Arquitetura

- Camada UI: React Native + TypeScript (Expo) em `src/`
- Estado: Zustand (`src/store`)
- Módulo nativo: Room + Kotlin em `android/app/src/main/java/com/rotine/organizer/tasks`
- Bridge: NativeModule `TaskManager` expõe CRUD + estatísticas para JS
- Gráficos: `victory-native` + `react-native-svg`
- Theming: `react-native-paper` (Material Design, claro/escuro)
- Notificações: planejado via `expo-notifications` + (futuro) agendamento nativo WorkManager

## Requisitos Atendidos

| Requisito | Status |
|-----------|--------|
| Cadastro/visualização tarefas | Parcial (add + list + toggle) |
| Marcar concluída/pendente | OK |
| Dashboard estatísticas | Básico (pizza + barras) |
| Visualização por dia e categorias | Dia OK (categorias nos stats) |
| Notificações/lembretes | Esqueleto (agendamento TODO) |
| Sugestões inteligentes | Básico (heurísticas simples) |
| Material Design | `react-native-paper` |
| Cores por estado | Sim (tema) |
| Animações suaves | Gráficos animados; pode-se adicionar Reanimated nos toques |
| Estrutura modular | Sim |
| TypeScript forte | Sim |
| Armazenamento local (Room) | Sim |
| Testes básicos | 1 teste Jest + infra Kotlin (JUnit) |
| Documentação | Este README + comentários |
| Tema claro/escuro | Sim |
| Feedback atrasadas | Borda vermelha + label |
| Exportar estatísticas (PDF) | TODO (usar `expo-print`) |

## Estrutura de Pastas (principal)

```
src/
  components/
  navigation/
  screens/
  store/
  theme/
  types/
  utils/
android/
  app/src/main/java/com/rotine/organizer/tasks
```

## Passo a Passo – Setup

1. Instale dependências JS:
   ```bash
   npm install
   # ou yarn
   ```
2. (Primeira vez com módulo nativo) Gere projeto nativo (bare) via prebuild:
   ```bash
   npx expo prebuild --platform android
   ```
   Isso criará/atualizará a pasta `android/`. Como já incluímos um esqueleto, valide merges.
3. Rode o app:
   ```bash
   npm run android
   ```
4. Executar testes:
   ```bash
   npm test
   ```
5. Abrir Android Studio (opcional) para inspecionar módulo Room:
   - Abra pasta `android`
   - Sincronize Gradle

## Exportar Estatísticas em PDF (Planejado)

Implementar função em `src/utils/export.ts` usando `expo-print`:
```ts
import * as Print from 'expo-print';
export async function exportWeek(statsHtml: string) {
  const { uri } = await Print.printToFileAsync({ html: statsHtml });
  // compartilhar ou salvar
}
```

## Sugestões Inteligentes

Heurística atual: atrasos, excesso prioridade alta, sobrecarga categoria. Futuro: aprendizado baseado em histórico (ex: TensorFlow Lite no módulo nativo) e sugestão de redistribuição.

## Otimizações Futuras

- Implementar agendamento real com WorkManager e NotificationChannel.
- Suporte offline-first com sincronização remota (ex: Supabase) opcional.
- Animações Reanimated para transições de lista.
- Drag & drop para reorder diário.
- Filtro avançado por categoria e prioridade.
- Exportar como imagem usando `react-native-view-shot`.
- Cache de estatísticas incremental no módulo nativo.

## Boas Práticas Adotadas

- Separação de preocupações (store, UI, dados nativos)
- Tipagem forte (TS + modelos Kotlin)
- Fallback JS quando bridge indisponível (web/dev)
- Estatísticas no nativo para ganho de performance (JSON compacto)

## Como a Bridge Funciona

`TaskManagerModule` expõe métodos via `@ReactMethod` retornando `Promise`. Do lado JS, `NativeModules.TaskManager` é acessado no store. Caso não exista (web), usa-se implementação mock.

## Testes Kotlin (Adicionar)

Criar `android/app/src/test/...` e testar DAO usando `Room.inMemoryDatabaseBuilder`.

## Licença

Uso interno / personal.
