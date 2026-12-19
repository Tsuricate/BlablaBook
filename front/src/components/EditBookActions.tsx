import { useState } from 'react';
import { useTranslation } from 'react-i18next';

import type { Book, Status } from '../types/book';
import useLibraryActions from '../hooks/useLibraryActions';
import CollectionRadioGroup from './CollectionRadioGroup';
import { toaster } from './ui/toaster';

interface EditBookActionsProps {
  book: Book;
  onStatusChange?: (status: Status) => void;
  onCloseAction: () => void;
}

const EditBookActions = ({ book, onStatusChange, onCloseAction }: EditBookActionsProps) => {
  const { t } = useTranslation('book');
  const { updateBookStatus } = useLibraryActions();
  const [isUpdating, setIsUpdating] = useState(false);

  const handleUpdateStatus = async (status: Status) => {
    const currentStatus = book.status;
    if (isUpdating || !currentStatus || status === currentStatus) return;

    try {
      setIsUpdating(true);
      await updateBookStatus(book.id, currentStatus, status, status);
      toaster.success({
        title: t('library.moveSuccess', {
          title: book.title,
          status: t(`library.collections.${status}`),
        }),
      });

      onStatusChange?.(status);
      onCloseAction();
    } catch {
      toaster.create({ title: t('library.errors.internalServerError'), type: 'error' });
    } finally {
      setIsUpdating(false);
    }
  };

  return (
    <CollectionRadioGroup value={book.status} onChange={handleUpdateStatus} disabled={isUpdating} />
  );
};

export default EditBookActions;
