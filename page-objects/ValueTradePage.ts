// src/pageObjects/ValueYourTradePage.ts

import { Page, FrameLocator, Locator, expect } from '@playwright/test';

export class ValueYourTradePage {
  private page: Page;
  private frame: FrameLocator;
  private frameVT: FrameLocator;
  private firstNameInput: Locator;
  private lastNameInput: Locator;
  private emailInput: Locator;
  private phoneInput: Locator;
  private firstNameInputFrame: Locator;
  private lastNameInputFrame: Locator;
  private emailInputFrame: Locator;
  private phoneInputFrame: Locator;
  private firstNameInputFrameAutobio: Locator;
  private lastNameInputFrameAutobio: Locator;
  private emailInputFrameAutobio: Locator;
  private phoneInputFrameAutobio: Locator;
  private firstNameInputVT: Locator;
  private lastNameInputVT: Locator;
  private emailInputVT: Locator;
  private phoneInputVT: Locator;
  private mileageVT:Locator;
  private getMarketReportButton: Locator;
  private getMarketReportButtonFrame:Locator;
  private getMarketReportButtonFrameAutobio:Locator;
  private mileageControlButton: Locator;
  private mileageControlButtonFrame: Locator;
  private mileageControlButtonFrameAutobio: Locator;
  private vehicleReportContainer:Locator;
  private addCarDetailsContainer:Locator;
  private interimCarDetails:Locator;
  private interimCarDetailsFrame:Locator;
  private interimCarDetailsFrameAutobio:Locator;
  private emailRadioVT:Locator;
  private monthlyReportVT:Locator;
  private valueTradeFloaterFrame:FrameLocator;
  private valueTradeFrameInsideAutobio:FrameLocator;
  private frameAutobio:FrameLocator;

  constructor(page: Page) {
    this.page = page;
  
    this.frameAutobio = page.frameLocator("//iframe[contains(@src,'apps/autobio')]");
    this.valueTradeFrameInsideAutobio = this.frameAutobio.frameLocator("//iframe[contains(@src,'snap')]")
    this.valueTradeFloaterFrame = page.frameLocator("//iframe[contains(@src,'snap')] | //iframe[contains(@src,'contact')]")
    this.frame = page.frameLocator("//iframe[contains(@src,'/contact')]");
    this.frameVT = page.frameLocator("//iframe[contains(@src,'/contact')]");
    this.firstNameInput = this.frame.locator("//input[@id='first_name']");
    this.firstNameInputFrame = this.valueTradeFloaterFrame.locator("//input[@id='first_name']");
    this.firstNameInputFrameAutobio = this.valueTradeFrameInsideAutobio.locator("//input[@id='first_name']");
    this.lastNameInput = this.frame.locator("//input[@id='last_name']")
    this.lastNameInputFrame = this.valueTradeFloaterFrame.locator("//input[@id='last_name']")
    this.lastNameInputFrameAutobio = this.valueTradeFrameInsideAutobio.locator("//input[@id='last_name']")
    this.emailInput = this.frame.locator("//input[@id='email']")
    this.emailInputFrame = this.valueTradeFloaterFrame.locator("//input[@id='email']")
    this.emailInputFrameAutobio = this.valueTradeFrameInsideAutobio.locator("//input[@id='email']")
    this.phoneInput = this.frame.locator("//input[@id='phone']")
    this.phoneInputFrame = this.valueTradeFloaterFrame.locator("//input[@id='phone']")
    this.phoneInputFrameAutobio = this.valueTradeFrameInsideAutobio.locator("//input[@id='phone']")
    this.firstNameInputVT = this.frameVT.locator("//input[@id='first_name']");
    this.lastNameInputVT = this.frameVT.locator("//input[@id='last_name']");
    this.emailInputVT = this.frameVT.locator("//input[@id='email']");
    this.phoneInputVT = this.frameVT.locator("//input[@id='phone']");
    this.mileageVT = this.frameVT.locator("//input[@id='mileage']");
    this.emailRadioVT= this.frameVT.locator("//input[@id='value_tracker_email']");
    this.monthlyReportVT=this.frameVT.locator("//input[@value='Get your Monthly Report']");
    // this.getMarketReportButton = this.frameVT.locator("//input[@value='Get Your Market Report']");
    // this.getMarketReportButtonFrame = this.valueTradeFloaterFrame.locator("//input[@value='Get Your Market Report']");
    // this.getMarketReportButtonFrameAutobio = this.valueTradeFrameInsideAutobio.locator("//input[@value='Get Your Market Report']");
    this.getMarketReportButton = this.frameVT.locator("//input[contains(@value,'Get')]");
    this.getMarketReportButtonFrame = this.valueTradeFloaterFrame.locator("//input[contains(@value,'Get')]");
    this.getMarketReportButtonFrameAutobio = this.valueTradeFrameInsideAutobio.locator("//input[contains(@value,'Get')]");
    //this.mileageControlButton = this.frame.locator("div.tp-mileage-control").getByRole("button");
    this.mileageControlButton = this.frame.locator("//div[@id='value-card-body']/h2");
    this.mileageControlButtonFrame = this.valueTradeFloaterFrame.locator("//div[@id='value-card-body']/h2");
    this.mileageControlButtonFrameAutobio= this.valueTradeFrameInsideAutobio.locator("//div[@id='value-card-body']/h2");
    this.vehicleReportContainer = this.frame.locator("//div[@id='vehicle_report_container']");
    this.addCarDetailsContainer = this.frame.locator("//div/h3[text()='Select Additional Details About Your Vehicle']")
    this.interimCarDetails = this.frame.locator("//div[@class='select-container']/div/a")
    this.interimCarDetailsFrame = this.valueTradeFloaterFrame.locator("//div[@class='select-container']/div/a")
    this.interimCarDetailsFrameAutobio= this.valueTradeFrameInsideAutobio.locator("//div[@class='select-container']/div/a")
  }

  async setPage(page: Page) {
    this.page = page;
  }

