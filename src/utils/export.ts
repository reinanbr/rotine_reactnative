import * as Print from 'expo-print';
import * as Sharing from 'expo-sharing';
import { WeekStats } from '@types/task';

export async function exportWeekStats(stats: WeekStats) {
  const html = `<!DOCTYPE html><html><body style="font-family:Arial;padding:16px;">
  <h1>Relatório Semanal</h1>
  <p>Total: ${stats.total} | Concluídas: ${stats.completed} | Pendentes: ${stats.pending} | Taxa: ${(stats.completionRate*100).toFixed(1)}%</p>
  <h2>Por Dia</h2>
  <ul>${stats.perDay.map(d=>`<li>Dia ${d.day}: ${d.completed}/${d.total}</li>`).join('')}</ul>
  <h2>Por Categoria</h2>
  <ul>${stats.perCategory.map(c=>`<li>${c.category}: ${c.completed}/${c.total}</li>`).join('')}</ul>
  <small>Gerado em ${new Date().toLocaleString()}</small>
  </body></html>`;
  const { uri } = await Print.printToFileAsync({ html });
  if (await Sharing.isAvailableAsync()) {
    await Sharing.shareAsync(uri, { dialogTitle: 'Compartilhar Relatório Semanal' });
  }
  return uri;
}
