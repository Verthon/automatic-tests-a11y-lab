import { userEvent, page } from "vitest/browser";
import { describe, it } from "vitest";
import { render } from "vitest-browser-react";

import { ContactContent } from "./ContactContent";
import {
  TestI18nProvider,
  TestQueryProvider,
  TestRouterProvider,
} from "src/test/testProvider";

describe("ContactContent - header for application shell", () => {
  it("should open the sidebar menu upon clicking on the hamburger menu", async () => {
    render(
      <TestQueryProvider>
        <TestRouterProvider>
          <TestI18nProvider>
            <ContactContent />
          </TestI18nProvider>
        </TestRouterProvider>
      </TestQueryProvider>
    );
    const hamburger = page.getByRole("button", { name: "Toggle menu" });

    await userEvent.click(hamburger);
  });
});
