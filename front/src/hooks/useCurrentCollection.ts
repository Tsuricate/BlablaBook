import { useMatch } from 'react-router';
import { useTranslation } from 'react-i18next';

import { useLibrary } from '../context/LibraryContext';
import { LIBRARY_COLLECTIONS } from '../constants/library';
import { slugify } from '../utils/stringUtils';

export const useCurrentCollection = () => {
  const { t } = useTranslation('book');
  const { getCollection } = useLibrary();
  const match = useMatch('/library/collections/:slug');

  const key = LIBRARY_COLLECTIONS.find(
    (collectionKey) => slugify(t(`library.collections.${collectionKey}`)) === match?.params.slug
  );
  if (!key) return null;

  return { label: t(`library.collections.${key}`), total: getCollection(key).total };
};
