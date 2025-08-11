// src/pageObjects/LandingPage.ts

import { Page, Locator, expect, BrowserContext } from '@playwright/test';
import { urls } from '../../utilities/config';
import { setEngine } from 'crypto';
import { Reusablecode } from '../../utilities/Reusable';
import exp from 'constants';



export class ServiceOffersPage {
  private page: Page;
  private columnFilterButton:Locator;
  private paginationSelect:Locator;
  private closeButton:Locator;
  private tableRows:Locator;
  private previousButton:Locator;
  private nextButton:Locator;
  private currentPage:Locator;
  private specificPageButton: (pageNum: string) => Locator;
  private tableLinks:Locator;
  private pageNumberLinks:Locator;


  constructor(page: Page) {
    this.page = page;
    this.columnFilterButton = page.locator("//button[contains(text(),'Columns, Filter')]");
    this.paginationSelect = page.locator("#select-pagination");
    this.closeButton=page.locator("(//button[@class='close'])[2]")
    this.tableRows = page.locator("//tr/td/following-sibling::th")
    this.previousButton=page.locator("a.prev.page-numbers")
    this.nextButton=page.locator("a.next.page-numbers")
    this.currentPage=page.locator("span.page-numbers.current")
    this.specificPageButton = (pageNum: string) => page.locator(`//li/a[@class='page-numbers'][text()='${pageNum}']`);
    this.tableLinks = page.locator("//table //a[contains(@href,'/client')]");
    this.pageNumberLinks = page.locator("//*[@class='page-numbers']")
  }
  async setPage(page: Page) {
   this.page = page;
 }
 async navigateToURLServiceOffers(){
    var urlServiceOffers = urls.serviceOffersPage;
    await this.page.goto(urlServiceOffers);
 }

 async clearFiltersDealer(){
  await this.columnFilterButton.click();
  const navigationPromise = this.page.waitForEvent('load');
  await this.page.locator("//button[contains(@title,'Reset all filters')]").click();
  await navigationPromise;
 }

 async refreshPage(){
  await this.page.reload();
 }

 async validatePaginationAfterRefresh(noOfPages:string){
  await this.refreshPage();
    // Verify pagination size maintained
    const visibleRows = await this.page.locator("//tr/td/following-sibling::th").count();
    expect(visibleRows).toBeLessThanOrEqual(parseInt(noOfPages));
 }

 async checkLinksOnCurrentPage(page: Page): Promise<string[]> {
  const brokenLinks: string[] = [];
  
  // Wait for the table to be fully loaded
  await page.waitForSelector('//table //td/a[contains(@href,"client/")]', { timeout: 10000 });
  await this.page.waitForTimeout(3000);  // Get the total count of links
  const linkCount = await page.locator('//table //td/a[contains(@href,"client/")]').count();
  
  // If no links found, return empty array
  if (linkCount === 0) {
    return brokenLinks;
  }
  
  // Process links individually with a safer approach
  for (let i = 0; i < linkCount - 1; i++) {
    try {
      // Get each link by index directly (avoiding the .all() method)
      const link = page.locator('//table //td/a[contains(@href,"client/")]').nth(i);
      
      // Wait for this specific link to be visible and attached
      await link.waitFor({ state: 'attached', timeout: 5000 });
      
      const href = await link.getAttribute('href');
      if (!href || href === '#') {
        const text = await link.textContent();
        brokenLinks.push(`Broken link found: ${text || 'No text'} with href: ${href || 'No href'}`);
      }
    } catch (error) {
      brokenLinks.push(`Error checking link at index ${i}: ${error.message}`);
    }
  }
  
  return brokenLinks;
}
 
