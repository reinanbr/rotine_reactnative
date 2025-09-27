import { useTaskStore } from '../src/store/taskStore';

describe('taskStore', () => {
  it('gera sugestões padrão quando sem tarefas', () => {
    const { generateSuggestions } = useTaskStore.getState();
    generateSuggestions();
    expect(useTaskStore.getState().suggestions.length).toBeGreaterThan(0);
  });
});
