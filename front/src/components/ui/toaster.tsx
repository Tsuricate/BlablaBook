'use client';

import {
  Toaster as ChakraToaster,
  Flex,
  Portal,
  Spinner,
  Stack,
  Toast,
  createToaster,
} from '@chakra-ui/react';
import { LuCheck, LuInfo, LuX } from 'react-icons/lu';

export const toaster = createToaster({
  placement: 'top',
  pauseOnPageIdle: true,
  duration: 3000,
});

const TOAST_VARIANTS = {
  success: { icon: LuCheck, color: 'ui.accentText', bg: 'ui.accentSoft' },
  error: { icon: LuX, color: 'ui.danger', bg: 'ui.dangerSoft' },
  info: { icon: LuInfo, color: 'ui.muted', bg: 'ui.border' },
} as const;

type VariantKey = keyof typeof TOAST_VARIANTS;

export const Toaster = () => (
  <Portal>
    <ChakraToaster toaster={toaster} insetInline={{ mdDown: '4' }}>
      {(toast) => {
        const variant = TOAST_VARIANTS[toast.type as VariantKey] ?? TOAST_VARIANTS.info;
        const VariantIcon = variant.icon;

        return (
          <Toast.Root
            width={{ md: 'sm' }}
            alignItems="center"
            gap={3}
            ps={3}
            py={3}
            pe={toast.closable ? 10 : 3}
            borderRadius="xl"
            border="1px solid"
            borderColor="ui.modalBorder"
            bg="ui.elevated"
            color="ui.text"
            boxShadow="modal"
          >
            <Flex
              boxSize={8}
              flexShrink={0}
              align="center"
              justify="center"
              borderRadius="full"
              bg={variant.bg}
              color={variant.color}
            >
              {toast.type === 'loading' ? (
                <Spinner size="sm" color="ui.accent" />
              ) : (
                <VariantIcon size={16} />
              )}
            </Flex>

            <Stack gap={0.5} flex={1} minW={0}>
              {toast.title && (
                <Toast.Title fontSize="sm" fontWeight="medium">
                  {toast.title}
                </Toast.Title>
              )}
              {toast.description && (
                <Toast.Description fontSize="xs" color="ui.muted">
                  {toast.description}
                </Toast.Description>
              )}
            </Stack>

            {toast.action && (
              <Toast.ActionTrigger color="ui.accentText" fontWeight="medium">
                {toast.action.label}
              </Toast.ActionTrigger>
            )}
            {toast.closable && <Toast.CloseTrigger color="ui.muted" borderRadius="full" />}
          </Toast.Root>
        );
      }}
    </ChakraToaster>
  </Portal>
);
