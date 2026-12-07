import type {
  ClimateConstraint,
  CompanionOption,
  DestinationScopeConstraint,
  DurationOption,
  EnvironmentConstraint,
  ExperienceOption,
  MotivationOption,
  OptionMeta,
  QuestionDefinition,
  SurroundingsOption,
  TravelPaceOption,
} from "@/lib/discovery/types";

/**
 * Exact 10 discovery questions in finalised order and wording.
 * Do not rewrite, remove, reorder, or add questions.
 */
export const DISCOVERY_QUESTIONS: readonly QuestionDefinition[] = [
  {
    id: "starting-point",
    stepNumber: 1,
    title: "Starting point",
    heading: "Where will your journey begin?",
    description:
      "Enter your departure city and country so travel distance, connections, and feasibility make sense.",
    required: true,
  },
  {
    id: "travel-window",
    stepNumber: 2,
    title: "Travel window",
    heading: "When are you hoping to travel?",
    description:
      "Choose one or more preferred months, or select Flexible if your dates are open.",
    required: true,
  },
  {
    id: "available-time",
    stepNumber: 3,
    title: "Available time",
    heading: "How much time can you set aside for this trip?",
    description:
      "Total days available door-to-door helps balance travel distance against time on the ground.",
    required: true,
  },
  {
    id: "budget",
    stepNumber: 4,
    title: "Budget",
    heading: "What is your approximate total budget per person?",
    description:
      "Includes return travel from your origin, accommodation, food, local transportation, and activities and experiences. Shopping and personal purchases are excluded.",
    required: true,
  },
  {
    id: "travel-companions",
    stepNumber: 5,
    title: "Travel companions",
    heading: "Who will be joining you on this journey?",
    description:
      "Different companions shape comfort needs, logistics, and the overall atmosphere of a place.",
    required: true,
  },
  {
    id: "primary-motivation",
    stepNumber: 6,
    title: "Primary motivation",
    heading: "What do you most want from this journey?",
    description:
      "Pick the feeling or core purpose that matters most for this particular trip.",
    required: true,
  },
  {
    id: "preferred-surroundings",
    stepNumber: 7,
    title: "Preferred surroundings",
    heading: "Which kind of surroundings appeal to you most?",
    description: "Select up to two landscapes or settings you feel drawn to.",
    required: true,
  },
  {
    id: "desired-experiences",
    stepNumber: 8,
    title: "Desired experiences",
    heading: "Which experiences would make this trip truly memorable?",
    description:
      "Select up to three experiences you would love your days to revolve around.",
    required: true,
  },
  {
    id: "travel-rhythm",
    stepNumber: 9,
    title: "Travel rhythm",
    heading: "What pace feels right for your ideal holiday?",
    description:
      "This helps match destinations with the cadence of movement and stillness you enjoy.",
    required: true,
  },
  {
    id: "non-negotiables",
    stepNumber: 10,
    title: "Non-negotiables",
    heading: "Are there any conditions or preferences we absolutely must consider?",
    description:
      "Optional. Select any boundaries across scope, climate, or comfort, or leave this blank.",
    required: false,
  },
] as const;

export const DURATION_OPTIONS: readonly OptionMeta<DurationOption>[] = [
  { value: "2-3-days", label: "2–3 days" },
  { value: "4-6-days", label: "4–6 days" },
  { value: "7-10-days", label: "7–10 days" },
  { value: "11-14-days", label: "11–14 days" },
  { value: "15-plus-days", label: "15+ days" },
  { value: "flexible", label: "Flexible / not decided" },
] as const;

export const COMPANION_OPTIONS: readonly OptionMeta<CompanionOption>[] = [
  { value: "solo", label: "Solo" },
  { value: "partner", label: "Partner" },
  { value: "friends", label: "Friends" },
  { value: "family-with-children", label: "Family with children" },
  { value: "family-multi-gen", label: "Family / multiple generations" },
  { value: "organised-group", label: "Organised group" },
] as const;