  private async getWorkingLocator(selector: string): Promise<Locator> {
  
    const mainPageLocator = this.page.locator(selector);
    if (await mainPageLocator.count() > 0) {
      return mainPageLocator;
    }

    const firstFrameLocator = this.valueTradeFloaterFrame.locator(selector);
    if (await firstFrameLocator.count() > 0) {
      return firstFrameLocator;
    }
    
    const secondFrameLocator = this.frame.locator(selector);
    if (await secondFrameLocator.count() > 0) {
      return secondFrameLocator;
    }
    return mainPageLocator;
  }

  private getElement(selector: string): Locator {
    
    return this.page.locator(selector).or(this.valueTradeFloaterFrame.locator(selector).or(this.frame.locator(selector)));
  }

  async waitForLeadDetailsPopup() {
    await this.page.waitForTimeout(4000);
    await expect(this.firstNameInput).toBeVisible({timeout:60000});
  }
  
  async waitForLeadDetailsPopupInFrame() {
    await this.page.waitForTimeout(4000);
    // await expect(this.firstNameInput).toBeVisible({timeout:60000});
    const firstNameInput = await this.valueTradeFloaterFrame.locator("//input[@id='first_name']");
    await expect(firstNameInput).toBeVisible({timeout:60000});
  }

  async waitForLeadDetailsPopupInFrameAutobio() {
    await this.page.waitForTimeout(4000);
    // await expect(this.firstNameInput).toBeVisible({timeout:60000});
    const firstNameInput = await this.valueTradeFrameInsideAutobio.locator("//input[@id='first_name']");
    await expect(firstNameInput).toBeVisible({timeout:60000});
  }


  async viewDetailedRecords(){
   // 
    try {
      await this.page.locator("//div[@class='tp-autobio-link']").last().waitFor({timeout: 5000});
  } catch (error) {
    console.log("Last link not visible, performing hard refresh...");
    const client = await this.page.context().newCDPSession(this.page);
    await client.send('Page.reload', { ignoreCache: true });
    //await this.page.reload({ waitUntil: 'networkidle' });
    await this.page.waitForTimeout(2000);
    await this.page.locator("//div[@class='tp-autobio-link']").last().waitFor({timeout: 7000});
  }
  await this.page.locator("div.tp-autobio-link").click();
  }

  async enterValueYourTradeInterimDetails(): Promise<void> {
    let finalPageDisplayed = false;
    let iteration = 0;
    while (!finalPageDisplayed) {
      iteration++;
      console.log(`Iteration ${iteration}: Checking for intermediate page`);
      try {
        const isIntermediate = await this.isIntermediatePage();
        console.log(`Is intermediate page? ${isIntermediate}`);
        if (isIntermediate) {
          await this.handleIntermediatePage();
        } else {
          console.log("No intermediate page found, moving to final page");
          finalPageDisplayed = true;
        }
      } catch (e) {
        console.error("Error in enterValueYourTradeInterimDetails:", e);
        finalPageDisplayed = true;
      }
    }
    console.log("Waiting for vehicle report container");
    await this.page.waitForTimeout(2000)
    //await this.vehicleReportContainer.waitFor({ state: 'visible', timeout: 30000 });
  }

  async enterValueYourTradeInterimDetailsInFrame(): Promise<void> {
    let finalPageDisplayed = false;
    let iteration = 0;
    while (!finalPageDisplayed) {
      iteration++;
      console.log(`Iteration ${iteration}: Checking for intermediate page`);
      try {
        const isIntermediate = await this.isIntermediatePageInFrame();
        console.log(`Is intermediate page? ${isIntermediate}`);
        if (isIntermediate) {
          await this.handleIntermediatePageInFrame();
        } else {
          console.log("No intermediate page found, moving to final page");
          finalPageDisplayed = true;
        }
      } catch (e) {
        console.error("Error in enterValueYourTradeInterimDetails:", e);
        finalPageDisplayed = true;
      }
    }
    console.log("Waiting for vehicle report container");
    await this.page.waitForTimeout(2000)
    //await this.vehicleReportContainer.waitFor({ state: 'visible', timeout: 30000 });
  }

  async enterValueYourTradeInterimDetailsInFrameAutobio(): Promise<void> {
    this.page.waitForTimeout(2000);
    let finalPageDisplayed = false;
    let iteration = 0;
    while (!finalPageDisplayed) {
      iteration++;
      console.log(`Iteration ${iteration}: Checking for intermediate page`);
      try {
        const isIntermediate = await this.isIntermediatePageInFrameAutobio();
        console.log(`Is intermediate page? ${isIntermediate}`);
        if (isIntermediate) {
          await this.handleIntermediatePageInFrameAutobio();
        } else {
          console.log("No intermediate page found, moving to final page");
          finalPageDisplayed = true;
        }
      } catch (e) {
        console.error("Error in enterValueYourTradeInterimDetails:", e);
        finalPageDisplayed = true;
      }
    }
    console.log("Waiting for vehicle report container");
    await this.page.waitForTimeout(2000)
    //await this.vehicleReportContainer.waitFor({ state: 'visible', timeout: 30000 });
  }

  async isIntermediatePage(): Promise<boolean> {
    try {
      console.log("Checking if intermediate page is present");
  
      // Wait for the frame to be available
      await this.page.waitForSelector("iframe[src*='tradepending']", { state: 'attached', timeout: 30000 });
  
      // Log the number of matching frames
      const frameCount = await this.page.locator("iframe[src*='tradepending']").count();
      console.log(`Number of matching frames: ${frameCount}`);
  
      // Wait for the frame content to be loaded
      await this.frame.locator('body').waitFor({ state: 'visible', timeout: 30000 });
  
      // Check for the heading using text content
      const headings = this.frame.locator("h3");
      const headingCount = await headings.count();
      console.log(`Number of h3 elements found: ${headingCount}`);
  
      for (let i = 0; i < headingCount; i++) {
        const headingText = await headings.nth(i).textContent();
        console.log(`Heading ${i} text: ${headingText}`);
        if (headingText && headingText.trim() === 'Select Additional Details About Your Vehicle') {
          console.log("Found matching heading");
          return true;
        }
      }
  
      console.log("No matching heading found");
      return false;
    } catch (e) {
      console.error("Error in isIntermediatePage:", e);
      return false;
    }
  }

