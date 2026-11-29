export interface WelcomeVisibilityInput {
  hasProfile: boolean;
  welcomeSeen: boolean;
}

export function shouldShowSurveyWelcome({
  hasProfile,
  welcomeSeen,
}: WelcomeVisibilityInput): boolean {
  return !hasProfile && !welcomeSeen;
}
