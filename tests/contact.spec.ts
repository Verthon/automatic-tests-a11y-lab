import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

test.describe("Contact page", () => {
  test("should successfully submit contact form and pass accessibility checks", async ({
    page,
  }) => {
    await page.goto("/contact");

    await expect(
      page.getByRole("heading", { name: "Contact Us" })
    ).toBeVisible();

    const initialAccessibilityScan = await new AxeBuilder({ page }).analyze();
    expect(initialAccessibilityScan.violations).toEqual([]);

    await page.getByLabel("Name").fill("John Doe");
    await page.getByLabel("Email").fill("john.doe@example.com");

    await page.getByRole("combobox").click();

    await page.getByRole("option", { name: "General Inquiry" }).click();

    await page
      .getByLabel("Message")
      .fill("This is a test message for the contact form.");

    const formFilledAccessibilityScan = await new AxeBuilder({
      page,
    }).analyze();
    expect(formFilledAccessibilityScan.violations).toEqual([]);

    await page.getByRole("button", { name: "Send Message" }).click();

    await expect(page.getByRole("button", { name: "Loading" })).toBeVisible();

    const loadingStateAccessibilityScan = await new AxeBuilder({
      page,
    }).analyze();
    expect(loadingStateAccessibilityScan.violations).toEqual([]);

    await expect(page.getByText("Message sent successfully!")).toBeVisible();

    const successStateAccessibilityScan = await new AxeBuilder({
      page,
    }).analyze();
    expect(successStateAccessibilityScan.violations).toEqual([]);
  });
});
