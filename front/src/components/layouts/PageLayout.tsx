import React, { type ReactNode } from 'react';
import { Box, Flex, Image } from '@chakra-ui/react';
import Header from '../Header';

type PageLayoutProps = {
  imageSrc: string;
  children: ReactNode;
  header?: ReactNode;
  imagePosition?: 'top' | 'left';
};

const COMPACT_IMAGE_HEIGHT = 'clamp(160px, 25vh, 300px)';
const DESKTOP_IMAGE_HEIGHT = '32vh';
const DESKTOP_IMAGE_WIDTH = '32vw';

export const PageLayout: React.FC<PageLayoutProps> = ({
  imageSrc,
  imagePosition = 'top',
  children,
}) => {
  const flexDirection = { base: 'column', lg: imagePosition === 'left' ? 'row' : 'column' };

  return (
    <Flex direction={flexDirection} width="100%" position="relative">
      <Box position="absolute" top={0} right={0} width="100%" padding={4} zIndex={9999}>
        <Header imagePosition={imagePosition} />
      </Box>

      <Box
        flexShrink={0}
        width={{ base: '100%', lg: imagePosition === 'left' ? DESKTOP_IMAGE_WIDTH : '100%' }}
        height={{
          base: COMPACT_IMAGE_HEIGHT,
          lg: imagePosition === 'left' ? 'auto' : DESKTOP_IMAGE_HEIGHT,
        }}
        minH={{ lg: imagePosition === 'left' ? '100vh' : undefined }}
        position="relative"
      >
        <Image
          src={imageSrc}
          alt="Page image"
          objectFit="cover"
          position="absolute"
          inset={0}
          width="100%"
          height="100%"
        />
        <Box position="absolute" inset={0} bg="blackAlpha.500" pointerEvents="none" />
      </Box>

      <Box
        flex="1"
        mt={{ base: '-24px', lg: imagePosition === 'top' ? '-32px' : 0 }}
        ml={{ lg: imagePosition === 'left' ? '-32px' : 0 }}
        borderColor="ui.border"
        borderTopWidth={{ base: '1px', lg: imagePosition === 'top' ? '1px' : 0 }}
        borderTopLeftRadius="3xl"
        borderTopRightRadius={{ base: '3xl', lg: imagePosition === 'top' ? '3xl' : 0 }}
        borderLeftWidth={{ base: 0, lg: imagePosition === 'left' ? '1px' : '0' }}
        borderBottomLeftRadius={{ base: 0, lg: imagePosition === 'left' ? '3xl' : 0 }}
        paddingX={{ base: 5, md: 10 }}
        paddingY={{ base: 5, md: 8 }}
        bg="ui.page"
        zIndex={1}
      >
        {children}
      </Box>
    </Flex>
  );
};
