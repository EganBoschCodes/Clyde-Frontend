import type { ToolStep } from './buildThreadItems';
import { describeTool } from './describeTool';

interface Tally {
  verb: string;
  noun: readonly [string, string];
  count: number;
}

// "Ran 3 commands, read 2 files, edited 1 file", in order of first appearance
export function summarizeToolSteps(steps: readonly ToolStep[]): string {
  const tallies = new Map<string, Tally>();
  for (const step of steps) {
    const { category, groupVerb, noun } = describeTool(step.use?.tool ?? '', step.use?.summary ?? '');
    const tally = tallies.get(category);
    tallies.set(category, { verb: groupVerb, noun, count: (tally?.count ?? 0) + 1 });
  }

  const phrases = [...tallies.values()].map(({ verb, noun, count }, index) => {
    const lead = index === 0 ? verb : verb.toLowerCase();
    return `${lead} ${count} ${count === 1 ? noun[0] : noun[1]}`;
  });
  return phrases.join(', ');
}