export const MOTIVATION_OPTIONS: readonly OptionMeta<MotivationOption>[] = [
  { value: "unwind", label: "Unwind / relax / recharge" },
  { value: "culture", label: "Culture / history / heritage" },
  { value: "nature", label: "Nature / wildlife" },
  { value: "adventure", label: "Adventure / challenges" },
  { value: "food", label: "Food / local lifestyles" },
  { value: "art", label: "Art / architecture / city life" },
  { value: "romance", label: "Romance / meaningful time together" },
  { value: "everything", label: "A bit of everything" },
] as const;

export const SURROUNDINGS_OPTIONS: readonly OptionMeta<SurroundingsOption>[] = [
  { value: "mountains", label: "Mountains" },
  { value: "beaches", label: "Beaches / coastlines" },
  { value: "islands", label: "Islands" },
  { value: "forests-lakes", label: "Forests / lakes / countryside" },
  { value: "deserts", label: "Deserts / vast landscapes" },
  { value: "vibrant-cities", label: "Vibrant cities" },
  { value: "historic-towns", label: "Historic towns / villages" },
  { value: "remote-nature", label: "Remote natural environments" },
] as const;

export const EXPERIENCE_OPTIONS: readonly OptionMeta<ExperienceOption>[] = [
  { value: "architecture", label: "Architecture / historical landmarks" },
  { value: "local-food", label: "Authentic local food / cuisines" },
  { value: "hiking", label: "Hiking / trekking / outdoor adventures" },
  { value: "wildlife", label: "Wildlife / nature" },
  { value: "water-activities", label: "Swimming / surfing / water activities" },
  { value: "art-museums", label: "Art / museums / creative experiences" },
  { value: "wellness", label: "Wellness / spas / rejuvenation" },
  { value: "festivals-nightlife", label: "Festivals / nightlife / entertainment" },
  { value: "shopping-markets", label: "Shopping / local markets" },
  { value: "scenic-drives", label: "Scenic drives / memorable journeys" },
] as const;

export const TRAVEL_PACE_OPTIONS: readonly OptionMeta<TravelPaceOption>[] = [
  { value: "slow", label: "Slow / unhurried" },
  { value: "balanced", label: "Balanced" },
  { value: "fast-paced", label: "Fast-paced" },
  { value: "active", label: "Active / adventurous" },
  { value: "flexible", label: "Flexible" },
] as const;

export const DESTINATION_SCOPE_OPTIONS: readonly OptionMeta<
  Exclude<DestinationScopeConstraint, null>
>[] = [
  { value: "domestic-only", label: "Domestic only" },
  { value: "international-only", label: "International only" },
] as const;

export const CLIMATE_CONSTRAINT_OPTIONS: readonly OptionMeta<ClimateConstraint>[] =
  [
    { value: "warm-sunny", label: "Warm / sunny" },
    { value: "cool-mild", label: "Cool / mild" },
    { value: "cold-snowy", label: "Cold / snowy" },
    { value: "avoid-extreme-heat", label: "Avoid extreme heat / humidity" },
    { value: "avoid-heavy-rainfall", label: "Avoid heavy rainfall" },
    { value: "avoid-extreme-cold", label: "Avoid extreme cold" },
  ] as const;

export const ENVIRONMENT_CONSTRAINT_OPTIONS: readonly OptionMeta<EnvironmentConstraint>[] =
  [
    {
      value: "quieter-fewer-crowds",
      label: "Quieter destinations / fewer crowds",
    },
    {
      value: "avoid-heavy-crowds",
      label: "Avoid heavily crowded tourist destinations",
    },
    {
      value: "avoid-long-haul",
      label: "Avoid long-haul / multiple transfers",
    },
    {
      value: "avoid-steep-terrain",
      label: "Avoid steep terrain / strenuous walking / high-altitude",
    },
    {
      value: "step-free-low-walking",
      label: "Step-free or low-walking accessibility",
    },
    {
      value: "family-friendly-facilities",
      label: "Family-friendly facilities",
    },
    {
      value: "reliable-infrastructure",
      label: "Reliable infrastructure / well-connected destinations",
    },
  ] as const;
