import { Select } from '@base-ui-components/react/select';
import { useLocale } from './useLocale';
import type { Locale } from './LocaleProvider';

const localeOptions = [
  { value: 'en', label: 'locale.en' },
  { value: 'es', label: 'locale.es' },
] as const;

export const LocaleSelector = () => {
  const { t, locale, setLocale } = useLocale();

  return (
    <Select.Root
      value={locale}
      onValueChange={(value) => setLocale(value as Locale)}
    >
      <Select.Trigger
        aria-label={t('locale.selector.ariaLabel')}
        className="flex h-10 min-w-36 items-center justify-between gap-3 rounded-md border border-gray-300 bg-gray-900 px-3 text-base text-white select-none transition-colors hover:bg-gray-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-800 data-popup-open:bg-gray-800"
      >
        <Select.Value>{(value: Locale) => t(`locale.${value}`)}</Select.Value>
        <Select.Icon className="flex">
          <ChevronUpDownIcon />
        </Select.Icon>
      </Select.Trigger>
      <Select.Portal>
        <Select.Positioner className="outline-none select-none z-10" sideOffset={8}>
          <Select.Popup className="min-w-(--anchor-width) origin-(--transform-origin) bg-clip-padding rounded-md bg-gray-900 text-white shadow-lg outline outline-1 outline-gray-700 transition-[transform,scale,opacity] data-[ending-style]:scale-90 data-[ending-style]:opacity-0 data-[starting-style]:scale-90 data-[starting-style]:opacity-0">
            <Select.List className="relative py-1 overflow-y-auto max-h-(--available-height)">
              {localeOptions.map(({ value, label }) => (
                <Select.Item
                  key={value}
                  value={value}
                  className="grid cursor-default grid-cols-[0.75rem_1fr] items-center gap-2 py-2 pr-4 pl-2.5 text-sm leading-4 outline-none select-none data-[highlighted]:relative data-[highlighted]:z-0 data-[highlighted]:text-gray-50 data-[highlighted]:before:absolute data-[highlighted]:before:inset-x-1 data-[highlighted]:before:inset-y-0 data-[highlighted]:before:z-[-1] data-[highlighted]:before:rounded-sm data-[highlighted]:before:bg-gray-700"
                >
                  <Select.ItemIndicator className="col-start-1">
                    <CheckIcon />
                  </Select.ItemIndicator>
                  <Select.ItemText className="col-start-2">{t(label)}</Select.ItemText>
                </Select.Item>
              ))}
            </Select.List>
          </Select.Popup>
        </Select.Positioner>
      </Select.Portal>
    </Select.Root>
  );
};

function ChevronUpDownIcon(props: Readonly<React.ComponentProps<'svg'>>) {
  return (
    <svg
      width="8"
      height="12"
      viewBox="0 0 8 12"
      fill="none"
      stroke="currentcolor"
      strokeWidth="1.5"
      {...props}
    >
      <path d="M0.5 4.5L4 1.5L7.5 4.5" />
      <path d="M0.5 7.5L4 10.5L7.5 7.5" />
    </svg>
  );
}

function CheckIcon(props: Readonly<React.ComponentProps<'svg'>>) {
  return (
    <svg fill="currentcolor" width="10" height="10" viewBox="0 0 10 10" {...props}>
      <path d="M9.1603 1.12218C9.50684 1.34873 9.60427 1.81354 9.37792 2.16038L5.13603 8.66012C5.01614 8.8438 4.82192 8.96576 4.60451 8.99384C4.3871 9.02194 4.1683 8.95335 4.00574 8.80615L1.24664 6.30769C0.939709 6.02975 0.916013 5.55541 1.19372 5.24822C1.47142 4.94102 1.94536 4.91731 2.2523 5.19524L4.36085 7.10461L8.12299 1.33999C8.34934 0.993152 8.81376 0.895638 9.1603 1.12218Z" />
    </svg>
  );
}
