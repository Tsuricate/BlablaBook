import type { ReactNode } from 'react';
import { Box, type BoxProps } from '@chakra-ui/react';

interface BookPanelProps extends BoxProps {
  header?: ReactNode;
}

const BookPanel = ({ header, children, ...props }: BookPanelProps) => (
  <Box
    bg="ui.surface"
    borderWidth="1px"
    borderColor="ui.border"
    rounded={{ base: 'xl', md: '2xl' }}
    shadow="sm"
    overflow="hidden"
    {...props}
  >
    {header}
    <Box p={{ base: 3, md: 8 }}>{children}</Box>
  </Box>
);

export default BookPanel;