 async checkLinksOnCurrentPageOld(page: Page): Promise<string[]> {
  const brokenLinks: string[] = [];
  
  // Get all client links on the current page
  const links = await page.locator('//table //td/a[contains(@href,"client/")]').all();
  
  // for (const link of links) {
  //     const href = await link.getAttribute('href');
  //     if (!href || href === '#') {
  //         const text = await link.textContent();
  //         brokenLinks.push(`Broken link found: ${text || 'No text'} with href: ${href || 'No href'}`);
  //     }
  // }
  
  for (let i = 0; i < links.length - 1; i++) {
    const link = links[i];
    const href = await link.getAttribute('href');
    if (!href || href === '#') {
      const text = await link.textContent();
      brokenLinks.push(`Broken link found: ${text || 'No text'} with href: ${href || 'No href'}`);
    }
  }
  return brokenLinks;
}

// async checkLinksOnCurrentPage(page: Page): Promise<string[]> {
//   const brokenLinks: string[] = [];
  
//   try {
//     // Wait for the table to be visible first
//     await page.waitForSelector('table', { timeout: 5000 });
    
//     // Get all links with a timeout and state check
//     const locator = page.locator('//table //td/a[contains(@href,"client/")]');
    
//     // Wait for at least one element to be present
//     await locator.first().waitFor({ timeout: 5000 });
    
//     // Get the count first to ensure we're not iterating beyond available elements
//     const count = await locator.count();
    
//     // Process each link individually instead of getting them all at once
//     for (let i = 0; i < count; i++) {
//       try {
//         const link = locator.nth(i);
//         const href = await link.getAttribute('href');
//         const text = await link.textContent();
        
//         if (!href || href === '#') {
//           brokenLinks.push(`Broken link found: ${text || 'No text'} with href: ${href || 'No href'}`);
//         }
//       } catch (linkError) {
//         console.error(`Error processing link at index ${i}:`, linkError);
//         continue; // Skip this link and continue with the next one
//       }
//     }
//   } catch (error) {
//     console.error('Error checking links:', error);
//     // Optionally push an error message to brokenLinks
//     brokenLinks.push(`Error checking links: ${error.message}`);
//   }
  
//   return brokenLinks;
// }

async isPreviousButtonDisabled(page: Page): Promise<boolean> {
  const prevButton = await page.locator('a.prev.page-numbers.disabled').count();
  return prevButton > 0;
}

async  isNextButtonDisabled(page: Page): Promise<boolean> {
  const nextButton = await page.locator('a.next.page-numbers.disabled').count();
  return nextButton > 0;
}

async clickNextPage(page: Page): Promise<boolean> {
  const nextButton = await page.locator('a[wire\\:click\\.prevent="nextPage"]:not(.disabled)');
  if (await nextButton.count() > 0) {
    await Promise.all([
      this.page.waitForResponse(response => 
        response.url().includes('/update') && 
        response.status() === 200,
        { timeout: 30000 } 
      ),
      await nextButton.click()
    ])
     
      // Wait for the table to be updated
      await page.waitForTimeout(1000); // Adjust timeout as needed
      return true;
  }
  return false;
}

async validateBrokenLinks(){

  const allBrokenLinks: string[] = [];
  let hasNextPage = true;
  let pageNumber = 1;
  
  // Verify first page state
  expect(await this.isPreviousButtonDisabled(this.page)).toBeTruthy();
  
  while (hasNextPage) {
      console.log(`Checking links on page ${pageNumber}`);
      
      // Check links on current page
      const brokenLinksOnPage = await this.checkLinksOnCurrentPage(this.page);
      allBrokenLinks.push(...brokenLinksOnPage);
      
      // Try to go to next page
      const canGoNext = await this.clickNextPage(this.page);
      if (!canGoNext || await this.isNextButtonDisabled(this.page)) {
          hasNextPage = false;
      } else {
          pageNumber++;
      }
  }
  
  // Report findings
  if (allBrokenLinks.length > 0) {
      console.log('Found broken links:');
      allBrokenLinks.forEach(link => console.log(link));
      throw new Error(`Found ${allBrokenLinks.length} broken links`);
  } else {
      console.log('No broken links found');
  }
}

