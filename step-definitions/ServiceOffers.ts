// src/step-definitions/valueYourTrade.steps.ts

import { createBdd } from 'playwright-bdd';
import { PageObjectManager } from '../page-objects/PageObjectManager'
import { sharedContext } from '../utilities/sharedContext';
import allure from '@playwright/test';
import { test } from '@playwright/test';

const { Given, When, Then,Before} = createBdd();

let pageObjectManager: PageObjectManager;
const context1 = {
  countOfRows:'',
};

// Before hook
Before(async ({ page }) => {
  if (!pageObjectManager) {
    pageObjectManager = new PageObjectManager(page);
  } else {
    pageObjectManager.updatePage(page);
  }
});




Given('user navigates to service offers portal', async ({ page }) => {
    await pageObjectManager.getServiceOffersPage().navigateToURLServiceOffers();
  
});

Given('user login to service offers application', async ({ page }) => {
    await pageObjectManager.getServiceOffersPage().loginToServiceOffers();
});

When('user navigates to Div builder section', async ({ page }) => {
  await pageObjectManager.getServiceOffersPage().navigateToDivBuilder();
});

When('user navigates to edit the {string} details', async ({ page },divBuilder:string) => {
  await pageObjectManager.getServiceOffersPage().editTheDivBuilder(divBuilder);
});

When('user navigates to create new row', async ({ page }) => {
 const rowCount = await pageObjectManager.getServiceOffersPage().navigateToNewRow();
 context1.countOfRows =rowCount.toString();
});

When('user create row with {string} and row type as {string} and save the details', async ({ page },rowName:string,rowType) => {
  await pageObjectManager.getServiceOffersPage().createNewRow(rowName,rowType);
  await pageObjectManager.getServiceOffersPage().saveRow();
  await pageObjectManager.getServiceOffersPage().saveDiv(context1.countOfRows);
});

When('user refreshes the div cache for {string}', async ({ page },divBuilder:string) => {
  await pageObjectManager.getServiceOffersPage().refreshTheDivBuilder(divBuilder);
});

When('user navigate to preview page for {string} and validates the added builder for {string}', async ({ page,context },divBuilder:string,rowType:string) => {
  await pageObjectManager.getServiceOffersPage().navigateToPreviewPage(divBuilder,context,rowType);
});

When('user clears out created {string} and {string}', async ({ page},divBuilder:string,rowType:string) => {
  await pageObjectManager.getServiceOffersPage().clearCreatedDiv(divBuilder,rowType);
});



Given(/^user selects dealer as '(.*)'$/, async ({ page }, dealer: string) => {
    await pageObjectManager.getServiceOffersPage().searchAndSelectDealer(dealer);
  });

  When('user creates banner slide as {string} with start date as {string} and expiration date as {string} days from today', async ({ page },banner:string,startDate:string,days:string) => {
    await pageObjectManager.getServiceOffersPage().createBannerWithStartDate(banner,startDate,days);
});


When('user creates banner slide as {string} and expiration date as {string} days from today', async ({ page },banner:string,days:string) => {
  await pageObjectManager.getServiceOffersPage().createBanner(banner,days);
});

When('user validates the banner slide created as {string}', async ({ page },banner:string) => {
  await pageObjectManager.getServiceOffersPage().validateBannerSlide(banner);
});

When('user navigates to DivBuilder and selects as {string}', async ({ page },DivBuilder:string) => {
  await pageObjectManager.getServiceOffersPage().searchAndSelectDivBuilder(DivBuilder);
});

When('user assigns the {string} to the div builder {string}', async ({ page },banner:string,divbuilder:string) => {
  await pageObjectManager.getServiceOffersPage().assignBannerToDivBuilder(banner,divbuilder);
});

When('user navigataes to profile and sends touch point report', async ({ page }) => {
  await pageObjectManager.getServiceOffersPage().navigateToProfile();
  await pageObjectManager.getServiceOffersPage().sendToucPointReport();
});

Then('user validates in email banner displayed as {string} for start date as {string} and days {string}',async ({page, context},arg1:string,arg2:string,arg3:string) => {
       await pageObjectManager.getGmailPage().validateBannerInExpiringSection(context,arg1,arg2,arg3);
});

Given('user selects pagination as {string}',async ({page},noOfPages:string) => {
       await pageObjectManager.getServiceOffersPage().validatePagination(noOfPages);
});

Given('validates pagination functionality',async ({page}) => {
  await pageObjectManager.getServiceOffersPage().validateInitialState();
  await pageObjectManager.getServiceOffersPage().validatePageNavigation();
});

Then('user is able to clear the filters applied',async ({page}) => {
  await pageObjectManager.getServiceOffersPage().clearFiltersDealer();
});

Given('it should maintain selected page size {string} after refresh',async ({page},noOfPages:string) => {
  await pageObjectManager.getServiceOffersPage().validatePaginationAfterRefresh(noOfPages);
});

// Then('user validates any broken links exist on the page or not',async ({page}) => {
//   await pageObjectManager.getServiceOffersPage().validateBrokenLinks();
// });

Then('user validates any broken links exist on the page or not', async ({page}) => {
  test.slow(); // Triples the default timeout for this test
  await pageObjectManager.getServiceOffersPage().validateBrokenLinks();
});