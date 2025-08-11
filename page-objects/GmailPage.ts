import { Page, BrowserContext, expect, Browser } from '@playwright/test';
import { time } from 'console';
import { stat } from 'fs';
import { Reusablecode } from '../utilities/Reusable';
import exp from 'constants';

export class GmailPage {
  private page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  async setPage(page: Page) {
    this.page = page;
  }

  async loginToGmail(context:BrowserContext){
    const gmailPage = await context.newPage();
    await gmailPage.goto('https://mail.google.com');

    // Login to Gmail if necessary
    if (await gmailPage.locator('#identifierId').isVisible()) {
        const navigationPromise = gmailPage.waitForEvent('load');
      await gmailPage.fill('#identifierId', 'gautham@tradepending.com');
      await gmailPage.click('#identifierNext');
      await gmailPage.fill('input[type="password"]', 'Shalujuly@2024');
      await gmailPage.click('#passwordNext');
      try {
        await gmailPage.waitForSelector("input[name='totpPin']", { 
            timeout: 10000, 
            state: 'visible' 
        });
        // Element is now definitely visible
        const reusableCode = new Reusablecode();
        const mfacodeGmail = await reusableCode.getMFACodeGoogle();
        await gmailPage.locator("input[name='totpPin']").fill(mfacodeGmail);
        await gmailPage.click("#totpNext");
    } catch (error) {
        console.log('TOTP not required');
    }
      await navigationPromise;
    }
    return gmailPage;
  }

  async searchForEmail(context:BrowserContext,gmailPage:Page,email:string,subject:string){
    await gmailPage.fill('input[aria-label="Search mail"]', "to:("+email+") Check out this "+subject+"");
    await gmailPage.press('input[aria-label="Search mail"]', 'Enter');
    await gmailPage.waitForTimeout(3000);
    //Wait for the search results to load
  await gmailPage.waitForSelector('div[role="main"] table[role="grid"]');
  await this.enterDetailEmail(gmailPage,email);
  await this.selectEmailFromMultiplEmails(gmailPage,email);
  }
  
  async validateDetailsInValueTrackerEmail(context:BrowserContext,gmailPage:Page,email:string,miles:string){
    const emailPart = email.split("@")[0];
    const milesText = await gmailPage.locator("//div[@role='listitem'] //span[@name='"+emailPart+"']/ancestor::table/parent::div/parent::div //span[contains(text(),'FWD')]/parent::p/following-sibling::p/span").textContent();
    const cleanedMilesText = milesText?.replace(/,/g, '');
    console.log(cleanedMilesText);
    await expect(async () => {
      expect(cleanedMilesText, 
        `Expected miles to be displayed as ${miles}.\n` 
      ).toContain(miles);
    }).toPass({ timeout: 5000 });
    const [newPage] = await Promise.all([
      context.waitForEvent('page'),
      await gmailPage.locator("//div[@role='listitem'] //b/span[@name='"+emailPart+"']/ancestor::table/parent::div/parent::div //a[contains(@href,'manage-subscription')]").click() // Clicks the last "View entire message" link
    ]);
    newPage.waitForSelector("div");
    
  }


  async selectEmailFromMultiplEmails(gmailPage:Page,email:string){
  // Wait for emails to be loaded
  await gmailPage.waitForSelector('div[role="list"]');
  
  const emailPart = email.split("@")[0];
  console.log("Email part is::"+emailPart)
  // Find all email items

      // Find the expand button within this email item
      const expandButton = await gmailPage.locator("//div[@role='listitem'] //b/span[@name='"+emailPart+"']/ancestor::table/parent::div/parent::div //div[@aria-label='Show trimmed content'][@aria-expanded='false']");
      console.log(await expandButton.count());
      // Check if expand button exists before clicking
      if (await expandButton.count() > 0) {
        await expandButton.first().scrollIntoViewIfNeeded();
        await expandButton.first().click();
        // Wait for expansion animation
        await gmailPage.waitForTimeout(500);
      }
    }

  

