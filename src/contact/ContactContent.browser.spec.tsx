import { userEvent, page } from "vitest/browser";
import { describe, expect, it } from "vitest";
import { render } from "vitest-browser-react";

import { ContactContent } from "./ContactContent";
import { TestProviders } from "../test/Providers";

describe("ContactContent - contact page", () => {
  it("should show the error message for invalid mail right away (onBlur)", async () => {
    await render(
      <TestProviders>
        <ContactContent />
      </TestProviders>
    );
    
    const emailInput = page.getByLabelText(/email/i)

    await userEvent.type(emailInput, 'invalid');

    expect(emailInput).toBeInvalid();
  });
});
