import { useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { SimpleGrid } from '@chakra-ui/react';

import CollectionCard from './CollectionCard';
import { useLibrary } from '../context/LibraryContext';
import { LIBRARY_COLLECTIONS } from '../constants/library';
import { slugify } from '../utils/stringUtils';

const LibraryCollections = () => {
  const { t } = useTranslation('book');
  const { getCollection, fetchFirstPage } = useLibrary();

  useEffect(() => {
    LIBRARY_COLLECTIONS.forEach((key) => fetchFirstPage(key, key));
  }, []);

  return (
    <SimpleGrid columns={{ base: 1, md: 2 }} gap={4}>
      {LIBRARY_COLLECTIONS.map((key) => {
        const { total, items } = getCollection(key);
        const label = t(`library.collections.${key}`);

        return (
          <CollectionCard
            key={key}
            to={`/library/collections/${slugify(label)}`}
            label={label}
            count={total}
            covers={items.slice(0, 3).flatMap(({ book }) => book.imageLinks?.thumbnail ?? [])}
          />
        );
      })}
    </SimpleGrid>
  );
};

export default LibraryCollections;