  async enterDetailEmail(gmailPage:Page,email:string){
    const emailRows = await gmailPage.$$('div[role="main"] table[role="grid"] tr[role="row"]');
  if (emailRows.length > 0) {
   // Click the first email (index 1 because index 0 might be the header)
   await emailRows[0].click();
 } else {
   throw new Error('No emails found in search results');
 }

 await gmailPage.waitForTimeout(2000);

// Check if the expand button exists (indicating the email is collapsed)
const expandButton = await gmailPage.$('//button[@aria-label="Expand all"]');

if (expandButton) {
  console.log('Email is collapsed. Expanding...');
  await expandButton.click();
  // Wait for the expansion animation to complete
  await gmailPage.waitForTimeout(1000);
} else {
  console.log('Email is already expanded or expand button not found.');
}

if(await gmailPage.locator("//span[@email='"+email+"']/ancestor::table/parent::div/parent::div[@class='gs'] //div[@aria-label='Show trimmed content']").isVisible()){
  await gmailPage.locator("//span[@email='"+email+"']/ancestor::table/parent::div/parent::div[@class='gs'] //div[@aria-label='Show trimmed content']").click();
}


  }


  async validateSharedAutobio(context: BrowserContext,arg1:string,arg2:string,gmailPage:Page){
    await gmailPage.fill('input[aria-label="Search mail"]', "to:("+arg2+") Check out this "+arg1+"");
    await gmailPage.press('input[aria-label="Search mail"]', 'Enter');
    await gmailPage.waitForTimeout(3000);
    //Wait for the search results to load
  await gmailPage.waitForSelector('div[role="main"] table[role="grid"]');
  
  await this.enterDetailEmail(gmailPage,arg2);

  if(await gmailPage.locator("//span[@email='"+arg2+"']/ancestor::table/parent::div/parent::div[@class='gs'] //div[@aria-label='Show trimmed content']").isVisible()){
    await gmailPage.locator("//span[@email='"+arg2+"']/ancestor::table/parent::div/parent::div[@class='gs'] //div[@aria-label='Show trimmed content']").click();
  }

 // Get all "View entire message" links
 const viewEntireMessageLinks = gmailPage.locator("//span[text()='View Detailed Records']");
  // Wait for a new page to be created
  const [newPage] = await Promise.all([
    context.waitForEvent('page'),
    viewEntireMessageLinks.last().click() // Clicks the last "View entire message" link
  ]);
  // Wait for the new page to load
  await newPage.waitForLoadState();
  await this.validateOpenedAutoBioFromEmail(newPage);
  await gmailPage.bringToFront();
    // Wait for the delete button to be visible and click it
  await gmailPage.locator("//input[@placeholder='Search mail']").click();
  await gmailPage.locator("//div[@data-tooltip='Support']/a").click();
const deleteButtonSelector = "(//div[@class='G-Ni G-aE J-J5-Ji']/div[contains(@class,'T-I J-J5-Ji nX')])[2]";
await gmailPage.waitForSelector(deleteButtonSelector, { state: 'visible' });

// Hover over the delete button to trigger any necessary styles or events
await gmailPage.hover(deleteButtonSelector);

// Click the delete button
await gmailPage.click(deleteButtonSelector);

// Wait for a moment to ensure the deletion is processed
await gmailPage.waitForTimeout(2000);

    console.log('Email deleted successfully');
  await gmailPage.close();
  }

  async validateOpenedAutoBioFromEmail(page:Page){
    await expect(page.locator("//iframe[contains(@src,'apps/autobio')]").first()).toBeVisible({timeout:30000});
    await page.close();
  }

