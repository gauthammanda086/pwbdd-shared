// src/pageObjects/LandingPage.ts

import { Page, Locator, expect, FrameLocator } from '@playwright/test';
import { urls } from '../utilities/config';
import { time } from 'console';



export class ExplorePage {
  private page: Page;
  private frame: FrameLocator;
  private frameExplorer: FrameLocator;

  constructor(page: Page) {
    this.page = page;
    this.frame = page.frameLocator("//iframe[contains(@src,'/explorer/')]");
    this.frameExplorer = page.frameLocator("//iframe[contains(@src,'/explorer/')]");
   
  }
  async setPage(page: Page) {
   this.page = page;
 }
 async navigateToURLExplore(dealerCode:string){
    var baseURLExplore = urls.baseURLPayments;
    baseURLExplore = baseURLExplore+"explorer/"+dealerCode;
    await this.page.goto(baseURLExplore);
 }

 async selectDealerInForm(dealer:string,defaultDealer:string){
  // const visibleofDealerSelect = await this.page.locator("//div/button[contains(@class,'dealer-select')]").last().isVisible();
  // if(visibleofDealerSelect){
  //   const dealerName = this.page.locator("//div/button[contains(@class,'dealer-select')][1]").textContent();
  //   console.log("ClickedOnDealer"+dealerName)
  //   await this.page.locator("//div/button[contains(@class,'dealer-select')][1]").click();
  //   return dealerName;
  // }
  const visibleofDealerSelect = await this.page.locator("//div/button[contains(@class,'dealer-select')]").last().isVisible();
  
  if (visibleofDealerSelect) {
    const dealerElements = await this.page.locator("//div/button[contains(@class,'dealer-select')]").all();
    
    console.log("Default Dealer flag:", defaultDealer);
    console.log("Dealer to match/avoid:", dealer);

    for (const dealerElement of dealerElements) {
      const currentDealerName = await dealerElement.textContent();
      
      console.log("Checking dealer:", currentDealerName);

      // First ensure currentDealerName is not null/empty after trimming
      const trimmedCurrentDealer = currentDealerName?.trim() || '';
      const trimmedTargetDealer = dealer.trim();

      if (trimmedCurrentDealer) {
        if (defaultDealer.toLowerCase() === 'yes') {
          // For yes: Select if names match (case-insensitive)
          if (trimmedCurrentDealer.toLowerCase() === trimmedTargetDealer.toLowerCase()) {
            console.log("Selected matching dealer:", trimmedCurrentDealer);
            await dealerElement.click();
            return trimmedCurrentDealer;
          }
        } else {
          // For no: Only select if names DON'T match (case-insensitive)
          if (trimmedCurrentDealer.toLowerCase() !== trimmedTargetDealer.toLowerCase()) {
            console.log("Selected non-matching dealer:", trimmedCurrentDealer);
            await dealerElement.click();
            return trimmedCurrentDealer;
          }
        }
      }
    }
    
    console.log("No suitable dealer found");
    return null;
  }
  return null;
 }

 async selectDealerInDroPDown(dealer:string,defaultDealer:string){
  // const selectElement = this.page.locator('select#leadRoutingDealerId');
  // // Wait for the select element to be visible
  // await selectElement.waitFor({ state: 'visible' });
  //  // Select the first option (index 1, assuming index 0 is a placeholder)
  //  await selectElement.selectOption({ index: 1 });

  // // Optional: Verify the selection
  // const selectedValue = await selectElement.inputValue();
  // console.log('Selected value:', selectedValue);

  const selectElement = this.page.locator('select#leadRoutingDealerId');
  
  await selectElement.waitFor({ state: 'visible' });
  
  const options = await selectElement.evaluate((select: HTMLSelectElement) => {
    return Array.from(select.options).map(option => ({
      value: option.value,
      text: option.text
    }));
  });
  
  // Find appropriate option based on excludeFlag
  const targetOption = options.find(option => {
    if (option.value === '') return false; // Skip empty/placeholder values
    
    return defaultDealer.toLowerCase() === 'yes' ? 
      option.text !== dealer :  // Find different dealer if excluding
      option.text === dealer;   // Find matching dealer if not excluding
  });
  
  if (targetOption) {
    await selectElement.selectOption({ value: targetOption.value });
    console.log('Selected dealer:', targetOption.text);
    return targetOption.text;
  } else {
    console.log('No suitable dealer found in dropdown');
    return null;
  }
 }