 async validatePagination(noOfPages:string) {
  await this.page.waitForTimeout(2000);
  await this.columnFilterButton.click();
  await this.page.waitForTimeout(1000); // Wait for popup to be fully visible
  await this.paginationSelect.selectOption(noOfPages);
  
  await this.page.waitForTimeout(3000);
  await this.closeButton.click();

  // await this.validateInitialState();
  // await this.validatePageNavigation();
}


async validateInitialState(){
  const visibleRows = await this.tableRows.count();
  expect(visibleRows).toBeLessThanOrEqual(50);

  // Verify pagination controls are visible
  await expect(this.previousButton).toBeVisible();
  await expect(this.nextButton).toBeVisible();
  
  // Verify current page is 1
  const currentPageText = await this.currentPage.textContent();
  expect(currentPageText?.trim()).toBe("1");

  // Verify previous button is disabled on first page
  const prevButtonClass = await this.previousButton.getAttribute('class');
  expect(prevButtonClass).toContain('disabled');
}

async validatePageNavigation(){
  await Promise.all([
    this.page.waitForResponse(response => 
      response.url().includes('/update') && 
      response.status() === 200,
      { timeout: 30000 } 
    ),
    await this.specificPageButton('2').click()
  ])
    //await this.specificPageButton('2').click();
    await this.page.waitForTimeout(2000);

    // Verify page 2 is now current
    const currentPageText = await this.currentPage.textContent();
    expect(currentPageText?.trim()).toBe("2");

    // Verify previous button is enabled
    const prevButtonClass = await this.previousButton.getAttribute('class');
    expect(prevButtonClass).not.toContain('disabled');

    // Count items on page 2
    const page2Rows = await this.tableRows.count();
    expect(page2Rows).toBeLessThanOrEqual(50);

    // Test next button
    await Promise.all([
      this.page.waitForResponse(response => 
        response.url().includes('/update') && 
        response.status() === 200,
        { timeout: 30000 } 
      ),
      await this.nextButton.click()
    ])
    
    await this.page.waitForTimeout(2000);

    // Verify moved to page 3
    const page3Text = await this.currentPage.textContent();
    expect(page3Text?.trim()).toBe("3");

    // Test previous button
    await Promise.all([
      this.page.waitForResponse(response => 
        response.url().includes('/update') && 
        response.status() === 200,
        { timeout: 30000 } 
      ),
      await this.previousButton.click()
    ])
    
    await this.page.waitForTimeout(2000);

    // Verify back to page 2
    const backToPage2Text = await this.currentPage.textContent();
    expect(backToPage2Text?.trim()).toBe("2");
}


 
 async loginToServiceOffers(){
    await this.page.locator("//span[contains(text(),'Sign In With')]").click();
    await this.page.locator("input#formUsername").waitFor();
    await this.page.locator("input#formUsername").fill("gautham@tradepending.com")
   // await this.page.locator("//span[text()='Next']/parent::button").click();
    await this.page.locator("input[id='formPassword']").fill("Shalujuly@2024");
    await this.page.locator("//button[text()='Sign In']").click();
    const reusableCode = new Reusablecode();
    //     await new Promise(resolve => setTimeout(resolve, 10000));
    //    await this.mfaInput.fill(mfacode);
        const mfacode = await reusableCode.getMFACode();
        await this.page.locator("input#formMFA").fill(mfacode);
      await this.page.getByRole("button",{name: "Continue"}).click();
        const navigationPromise = this.page.waitForEvent('load');
    await this.page.locator("input[placeholder='Search Clients']").waitFor();
    await this.page.waitForTimeout(3000);

    await navigationPromise;
    
 }

 async escapeXPathString(str: string): Promise<string> {
  if (str.includes("'") && str.includes('"')) {
    // Handle both single and double quotes using concat()
    const parts = str.split("'");
    return "concat('" + parts.join("', \"'\", '") + "')";
  } else if (str.includes("'")) {
    // String contains only single quotes, use double quotes to wrap
    return `"${str}"`;
  } else {
    // String doesn't contain single quotes, use single quotes to wrap
    return `'${str}'`;
  }
}