  async isIntermediatePageInFrame(): Promise<boolean> {
    try {
      console.log("Checking if intermediate page is present");
  
      // Wait for the frame to be available
      await this.page.waitForSelector("iframe[src*='tradepending']", { state: 'attached', timeout: 30000 });
  
      // Log the number of matching frames
      const frameCount = await this.page.locator("iframe[src*='tradepending']").count();
      console.log(`Number of matching frames: ${frameCount}`);
  
      // Wait for the frame content to be loaded
      await this.valueTradeFloaterFrame.locator('body').waitFor({ state: 'visible', timeout: 30000 });
  
      // Check for the heading using text content
      const headings = this.valueTradeFloaterFrame.locator("h3");
      const headingCount = await headings.count();
      console.log(`Number of h3 elements found: ${headingCount}`);
  
      for (let i = 0; i < headingCount; i++) {
        const headingText = await headings.nth(i).textContent();
        console.log(`Heading ${i} text: ${headingText}`);
        if (headingText && headingText.trim() === 'Select Additional Details About Your Vehicle') {
          console.log("Found matching heading");
          return true;
        }
      }
  
      console.log("No matching heading found");
      return false;
    } catch (e) {
      console.error("Error in isIntermediatePage:", e);
      return false;
    }
  }


  async isIntermediatePageInFrameAutobio(): Promise<boolean> {
    try {  
  
      // Wait for the frame to be available
      await this.page.waitForSelector("iframe[src*='tradepending']", { state: 'attached', timeout: 30000 });
  
      // Log the number of matching frames
      const frameCount = await this.page.locator("iframe[src*='tradepending']").count();
      console.log(`Number of matching frames: ${frameCount}`);
  
      // Wait for the frame content to be loaded
      await this.valueTradeFrameInsideAutobio.locator("body").waitFor({ state: 'visible', timeout: 30000 });
      const frameCount1 = await this.valueTradeFrameInsideAutobio.locator("body").count();
      console.log(`Number of body elements found: ${frameCount1}`);
      // Check for the heading using text content
      await this.page.waitForTimeout(5000);
      const headings = this.valueTradeFrameInsideAutobio.locator("h3");
      const headingCount = await headings.count();
      console.log(`Number of h3 elements found: ${headingCount}`);
  
      for (let i = 0; i < headingCount; i++) {
        const headingText = await headings.nth(i).textContent();
        console.log(`Heading ${i} text: ${headingText}`);
        if (headingText && headingText.trim() === 'Select Additional Details About Your Vehicle') {
          console.log("Found matching heading");
          return true;
        }
      }
  
      console.log("No matching heading found");
      return false;
    } catch (e) {
      console.error("Error in isIntermediatePage:", e);
      return false;
    }
  }


  async handleIntermediatePage(): Promise<void> {
    console.log("Handling intermediate page");
    await this.interimCarDetails.first().click();
    console.log("Clicked on interim car details");
  }

  async handleIntermediatePageInFrame(): Promise<void> {
    console.log("Handling intermediate page");
    await this.interimCarDetailsFrame.first().click();
    console.log("Clicked on interim car details");
  }
  async selectDealership(dealership: string) {
    const dealershipLocator = this.frame.getByText(dealership);
    if (await dealershipLocator.isVisible({ timeout: 20000 })) {
      await dealershipLocator.click();
    } else {
      console.log(`Element with text "${dealership}" not found. Skipping click.`);
    }
  }

    async handleIntermediatePageInFrameAutobio(): Promise<void> {
    console.log("Handling intermediate page");
    await this.interimCarDetailsFrameAutobio.first().click();
    console.log("Clicked on interim car details");
  }


  async selectDealerIfPresent(dealer:string){
    if(await this.frame.locator("//span[text()='"+dealer+"']").isVisible()){
      await this.frame.locator("//span[text()='"+dealer+"']/parent::label").click();
    }

  }

  async selectDealerIfPresentInFrame(dealer:string){
    if(await this.valueTradeFloaterFrame.locator("//span[text()='"+dealer+"']").isVisible()){
      await this.valueTradeFloaterFrame.locator("//span[text()='"+dealer+"']/parent::label").click();
    }
  }

  async selectDealerIfPresentInFrameAutobio(dealer:string){
    if(await this.valueTradeFrameInsideAutobio.locator("//span[text()='"+dealer+"']").isVisible()){
      await this.valueTradeFrameInsideAutobio.locator("//span[text()='"+dealer+"']/parent::label").click();
    }
  }

  async enterDetails(details: { firstName: string, lastName: string, email: string, phoneNo: string}) {
    await this.firstNameInput.fill(details.firstName);
    await this.lastNameInput.fill(details.lastName);
    await this.emailInput.fill(details.email);
    await this.phoneInput.fill(details.phoneNo);
    await this.page.waitForTimeout(1000);
    if(await this.frame.locator("//div/label[text()='What is your preferred method of contact?']").isVisible()){
      await this.frame.locator("//input[@name='extra-preferred-contact-method']/following-sibling::span[text()='Text']/parent::label").click();
    }
    const isVisible = await this.frame.locator('select[name="routing_dealer_id"]').isVisible();
    if (isVisible) {
      const selector = 'select[name="routing_dealer_id"]';
  const frame = this.frame;
  const options = await frame.locator(`${selector} option`).all();
  
  for (let i = 0; i < options.length; i++) {
    // Get text content from the option element, handling null case
    const text = await options[i].textContent() || '';
    const lowerText = text.toLowerCase();
    
    if (lowerText.includes('snap dealership') && 
        (lowerText.includes('product'))) {
      // Select by index
      await frame.locator(selector).selectOption({ index: i });
      console.log(`Selected option at index ${i}: ${text}`);
      return text;
    }
  }
}
  }

