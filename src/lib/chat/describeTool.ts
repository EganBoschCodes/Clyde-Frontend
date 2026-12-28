export interface ToolDescription {
  // Past-tense action shown on the step ("Ran", "Edited")
  verb: string;
  // What the action touched, with repo paths shortened
  target: string;
  // Groups steps for the "Ran 2 commands, edited 1 file" header
  category: string;
  groupVerb: string;
  noun: readonly [singular: string, plural: string];
  isCommand: boolean;
}

type ToolKind = Omit<ToolDescription, 'target' | 'isCommand'>;

const FILE: ToolKind['noun'] = ['file', 'files'];

const KINDS: Record<string, ToolKind> = {
  Bash: { verb: 'Ran', category: 'run', groupVerb: 'Ran', noun: ['command', 'commands'] },
  Read: { verb: 'Read', category: 'read', groupVerb: 'Read', noun: FILE },
  Edit: { verb: 'Edited', category: 'edit', groupVerb: 'Edited', noun: FILE },
  NotebookEdit: { verb: 'Edited', category: 'edit', groupVerb: 'Edited', noun: FILE },
  Write: { verb: 'Wrote', category: 'write', groupVerb: 'Wrote', noun: FILE },
  Glob: { verb: 'Searched for', category: 'search', groupVerb: 'Ran', noun: ['search', 'searches'] },
  Grep: { verb: 'Searched for', category: 'search', groupVerb: 'Ran', noun: ['search', 'searches'] },
  Skill: { verb: 'Loaded skill', category: 'skill', groupVerb: 'Loaded', noun: ['skill', 'skills'] },
  TodoWrite: { verb: 'Updated todos', category: 'todo', groupVerb: 'Updated', noun: ['todo list', 'todo lists'] },
  Task: { verb: 'Ran agent', category: 'agent', groupVerb: 'Ran', noun: ['agent', 'agents'] },
  Agent: { verb: 'Ran agent', category: 'agent', groupVerb: 'Ran', noun: ['agent', 'agents'] },
};

// The runner works from the Smart-Home checkout; paths inside it read better relative
const REPO_ROOT = /\/home\/[^/\s]+\/Smart-Home\//g;
const MCP_PREFIX = 'mcp__';

export function shortenPaths(text: string): string {
  return text.replace(REPO_ROOT, '');
}

function toolLabel(tool: string): string {
  if (!tool) return 'tool';
  if (!tool.startsWith(MCP_PREFIX)) return tool;
  return tool.slice(MCP_PREFIX.length).split('__').join(' ').replace(/_/g, ' ');
}

export function describeTool(tool: string, summary: string): ToolDescription {
  const target = shortenPaths(summary);
  const kind = KINDS[tool];
  if (kind) return { ...kind, target, isCommand: tool === 'Bash' };

  return {
    verb: `Used ${toolLabel(tool)}`,
    category: 'other',
    groupVerb: 'Used',
    noun: ['tool', 'tools'],
    target,
    isCommand: false,
  };
}
