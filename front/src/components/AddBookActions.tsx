import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Button, VStack, HStack } from '@chakra-ui/react';
import { LuBookCheck, LuStar } from 'react-icons/lu';

import type { Book, GoogleBook, LibraryAction, Status } from '../types/book';
import useLibraryActions from '../hooks/useLibraryActions';
import { toaster } from './ui/toaster';
import CollectionRadioGroup from './CollectionRadioGroup';

interface AddBookActionsProps {
  book: Book | GoogleBook;
  variant?: 'icon' | 'button';
  onStatusChange?: (status: Status) => void;
  onBookAdded?: (bookId: number) => void;
  onActionChange: (action: LibraryAction) => void;
  onCloseAction: () => void;
}
const ERROR_KEYS: Record<string, string> = {
  BOOK_ALREADY_IN_LIBRARY: 'book:library.errors.bookAlreadyInLibrary',
};
const DEFAULT_ERROR_KEY = 'book:library.errors.internalServerError';

const AddBookActions = ({
  book,
  onStatusChange,
  onBookAdded,
  onActionChange,
  onCloseAction,
}: AddBookActionsProps) => {
  const { t } = useTranslation(['common', 'book']);
  const { addBook } = useLibraryActions();

  const [status, setStatus] = useState<Status | undefined>();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleAddBook = async (shouldRate = false) => {
    if (isSubmitting || !status) return;

    try {
      setIsSubmitting(true);

      const res = await addBook({
        ...book,
        id: book.googleBookId,
        status,
      });

      if (!res?.success) return;

      toaster.success({
        title: t('book:library.addSuccess', {
          title: book.title,
          status: t(`book:library.collections.${status}`),
        }),
      });

      onStatusChange?.(status);
      onBookAdded?.(res.bookId);

      if (shouldRate) {
        onActionChange('rate');
      } else {
        onCloseAction();
      }
    } catch (err) {
      const errorCode = (err as { response?: { data?: { error?: string } } })?.response?.data
        ?.error;

      toaster.create({
        title: t(ERROR_KEYS[errorCode ?? ''] ?? DEFAULT_ERROR_KEY),
        type: 'error',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <VStack gap={4}>
      <CollectionRadioGroup value={status} onChange={setStatus} disabled={isSubmitting} />

      <HStack width="full">
        <Button flex={1} disabled={!status || isSubmitting} onClick={() => handleAddBook()}>
          <LuBookCheck />
          {t('common:save')}
        </Button>

        <Button
          flex={1}
          variant="secondary"
          disabled={!status || isSubmitting}
          onClick={() => handleAddBook(true)}
        >
          <LuStar />
          {t('book:rating.rate')}
        </Button>
      </HStack>
    </VStack>
  );
};

export default AddBookActions;