 async validateErrorMessagesOnForm(selectionMechanism:string){
  if(selectionMechanism.toLowerCase().includes("dropdown")){
    const selectElement = this.page.locator('//select[@id="leadRoutingDealerId" and contains(@class, "is-invalid")]').first();
    await expect(selectElement).toBeVisible();
  }
  else if(selectionMechanism.toLowerCase().includes("buttons")){
    const selectElement = this.page.locator("//app-dealer-lead-buttons/div[contains(@class,'invalid')]");
    await expect(selectElement).toBeVisible();
  }

 }

 async navigateTillCreditScoreForExplore(){
    await this.page.locator("//span[text()=' Desired Monthly Payment ']").waitFor();
    await this.page.locator("//input[@placeholder='Monthly payment']").fill("5000");
    await this.page.locator("//span[text()='Continue ']/parent::button").click();
    await this.page.locator("//span[text()=' New or Pre-Owned? ']").waitFor();
    await this.page.locator("//span[text()='New']/parent::button").click();
    const vehicleStylePresent = await this.page.locator("//span[contains(text(),'Vehicle Style')]").isVisible();
    if(vehicleStylePresent){
        await this.page.locator("//div[@class='icon-button-group']/button").first().click();
    }
    await this.page.locator("//span[text()=' Down Payment ']").waitFor();
    await this.page.locator("//input[@placeholder='Down payment']").fill("5000");
    await this.page.locator("//span[text()='Continue ']/parent::button").click();
    await this.page.locator("//span[text()=' Trade-In? ']").waitFor();
    await this.page.locator("//span[text()='No']/parent::button").click();
    await this.page.locator("//span[text()=' Loan Title ']").waitFor();
    await this.page.locator("//span[text()='Me Only']/parent::button").click();
 }

 async slideCreditScoreButton(score:string){
  const slider = await this.page.$('input[type="range"]');
  await slider?.fill(score);
  await this.page.waitForTimeout(2000);
  await this.page.locator("//span[text()='Continue ']/parent::button").click();
 }

 async clickOnCreditScoreExplore(){
  await this.page.locator("//span[text()=' Est. Credit Score ']").waitFor();
    await this.page.locator("//a[contains(@href,'credit-score')]").click();
    await this.page.locator("input#email").waitFor();
 }

 
 async navigateToExplorePayments(){
  await this.page.locator("//span[text()='Explore Payments']/parent::div").click();
 }

