import { useLocation, useNavigate } from 'react-router';
import { useTranslation } from 'react-i18next';
import { Badge, Box, Tabs } from '@chakra-ui/react';
import { GiBookshelf } from 'react-icons/gi';
import { BsCollectionFill } from 'react-icons/bs';

import { useLibrary } from '../context/LibraryContext';
import { LIBRARY_COLLECTIONS } from '../constants/library';

const ALL_BOOKS_PATH = '/library';
const COLLECTIONS_PATH = '/library/collections';

const LibraryTabs = () => {
  const { t } = useTranslation('book');
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const { getCollection } = useLibrary();

  const tabs = [
    {
      path: ALL_BOOKS_PATH,
      icon: GiBookshelf,
      label: t('library.allBooks'),
      count: getCollection('all').total,
    },
    {
      path: COLLECTIONS_PATH,
      icon: BsCollectionFill,
      label: t('library.collections.label'),
      count: LIBRARY_COLLECTIONS.length,
    },
  ];

  const activeTab = pathname.startsWith(COLLECTIONS_PATH) ? COLLECTIONS_PATH : ALL_BOOKS_PATH;

  return (
    <Tabs.Root value={activeTab} variant="plain" onValueChange={({ value }) => navigate(value)}>
      <Tabs.List w="full" bg="ui.raised" borderBottomWidth="1px" borderColor="ui.border">
        {tabs.map(({ path, icon: Icon, label, count }) => (
          <Tabs.Trigger
            key={path}
            value={path}
            flex={1}
            justifyContent="center"
            gap={2.5}
            h={{ base: 12, md: 14 }}
            mb="-1px"
            rounded="none"
            fontFamily="heading"
            fontSize={{ base: 'md', md: 'xl' }}
            fontWeight="semibold"
            whiteSpace="nowrap"
            color="ui.muted"
            borderTopWidth="3px"
            borderTopColor="transparent"
            transition="color 0.2s, background-color 0.2s, border-color 0.2s"
            _hover={{ color: 'ui.text' }}
            _selected={{ bg: 'ui.surface', color: 'ui.text', borderTopColor: 'ui.accent' }}
          >
            <Box hideBelow="md">
              <Icon />
            </Box>
            {label}
            <Badge bg="ui.accentSoft" color="ui.accentText" rounded="full" px={2} fontSize="xs">
              {count}
            </Badge>
          </Tabs.Trigger>
        ))}
      </Tabs.List>
    </Tabs.Root>
  );
};

export default LibraryTabs;