  async enterDetailsInFrame(details: { firstName: string, lastName: string, email: string, phoneNo: string}) {
    await this.firstNameInputFrame.fill(details.firstName);
    await this.lastNameInputFrame.fill(details.lastName);
    await this.emailInputFrame.fill(details.email);
    await this.phoneInputFrame.fill(details.phoneNo);
    if(await this.valueTradeFloaterFrame.locator("//div/label[text()='What is your preferred method of contact?']").isVisible()){
      await this.valueTradeFloaterFrame.locator("//input[@name='extra-preferred-contact-method']/following-sibling::span[text()='Text']/parent::label").click();
    }
    const isVisible = await this.valueTradeFloaterFrame.locator('select[name="routing_dealer_id"]').isVisible();
    if (isVisible) {
      const selector = 'select[name="routing_dealer_id"]';
  const frame = this.valueTradeFloaterFrame;
  const options = await frame.locator(`${selector} option`).all();
  
  for (let i = 0; i < options.length; i++) {
    // Get text content from the option element, handling null case
    const text = await options[i].textContent() || '';
    const lowerText = text.toLowerCase();
    
    if (lowerText.includes('snap dealership') && 
        (lowerText.includes('product'))) {
      // Select by index
      await frame.locator(selector).selectOption({ index: i });
      console.log(`Selected option at index ${i}: ${text}`);
      return text;
    }
  }
}
  }

  async enterDetailsInFrameAutobio(details: { firstName: string, lastName: string, email: string, phoneNo: string}) {
    
    await this.firstNameInputFrameAutobio.fill(details.firstName);
    await this.lastNameInputFrameAutobio.fill(details.lastName);
    await this.emailInputFrameAutobio.fill(details.email);
    await this.phoneInputFrameAutobio.fill(details.phoneNo);
    if(await this.valueTradeFrameInsideAutobio.locator("//div/label[text()='What is your preferred method of contact?']").isVisible()){
      await this.valueTradeFrameInsideAutobio.locator("//input[@name='extra-preferred-contact-method']/following-sibling::span[text()='Text']/parent::label").click();
    }

    const isVisible = await this.valueTradeFrameInsideAutobio.locator('select[name="routing_dealer_id"]').isVisible();
    if (isVisible) {
      const selector = 'select[name="routing_dealer_id"]';
  const frame = this.valueTradeFrameInsideAutobio;
  const options = await frame.locator(`${selector} option`).all();
  
  for (let i = 0; i < options.length; i++) {
    // Get text content from the option element, handling null case
    const text = await options[i].textContent() || '';
    const lowerText = text.toLowerCase();
    
    if (lowerText.includes('snap dealership') && 
        (lowerText.includes('product'))) {
      // Select by index
      await frame.locator(selector).selectOption({ index: i });
      console.log(`Selected option at index ${i}: ${text}`);
      return text;
    }
  }
}
  }

  async enterDetailsInValueTracker(details: { FirstName: string, LastName: string, Email: string, Phone: string,Mileage:string }) {
    await this.firstNameInputVT.fill(details.FirstName);
    await this.lastNameInputVT.fill(details.LastName);
    await this.emailInputVT.fill(details.Email);
    await this.phoneInputVT.fill(details.Phone);
    await this.mileageVT.fill(details.Mileage);
    await this.emailRadioVT.click();
    await this.monthlyReportVT.click();
    await this.frameVT.locator("//div/h1[text()='Success!']").waitFor({timeout:5000});
    //await this.page.waitForTimeout(600000);
  }

  async clickGetMarketReport() {
    await this.getMarketReportButton.click();
  }

  async clickGetMarketReportInFrame() {
    await this.getMarketReportButtonFrame.click();
  }

  async clickGetMarketReportInFrameAutobio() {
    await this.getMarketReportButtonFrameAutobio.click();
  }

  async navigateToNewInventoryPage() {
    const navigationPromise = this.page.waitForEvent('load');
    await this.page.locator("//a[text()='New'][@id='nav-dropdown']").click();
    await this.page.locator("//a[text()='Search New Inventory']").click();
    await navigationPromise;
    await this.page.waitForTimeout(2000);
  }

  async navigateToUsedPreOwnedInventoryPage() {
    const navigationPromise = this.page.waitForEvent('load');
    await this.page.locator("//a[text()='Used'][@id='nav-dropdown']").click();
    await this.page.locator("//a[text()='Search Certified Pre-Owned Inventory']").click();
    await navigationPromise;
    await this.page.waitForTimeout(2000);
  }


  async navigateToUsedInventoryPage() {
    const navigationPromise = this.page.waitForEvent('load');
    await this.page.locator("//a[text()='Used'][@id='nav-dropdown']").click();
    await this.page.locator("//a[text()='Search Used Inventory']").click();
    await navigationPromise;
    await this.page.waitForTimeout(2000);
  }

    async navigateToValueWatchFromServices() {
    const navigationPromise = this.page.waitForEvent('load');
    await this.page.locator("//a[text()='Service'][@id='nav-dropdown']").click();
    await this.page.locator("//a[text()='Value Watch']").click();
    await navigationPromise;
    await this.page.waitForTimeout(2000);
  }


  async navigateToValueTrade() {
    const navigationPromise = this.page.waitForEvent('load');
    await this.page.locator("//a[text()='Value Your Trade']").click();
    await navigationPromise;
    await this.page.waitForTimeout(2000);
  }

  async clickOnValueTradeFloater(){
    await this.page.evaluate(() => {
      window.scrollTo(0, document.body.scrollHeight);
    });
    await this.page.waitForTimeout(1000);
    await this.page.locator("//button[@data-initiator='floating_button'][text()='Value Your Trade']").click();
  }

  async clickOnValueTradeCTAButton(){
    await this.page.waitForTimeout(1000);
    await this.page.locator("//span[text()='Value Your Trade']/parent::span/parent::div/parent::button").last().click();
  }

  async clickOnValueTradeCTAButtonInsideAutobio(){
    await this.page.waitForTimeout(1000);
    await this.frameAutobio.locator("//a[text()='Value Your Trade']").click();
  }
  
  
  
  
  async clickOnNewDropDown(){
    await this.page.locator("//a[text()='New'][@id='nav-dropdown']").click();
  }

  async clickOnGetPreQualifiedBanner(){
    await this.page.locator("//div[@class='aa-approve-column']/center/a[text()='Get Started']").click();
  }

  async clickOnGetPreQualifiedBannerInSRP(){
    await this.page.locator("//div[@class='aa-apv-cta']//a[text()='Get Started']").click();
  }

  async clickOnGetPreQualifiedBannerCTA(){
    await this.page.locator("//span[contains(text(),'Get Prequalified')]/parent::span/parent::div/parent::button").click({timeout:6000});
  }