  async validateBannerInExpiringSection(context: BrowserContext,banner:string,startDate:string,days:string){
  const gmailPage = await this.loginToGmail(context);
   //Locate and click the latest email with the specific subject
   await gmailPage.fill('input[aria-label="Search mail"]', 'Review Your Service Offers Before Month');
   await gmailPage.press('input[aria-label="Search mail"]', 'Enter');
   await gmailPage.waitForTimeout(5000);
  //Wait for the search results to load
  //await gmailPage.waitForSelector('div[role="main"] table[role="grid"]', { timeout: 180000 });
     // Find all email rows
  const emailRows = await gmailPage.$$('div[role="main"] table[role="grid"] tr[role="row"]');
     if (emailRows.length > 0) {
      // Click the first email (index 1 because index 0 might be the header)
      await emailRows[0].click();
    } else {
      throw new Error('No emails found in search results');
    }

//  // Wait for the "View entire message" links to be present
//  await gmailPage.waitForSelector("//a[text()='View entire message']");

//  // Get all "View entire message" links
//  const viewEntireMessageLinks = gmailPage.locator("//a[text()='View entire message']");

//  // Get the count of links (optional, for error handling)
//  const countOfMessgLinks = await viewEntireMessageLinks.count();
 
//   // Wait for a new page to be created
//   const [newPage] = await Promise.all([
//     context.waitForEvent('page'),
//     viewEntireMessageLinks.last().click() // Clicks the last "View entire message" link
//   ]);
//   // Wait for the new page to load
//   await newPage.waitForLoadState();

if(await gmailPage.locator("//div[@role='listitem'][last()] //div[@aria-label='Show trimmed content'][@aria-expanded='false']").isVisible({timeout:3000})){
  await gmailPage.locator("//div[@role='listitem'][last()] //div[@aria-label='Show trimmed content'][@aria-expanded='false']").last().click();
}


  if(parseInt(startDate)==0){
    if(parseInt(days)<=45){
      expect(gmailPage.locator(`//div[@role='listitem'][last()] //span[text()='Expiring Soon']/ancestor::table[1]/ancestor::table[1] //td[text()='${banner}']`)).toBeVisible({timeout:5000});
    }
    else if(parseInt(days)>45){
      expect(gmailPage.locator(`//div[@role='listitem'][last()] //span[text()='Expiring Soon']/ancestor::table[1]/ancestor::table[1] //td[text()='${banner}']`)).toBeHidden({timeout:5000});
      console.log("not visible")
    }
  }
  else if(parseInt(startDate)!=0){
    expect(gmailPage.locator(`//span[text()='Expiring Soon']/ancestor::table[1]/ancestor::table[1] //td[text()='${banner}']`)).toBeHidden({timeout:5000});
    console.log("not visible")
  }
  

}

async retrieveConfirmationCode(context: BrowserContext): Promise<string> {
  const gmailPage = await context.newPage();
    await gmailPage.goto('https://mail.google.com');

    // Login to Gmail if necessary
    if (await gmailPage.locator('#identifierId').isVisible()) {
        const navigationPromise = gmailPage.waitForEvent('load');
      await gmailPage.fill('#identifierId', 'gautham@tradepending.com');
      await gmailPage.click('#identifierNext');
      await gmailPage.fill('input[type="password"]', 'Shalujuly@2024');
      await gmailPage.click('#passwordNext');
      try {
        await gmailPage.waitForSelector("input[name='totpPin']", { 
            timeout: 10000, 
            state: 'visible' 
        });
        // Element is now definitely visible
        const reusableCode = new Reusablecode();
        const mfacodeGmail = await reusableCode.getMFACodeGoogle();
        await gmailPage.locator("input[name='totpPin']").fill(mfacodeGmail);
        await gmailPage.click("#totpNext");
    } catch (error) {
        console.log('TOTP not required');
    }
      await navigationPromise;
    }

    await gmailPage.fill('input[aria-label="Search mail"]', 'Confirmation Code');
    await gmailPage.press('input[aria-label="Search mail"]', 'Enter');
    await gmailPage.waitForTimeout(3000);
    // Wait for the search results to load
    await gmailPage.waitForSelector('div[role="main"] table[role="grid"]');
  
    // Find all email rows
    const emailRows = await gmailPage.$$('div[role="main"] table[role="grid"] tr[role="row"]');
  
    if (emailRows.length > 0) {
      // Click the first email (index 1 because index 0 might be the header)
      await emailRows[0].click();
    } else {
      throw new Error('No emails found in search results');
    }

     // Wait for the email content to load
     await gmailPage.waitForSelector('div[role="main"] div[role="listitem"]');

    // Extract the verification code
    const emailBody = await gmailPage.locator('div[role="listitem"]').first().innerText();
    const codeMatch = emailBody.match(/\b\d{6}\b/);
    const verificationCode = codeMatch ? codeMatch[0] : '';

    if (!verificationCode) {
      throw new Error('Verification code not found in email');
    }
    await gmailPage.close();
    return verificationCode;
}

async loginToGmailApp(context:BrowserContext){
  const gmailPage = await context.newPage();
  await gmailPage.waitForTimeout(2000);
  await gmailPage.goto('https://mail.google.com');

  // Login to Gmail if necessary
  if (await gmailPage.locator('#identifierId').isVisible()) {
    const navigationPromise = gmailPage.waitForEvent('load');
    await gmailPage.fill('#identifierId', 'gautham@tradepending.com');
    await gmailPage.click('#identifierNext');
    await gmailPage.fill('input[type="password"]', 'Shalujuly@2024');
    await gmailPage.click('#passwordNext');
    try {
      await gmailPage.waitForSelector("input[name='totpPin']", { 
          timeout: 10000, 
          state: 'visible' 
      });
      // Element is now definitely visible
      const reusableCode = new Reusablecode();
      const mfacodeGmail = await reusableCode.getMFACodeGoogle();
      await gmailPage.locator("input[name='totpPin']").fill(mfacodeGmail);
      await gmailPage.click("#totpNext");
  } catch (error) {
      console.log('TOTP not required');
  }
    await navigationPromise;
  }
  return gmailPage;
}

async retrievePaymentCertificate(gmailPage:Page,email:string){
  await gmailPage.fill('input[aria-label="Search mail"]', "to:("+email+") your payment certificate");
  await gmailPage.press('input[aria-label="Search mail"]', 'Enter');
  await gmailPage.waitForTimeout(3000);
  await gmailPage.waitForSelector('div[role="main"] table[role="grid"]');
  await this.enterDetailEmail(gmailPage,email);
}

async clickOnCertificateLinkInEmail(context:BrowserContext,gmailPage:Page){
  const [newPage] = await Promise.all([
    context.waitForEvent('page'),
    await gmailPage.locator('a:has-text("Certificate")').last().click()
    //gmailPage.locator("//a[contains(text(),'My Certificate')]").click()
  ]);
  gmailPage.close();
  return newPage;
}

async validateCertificatePageOpened(page:Page,linkPage:string){
  if(linkPage.toLowerCase()=="approve"){
    await  expect(page.locator("//app-certificate-header/following-sibling::div //h4[contains(text(),'Prequalification Certificate')]") ).toBeVisible();
  }
  else if(linkPage.toLowerCase()=="explore" || linkPage.toLowerCase()=="reveal"){
    await  expect(page.locator("//app-certificate-header/following-sibling::div //h4[contains(text(),'Payment Certificate')]") ).toBeVisible();
  }
 
}

async modifyURLParamsAndValidateCodeConfirmation(page:Page){
  const url = new URL(page.url());
url.searchParams.set('expires', '');
url.searchParams.set('signature', '');

await page.goto(url.toString());
await page.waitForTimeout(3000);
await expect(page.locator("//input[@id='verificationCodeConfirmation']")).toBeVisible();
// await page.close();
}