 async completeExplorePaymentsFlow(tradeinFlag:string,tradein:string,introStepFlag:string,manualTradeIn:string){
  
  if(introStepFlag.toLowerCase()=='yes'){
    console.log("Entered the if block successfully"+ introStepFlag)
    await this.frameExplorer.locator("//div/h2[text()=' What is Payment Explorer? ']").waitFor();
    await expect(async () => {
      await expect(await this.frameExplorer.locator("//div/h2[text()=' What is Payment Explorer? ']"), 
        `Expected trade in settings but found none.\n` +
        `Filter criteria: Intro step set as : ${introStepFlag}\n` +
        `Test: Trade in flag set`
      ).toBeVisible();
    }).toPass({ timeout: 5000 });
    await this.frameExplorer.locator("//button[contains(text(), 'Get Started')]").click();
  }
    await this.frameExplorer.locator("//span[text()=' Desired Monthly Payment ']").waitFor();
    await this.frameExplorer.locator("//input[@placeholder='Monthly payment']").fill("5000");
    await this.frameExplorer.locator("//span[text()='Continue ']/parent::button").click();
    await this.frameExplorer.locator("//span[text()=' New or Pre-Owned? ']").waitFor();
    await this.frameExplorer.locator("//span[text()='New']/parent::button").click();
    const vehicleStylePresent = await this.frameExplorer.locator("//span[contains(text(),'Vehicle Style')]").isVisible();
    if(vehicleStylePresent){
        await this.frameExplorer.locator("//div[@class='icon-button-group']/button").first().click();
    }
    await this.frameExplorer.locator("//span[text()=' Down Payment ']").waitFor();
    await this.frameExplorer.locator("//input[@placeholder='Down payment']").fill("5000");
    await this.frameExplorer.locator("//span[text()='Continue ']/parent::button").click();

    if(tradeinFlag.toLowerCase()=='yes'){
      await expect(async () => {
        expect(this.frameExplorer.locator("//span[text()=' Trade-In? ']"), 
          `Expected trade in settings but found none.\n` +
          `Filter criteria: ${tradeinFlag}\n` +
          `Test: Trade in flag set`
        ).toBeVisible();
      }).toPass({ timeout: 5000 });
      if(tradein.toLowerCase()=='no'){
        await expect(async () => {
          expect(this.frameExplorer.locator("//span[text()=' Trade-In? ']"), 
            `Expected no trade in settings but found none.\n` +
            `Filter criteria: ${tradeinFlag}\n` +
            `Test: Trade in flag set`
          ).toBeHidden();
        }).toPass({ timeout: 5000 });
        await this.frameExplorer.locator("//span[text()='No']/parent::button").click();
      }
      else{
        if(manualTradeIn.toLowerCase()=='no'){
          await this.frameExplorer.locator("//span[text()='Yes']/parent::button").click();
          await this.frameExplorer.locator("//input[@placeholder='Enter year make model trim']").fill("2020 Hyundai Palisade SEL");
          await this.page.waitForTimeout(3000);
          await this.frameExplorer.locator("//button[@class='dropdown-item active']").first().click();
          await this.frameExplorer.locator("//input[@id='mileage']").fill("4000");
          await this.frameExplorer.locator("//select[@id='drivetrain']").waitFor();
          await this.frameExplorer.locator("//select[@id='drivetrain']").selectOption("AWD");
          await this.frameExplorer.locator("//h5[text()='Good']/parent::div/parent::div/parent::div").click();
          await this.frameExplorer.locator("//span[text()='Continue ']/parent::button").click();
          await this.frameExplorer.locator("//span[text()=' Trade-In Payoff ']").waitFor();
          await this.frameExplorer.locator("//input[@id='tradeInPayoff']").fill("1000");
          await this.frameExplorer.locator("//span[text()='Continue ']/parent::button").click();
        }
        else if(manualTradeIn.toLowerCase()=='yes'){
          await this.frameExplorer.locator("//span[text()='Yes']/parent::button").click();
          await this.frameExplorer.locator("//input[@id='unkYear']").fill("2020");
          await this.frameExplorer.locator("//input[@id='unkMake']").fill("Honda");
          await this.frameExplorer.locator("//input[@id='unkModel']").fill("Accord");
          await this.frameExplorer.locator("//input[@id='unkStyle']").fill("EX-L Sedan");
          await this.frameExplorer.locator("//input[@id='unkMileage']").fill("4000");
          await this.frameExplorer.locator("//input[@id='unkAmount']").fill("10000");
          await this.frameExplorer.locator("//span[text()='Continue ']/parent::button").click();
          await this.frameExplorer.locator("//input[@id='tradeInPayoff']").fill("1000");
          await this.frameExplorer.locator("//span[text()='Continue ']/parent::button").click();
        }
       
      }
      
    }
    else{
      console.log("Trade in flag is disabled so should not be present")
    }
    await this.frameExplorer.locator("//span[text()=' Loan Title ']").waitFor();
    await this.frameExplorer.locator("//span[text()='Me Only']/parent::button").click();
    await this.frameExplorer.locator("//span[text()=' Est. Credit Score ']").waitFor();
    await this.frameExplorer.locator("//a[contains(@href,'credit-score')]").click();
 }

 async navigateTillCreditScoreForBuyingPower(){
  await this.frame.locator("//span[text()=' Desired Monthly Payment ']").waitFor({timeout:10000});
  await this.frame.locator("//input[@placeholder='Monthly payment']").fill("5000");
  await this.frame.locator("//span[text()='Continue ']/parent::button").click();
  await this.frame.locator("//span[text()=' New or Pre-Owned? ']").waitFor();
  await this.frame.locator("//span[text()='New']/parent::button").click();
  if(await this.frame.locator("//p[text()=' What body style are you most interested in? ']").isVisible({timeout:3000})){
    await this.frame.locator("//button[text()=' All Styles ']").click();
  }
  await this.frame.locator("//span[text()=' Down Payment ']").waitFor();
  await this.frame.locator("//input[@placeholder='Down payment']").fill("5000");
  await this.frame.locator("//span[text()='Continue ']/parent::button").click();
  await this.frame.locator("//span[text()=' Trade-In? ']").waitFor();
  await this.frame.locator("//span[text()='No']/parent::button").click();
  await this.frame.locator("//span[text()=' Loan Title ']").waitFor();
  await this.frame.locator("//span[text()='Me Only']/parent::button").click();
  await this.frame.locator("//span[text()=' Est. Credit Score ']").waitFor();
  await this.frame.locator("//a[contains(@href,'credit-score')]").click();
  await this.frame.locator("input#email").waitFor();
}

}