 async searchAndSelectDealer(dealer:string){
  await this.page.waitForTimeout(2000);
  await this.page.locator("input[placeholder='Search Clients']").fill(dealer);
  await this.page.locator("//input[@placeholder='Search Clients']/following-sibling::button").click();
  await this.page.waitForTimeout(4000);
  // Wait for navigation and page load
  const navigationPromise = this.page.waitForEvent('load');
  const dealerFinal = await this.escapeXPathString(dealer);
  await this.page.locator("//th[contains(text(),"+dealerFinal+")]/parent::tr/td/a").click();
  await navigationPromise;
  if( await this.page.locator("//button[@class='black-close-btn']").isVisible({timeout:10000})){
    await this.page.locator("//button[@class='black-close-btn']").click();
  }
 
  await this.page.waitForTimeout(3000);
  await navigationPromise;
}

async navigateToDivBuilder(){
  const navigationPromise = this.page.waitForEvent('load');
  await this.page.locator("//a[contains(text(),'Div Builder')]").click();
  await navigationPromise;
}

async editTheDivBuilder(divBuilder:string){
  //const navigationPromise = this.page.waitForEvent('load');
  const divBuilderLower = divBuilder.toLowerCase();
    await this.page.locator("//a[@href='#div']").click();
  await this.page.locator("//input[@placeholder='Search Divs']").fill(divBuilder);
  await this.page.locator("//input[@placeholder='Search Divs']/following-sibling::button").click();
  await expect(this.page.locator("//div[@class='table-content-item']/input[@type='checkbox']")).toHaveCount(1,{timeout:5000});
  await this.page.locator("(//div[@class='table-content-item']//a[contains(text(),'Edit')])[1]").click();
  await this.page.waitForTimeout(5000);
}

async refreshTheDivBuilder(divBuilder:string){
  //const navigationPromise = this.page.waitForEvent('load');
  const divBuilderLower = divBuilder.toLowerCase();
 await Promise.all([
  this.page.waitForResponse(response => 
    response.url().includes('/update') && 
    response.status() === 200,
    { timeout: 30000 } 
  ),
  await this.page.locator("//button[contains(@class,'refresh-button')]").last().click()
])
await this.page.locator("//button[contains(@class,'refresh-button')]").last().click()
await this.page.waitForTimeout(2000)
}

async navigateToPreviewPage(divBuilder:string,context:BrowserContext,rowType:string){
  const divBuilderLower = divBuilder.toLowerCase();
  const divBuilderid = await this.page.locator("//div[contains(translate(text(), 'ABCDEFGHIJKLMNOPQRSTUVWXYZ', 'abcdefghijklmnopqrstuvwxyz'),'"+divBuilderLower+"')]/parent::div/div[5]").innerText();
  await this.page.locator("//a[contains(text(),'View Preview')]").click();
  await context.waitForEvent('page');
  const previewPage = context.pages()[context.pages().length - 1];
  //const previewPage = await context.newPage();
  await previewPage.waitForLoadState('networkidle');
  await previewPage.waitForTimeout(5000);
  if(rowType.includes("Terms & Conditions")){
    const termsLink = previewPage.locator("//div[contains(text(), 'Terms and Conditions') or contains(text(), 'Terms & Conditions')]").last();
    await expect(termsLink).toBeVisible({timeout: 5000});
    //const element = previewPage.locator("//div[matches(text(), '^.*Terms\s*(and|&)\s*Conditions.*$', 'i')]").last();
    
  }
  else if(rowType.includes("Branded Footer")){
    const element = previewPage.locator("//div[@class='ds-branded-footer-row']").last();
    await expect(element).toBeVisible({timeout: 5000});
  }
  else if(rowType.includes("Map Section")){
    const element = previewPage.locator("//div[@class='StyledComponents__MapSectionInnerWrapper-sc-1ikjpym-1 haa-Dpv']").last();
    await expect(element).toBeVisible({timeout: 5000});
  }
  else if(rowType.includes("Raw Text")){
    const element = previewPage.locator("//div[@class='ds-raw-content-row']/div[text()='Random Text Displayed']").last();
    await expect(element).toBeVisible({timeout: 5000});
  }
  await previewPage.close();
}

async clearCreatedDiv(divBuilder:string,rowType:string){
  await this.page.reload();
  await this.editTheDivBuilder(divBuilder);
await this.page.locator("//div[@class='card-header click-drag-row']").last().waitFor({timeout:3000});
await this.page.locator("//div[@class='d-flex align-items-center'] //div[contains(text(),'"+rowType+"')]/following-sibling::div/button").last().click();
const selector = "//button[contains(text(),'Cancel Div Editor')]";
await this.page.waitForSelector("button:has-text('Cancel Div Editor'):enabled", { timeout:5000 });
await this.saveDivWithoutDetails();
await this.page.waitForTimeout(3000)
}

async navigateToNewRow(){
  const countOfRowsBefore = await this.page.locator("//div[@class='card-header click-drag-row']").count();
  await this.page.locator("//a[contains(text(),'Create a new row')]").click({timeout:30000})
  console.log(countOfRowsBefore)
  return countOfRowsBefore
  }

async createNewRow(rowName:string,rowType:string){
  await this.page.locator("//label[contains(text(),'Row Name')]/following-sibling::input").fill(rowName);
  const selectElement = await this.page.locator("//select[@id='type']")
  await selectElement.click();
  //await this.page.locator(`select#type option`).filter({ hasText: rowType }).click();
  const options = await this.page.locator("select#type option").all();
  let optionFound = false;
  
  for (const option of options) {
    const optionText = await option.textContent();
    if (optionText && optionText.toLowerCase().includes(rowType.toLowerCase())) {
      const value = await option.getAttribute('value');
      await this.page.locator("select#type").selectOption(value || '');
      optionFound = true;
      break;
    }
  }
  
  if (!optionFound) {
    console.warn(`Option containing text "${rowType}" not found in dropdown`);
  }
  if(rowType.toLowerCase().includes("terms & conditions")){
     await this.page.locator("//select[@id='terms_and_conditions_id']").click();
     await this.page.keyboard.press('ArrowDown');
     await this.page.keyboard.press('Enter');
     await this.page.locator("//button[contains(text(),'Edit Terms & Conditions')]").waitFor({timeout:6000}); 
  }
  else if(rowType.toLowerCase().includes("raw text")){
    await this.page.locator("//textarea[@id='content']").fill("Random Text Displayed")
 }
}

async saveRow(){
  await this.page.waitForTimeout(2000);
  await this.page.locator("//button[contains(text(),'Save Row')]").click();
}

async saveDiv(count:string){
  const previousCount = parseInt(count);
  await this.page.waitForTimeout(6000);
  const countOfRowsAfter = await this.page.locator("//div[@class='card-header click-drag-row']").count();
  console.log("Previous count:", previousCount);
  console.log("Current count:", countOfRowsAfter);
  //const countOfRowsAfter = await this.page.locator("//div[@class='card-header click-drag-row']").count();
  console.log(countOfRowsAfter)
  await this.page.waitForTimeout(6000);
  await expect(countOfRowsAfter).toBe(previousCount + 1);
  await this.page.locator("//button[contains(text(),'Save Div')]").click();
}

async saveDivWithoutDetails(){
  await this.page.locator("//button[contains(text(),'Save Div')]").click();
}

async searchAndSelectDivBuilder(divbuilder:string){
  const navigationPromise = this.page.waitForEvent('load');
  //a[contains(@href, '/client/') and contains(@href, '/div-builder')]
  await this.page.locator("//a[contains(@href, '/client/') and contains(@href, '/div-builder')]").click();
  await navigationPromise;
  // await this.page.locator("//a[@id='div-tab']").click();
  // await this.page.waitForResponse(response => {
  //   const url = response.url();
  //   return url.includes('service-offers.test.tradepending.com/livewire/message/div-builder') && 
  //          response.status() === 200;
  // }, { timeout: 30000 });
  // await this.page.waitForTimeout(2000);
  // await this.page.locator("//input[@placeholder='Search Divs']").fill(divbuilder);
  // await this.page.locator("//input[@placeholder='Search Divs']/following-sibling::button").click();
  // await this.page.waitForResponse(response => {
  //   const url = response.url();
  //   return url.includes('service-offers.test.tradepending.com/livewire/message/drive-service-divs') && 
  //          response.status() === 200;
  // }, { timeout: 30000 });
  // await this.page.waitForTimeout(3000);
  // await this.page.locator("//a[@data-divid='2940']").click();
  // await this.page.locator("//label[contains(text(),'Drive Service Div Name')]/following-sibling::input[@id='name']").waitFor();
}

async assignBannerToDivBuilder(banner:string,divbuilder:string){
  await this.page.locator("//a[@id='row-tab']").click();
  await this.page.waitForTimeout(3000);
  await this.page.locator("//input[@placeholder='Search']").fill(divbuilder);
  await this.page.locator("//input[@placeholder='Search']/following-sibling::button").click();
  
  const locator = this.page.locator("//div[contains(@*[name()='wire:key'], 'drive-service-row-')]/div/a[contains(text(),'Edit')]");

  await expect(locator).toHaveCount(1, { timeout: 30000 });

  await Promise.all([
    this.page.waitForResponse(response => 
      response.url().includes('/update') && 
      response.status() === 200,
      { timeout: 30000 } 
    ),
    await this.page.locator("//div[contains(@*[name()='wire:key'], 'drive-service-row-')]/div/a[contains(text(),'Edit')]").click()
  ])

  await Promise.all([
    this.page.waitForResponse(response => 
      response.url().includes('/update') && 
      response.status() === 200,
      { timeout: 30000 } 
    ),
    await this.page.locator("//button[contains(text(),'Edit Banner List')]").click()
  ])

  // await this.page.waitForResponse(response => {
  //   const url = response.url();
  //   return url.includes('service-offers.test.tradepending.com/livewire/message/banner-list-editor') && 
  //          response.status() === 200;
  // }, { timeout: 30000 })
  await this.page.locator("//button[@data-target='#add-banners-to-modal']").click();
  await this.page.locator(`//th[contains(text(),'${banner}')]/following-sibling::td/a[contains(text(),'Add')]`).last().click();
  const removeLink =  await this.page.locator(`//th[contains(text(),'${banner}')]/following-sibling::td/a`)
  await expect(removeLink).toContainText("Remove",{timeout:20000});
  await this.page.locator("//button[@id='close-add-banners-to-modal']").click();
  await Promise.all([
    this.page.waitForResponse(response => 
      response.url().includes('/update') && 
      response.status() === 200,
      { timeout: 30000 } 
    ),
    await this.page.locator("//button[@*[name()='wire:click']='saveBannerList']").click()
  ])
  await Promise.all([
    this.page.waitForResponse(response => 
      response.url().includes('/update') && 
      response.status() === 200,
      { timeout: 30000 } 
    ),
  await this.page.locator("//button[contains(text(),'Save Row')]").click()
  ])
}


async validateBannerSlide(banner:string){
await this.page.locator("(//input[@placeholder='Search'])[1]").fill(banner);
await this.page.locator("(//input[@placeholder='Search'])[1]/following-sibling::button").click();
// await this.page.waitForResponse(response => {
//   const url = response.url();
//   return url.includes('service-offers.test.tradepending.com/livewire/message/client-banner-slides') && 
//          response.status() === 200;
// }, { timeout: 30000 });
await this.page.waitForTimeout(3000);
await this.page.isVisible(`//th[contains(text(),"${banner}")]`);
}

async createBanner(banner:string,days:string){
  const navigationPromise = this.page.waitForEvent('load');
 
  await this.page.locator("//a[contains(@href, '/client/') and contains(@href, '/banners')]").click();
  await navigationPromise;
  await this.page.locator("//a[contains(@href, '/client/') and contains(@href, '/create-banner-slide')]").click();
  await navigationPromise;
  await this.page.locator("//div[@class='content-box'] //input[@id='name']").waitFor();
  await this.page.locator("//div[@class='content-box'] //input[@id='name']").click();
  const selectors = [
    "input#name",
    "input[name='name']",
    "//div[@class='content-box']//input[@id='name']",
    "//label[text()='Name']/following-sibling::input",
    "//div[contains(@class, 'mb-4')]//input[@id='name']"
  ];

  for (const selector of selectors) {
    try {
      await this.page.waitForTimeout(1000);
      await this.page.locator(selector).pressSequentially(banner);
      //await this.page.fill(selector, banner, { timeout: 5000 });
      console.log(`Successfully filled input using selector: ${selector}`);
      break;
    } catch (error) {
      console.log(`Failed to fill input using selector: ${selector}`);
    }
  }
  await this.page.locator("//label[@for='coupon_offer_id']/following-sibling::div//button[contains(@class, 'dropdown-toggle')]").click();
  await this.page.locator("(//div[@class='inner show']/ul/li)[2]").waitFor();
  await this.page.locator("(//div[@class='inner show']/ul/li)[2]").click();
 
  await this.page.locator("input#banner-lifespan-standard").click();
  // await this.page.waitForResponse(response => {
  //   const url = response.url();
  //   return url.includes('service-offers.test.tradepending.com/livewire/message/banner-slide-editor') && 
  //          response.status() === 200;
  // }, { timeout: 30000 });
  await this.page.waitForTimeout(3000);

 // Wait for the date input to be visible
await this.page.waitForSelector("input#banner-expiration-date", { state: 'visible' });
await this.page.waitForTimeout(2000);
// Tab to the calendar icon
for (let i = 0; i < 4; i++) {
  await this.page.keyboard.press('Tab');
  await this.page.waitForTimeout(500); // Short pause between tabs
}

// Press Enter to open the calendar
await this.page.keyboard.press('Enter');

// Use keyboard to navigate and set the date
await this.page.keyboard.press('Home'); // Go to the first day of the month
for (let i = 0; i < parseInt(days, 10); i++) {
  await this.page.keyboard.press('ArrowRight');
}
await this.page.keyboard.press('Enter');

// Wait for any potential asynchronous updates
await this.page.waitForTimeout(1000);

  // // Set the value of the expiration date input
await this.page.locator("//button[contains(text(),'Select Banner Image')]").click();
await this.page.locator("(//div[@class='modal-dialog'] //button[contains(text(),'Select')])[1]").click();
await this.page.locator("(//button[contains(text(),'Save')])[1]").click();
await this.page.waitForTimeout(5000);
await this.page.locator("//a[contains(@href, '/client/') and contains(@href, '/create-banner-slide')]").waitFor();
}

async calculateDateFromToday(daysFromToday: string): Promise<string> {
  const today = new Date();
  const days = parseInt(daysFromToday, 10);
  const newDate = new Date(today.getTime() + days * 24 * 60 * 60 * 1000);
  return newDate.getDate().toString();
}

async createBannerWithStartDate(banner,startDate:string,days:string){
  const navigationPromise = this.page.waitForEvent('load');
  await this.page.locator("//a[contains(@href, '/client/') and contains(@href, '/banners')]").click();
  await navigationPromise;
  await this.page.locator("//a[contains(@href, '/client/') and contains(@href, '/create-banner-slide')]").click();
  await navigationPromise;
  await this.page.locator("//div[@class='content-box'] //input[@id='name']").waitFor();
  await this.page.locator("//div[@class='content-box'] //input[@id='name']").click();
  const selectors = [
    "input#name",
    "input[name='name']",
    "//div[@class='content-box']//input[@id='name']",
    "//label[text()='Name']/following-sibling::input",
    "//div[contains(@class, 'mb-4')]//input[@id='name']"
  ];

  for (const selector of selectors) {
    try {
      await this.page.waitForTimeout(1000);
      await this.page.locator(selector).pressSequentially(banner);
      //await this.page.fill(selector, banner, { timeout: 5000 });
      console.log(`Successfully filled input using selector: ${selector}`);
      break;
    } catch (error) {
      console.log(`Failed to fill input using selector: ${selector}`);
    }
  }
  await this.page.locator("//label[@for='coupon_offer_id']/following-sibling::div//button[contains(@class, 'dropdown-toggle')]").click();
  await this.page.locator("(//div[@class='inner show']/ul/li)[2]").waitFor();
  await this.page.locator("(//div[@class='inner show']/ul/li)[2]").click();

  await this.page.waitForSelector("input#start_date", { state: 'visible' });

// Tab to the calendar icon
for (let i = 0; i < 4; i++) {
  await this.page.keyboard.press('Tab');
  await this.page.waitForTimeout(500); // Short pause between tabs
}

// Press Enter to open the calendar
await this.page.keyboard.press('Enter');

const startDateFromToday=await this.calculateDateFromToday(startDate);
for (let i = 0; i < parseInt(startDate, 10); i++) {
  await this.page.keyboard.press('ArrowRight');
}
await this.page.keyboard.press('Enter');

// Wait for any potential asynchronous updates
await this.page.waitForTimeout(1000);

 
  await this.page.locator("input#banner-lifespan-standard").click();
  // await this.page.waitForResponse(response => {
  //   const url = response.url();
  //   return url.includes('service-offers.test.tradepending.com/livewire/message/banner-slide-editor') && 
  //          response.status() === 200;
  // }, { timeout: 30000 });
  await this.page.waitForTimeout(3000);

 // Wait for the date input to be visible
await this.page.waitForSelector("input#banner-expiration-date", { state: 'visible' });

// Tab to the calendar icon
for (let i = 0; i < 4; i++) {
  await this.page.keyboard.press('Tab');
  await this.page.waitForTimeout(500); // Short pause between tabs
}

// Press Enter to open the calendar
await this.page.keyboard.press('Enter');

// Use keyboard to navigate and set the date
await this.page.keyboard.press('Home'); // Go to the first day of the month
for (let i = 0; i < parseInt(days, 10); i++) {
  await this.page.keyboard.press('ArrowRight');
}
await this.page.keyboard.press('Enter');

// Wait for any potential asynchronous updates
await this.page.waitForTimeout(1000);

  // // Set the value of the expiration date input
await this.page.locator("//button[contains(text(),'Select Banner Image')]").click();
await this.page.locator("(//div[@class='modal-dialog'] //button[contains(text(),'Select')])[1]").click();
await this.page.locator("(//button[contains(text(),'Save')])[1]").click();
await this.page.waitForTimeout(5000);
//a[contains(@href, '/client/') and contains(@href, '/create-banner-slide')]
await this.page.locator("//a[contains(@href, '/client/') and contains(@href, '/create-banner-slide')]").waitFor();
}
async navigateToProfile(){
  const navigationPromise = this.page.waitForEvent('load');
  await this.page.locator("//a[contains(text(),'Profile')]").last().click();
  await navigationPromise;
}

async sendToucPointReport(){
  await Promise.all([
    this.page.waitForResponse(response => 
      response.url().includes('/update') && 
      response.status() === 200,
      { timeout: 30000 } 
    ),
    await this.page.locator("//button[contains(text(),'Send Touchpoint Report')]").click()
  ])
  

}

async navigateToColumnAndExportFilter(){
  await this.page.locator("//button[contains(text(),'Columns, Filter')]").waitFor({timeout:10000});
  await this.page.locator("//button[contains(text(),'Columns, Filter')]").click();
}
}
