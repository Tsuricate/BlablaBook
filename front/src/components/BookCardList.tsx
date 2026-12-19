import { Box, Grid, Heading, ScrollArea, useBreakpointValue } from '@chakra-ui/react';
import BookCard from './BookCard';
import BookCardSkeleton from './BookCardSkeleton';
import type { Book, GoogleBook } from '../types/book';

const CAROUSEL_ITEM_WIDTH = { base: '140px', md: '170px' };

interface BookCardListProps {
  title?: string;
  books: (Book | GoogleBook)[];
  wrap?: boolean;
  isLoading?: boolean;
}

const BookCardList = ({ title, books, wrap = true, isLoading = false }: BookCardListProps) => {
  const skeletonCount = useBreakpointValue({ base: 4, md: wrap ? 12 : 6 }) ?? 4;

  const items = isLoading
    ? Array.from({ length: skeletonCount }, (_, index) => (
        <BookCardSkeleton key={index} wrap={wrap} />
      ))
    : books.map((book) =>
        wrap ? (
          <BookCard key={book.id} book={book} />
        ) : (
          <Box key={book.id} flexShrink={0} w={CAROUSEL_ITEM_WIDTH}>
            <BookCard book={book} />
          </Box>
        )
      );

  return (
    <Box>
      {title && (
        <Box mb={4}>
          <Heading
            size="lg"
            fontWeight="semibold"
            letterSpacing="-0.02em"
            color={{ _light: 'brown.800', _dark: 'light.100' }}
          >
            {title}
          </Heading>

          <Box
            mt={1}
            w="70px"
            h="2px"
            bg={{ _light: 'rgba(168,143,117,0.25)', _dark: 'rgba(255,255,255,0.08)' }}
          />
        </Box>
      )}

      {wrap ? (
        <Grid
          templateColumns={{
            base: 'repeat(auto-fill, minmax(140px, 1fr))',
            md: 'repeat(auto-fill, minmax(170px, 1fr))',
          }}
          justifyContent="space-between"
          columnGap={{ base: 4, md: 6 }}
          rowGap={{ base: 8, md: 10 }}
        >
          {items}
        </Grid>
      ) : (
        <Box
          overflowX="auto"
          css={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
          pt={{ md: 1 }}
        >
          <ScrollArea.Root height="auto" scrollBehavior="smooth" variant="hover" size="xs">
            <ScrollArea.Viewport>
              <ScrollArea.Content display="flex" gap={6} pb={{ base: 1, md: 4 }} pl={1}>
                {items}
              </ScrollArea.Content>
            </ScrollArea.Viewport>

            <ScrollArea.Scrollbar orientation="horizontal" />
          </ScrollArea.Root>
        </Box>
      )}
    </Box>
  );
};

export default BookCardList;
