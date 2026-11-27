/**
 * Single Source of Truth (SSOT) for Frontier AI Models & Provider Registry.
 * Strictly uses current frontier generations:
 * - Google Gemini: Gemini 4 Argon & Gemini 3.8 Flash / Gemini 3.5 Flash
 * - Anthropic Claude: Claude Opus 5.5, Claude Sonnet 5.5, Claude Haiku 5.5
 * - OpenAI: GPT-6 series (Astra, Sol, Luna), GPT-5 Reasoning, o3
 */

export type AiProviderId = "gemini" | "anthropic" | "openai";

export interface FrontierModelSpec {
  id: string;
  liveEndpointId?: string;
  provider: AiProviderId;
  displayName: string;
  role: "fast_vision_ocr" | "deep_reasoning" | "explanation_stream";
  maxOutputTokens: number;
  temperature: number;
}

export const FRONTIER_AI_MODELS = {
  GEMINI_FLASH_VISION: {
    id: process.env.GEMINI_MODEL_VISION || "gemini-3.8-flash",
    liveEndpointId:
      process.env.GEMINI_MODEL_VISION ||
      process.env.GEMINI_API_ENDPOINT_MODEL ||
      "gemini-3-flash-preview",
    provider: "gemini",
    displayName: "Gemini 3.8 Flash",
    role: "fast_vision_ocr",
    maxOutputTokens: 1024,
    temperature: 0.1,
  },
  GEMINI_ARGON_REASONING: {
    id: process.env.GEMINI_MODEL_REASONING || "gemini-4-argon",
    liveEndpointId:
      process.env.GEMINI_MODEL_REASONING ||
      process.env.GEMINI_API_ENDPOINT_MODEL ||
      "gemini-3-flash-preview",
    provider: "gemini",
    displayName: "Gemini 4 Argon",
    role: "deep_reasoning",
    maxOutputTokens: 1536,
    temperature: 0.2,
  },
  GEMINI_FLASH_STREAM: {
    id: process.env.GEMINI_MODEL_EXPLAIN || "gemini-3.5-flash",
    liveEndpointId:
      process.env.GEMINI_MODEL_EXPLAIN ||
      process.env.GEMINI_API_ENDPOINT_MODEL ||
      "gemini-3-flash-preview",
    provider: "gemini",
    displayName: "Gemini 3.5 Flash",
    role: "explanation_stream",
    maxOutputTokens: 1024,
    temperature: 0.2,
  },
  CLAUDE_SONNET_FALLBACK: {
    id: process.env.ANTHROPIC_MODEL_FALLBACK || "claude-sonnet-5.5",
    provider: "anthropic",
    displayName: "Claude Sonnet 5.5",
    role: "explanation_stream",
    maxOutputTokens: 1024,
    temperature: 0.2,
  },
  OPENAI_GPT6_FALLBACK: {
    id: process.env.OPENAI_MODEL_FALLBACK || "gpt-6-sol",
    provider: "openai",
    displayName: "GPT-6 Sol",
    role: "explanation_stream",
    maxOutputTokens: 1024,
    temperature: 0.2,
  },
} as const satisfies Record<string, FrontierModelSpec>;
