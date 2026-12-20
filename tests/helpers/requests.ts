import { type Page, expect, test } from '@playwright/test';

/**
 * A title no other test (or earlier run) has used, so tests never find each other's data.
 * Example: uniqueTitle('Broken street light') -> "Broken street light mj3k2x1a-0"
 */
export function uniqueTitle(prefix = 'Test request'): string {
  return `${prefix} ${Date.now().toString(36)}-${test.info().workerIndex}`;
}

export async function step1(page: Page, title: string) : Promise<void> {
  // Step 1: Basic Information
  await page.getByRole('textbox', { name: 'Title' }).fill(title);
  await page.getByRole('textbox', { name: 'Description' }).fill('The lamp in front of no. 12 has been off for a week.');
  await page.getByRole('combobox').click();
  await page.getByRole('option', { name: 'Roads & Infrastructure' }).click();
  await page.getByRole('button', { name: 'Next' }).click();
}

export async function step2(page: Page) : Promise<void> {
  // Step 2: Location Details
  await page.getByRole('textbox', { name: 'Street Address' }).fill('12 Main St');
  await page.getByRole('textbox', { name: 'City' }).fill('Sofia');
  await page.getByRole('textbox', { name: 'Postal Code' }).fill('1000');
  await page.getByRole('textbox', { name: 'Location Description' }).fill('In front of the bakery');
  await page.getByRole('button', { name: 'Next' }).click();
}

export async function step3(page: Page) : Promise<void> {
  // Step 3: Contact Information
  await page.getByRole('textbox', { name: 'Email' }).fill('john@example.com');
  await page.getByRole('textbox', { name: 'Phone' }).fill('+359888123456');
  await page.getByRole('button', { name: 'Next' }).click();
}

export async function step4(page: Page) : Promise<void> {
  // Step 4: Additional Details
  await page.getByRole('checkbox', { name: 'I agree to the terms and conditions' }).check();
  await page.getByRole('button', { name: 'Next' }).click();
}

export async function step5(page: Page) : Promise<void> {
  // Step 5: Review
  await page.getByRole('button', { name: 'Submit Request' }).click();
  const successMessage = page.getByTestId('cs-submit-success');
  await expect(successMessage).toContainText('Your service request has been submitted successfully! Redirecting...');
  await expect(successMessage).toBeVisible();
}

/**
 * TODO (SCENARIO.md, step 1): submit a valid service request through the New Request wizard.
 * The citizen must already be logged in. When the function returns, the request is saved.
 *
 * Hints:
 * - Open the wizard with the "New Request" link in the header. It has 5 steps; "Next" moves on, the last step has "Submit Request".
 * - Description: at least 30 characters, or the portal refuses to submit.
 * - Category is a Material UI select: click the combobox, then the option (as in session 16).
 * - Step 4 needs the "I agree to the terms and conditions" checkbox.
 * - "Saved" means you SEE it: the success message, then the redirect to /citizen/requests.
 */
export async function submitRequest(page: Page, title: string): Promise<void> {
  await page.getByRole('link', { name: 'New Request' }).click();
  await step1(page, title);
  await step2(page);
  await step3(page);
  await step4(page);
  await step5(page);
}
