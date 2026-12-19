import { Link as RouterLink } from 'react-router';
import { useTranslation } from 'react-i18next';
import { Badge, Flex, Heading } from '@chakra-ui/react';
import { LuChevronLeft } from 'react-icons/lu';

interface CollectionHeaderProps {
  title: string;
  count: number;
}

const CollectionHeader = ({ title, count }: CollectionHeaderProps) => {
  const { t } = useTranslation('book');

  return (
    <Flex
      align="center"
      gap={4}
      h={{ base: '72px', md: '88px' }}
      px={{ base: 3, md: 8 }}
      bg="ui.band"
      borderBottomWidth="1px"
      borderColor="ui.border"
    >
      <Flex
        asChild
        aria-label={t('library.collections.back')}
        align="center"
        justify="center"
        flexShrink={0}
        boxSize={{ base: 10, md: 12 }}
        rounded="full"
        borderWidth="1px"
        borderColor="ui.border"
        bg="ui.surface"
        color="ui.text"
        transition="border-color 0.2s"
        _hover={{ borderColor: 'ui.accent' }}
      >
        <RouterLink to="/library/collections">
          <LuChevronLeft />
        </RouterLink>
      </Flex>

      <Heading size={{ base: 'xl', md: '3xl' }} lineClamp={1} minW={0}>
        {title}
      </Heading>

      <Badge
        flexShrink={0}
        bg="ui.surface"
        color="ui.accentText"
        rounded="full"
        px={2}
        fontSize="xs"
      >
        {t('library.collections.bookCount', { count })}
      </Badge>
    </Flex>
  );
};

export default CollectionHeader;
