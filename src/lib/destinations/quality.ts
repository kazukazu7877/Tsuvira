import type {
  DataQuality,
  DestinationRecord,
  VerifiedDestinationCatalogue,
} from "@/lib/destinations/types";

export interface SourceValidationIssue {
  readonly destinationSlug: string;
  readonly field: string;
  readonly message: string;
}

export function isUsableQuality(quality: DataQuality): boolean {
  return quality === "verified" || quality === "indicative";
}

export function collectDestinationSourceIds(record: DestinationRecord): string[] {
  const ids = new Set<string>();
  const addAll = (list: readonly string[]) => {
    for (const id of list) {
      if (id.trim().length > 0) ids.add(id);
    }
  };

  addAll(record.sourceIds);
  addAll(record.identity.elevationMeters.sourceIds);
  addAll(record.character.sourceIds);
  addAll(record.character.crowdProfile.sourceIds);
  addAll(record.climate.sourceIds);
  for (const m of record.climate.monthly) {
    addAll(m.sourceIds);
  }
  addAll(record.cost.sourceIds);
  addAll(record.environment.stepFreeAccessibility.sourceIds);
  addAll(record.environment.steepTerrain.sourceIds);
  addAll(record.environment.familyFacilities.sourceIds);
  addAll(record.environment.infrastructureReliability.sourceIds);

  return [...ids];
}

/**
 * Validates that every destination in a verified catalogue declares concrete,
 * registered source metadata for its verified/indicative factual sections.
 * Missing or unregistered sources are flagged cleanly for integrity checks.
 */
export function validateCatalogueProvenance(
  catalogue: VerifiedDestinationCatalogue
): SourceValidationIssue[] {
  const issues: SourceValidationIssue[] = [];

  for (const dest of catalogue.destinations) {
    const slug = dest.identity.slug;
    const allIds = collectDestinationSourceIds(dest);

    if (dest.sourceIds.length === 0) {
      issues.push({
        destinationSlug: slug,
        field: "sourceIds",
        message: "Destination must reference at least one registered source.",
      });
    }

    for (const sid of allIds) {
      if (!catalogue.sources[sid]) {
        issues.push({
          destinationSlug: slug,
          field: "sources",
          message: `Unregistered source ID referenced: ${sid}`,
        });
      }
    }

    if (dest.climate.quality !== "unknown" && dest.climate.sourceIds.length === 0) {
      issues.push({
        destinationSlug: slug,
        field: "climate.sourceIds",
        message: "Sourced climate data requires provenance sourceIds.",
      });
    }

    if (dest.cost.quality !== "unknown" && dest.cost.sourceIds.length === 0) {
      issues.push({
        destinationSlug: slug,
        field: "cost.sourceIds",
        message: "Sourced cost data requires provenance sourceIds.",
      });
    }

    if (
      dest.environment.stepFreeAccessibility.quality !== "unknown" &&
      dest.environment.stepFreeAccessibility.sourceIds.length === 0
    ) {
      issues.push({
        destinationSlug: slug,
        field: "environment.stepFreeAccessibility.sourceIds",
        message: "Verified/indicative accessibility claim requires provenance sourceIds.",
      });
    }
  }

  return issues;
}
