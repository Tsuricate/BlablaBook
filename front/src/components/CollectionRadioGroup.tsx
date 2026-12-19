import { RadioCard } from '@chakra-ui/react';
import { useTranslation } from 'react-i18next';

import type { Status } from '../types/book';

const OPTIONS = ['wishlist', 'read'] as const;

interface CollectionRadioGroupProps {
  value?: Status;
  onChange: (status: Status) => void;
  disabled?: boolean;
}

const CollectionRadioGroup = ({ value, onChange, disabled }: CollectionRadioGroupProps) => {
  const { t } = useTranslation('book');

  return (
    <RadioCard.Root width="full" value={value} onValueChange={(e) => onChange(e.value as Status)}>
      {OPTIONS.map((type) => (
        <RadioCard.Item
          key={type}
          value={type}
          disabled={disabled}
          borderRadius="xl"
          border="1px solid"
          borderColor="transparent"
          bg="ui.raised"
          color="ui.text"
          fontWeight="medium"
          transition="all 0.15s"
          _hover={{ borderColor: 'ui.border' }}
          _checked={{ borderColor: 'ui.accent', bg: 'ui.accentSoft' }}
        >
          <RadioCard.ItemHiddenInput />
          <RadioCard.ItemControl>
            <RadioCard.ItemText>{t(`library.collections.${type}`)}</RadioCard.ItemText>
            <RadioCard.ItemIndicator _checked={{ bg: 'ui.accent', borderColor: 'ui.accent' }} />
          </RadioCard.ItemControl>
        </RadioCard.Item>
      ))}
    </RadioCard.Root>
  );
};

export default CollectionRadioGroup;