  async clickOnUsedDropDown(){
    await this.page.locator("//a[text()='Used'][@id='nav-dropdown']").click();
  }

  async clickOnFinanceDropDown(){
    await this.page.locator("//a[text()='Finance'][@id='nav-dropdown']").click();
  }


  async navigateToWhatsByBuyingPower() {
    const navigationPromise = this.page.waitForEvent('load');
    await this.page.locator("//a[contains(@href,'whats-my-buying-power')]").click();
    await navigationPromise;
  }

  async navigateToWhatsByBuyingPowerFromHome() {
    //const navigationPromise = this.page.waitForEvent('load');
    await this.page.locator("//input[@placeholder='Enter Desired Monthly Payment']").fill("5000");
    await this.page.locator("//button[@id='aa-exp-button-addon']").click();
    //await navigationPromise;
  }


  async navigateToScheduleTestDrivePayments(){
     await  this.page.locator("//div[@class='test_drive_cta_button']/div/button").click();
  }

  
  async navigateToGetPreQualified() {
    await this.page.locator("//span[text()='Get Prequalified']/parent::span/parent::div/parent::button").click({timeout:5000});
  }

  async navigateToConfirmAvailability() {
    await this.page.locator("//span[contains(text(),'Availability')]/parent::span/parent::div/parent::button").click();
  }

  
  async navigateToEPrice() {
    await this.page.locator("(//span[contains(text(),'Price')])[1]/parent::span/parent::div/parent::button").click();
  }

  async navigateToCalculatePayments() {
    await this.page.waitForTimeout(3000);
    await this.page.locator("//div[@id='vdp-priceblock'] //span[contains(text(),'Calculate Your Payment')]/parent::span/parent::div/parent::button").click();
  }

  async navigateToCalculatePaymentsProd() {
    await this.page.locator("//div[@id='vdp-priceblock'] //span[contains(text(),'Calculate Your Payment')]/parent::span/parent::div/parent::button").click();
  }

  async navigateToCalculatePaymentsFromSRP(vehicleName:string) {
    await this.page.locator("//div[text()='"+vehicleName+"']/ancestor::div[@class='h-100 card'] //div[@class='reveal_cta_button']/div/button").click();
  }

  async navigateToDetailedRecordsFromSRP(vehicleName:string) {
    await this.page.locator("//div[contains(translate(text(), 'ABCDEFGHIJKLMNOPQRSTUVWXYZ', 'abcdefghijklmnopqrstuvwxyz'), '" + vehicleName.toLowerCase() + "')]/ancestor::div[@class='h-100 card'] //div[@class='tp-autobio-link']").click();
    //await this.page.locator("//div[text()='"+vehicleName+"']/ancestor::div[@class='h-100 card'] //div[@class='tp-autobio-link']").click();
  }


  async validateVehicleDetailsPageSection(){
    await this.page.locator("//div[text()='Awards']").waitFor();
    await expect(this.page.locator("div.test_drive_cta_button")).toBeVisible({timeout:3000});
    await expect(this.page.locator("div.approve_cta_button")).toBeVisible({timeout:3000});
    await expect(this.page.locator("div.reveal_cta_button")).toBeVisible({timeout:3000});
    await expect(this.page.locator("div.availability_cta_button")).toBeVisible({timeout:3000});
    await expect(this.page.locator("div.eprice_cta_button")).toBeVisible({timeout:3000});
    await expect(this.page.locator("div.test_drive_v2_cta_button")).toBeVisible({timeout:3000});
    await expect(this.page.locator("//div[text()='Fuel Economy']")).toBeVisible();
    await expect(this.page.locator("//div[text()='Fuel Economy']/following-sibling::div")).toBeVisible();
    await expect(this.page.locator("//div[text()='Days on Market']")).toBeVisible();
    await expect(this.page.locator("//div[text()='Days on Market']/following-sibling::div")).toBeVisible();
    // await expect(this.page.locator("//div[text()='Demand']")).toBeVisible();
    // await expect(this.page.locator("//div[text()='Demand']/following-sibling::div")).toBeVisible();
    await expect(this.page.locator("//div[text()='drive type']")).toBeVisible();
    await expect(this.page.locator("//div[text()='drive type']/following-sibling::div")).toBeVisible();
    await expect(this.page.locator("//div[text()='engine']")).toBeVisible();
    await expect(this.page.locator("//div[text()='engine']/following-sibling::div")).toBeVisible();
    await expect(this.page.locator("//div[text()='body type']")).toBeVisible();
    await expect(this.page.locator("//div[text()='body type']/following-sibling::div")).toBeVisible();
    await expect(this.page.locator("//div[text()='trim']")).toBeVisible();
    await expect(this.page.locator("//div[text()='trim']/following-sibling::div")).toBeVisible();
    await expect(this.page.locator("//div[text()='Color']")).toBeVisible();
    await expect(this.page.locator("//div[text()='Color']/following-sibling::div")).toHaveCount(1);
    await expect(this.page.locator("//div[text()='Awards']")).toBeVisible();
    await expect(this.page.locator("//div[text()='Awards']/following-sibling::div")).toHaveCount(1);
    await expect(this.page.locator("div.tp-autobio-link")).toBeVisible();
  }

  async searchForVehicleInValueTracker(vehicleName:string){
      await this.page.locator("//input[@id='value_tracker_typeahead']").pressSequentially(vehicleName);
    }


  async selectVehicleFromInventory(carModel:string){
      await this.page.locator("//div[@class='tp-autobio-link']").last().waitFor({timeout:20000})
      await this.page.locator("//div[contains(translate(text(), 'ABCDEFGHIJKLMNOPQRSTUVWXYZ', 'abcdefghijklmnopqrstuvwxyz'), '"+carModel.toLowerCase()+"')]/parent::div/img").first().click();
      await this.page.waitForURL('**/vdp/**',{timeout:20000});
  }

  async clickOnScheduleTestDriveFromSRP(carModel:string){
    await this.page.locator("//div[@class='tp-autobio-link']").last().waitFor({timeout:10000})
    await this.page.locator("//div[text()='"+carModel+"']/parent::div/parent::div/parent::div //span[text()='Schedule a Test Drive']/parent::span/parent::div/parent::button").click({timeout:10000});
    await this.page.waitForTimeout(2000)
  }

