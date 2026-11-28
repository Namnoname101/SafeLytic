const EXCLUDED_PATH_PREFIXES = ["/onboarding", "/admin"] as const;

export interface WelcomeVisibilityInput {
  seen: boolean;
  hasProfile: boolean;
  pathname: string;
}

function isExcludedPath(pathname: string): boolean {
  return EXCLUDED_PATH_PREFIXES.some(
    (prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`),
  );
}

export function shouldAutoOpenWelcome({
  seen,
  hasProfile,
  pathname,
}: WelcomeVisibilityInput): boolean {
  return !seen && !hasProfile && !isExcludedPath(pathname);
}
