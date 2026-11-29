export type Locale = "vi" | "en";

export const DEFAULT_LOCALE: Locale = "vi";

export type VerdictKey = "compatible" | "caution" | "avoid" | "unknown";

export interface Dictionary {
  common: {
    appName: string;
    tagline: string;
    loading: string;
    saving: string;
    saved: string;
    cancel: string;
    confirm: string;
    close: string;
    back: string;
    next: string;
    finish: string;
    retry: string;
    reset: string;
    search: string;
    filter: string;
    all: string;
    clear: string;
    edit: string;
    delete: string;
    save: string;
    viewDetail: string;
    demoModeBadge: string;
    phaseALocalBadge: string;
    leaveOn: string;
    rinseOff: string;
    required: string;
    optional: string;
    noData: string;
  };
  nav: {
    home: string;
    discover: string;
    scan: string;
    routine: string;
    profile: string;
    ingredients: string;
    onboarding: string;
    adminCuration: string;
    mainNavLabel: string;
    mobileNavLabel: string;
    skipToContent: string;
    themeToggleLight: string;
    themeToggleDark: string;
    themeLightLabel: string;
    themeDarkLabel: string;
    languageLabel: string;
    switchToEn: string;
    switchToVi: string;
    scanProduct: string;
    guideOpen: string;
    guideTitle: string;
  };
  disclaimer: {
    title: string;
    bannerShort: string;
    medicalFull: string;
    formulaCheckNote: string;
    patchTestNote: string;
  };
  onboarding: {
    title: string;
    subtitle: string;
    stepCounter: string;
    steps: {
      skinTypeTitle: string;
      concernsTitle: string;
      allergiesTitle: string;
      consentTitle: string;
    };
    skinTypes: {
      oily: string;
      dry: string;
      combination: string;
      normal: string;
    };
    sensitivityLevels: {
      low: string;
      medium: string;
      high: string;
    };
    experienceLevels: {
      beginner: string;
      intermediate: string;
      enthusiast: string;
    };
    concerns: {
      acne: string;
      hyperpigmentation: string;
      aging: string;
      dehydration: string;
      redness: string;
      pores: string;
      dullness: string;
      barrier_damage: string;
    };
    personaQuickTitle: string;
    personaQuickHint: string;
    personaConfirmOverwrite: string;
    allergyInputLabel: string;
    allergyPlaceholder: string;
    allergyCertaintyConfirmed: string;
    allergyCertaintySelf: string;
    addAllergy: string;
    removeAllergy: string;
    consentCheckboxLabel: string;
    consentRequiredError: string;
    submitComplete: string;
    validation: {
      skinTypeRequired: string;
      consentRequired: string;
    };
  };
  dashboard: {
    greeting: string;
    profileSummaryTitle: string;
    noProfileTitle: string;
    noProfileCta: string;
    primaryScanCta: string;
    routineTodayTitle: string;
    routineProgressLabel: string;
    recentScansTitle: string;
    emptyScans: string;
    staleAlertTitle: string;
    staleAlertDesc: string;
    reanalyzeCta: string;
    scanner: {
      cta: string;
      imageAlt: string;
      samplePrompt: string;
      methods: {
        photo: string;
        search: string;
        paste: string;
      };
    };
  };
  scanner: {
    eyebrow: string;
    title: string;
    subtitle: string;
    tabs: {
      photo: string;
      search: string;
      paste: string;
    };
    photoInstructions: string;
    photoCaptureCta: string;
    iosFallbackNote: string;
    photoPrivacyNote: string;
    photoKindsHint: string;
    captureGuides: {
      barcode: { alt: string; title: string; body: string };
      label: { alt: string; title: string; body: string };
    };
    qualityGateChecking: string;
    searchPlaceholder: string;
    barcodeLabel: string;
    pasteLabel: string;
    pastePlaceholder: string;
    extractCta: string;
    confirmationGateTitle: string;
    confirmationGateDesc: string;
    applicationTypeLabel: string;
    leaveOnDesc: string;
    rinseOffDesc: string;
    inciEditLabel: string;
    analyzeNowCta: string;
    barcodeSearching: string;
    barcodeObfHit: string;
    barcodeObfPartial: string;
    barcodeNotFound: string;
    contributeLabel: string;
    contributeHint: string;
    categoryLabel: string;
    howItWorksTitle: string;
    howItWorksSteps: { choose: string; check: string; result: string };
    inciExplainer: string;
    useWhen: { photo: string; search: string; paste: string };
    sampleCard: { title: string; body: string; cta: string };
    samplePresetsTitle: string;
    samplePresets: { serum: string; acneTreatment: string; blurryLabel: string };
    confirmationStepLabel: string;
    photoStatus: {
      preparing: string;
      readingLabel: string;
      readingText: string;
      readFromPhoto: string;
      recognized: string;
      barcodeFound: string;
      matchingName: string;
    };
    sourceLabels: {
      ocr_user: string;
      open_beauty_facts: string;
      manual_paste: string;
      bulk_import: string;
    };
    ingredientCountBadge: string;
    spellingFixed: string;
    sectionLabels: { active: string; inactive: string; may_contain: string };
    tabsLabel: string;
    tabsShort: { photo: string; search: string };
    searchLabel: string;
    barcodeLookupCta: string;
    barcodePlaceholder: string;
    pasteNameLabel: string;
    pasteNamePlaceholder: string;
    productNameLabel: string;
    brandLabel: string;
    brandPlaceholder: string;
    barcodeNote: string;
    analyzing: string;
    matchResultsTitle: string;
    photoErrors: { frontNotMatched: string; barcodeNotFound: string; unreadable: string };
  };
  spectrum: {
    title: string;
    count: string;
    ariaLabel: string;
    top: string;
    middle: string;
    tail: string;
    legend: { avoid: string; caution: string; supportive: string; notInLibrary: string };
  };
  analysis: {
    title: string;
    verdicts: {
      compatible: string;
      caution: string;
      avoid: string;
      unknown: string;
    };
    verdictSummaries: {
      compatible: string;
      caution: string;
      avoid: string;
      unknown: string;
    };
    confidenceLabel: string;
    confidenceLevels: { high: string; medium: string; low: string };
    confidenceDisclaimer: string;
    coverageLabel: string;
    coverageSublabel: string;
    explanationTitle: string;
    modeGemini: string;
    modeFallback: string;
    findingsTitle: string;
    findingsDescription: string;
    noFindingsNote: string;
    positionLabel: string;
    sourcesSummary: string;
    sourcesSummaryOne: string;
    lookupDetails: string;
    fullListTitle: string;
    notInLibrary: string;
    missingDataTitle: string;
    missingDataDesc: string;
    staleWarningTitle: string;
    staleWarningDesc: string;
    addToMorning: string;
    addToEvening: string;
    actions: {
      saveProduct: string;
      savedProduct: string;
      addToRoutine: string;
      reportIssue: string;
      reanalyze: string;
      compare: string;
    };
    statusMessages: {
      reanalyzed: string;
      productSaved: string;
      productUnsaved: string;
      addedToMorning: string;
      addedToEvening: string;
    };
    report: {
      title: string;
      issueTypeLabel: string;
      issueTypes: {
        wrong_inci: string;
        reformulated: string;
        wrong_verdict: string;
        other: string;
      };
      noteLabel: string;
      notePlaceholder: string;
      submit: string;
      sent: string;
    };
    positionBands: {
      top_5: string;
      mid: string;
      below_1_percent: string;
    };
    attenuatedRinseOffTag: string;
    reactionLog: {
      title: string;
      hint: string;
      statuses: {
        soothing: string;
        tingling: string;
        breakout: string;
        irritated: string;
      };
      day: string;
      noteLabel: string;
      notePlaceholder: string;
      save: string;
      saving: string;
      deleteLabel: string;
    };
  };
  ingredients: {
    libraryEyebrow: string;
    title: string;
    subtitle: string;
    searchPlaceholder: string;
    allGroups: string;
    watchlistAdd: string;
    watchlistAdded: string;
    irritationLabel: string;
    comedogenicLabel: string;
    benefitsTitle: string;
    risksTitle: string;
    evidenceTitle: string;
    sourcesTitle: string;
    personalContextTitle: string;
    notFoundTitle: string;
  };
  routine: {
    title: string;
    subtitle: string;
    periodMorning: string;
    periodEvening: string;
    addStepCta: string;
    emptyPeriod: string;
    catalogOption: string;
    customOption: string;
    customNameLabel: string;
    customInciLabel: string;
    frequencyLabel: string;
    frequencies: {
      daily: string;
      alternate_days: string;
      weekly_2_3: string;
      custom: string;
    };
    markDone: string;
    markedDone: string;
    conflictPanelTitle: string;
    conflictNone: string;
    smartSplitTitle: string;
    severityHigh: string;
    severityModerate: string;
    severityInfo: string;
    categories: {
      cleanser: string;
      toner: string;
      serum: string;
      treatment: string;
      moisturizer: string;
      sunscreen: string;
    };
  };
  discover: {
    title: string;
    subtitle: string;
    catalogBadge: string;
    searchPlaceholder: string;
    allCategories: string;
    previewCompatible: string;
    previewCaution: string;
    previewAvoid: string;
    previewUnknown: string;
    previewNoProfile: string;
    ingredientCountTag: string;
    bookmark: string;
    bookmarked: string;
    emptyTitle: string;
    resetFilters: string;
    formulaUpdatedLabel: string;
  };
  profile: {
    title: string;
    subtitle: string;
    editProfileCta: string;
    allergiesTitle: string;
    watchlistTitle: string;
    scanHistoryTitle: string;
    savedProductsTitle: string;
    preferencesTitle: string;
    themeLabel: string;
    languageLabel: string;
    personaTitle: string;
    emptyHistory: string;
    emptySaved: string;
  };
  admin: {
    title: string;
    subtitle: string;
    submissionsTab: string;
    bulkImportTab: string;
    feedbackTab: string;
    unknownTab: string;
    statusAll: string;
    statusPending: string;
    statusApproved: string;
    statusRejected: string;
    approveCta: string;
    publishCta: string;
    rejectCta: string;
    emptyQueue: string;
    unknownNameCol: string;
    unknownCountCol: string;
    unknownLastSeenCol: string;
  };
  errors: {
    genericTitle: string;
    genericDesc: string;
    notFoundTitle: string;
    notFoundDesc: string;
    offlineTitle: string;
    offlineDesc: string;
    goHome: string;
    tryAgain: string;
    rateLimited: string;
    invalidInci: string;
    imageTooSmall: string;
    imageTooLarge: string;
    imageInvalidMime: string;
    imageBlurry: string;
    validationSummaryTitle: string;
    storageUnavailable: string;
  };
  privacy: {
    sectionTitle: string;
    decreeTitle: string;
    decreeSummary: string;
    rightsList: {
      accessAndExport: string;
      withdrawAndDelete: string;
      localFirstNotice: string;
    };
    exportJsonCta: string;
    exportJsonDesc: string;
    hardDeleteCta: string;
    hardDeleteDesc: string;
    hardDeleteConfirmTitle: string;
    hardDeleteConfirmBody: string;
    hardDeleteConfirmButton: string;
    hardDeleteSuccess: string;
  };
  guide: {
    welcome: {
      skip: string;
      startSurvey: string;
      slideCounter: string;
      exploreAsGuest: string;
      slides: {
        intro: { title: string; body: string };
        survey: { title: string; body: string };
        scan: { title: string; body: string };
      };
    };
    checklist: {
      title: string;
      progress: string;
      hide: string;
      doneLabel: string;
      steps: {
        survey: { label: string; cta: string };
        scan: { label: string; cta: string };
        routine: { label: string; cta: string };
      };
    };
  };
}

type Prev = [never, 0, 1, 2, 3, 4];

export type DotNestedKeys<T, D extends number = 4> = [D] extends [never]
  ? never
  : T extends string
    ? ""
    : {
        [K in Extract<keyof T, string>]: T[K] extends string
          ? K
          : `${K}.${DotNestedKeys<T[K], Prev[D]>}`;
      }[Extract<keyof T, string>];

export type TranslationKey = DotNestedKeys<Dictionary>;
