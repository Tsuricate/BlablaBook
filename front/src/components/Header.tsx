import { Show, Box, Flex, HStack, Heading, useBreakpointValue } from '@chakra-ui/react';
import { LiaCompass } from 'react-icons/lia';
import { TbBookFilled } from 'react-icons/tb';
import { BsPersonCircle } from 'react-icons/bs';
import { useTranslation } from 'react-i18next';
import { useCurrentUser } from '../context/UserContext';
import { useLocation } from 'react-router';

import NavLink from './NavLink';
import ThemeToggle from './ThemeToggle';
import { useColorMode } from './ui/color-mode';

interface HeaderProps {
  imagePosition?: 'top' | 'left';
}

const Header = ({ imagePosition }: HeaderProps) => {
  const { t } = useTranslation('common');
  const { user, isLoggedIn } = useCurrentUser();
  const { pathname } = useLocation();
  const { colorMode } = useColorMode();
  const isDesktop = useBreakpointValue({ base: false, lg: true });
  const isWide = useBreakpointValue({ base: false, xl: true });

  const isLeft = imagePosition === 'left';
  const isLogoOnImage = isLeft && isDesktop && !isWide;
  const isDarkTextMode = isLeft && colorMode === 'light' && isDesktop;

  const darkHeaderColor = isDarkTextMode ? 'ui.text' : 'white';
  const logoColor = isLogoOnImage ? 'white' : darkHeaderColor;

  return (
    <>
      <Flex p={4} align="center">
        <Box flex="1" display={isLogoOnImage ? 'none' : { base: 'none', lg: 'block' }} />

        <Box flex="1" display="flex" justifyContent={isLogoOnImage ? 'flex-start' : 'center'}>
          <Heading
            fontFamily="Marcellus SC"
            fontSize={{ base: '3xl', md: '4xl', lg: isLeft ? '4xl' : '5xl', xl: '5xl' }}
            color={logoColor}
            letterSpacing={2}
          >
            BlablaBook
          </Heading>
        </Box>

        <HStack flex="1" justify="flex-end" gap={4}>
          <ThemeToggle />

          <HStack
            gap={1}
            p={1}
            borderRadius="full"
            display={{ base: 'none', lg: 'flex' }}
            borderWidth="1px"
            borderColor={isDarkTextMode ? 'ui.border' : 'whiteAlpha.300'}
            bg={isDarkTextMode ? 'ui.surface' : 'blackAlpha.300'}
            backdropFilter={isDarkTextMode ? undefined : 'blur(10px)'}
          >
            <NavLink to="/" icon={LiaCompass} onImage={!isDarkTextMode}>
              {t('nav.discover')}
            </NavLink>
            <NavLink to="/library" icon={TbBookFilled} onImage={!isDarkTextMode}>
              {t('nav.library')}
            </NavLink>
            {isLoggedIn ? (
              <NavLink to="/account" icon={BsPersonCircle} onImage={!isDarkTextMode}>
                {user?.username}
              </NavLink>
            ) : (
              <NavLink to="/login" icon={BsPersonCircle} onImage={!isDarkTextMode}>
                {t('nav.login')}
              </NavLink>
            )}
          </HStack>
        </HStack>
      </Flex>
      <Box textAlign="center" mt={10}>
        <Show when={pathname === '/library'}>
          <Heading fontSize={{ base: '2xl', md: '3xl', lg: '4xl' }} color={darkHeaderColor}>
            {t('common:myLibrary')}
          </Heading>
        </Show>
      </Box>
    </>
  );
};

export default Header;