    async clickOnScheduleTestDriveTradeFromSRP(carModel:string){
    await this.page.locator("//div[@class='tp-autobio-link']").last().waitFor({timeout:10000})
    await this.page.locator("(//span[contains(text(),'Schedule a Test Drive')]/parent::span/parent::div/parent::button)[1]").click({timeout:10000});
    await this.page.waitForTimeout(2000)
  }
  
  async selectPreQualifyCTAFromSRP(carModel:string){
    await this.page.locator("//div[@class='tp-autobio-link']").last().waitFor({timeout:10000})
    await this.page.locator("//div[text()='"+carModel+"']/parent::div/img").first().click();
    await this.page.waitForURL('**/vdp/**',{timeout:20000});
    await this.page.waitForTimeout(2000)
}

async clickOnValueTradeCTAFromSRP(carModel:string){
  await this.page.locator("//div[@class='tp-autobio-link']").last().waitFor({timeout:10000})
  
  await this.page.locator("//div[contains(translate(text(), 'ABCDEFGHIJKLMNOPQRSTUVWXYZ', 'abcdefghijklmnopqrstuvwxyz'), '"+carModel.toLowerCase()+"')]/parent::div/parent::div //span[text()='Value Your Trade']/parent::span/parent::div/parent::button").click({timeout:10000});
  await this.page.waitForTimeout(2000)
}

async clickOnConfirmAvailabilityCTAFromSRP(carModel:string){
  await this.page.locator("//div[@class='tp-autobio-link']").last().waitFor({timeout:10000})
  await this.page.locator("//div[contains(translate(text(), 'ABCDEFGHIJKLMNOPQRSTUVWXYZ', 'abcdefghijklmnopqrstuvwxyz'), '"+carModel.toLowerCase()+"')]/parent::div/parent::div/parent::div //span[text()='Confirm Availability']/parent::span/parent::div/parent::button").click({timeout:10000});
  await this.page.waitForTimeout(2000)
}

async clickOnGetEPriceCTAFromSRP(carModel:string){
  await this.page.locator("//div[@class='tp-autobio-link']").last().waitFor({timeout:10000})
  await this.page.locator("//div[contains(translate(text(), 'ABCDEFGHIJKLMNOPQRSTUVWXYZ', 'abcdefghijklmnopqrstuvwxyz'), '"+carModel.toLowerCase()+"')]/parent::div/parent::div //span[text()='Get ePrice']/parent::span/parent::div/parent::button").click({timeout:10000});
  await this.page.waitForTimeout(2000)
}


  async checkReportFields() {
    try {
      // Try the first locator with a shorter timeout
      await expect(this.mileageControlButton).toBeVisible({timeout: 10000});
    } catch (error) {
      // If first locator fails, try the second locator
      const tradeValueHeading = this.frame.locator("//h2[text()='Trade Value']");
      await expect(tradeValueHeading).toBeVisible({timeout: 10000});
    }
  }

  async checkReportFieldsFrame() {
    try {
      // Try the first locator with a shorter timeout
      await expect(this.mileageControlButtonFrame).toBeVisible({timeout: 10000});
    } catch (error) {
      // If first locator fails, try the second locator
      const tradeValueHeading = this.valueTradeFloaterFrame.locator("//h2[text()='Trade Value']");
      await expect(tradeValueHeading).toBeVisible({timeout: 10000});
    }
  }



  async checkReportFieldsFrameAutobio() {
    try {
      // Try the first locator with a shorter timeout
      await expect(this.mileageControlButtonFrameAutobio).toBeVisible({timeout: 10000});
    } catch (error) {
      // If first locator fails, try the second locator
      const tradeValueHeading = this.valueTradeFrameInsideAutobio.locator("//h2[text()='Trade Value']");
      await expect(tradeValueHeading).toBeVisible({timeout: 10000});
    }
  }

  async checkReportFieldContents(arg1:string,arg2:string,arg3:string){
    await expect(this.frame.locator("//h2[text()='Supply']/parent::div")).toBeVisible({timeout:20000})
    await expect(this.frame.locator("td.fees.advertising")).toBeVisible({timeout:10000})
    await expect(this.frame.locator("div#demand-index")).toBeVisible({timeout:20000});
    await expect(this.frame.locator("//div[contains(@class,'price-mileage-card')]")).toBeVisible({timeout:20000})
    await expect(this.frame.locator("td.fees.advertising")).toHaveText(arg1,{ignoreCase:true,useInnerText:true});
     await expect(this.frame.locator("td.fees.overhead")).toHaveText(arg2,{ignoreCase:true,useInnerText:true});
     await expect(this.frame.locator("//table[contains(@class,'cost-breakdown')] //td[@class='fees fees']")).toHaveText(arg3,{ignoreCase:true,useInnerText:true});
  }

  async checkReportFieldContentsFrame(arg1:string,arg2:string,arg3:string){
    await expect(this.valueTradeFloaterFrame.locator("//h2[text()='Supply']/parent::div")).toBeVisible({timeout:20000})
    await expect(this.valueTradeFloaterFrame.locator("div#demand-index")).toBeVisible({timeout:20000});
    await expect(this.valueTradeFloaterFrame.locator("//div[contains(@class,'price-mileage-card')]")).toBeVisible({timeout:20000})
    await expect(this.valueTradeFloaterFrame.locator("td.fees.advertising")).toHaveText(arg1,{ignoreCase:true,useInnerText:true});
     await expect(this.valueTradeFloaterFrame.locator("td.fees.overhead")).toHaveText(arg2,{ignoreCase:true,useInnerText:true});
     await expect(this.valueTradeFloaterFrame.locator("//table[contains(@class,'cost-breakdown')] //td[@class='fees fees']")).toHaveText(arg3,{ignoreCase:true,useInnerText:true});
  }

