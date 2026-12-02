import { useEffect } from 'react';
import { useParams } from 'react-router';
import { useTranslation } from 'react-i18next';
import { useLibrary } from '../context/LibraryContext';
import { useInfiniteScroll } from '../hooks/useInfiniteScroll';

import { Box, Text } from '@chakra-ui/react';
import BookCardList from './BookCardList';
import { slugify } from '../utils/stringUtils';
import type { Status } from '@/types/book';

const getStatusFromSlug = (slug: string, t: any): Status | undefined => {
  const map: Record<string, Status> = {
    [slugify(t('library.collections.read'))]: 'read',
    [slugify(t('library.collections.wishlist'))]: 'wishlist',
  };

  return Object.entries(map).find(([key]) => key === slug)?.[1];
};

const LibraryCollectionDetails = () => {
  const { t, i18n } = useTranslation('book');
  const { collection: slug } = useParams<{ collection: string }>();
  const { getCollection, fetchNextPage } = useLibrary();

  const status = slug ? getStatusFromSlug(slug, t) : undefined;
  const collectionKey = status;
  const collectionBooks = collectionKey ? getCollection(collectionKey) : null;

  useEffect(() => {
    if (!collectionBooks || !collectionKey || !status) return;

    if (collectionBooks.items.length === 0 && collectionBooks.hasNext && !collectionBooks.loading) {
      fetchNextPage(collectionKey, status);
    }
  }, [collectionKey, status, i18n.language]);

  const sentinelRef = useInfiniteScroll({
    onLoadMore: () => {
      if (!collectionKey || !status) return;
      fetchNextPage(collectionKey, status);
    },
    hasNext: collectionBooks?.hasNext ?? false,
    loading: collectionBooks?.loading ?? false,
  });

  if (!collectionBooks) {
    return <p>{t('library.emptyCollection')}</p>;
  }

  const isEmpty = collectionBooks.items.length === 0;
  const isInitialLoading = isEmpty && collectionBooks.loading;

  const books = collectionBooks.items.map((item) => item.book);

  if (isInitialLoading) {
    return <BookCardList books={[]} isLoading />;
  }

  if (isEmpty) {
    return (
      <Box>
        <Text>{t('library.emptyCollection')}</Text>
      </Box>
    );
  }

  return (
    <Box w="100%">
      <BookCardList books={books} isLoading={false} />
      <div ref={sentinelRef} />
    </Box>
  );
};

export default LibraryCollectionDetails;