  async retrieveVerificationCode(context: BrowserContext): Promise<string> {
    const gmailPage = await context.newPage();
    await gmailPage.waitForTimeout(2000);
    await gmailPage.goto('https://mail.google.com');

    // Login to Gmail if necessary
    if (await gmailPage.locator('#identifierId').isVisible()) {
        const navigationPromise = gmailPage.waitForEvent('load');
      await gmailPage.fill('#identifierId', 'gautham@tradepending.com');
      await gmailPage.click('#identifierNext');
      await gmailPage.fill('input[type="password"]', 'Shalujuly@2024');
      await gmailPage.click('#passwordNext');
      try {
        await gmailPage.waitForSelector("input[name='totpPin']", { 
            timeout: 10000, 
            state: 'visible' 
        });
        // Element is now definitely visible
        const reusableCode = new Reusablecode();
        const mfacodeGmail = await reusableCode.getMFACodeGoogle();
        await gmailPage.locator("input[name='totpPin']").fill(mfacodeGmail);
        await gmailPage.click("#totpNext");
    } catch (error) {
        console.log('TOTP not required');
    }
      await navigationPromise;
    }

    await gmailPage.fill('input[aria-label="Search mail"]', 'Verification Code');
    await gmailPage.press('input[aria-label="Search mail"]', 'Enter');
    await gmailPage.waitForTimeout(3000);
    // Wait for the search results to load
    await gmailPage.waitForSelector('div[role="main"] table[role="grid"]');
  
    // Find all email rows
    const emailRows = await gmailPage.$$('div[role="main"] table[role="grid"] tr[role="row"]');
  
    if (emailRows.length > 0) {
      // Click the first email (index 1 because index 0 might be the header)
      await emailRows[0].click();
    } else {
      throw new Error('No emails found in search results');
    }

     // Wait for the email content to load
     await gmailPage.waitForSelector('div[role="main"] div[role="listitem"]');

    // Extract the verification code
    const emailBody = await gmailPage.locator('div[role="listitem"]').first().innerText();
    const codeMatch = emailBody.match(/\b\d{6}(?:\d{2})?\b/)
    //const codeMatch = emailBody.match(/\b\d{4}(\d{2})?\b/);
    const verificationCode = codeMatch ? codeMatch[0] : '';

    if (!verificationCode) {
      throw new Error('Verification code not found in email');
    }

    await gmailPage.close();

    return verificationCode;
  }

