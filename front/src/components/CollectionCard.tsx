import { Link as RouterLink } from 'react-router';
import { useTranslation } from 'react-i18next';
import { Box, Flex, Heading, Image, Stack, Text } from '@chakra-ui/react';
import { LuChevronRight } from 'react-icons/lu';

const CoverStack = ({ covers }: { covers: string[] }) => (
  <Box position="relative" w="88px" h="64px" flexShrink={0}>
    {covers.length === 0 && <Box h="full" w="44px" rounded="sm" bg="ui.accentSoft" />}
    {covers.map((src, index) => (
      <Image
        key={src}
        src={src}
        alt=""
        position="absolute"
        left={`${index * 22}px`}
        zIndex={covers.length - index}
        w="44px"
        h="full"
        objectFit="cover"
        rounded="sm"
        shadow="md"
        borderWidth="1px"
        borderColor="ui.border"
        transform={`rotate(${(index - 1) * 4}deg)`}
      />
    ))}
  </Box>
);

interface CollectionCardProps {
  to: string;
  label: string;
  count: number;
  covers: string[];
}

const CollectionCard = ({ to, label, count, covers }: CollectionCardProps) => {
  const { t } = useTranslation('book');

  return (
    <Flex
      asChild
      align="center"
      gap={5}
      p={5}
      bg="ui.surface"
      color="ui.text"
      borderWidth="1px"
      borderColor="ui.border"
      rounded="2xl"
      shadow="xs"
      transition="all 0.2s"
      _hover={{ borderColor: 'ui.accent', shadow: 'md', transform: 'translateY(-2px)' }}
    >
      <RouterLink to={to}>
        <CoverStack covers={covers} />
        <Stack gap={0} flex={1} minW={0}>
          <Heading size="xl">{label}</Heading>
          <Text fontSize="sm" color="ui.muted">
            {t('library.collections.bookCount', { count })}
          </Text>
        </Stack>
        <LuChevronRight />
      </RouterLink>
    </Flex>
  );
};

export default CollectionCard;
