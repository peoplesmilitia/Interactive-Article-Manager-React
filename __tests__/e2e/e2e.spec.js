import { test, expect } from '@playwright/test';
import { mockTopicsApi } from '../e2e-helpers';

const appUrl = 'http://localhost:8080';

test('should navigate to topics page when Topics link is clicked', async ({
  page,
}) => {
  await mockTopicsApi(page);
  await page.goto(appUrl);
  await page.getByRole('link', { name: 'Topics' }).click();
  await expect(page).toHaveURL(/localhost:8080\/topics/);
  await expect(page.getByText('Select a topic to view details')).toBeVisible();
});

// Include remaining tests for topics list
