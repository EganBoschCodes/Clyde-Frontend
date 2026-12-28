import type { ToolStep } from './buildThreadItems';

export type ToolState = 'running' | 'ok' | 'failed' | 'stopped';

// A step with no result is only still running while the chat is live; otherwise it was cut off
export function toolStepState(step: ToolStep, isLive: boolean): ToolState {
  if (step.result) return step.result.ok ? 'ok' : 'failed';
  return isLive ? 'running' : 'stopped';
}

// A group reads as failed if any step failed, then running, then stopped
export function toolGroupState(steps: readonly ToolStep[], isLive: boolean): ToolState {
  const states = steps.map(step => toolStepState(step, isLive));
  if (states.includes('failed')) return 'failed';
  if (states.includes('running')) return 'running';
  if (states.includes('stopped')) return 'stopped';
  return 'ok';
}
