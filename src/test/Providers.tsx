import { MemoryRouter, type MemoryRouterProps } from "react-router";
import { type PropsWithChildren } from "react";
import { I18nProvider } from "../i18n/I18nProvider";

type TestRouterProviderProps = PropsWithChildren<
  Pick<MemoryRouterProps, "initialEntries" | "initialIndex">
>;

export const TestRouterProvider = ({
  children,
  initialEntries,
  initialIndex,
}: TestRouterProviderProps) => (
  <MemoryRouter initialEntries={initialEntries} initialIndex={initialIndex}>
    {children}
  </MemoryRouter>
);

export const TestI18nProvider = ({ children }: PropsWithChildren) => (
  <I18nProvider>{children}</I18nProvider>
);

type TestProvidersProps = PropsWithChildren<{
  routerProps?: Pick<MemoryRouterProps, "initialEntries" | "initialIndex">;
}>;

export const TestProviders = ({
  children,
  routerProps,
}: TestProvidersProps) => (
  <TestRouterProvider {...routerProps}>
    <TestI18nProvider>{children}</TestI18nProvider>
  </TestRouterProvider>
);
