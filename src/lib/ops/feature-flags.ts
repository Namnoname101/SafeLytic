export interface SafeLyticFeatureFlags {
  enableLiveGeminiVision: boolean;
  enableLiveGeminiExplanation: boolean;
  enableCloudSupabaseSync: boolean;
  enableAdminCuration: boolean;
}

export function getFeatureFlags(): SafeLyticFeatureFlags {
  const hasGeminiKey = Boolean(
    process.env.GEMINI_API_KEY && process.env.GEMINI_API_KEY.trim().length > 5,
  );
  const hasSupabaseEnv = Boolean(
    process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.DATABASE_URL,
  );

  return {
    enableLiveGeminiVision:
      hasGeminiKey && process.env.DISABLE_GEMINI_VISION !== "true",
    enableLiveGeminiExplanation:
      hasGeminiKey && process.env.DISABLE_GEMINI_EXPLANATION !== "true",
    enableCloudSupabaseSync: hasSupabaseEnv,
    enableAdminCuration: true,
  };
}
