// tests/login.spec.js

import { expect } from '@playwright/test';
import { test } from '../fixtures/login.fixture';
import loginData from '../test-data/loginData.json';

test('invalid user should see error message', async ({ loginPage }) => {
  
  await loginPage.login(
    loginData.invalidUser.username,
    loginData.invalidUser.password
  );

  const errorText = await loginPage.getErrorMessage();

  await expect(errorText).toBe(loginData.invalidUser.errorMessage);
});