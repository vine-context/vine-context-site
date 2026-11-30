// The Vine Context mark with its name and byline, as every surface shows it.
import { HStack } from "@squonkstack/ui/hstack";
import { Text } from "@squonkstack/ui/text";
import { VStack } from "@squonkstack/ui/vstack";
import { LOGO_PATH, LOGO_VIEWBOX } from "../logo";

export function Brand({ size = 30 }: { size?: number }) {
  return (
    <HStack gap="xs" align="center">
      <svg viewBox={LOGO_VIEWBOX} aria-hidden="true" className="brand-mark" style={{ height: size }}>
        <path fillRule="evenodd" d={LOGO_PATH} />
      </svg>
      <VStack gap="none">
        <Text as="span" weight="bold" className="brand-name">
          Vine Context
        </Text>
        <Text as="span" tone="muted" className="brand-byline">
          P2P synced
        </Text>
      </VStack>
    </HStack>
  );
}