  async validateValueWatchFieldsInEmail(context:BrowserContext,email:string,expectedMileage:string){
    const gmailPage = await context.newPage();
    await gmailPage.waitForTimeout(45000);
    await gmailPage.goto('https://mail.google.com');

    // Login to Gmail if necessary
    if (await gmailPage.locator('#identifierId').isVisible()) {
        const navigationPromise = gmailPage.waitForEvent('load');
      await gmailPage.fill('#identifierId', 'gautham@tradepending.com');
      await gmailPage.click('#identifierNext');
      await gmailPage.fill('input[type="password"]', 'Shalujuly@2024');
      await gmailPage.click('#passwordNext');
      try {
        await gmailPage.waitForSelector("input[name='totpPin']", { 
            timeout: 10000, 
            state: 'visible' 
        });
        // Element is now definitely visible
        const reusableCode = new Reusablecode();
        const mfacodeGmail = await reusableCode.getMFACodeGoogle();
        await gmailPage.locator("input[name='totpPin']").fill(mfacodeGmail);
        await gmailPage.click("#totpNext");
    } catch (error) {
        console.log('TOTP not required');
    }
      await navigationPromise;
    }
    await gmailPage.waitForTimeout(2000);
    await gmailPage.fill('input[aria-label="Search mail"]', "to:("+email+") Current Estimate");
    await gmailPage.press('input[aria-label="Search mail"]', 'Enter');
    await gmailPage.waitForTimeout(3000);
    // Wait for the search results to load
    await gmailPage.waitForSelector('div[role="main"] table[role="grid"]');
  
    // Find all email rows
    const emailRows = await gmailPage.$$('div[role="main"] table[role="grid"] tr[role="row"]');
  
    if (emailRows.length > 0) {
      // Click the first email (index 1 because index 0 might be the header)
      await emailRows[0].click();
    } else {
      throw new Error('No emails found in search results');
    }
    await gmailPage.waitForSelector('div[role="main"] div[role="listitem"]',{timeout:6000});
    await gmailPage.waitForTimeout(2000);
    await this.selectEmailFromMultiplEmails(gmailPage,email);
    const emailPart = email.split("@")[0];
    console.log(emailPart);
    const emailContentBlock = gmailPage.locator("//div[@role='listitem'] //b/span[@name='"+emailPart+"']/ancestor::div[@role='listitem']");
    const mileageTextArray = await emailContentBlock.locator("//span[contains(.,'Based on')]").allInnerTexts();
    console.log('Found mileage text in specific email:', mileageTextArray);
    let actualMileage: string | null = null;
    for (const text of mileageTextArray) {
      // Extract number from text like "Based on 5,000 Miles"
      const match = text.replace(/,/g, '').match(/(\d+)\s*miles?/i);
      if (match) {
        actualMileage = match[1];
        break;
      }
    }
    if (actualMileage) {
      console.log(`Expected: ${expectedMileage}, Found: ${actualMileage}`);
      await expect(actualMileage).toBe(expectedMileage);
    } else {
      throw new Error('No mileage value found in email');
    }
  }