  async validateConfigValueInValueTradeForm(configValue:string){
      if(configValue.toLowerCase()== "buy new or used"){
          await expect(this.frame.locator("//div/label[text()='Are you looking for a new or used car?']")).toBeVisible();
      }
      else if(configValue.toLowerCase()== "buy when (2 options)"){
        await expect(this.frame.locator("//div/label[text()='Where are you in your vehicle search?']")).toBeVisible();
    }
    else if(configValue.toLowerCase()== "optional phone"){
      await expect(this.frame.locator("//span[text()='Phone Number']/following-sibling::span[text()='(optional)']")).toBeVisible();
    }  
  }

  async checkReportFieldContentsFrameAutobio(arg1:string,arg2:string,arg3:string){
    await expect(this.valueTradeFrameInsideAutobio.locator("//h2[text()='Supply']/parent::div")).toBeVisible({timeout:20000})
    await expect(this.valueTradeFrameInsideAutobio.locator("div#demand-index")).toBeVisible({timeout:20000});
    await expect(this.valueTradeFrameInsideAutobio.locator("//div[contains(@class,'price-mileage-card')]")).toBeVisible({timeout:20000})
    await expect(this.valueTradeFrameInsideAutobio.locator("td.fees.advertising")).toHaveText(arg1,{ignoreCase:true,useInnerText:true});
     await expect(this.valueTradeFrameInsideAutobio.locator("td.fees.overhead")).toHaveText(arg2,{ignoreCase:true,useInnerText:true});
     await expect(this.valueTradeFrameInsideAutobio.locator("//table[contains(@class,'cost-breakdown')] //td[@class='fees fees']")).toHaveText(arg3,{ignoreCase:true,useInnerText:true});
  }

  async checkLeadValidationEnabled(leadValidation:string,codeVerification:string){

    if(leadValidation.toLowerCase()=='none'){
      await this.clickGetMarketReport();
      await this.enterValueYourTradeInterimDetails();
      await this.checkReportFields();
      
    }
    else if(leadValidation.toLowerCase()=='email'){
      const expectedText = await this.frame.locator("div#email-group>span").textContent();
      await expect(expectedText).toEqual("A valid email address is required.");
      await this.clickGetMarketReport();
      await this.enterValueYourTradeInterimDetails();
        if(codeVerification.toLowerCase()=='no'){
          const expectedText = await this.frame.locator("div.p-2.lead").textContent();
          await expect(expectedText).toEqual("Check your email")
        }
        else if(codeVerification.toLowerCase() =='yes'){
          await this.frame.locator("input#verificationCode").waitFor();
          await expect(this.frame.locator("input#verificationCode")).toBeVisible();
        }
    }
    else if(leadValidation.toLowerCase()=='phone'){
      const expectedText = await this.frame.locator("div#phone-group>span").textContent();
      await expect(expectedText).toEqual("A valid phone number is required.");
      await this.clickGetMarketReport();
      await this.enterValueYourTradeInterimDetails();
        if(codeVerification.toLowerCase()=='no'){
          const expectedText = await this.frame.locator("div.p-2.lead").textContent();
          await expect(expectedText).toEqual("Check your phone")
        }
        else if(codeVerification.toLowerCase() =='yes'){
          await this.frame.locator("input#verificationCode").waitFor();
          await expect(this.frame.locator("input#verificationCode")).toBeVisible();
        }
    }

    else if(leadValidation.toLowerCase()=='user choice email'){
      const dropDown = this.frame.locator("select#verification_method")
      await expect(dropDown).toBeVisible();
      await this.frame.locator("select#verification_method").selectOption({value:"email"});
      await this.clickGetMarketReport();
      await this.enterValueYourTradeInterimDetails();
        if(codeVerification.toLowerCase()=='no'){
          const expectedText = await this.frame.locator("div.p-2.lead").textContent();
          await expect(expectedText).toEqual("Check your email")
        }
        else if(codeVerification.toLowerCase() =='yes'){
          //await this.frame.locator("input#verificationCode").waitFor();
          await expect(this.frame.locator("input#verificationCode")).toBeVisible({timeout:10000});
        }
    }
    else if(leadValidation.toLowerCase()=='user choice phone'){
      const dropDown = this.frame.locator("select#verification_method")
      await expect(dropDown).toBeVisible();
      await this.frame.locator("select#verification_method").selectOption({value:"phone"});
      await this.clickGetMarketReport();
      await this.enterValueYourTradeInterimDetails();
        if(codeVerification.toLowerCase()=='no'){
          const expectedText = await this.frame.locator("div.p-2.lead").textContent();
          await expect(expectedText).toEqual("Check your phone")
        }
        else if(codeVerification.toLowerCase() =='yes'){
          //await this.frame.locator("input#verificationCode").waitFor();
          await expect(this.frame.locator("input#verificationCode")).toBeVisible({timeout:10000});
        }
    }
    
  }
  async checkLeadValidationEnabledInFrame(leadValidation:string,codeVerification:string){

    if(leadValidation.toLowerCase()=='none'){
      await this.clickGetMarketReportInFrame();
      await this.enterValueYourTradeInterimDetailsInFrame();
      await this.checkReportFieldsFrame();
      
    }
    else if(leadValidation.toLowerCase()=='email'){
      const expectedText = await this.valueTradeFloaterFrame.locator("div#email-group>span").textContent();
      await expect(expectedText).toEqual("A valid email address is required.");
      await this.clickGetMarketReportInFrame();
      await this.enterValueYourTradeInterimDetailsInFrame();
        if(codeVerification.toLowerCase()=='no'){
          const expectedText = await this.valueTradeFloaterFrame.locator("div.p-2.lead").textContent();
          await expect(expectedText).toEqual("Check your email")
        }
        else if(codeVerification.toLowerCase() =='yes'){
          await this.valueTradeFloaterFrame.locator("input#verificationCode").waitFor();
          await expect(this.valueTradeFloaterFrame.locator("input#verificationCode")).toBeVisible();
        }
    }
    else if(leadValidation.toLowerCase()=='phone'){
      const expectedText = await this.valueTradeFloaterFrame.locator("div#phone-group>span").textContent();
      await expect(expectedText).toEqual("A valid phone number is required.");
      await this.clickGetMarketReportInFrame();
      await this.enterValueYourTradeInterimDetailsInFrame();
        if(codeVerification.toLowerCase()=='no'){
          const expectedText = await this.valueTradeFloaterFrame.locator("div.p-2.lead").textContent();
          await expect(expectedText).toEqual("Check your phone")
        }
        else if(codeVerification.toLowerCase() =='yes'){
          await this.valueTradeFloaterFrame.locator("input#verificationCode").waitFor();
          await expect(this.valueTradeFloaterFrame.locator("input#verificationCode")).toBeVisible();
        }
    }
    else if(leadValidation.toLowerCase()=='user choice email'){
      const dropDown = this.valueTradeFloaterFrame.locator("select#verification_method")
      await expect(dropDown).toBeVisible();
      await this.valueTradeFloaterFrame.locator("select#verification_method").selectOption({value:"email"});
      await this.clickGetMarketReportInFrame();
      await this.enterValueYourTradeInterimDetailsInFrame();
        if(codeVerification.toLowerCase()=='no'){
          const expectedText = await this.valueTradeFloaterFrame.locator("div.p-2.lead").textContent();
          await expect(expectedText).toEqual("Check your email")
        }
        else if(codeVerification.toLowerCase() =='yes'){
          await this.valueTradeFloaterFrame.locator("input#verificationCode").waitFor();
          await expect(this.valueTradeFloaterFrame.locator("input#verificationCode")).toBeVisible();
        }
    }
    else if(leadValidation.toLowerCase()=='user choice phone'){
      const dropDown = this.valueTradeFloaterFrame.locator("select#verification_method")
      await expect(dropDown).toBeVisible();
      await this.valueTradeFloaterFrame.locator("select#verification_method").selectOption({value:"phone"});
      await this.clickGetMarketReportInFrame();
      await this.enterValueYourTradeInterimDetailsInFrame();
        if(codeVerification.toLowerCase()=='no'){
          const expectedText = await this.valueTradeFloaterFrame.locator("div.p-2.lead").textContent();
          await expect(expectedText).toEqual("Check your phone")
        }
        else if(codeVerification.toLowerCase() =='yes'){
          await this.valueTradeFloaterFrame.locator("input#verificationCode").waitFor();
          await expect(this.valueTradeFloaterFrame.locator("input#verificationCode")).toBeVisible();
        }
    }
    
  }

