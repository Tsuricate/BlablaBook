import { useState } from 'react';
import useLibraryActions from '../hooks/useLibraryActions';
import { Button, parseDate, Stack, Text, type DateValue } from '@chakra-ui/react';
import { useTranslation } from 'react-i18next';
import type { Book } from '@/types/book';
import ReadingDateRange from './ReadingDateRange';
import BookRating from './BookRating';

type RateBookActionsProps = {
  book: Book;
  onRatingChange?: (rating: number) => void;
  onReadingDatesChange?: (startedAt?: Date, finishedAt?: Date) => void;
  onCloseAction: () => void;
};

const RateBookActions = ({
  book,
  onRatingChange,
  onReadingDatesChange,
  onCloseAction,
}: RateBookActionsProps) => {
  const { t, i18n } = useTranslation(['common', 'book']);
  const { updateBookRating } = useLibraryActions();

  const [rating, setRating] = useState<number>(book.rating ?? 0);
  const [readingDateRange, setReadingDateRange] = useState<DateValue[]>([
    ...(book.startedAt ? [parseDate(book.startedAt.toISOString().slice(0, 10))] : []),
    ...(book.finishedAt ? [parseDate(book.finishedAt.toISOString().slice(0, 10))] : []),
  ]);

  const [isSubmitting, setIsSubmitting] = useState(false);

  const [startedAt, finishedAt] = readingDateRange;

  const handleRatingBook = async () => {
    if (isSubmitting) return;

    try {
      setIsSubmitting(true);
      const res = await updateBookRating({
        bookId: book.id,
        rating,
        startedAt: startedAt?.toString(),
        finishedAt: finishedAt?.toString(),
      });

      if (!res?.success) throw new Error('updateBookRating a échoué');

      onRatingChange?.(rating);
      onReadingDatesChange?.(
        startedAt ? new Date(startedAt.toString()) : undefined,
        finishedAt ? new Date(finishedAt.toString()) : undefined
      );
      onCloseAction();
    } catch (err) {
      console.error('Error updating book rating:', err);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Stack gap={8}>
      <Stack
        align="center"
        gap={3}
        py={6}
        borderRadius="3xl"
        bg={{ _light: 'ui.surface', _dark: 'ui.raised' }}
      >
        <Text fontFamily="heading" fontSize="md" color="ui.muted">
          {rating ? t('book:rating.myRating') : t('book:rating.rateBook')}
        </Text>

        <BookRating value={rating} onChange={setRating} />

        <Text fontFamily="heading" color="ui.text" lineHeight="1" aria-live="polite">
          <Text as="span" fontSize="lg" fontWeight="medium">
            {rating > 0 ? rating.toLocaleString(i18n.language) : '—'}
          </Text>
          <Text as="span" fontSize="md" color="ui.muted">
            {' '}
            / 5
          </Text>
        </Text>
      </Stack>

      <Stack gap={5} pt={7} borderTop="1px solid" borderColor="ui.border">
        <ReadingDateRange
          readingDateRange={readingDateRange}
          setReadingDateRange={setReadingDateRange}
        />
      </Stack>

      <Button variant="primary" disabled={!rating} onClick={handleRatingBook}>
        <Text>{t('common:save')}</Text>
      </Button>
    </Stack>
  );
};

export default RateBookActions;
