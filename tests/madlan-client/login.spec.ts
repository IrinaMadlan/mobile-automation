import { test, expect } from '@playwright/test';
import { HomePage } from '../../pages/madlan-client/home-page';
import * as users from '../../test-data/users.json';

test('user can log in', async ({ page }) => {
  const homePage = new HomePage(page);

  await homePage.goto();
  await homePage.openSignupPopup();
  await homePage.enterAndSubmitEmail(users.privateUser.email);
  await homePage.enterAndSubmitPassword(users.privateUser.password);

  await expect(page.getByText('התחברת לחשבונך בהצלחה!')).toBeVisible();
  await homePage.openUserProfile();
  await expect(page.getByText(users.privateUser.name)).toBeVisible();
});
