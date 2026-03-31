import {test, expect} from '@playwright/test';

test.skip('GET /api/users/2', async ({request}) => {
  const response = await request.get('http://reqres.in/api/users/2');
  expect.soft(response.status()).toBe(200);
  console.log(await response.json());
});