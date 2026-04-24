import flags from "./feature-flags.json";

type FeatureFlags = typeof flags.flags;
type FlagName = keyof FeatureFlags;

function isEnabled(flag: FlagName): boolean {
  return flags.flags[flag];
}

function getEnabledFlags(): FlagName[] {
  return (Object.keys(flags.flags) as FlagName[]).filter(isEnabled);
}

function getDisabledFlags(): FlagName[] {
  return (Object.keys(flags.flags) as FlagName[]).filter((f) => !isEnabled(f));
}

// Example usage
console.log("Dark mode enabled:", isEnabled("darkMode"));
console.log("Maintenance mode:", isEnabled("maintenanceMode"));
console.log("Enabled flags:", getEnabledFlags());
console.log("Disabled flags:", getDisabledFlags());

export { isEnabled, getEnabledFlags, getDisabledFlags };
