import {test, expect} from '@playwright/test';

test('GET /api/users/2', async ({request}) => {
  const response = await request.get('http://reqres.in/api/users/');
  expect.soft(response.status()).toBe(200);
  console.log(await response.json());
});