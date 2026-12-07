import { STARTER_DESTINATION_CATALOGUE } from "@/data/destinations/catalogue";
import { validateCatalogueProvenance } from "@/lib/destinations/quality";
import type {
  DestinationRecord,
  SourceReference,
  VerifiedDestinationCatalogue,
} from "@/lib/destinations/types";

export function getVerifiedDestinationCatalogue(
  customCatalogue?: VerifiedDestinationCatalogue
): VerifiedDestinationCatalogue {
  return customCatalogue ?? STARTER_DESTINATION_CATALOGUE;
}

export function getAllVerifiedDestinations(
  customCatalogue?: VerifiedDestinationCatalogue
): readonly DestinationRecord[] {
  return getVerifiedDestinationCatalogue(customCatalogue).destinations;
}

export function getDestinationBySlug(
  slug: string,
  customCatalogue?: VerifiedDestinationCatalogue
): DestinationRecord | undefined {
  return getVerifiedDestinationCatalogue(customCatalogue).destinations.find(
    (item) => item.identity.slug === slug
  );
}

export function getDestinationSources(
  record: DestinationRecord,
  customCatalogue?: VerifiedDestinationCatalogue
): SourceReference[] {
  const sourceMap = getVerifiedDestinationCatalogue(customCatalogue).sources;
  const resolved: SourceReference[] = [];
  for (const id of record.sourceIds) {
    const ref = sourceMap[id];
    if (ref) resolved.push(ref);
  }
  return resolved;
}

export { validateCatalogueProvenance };
