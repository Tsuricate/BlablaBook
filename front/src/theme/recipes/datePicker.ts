import { defineSlotRecipe } from '@chakra-ui/react';
import { datePickerAnatomy } from '@chakra-ui/react/anatomy';

export const datePickerRecipe = defineSlotRecipe({
  slots: datePickerAnatomy.keys(),

  variants: {
    variant: {
      editorial: {
        root: { maxWidth: '100%' },
        label: {
          mb: 3,
          fontFamily: 'heading',
          fontSize: 'md',
          fontWeight: 'medium',
          color: 'ui.text',
        },
        control: { gap: 2, flex: 1, minW: 0 },
        input: {
          h: '46px',
          px: 4,
          minW: 0,
          borderRadius: 'xl',
          border: '1px solid',
          borderColor: 'ui.fieldBorder',
          bg: 'ui.elevated',
          color: 'ui.text',
          fontSize: 'sm',
          fontWeight: 'medium',
          transition: 'border-color 0.2s ease, box-shadow 0.2s ease',
          _placeholder: { color: 'ui.muted', opacity: 0.7 },
          _focus: {
            outline: 'none',
            borderColor: 'ui.accent',
            boxShadow: '0 0 0 3px {colors.ui.accentSoft}',
          },
        },
        trigger: {
          h: '46px',
          w: '46px',
          flexShrink: 0,
          borderRadius: 'xl',
          border: '1px solid',
          borderColor: 'ui.fieldBorder',
          bg: 'ui.elevated',
          color: 'ui.muted',
          transition: 'border-color 0.2s ease, color 0.2s ease',
          _hover: { borderColor: 'ui.accent', color: 'ui.text' },
          _focusVisible: { outline: 'none', borderColor: 'ui.accent' },
        },
        content: {
          borderRadius: '2xl',
          border: '1px solid',
          borderColor: 'ui.modalBorder',
          bg: 'ui.elevated',
          boxShadow: 'modal',
        },
      },
    },
  },

  defaultVariants: {
    variant: 'editorial',
  },
});