  async checkLeadValidationEnabledInFrameAutobio(leadValidation:string,codeVerification:string){

    if(leadValidation.toLowerCase()=='none'){
      await this.clickGetMarketReportInFrameAutobio();
      await this.enterValueYourTradeInterimDetailsInFrameAutobio();
      await this.checkReportFieldsFrameAutobio();
      
    }
    else if(leadValidation.toLowerCase()=='email'){
      const expectedText = await this.valueTradeFrameInsideAutobio.locator("div#email-group>span").textContent();
      await expect(expectedText).toEqual("A valid email address is required.");
      await this.clickGetMarketReportInFrameAutobio();
      await this.enterValueYourTradeInterimDetailsInFrameAutobio();
        if(codeVerification.toLowerCase()=='no'){
          const expectedText = await this.valueTradeFrameInsideAutobio.locator("div.p-2.lead").textContent();
          await expect(expectedText).toEqual("Check your email")
        }
        else if(codeVerification.toLowerCase() =='yes'){
          await this.valueTradeFrameInsideAutobio.locator("input#verificationCode").waitFor();
          await expect(this.valueTradeFrameInsideAutobio.locator("input#verificationCode")).toBeVisible();
        }
    }
    else if(leadValidation.toLowerCase()=='phone'){
      const expectedText = await this.valueTradeFrameInsideAutobio.locator("div#phone-group>span").textContent();
      await expect(expectedText).toEqual("A valid phone number is required.");
      await this.clickGetMarketReportInFrameAutobio();
      await this.enterValueYourTradeInterimDetailsInFrameAutobio();
        if(codeVerification.toLowerCase()=='no'){
          const expectedText = await this.valueTradeFrameInsideAutobio.locator("div.p-2.lead").textContent();
          await expect(expectedText).toEqual("Check your phone")
        }
        else if(codeVerification.toLowerCase() =='yes'){
          await this.valueTradeFrameInsideAutobio.locator("input#verificationCode").waitFor();
          await expect(this.valueTradeFrameInsideAutobio.locator("input#verificationCode")).toBeVisible();
        }
    }
    else if(leadValidation.toLowerCase()=='user choice email'){
      const dropDown = this.valueTradeFrameInsideAutobio.locator("select#verification_method")
      await expect(dropDown).toBeVisible();
      await this.valueTradeFrameInsideAutobio.locator("select#verification_method").selectOption({value:"email"});
      await this.clickGetMarketReportInFrameAutobio();
      await this.enterValueYourTradeInterimDetailsInFrameAutobio();
        if(codeVerification.toLowerCase()=='no'){
          const expectedText = await this.valueTradeFrameInsideAutobio.locator("div.p-2.lead").textContent();
          await expect(expectedText).toEqual("Check your email")
        }
        else if(codeVerification.toLowerCase() =='yes'){
           await this.valueTradeFrameInsideAutobio.locator("input#verificationCode").waitFor();
           await expect(this.valueTradeFrameInsideAutobio.locator("input#verificationCode")).toBeVisible();
        }
    }
    else if(leadValidation.toLowerCase()=='user choice phone'){
      const dropDown = this.valueTradeFrameInsideAutobio.locator("select#verification_method")
      await expect(dropDown).toBeVisible();
      await this.valueTradeFrameInsideAutobio.locator("select#verification_method").selectOption({value:"phone"});
      await this.clickGetMarketReportInFrameAutobio();
      await this.enterValueYourTradeInterimDetailsInFrameAutobio();
        if(codeVerification.toLowerCase()=='no'){
          const expectedText = await this.valueTradeFrameInsideAutobio.locator("div.p-2.lead").textContent();
          await expect(expectedText).toEqual("Check your phone")
        }
        else if(codeVerification.toLowerCase() =='yes'){
          await this.valueTradeFrameInsideAutobio.locator("input#verificationCode").waitFor();
          await expect(this.valueTradeFrameInsideAutobio.locator("input#verificationCode")).toBeVisible();
        }
    }
    
  }
}