  async retrieveVerificationCodeValueTrade(context: BrowserContext): Promise<string> {
    const gmailPage = await context.newPage();
    await gmailPage.waitForTimeout(2000);
    await gmailPage.goto('https://mail.google.com');

    // Login to Gmail if necessary
    if (await gmailPage.locator('#identifierId').isVisible()) {
        const navigationPromise = gmailPage.waitForEvent('load');
      await gmailPage.fill('#identifierId', 'gautham@tradepending.com');
      await gmailPage.click('#identifierNext');
      await gmailPage.fill('input[type="password"]', 'Shalujuly@2024');
      await gmailPage.click('#passwordNext');
      try {
        await gmailPage.waitForSelector("input[name='totpPin']", { 
            timeout: 10000, 
            state: 'visible' 
        });
        // Element is now definitely visible
        const reusableCode = new Reusablecode();
        const mfacodeGmail = await reusableCode.getMFACodeGoogle();
        await gmailPage.locator("input[name='totpPin']").fill(mfacodeGmail);
        await gmailPage.click("#totpNext");
    } catch (error) {
        console.log('TOTP not required');
    }
      await navigationPromise;
    }

    await gmailPage.fill('input[aria-label="Search mail"]', 'Verification Code');
    await gmailPage.press('input[aria-label="Search mail"]', 'Enter');
    await gmailPage.waitForTimeout(3000);
    // Wait for the search results to load
    await gmailPage.waitForSelector('div[role="main"] table[role="grid"]');
  
    // Find all email rows
    const emailRows = await gmailPage.$$('div[role="main"] table[role="grid"] tr[role="row"]');
  
    if (emailRows.length > 0) {
      // Click the first email (index 1 because index 0 might be the header)
      await emailRows[0].click();
    } else {
      throw new Error('No emails found in search results');
    }

     // Wait for the email content to load
     await gmailPage.waitForSelector('div[role="main"] div[role="listitem"]');

    // Extract the verification code
    const emailBody = await gmailPage.locator('div[role="listitem"]').last().innerText();
    const codeMatch = emailBody.match(/\b\d{4}(?:\d{2})?\b/)
    const verificationCode = codeMatch ? codeMatch[0] : '';

    if (!verificationCode) {
      throw new Error('Verification code not found in email');
    }

    await gmailPage.close();

    return verificationCode;
  }

}