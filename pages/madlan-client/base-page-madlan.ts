//import { type Page } from '@playwright/test';

export abstract class BasePageMadlan {

  constructor() {
    process.env.BASE_URL = 'https://www.madlan-internal.com';
  }
}
