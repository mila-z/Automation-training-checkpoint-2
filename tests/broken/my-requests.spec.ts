import { test, expect } from '@playwright/test';
import { loginAs } from '../helpers/auth';
import { uniqueTitle, createRequest } from '../helpers/requests';

// BROKEN TEST 2
// Sometimes it passes, sometimes it does not. Run the second test on its own:
//   npx playwright test tests/broken/my-requests.spec.ts -g "Submitted"
// Find the root cause, fix it properly and explain it in FIXES.md.

test('citizen submits a broken street light request', async ({ page }) => {
  // await page.pause();
  const createdTitle: string = uniqueTitle('Broken street light');
  await loginAs(page, 'Citizen');

  await createRequest(page, createdTitle);

});

test('the new request shows up in My Requests as Submitted', async ({ page }) => {
  await loginAs(page, 'Citizen');
  await page.goto('/citizen/requests');
  
  const createdTitle: string = uniqueTitle('Broken street light');
  await createRequest(page, createdTitle);
  await expect(page).toHaveURL(/\/citizen\/requests$/);
  
  await page.getByPlaceholder('Search requests').fill(createdTitle);
  const row = page.getByRole('row').filter({ hasText: createdTitle }).first();
  await expect(row).toContainText('Submitted');
});
