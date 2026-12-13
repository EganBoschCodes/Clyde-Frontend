export type ChatSessionStatus = 'running' | 'done' | 'error' | 'cancelled' | 'interrupted';

export interface ChatSession {
  id: string;
  title: string;
  status: ChatSessionStatus;
  created_at: string | number;
  updated_at: string | number;
}

export interface ChatHealth {
  ok: boolean;
  logged_in: boolean;
  busy: boolean;
  /** Why logged_in is false */
  reason?: string;
  /** Present from 5 days before the Claude login expires */
  warning?: string;
  /** ISO timestamp of the Claude login expiry */
  login_expires_at?: string;
}

interface ChatEventBase {
  seq: number;
  ts: string | number | null;
}

export interface UserMessageEvent extends ChatEventBase {
  type: 'user_message';
  text: string;
}

export interface AuthEvent extends ChatEventBase {
  type: 'auth';
  api_key_source: string;
  ok: boolean;
}

export interface AssistantTextEvent extends ChatEventBase {
  type: 'assistant_text';
  text: string;
}

export interface ToolUseEvent extends ChatEventBase {
  type: 'tool_use';
  tool: string;
  summary: string;
}

export interface ToolResultEvent extends ChatEventBase {
  type: 'tool_result';
  ok: boolean;
  summary: string;
}

export interface StatusEvent extends ChatEventBase {
  type: 'status';
  state: string;
}

export interface ResultEvent extends ChatEventBase {
  type: 'result';
  is_error: boolean;
  duration_ms: number | null;
  num_turns: number | null;
}

export interface ErrorEvent extends ChatEventBase {
  type: 'error';
  message: string;
}

export type ChatEvent =
  | UserMessageEvent
  | AuthEvent
  | AssistantTextEvent
  | ToolUseEvent
  | ToolResultEvent
  | StatusEvent
  | ResultEvent
  | ErrorEvent;

export type ChatConnection = 'connecting' | 'open' | 'reconnecting';
