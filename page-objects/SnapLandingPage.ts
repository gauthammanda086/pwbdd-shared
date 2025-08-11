// src/pageObjects/LandingPage.ts

import { Page, Locator, expect, BrowserContext } from '@playwright/test';
import { urls } from '../utilities/config';
import { Reusablecode } from '../utilities/Reusable'
import { text } from 'stream/consumers';
import exp from 'constants';
import path from 'path';
import { time } from 'console';
import { TIMEOUT } from 'dns';



export class SnapLandingPage {

  private page: Page;
  private email: Locator;
  private continueButton: Locator;
  private password: Locator;
  private SignIn: Locator;
  private mfaInput: Locator;
private continue:Locator;
private filterByState:Locator
private filterButton:Locator
private listOfDealerGroups:Locator
private filterResultsByDealer:Locator
private addOrRemoveUserLeftPanel:Locator
private customersLeftPanel:Locator
private oidcFlagCheck:Locator
private addNewCustomerButton:Locator
private customerName:Locator
private customerEmail:Locator
private customerPhone:Locator
private addcustomerButton:Locator
private customerCreateConfirmation:Locator
private OIDCUpdateButton:Locator
private OIDCUpdateSuccess:Locator

  constructor(page: Page) {
    this.page = page;
    this.email = page.locator("input#user_email");
    this.customerName = page.locator("input#customer_name")
    this.customerEmail = page.locator("input#customer_email")
    this.customerPhone = page.locator("input#customer_telephone")
    this.continueButton = page.getByText('Continue',{exact:true});
    this.password = page.locator("input#formPassword");
    this.SignIn = page.locator("//button[text()='Sign In']");
    this.mfaInput = page.locator("input#formMFA");
    this.continue = page.getByRole("button",{name: "Continue"});
    this.filterByState = page.getByPlaceholder("Filter By Name, City or State");
    this.filterButton = page.locator("input[value='Filter']")
    this.listOfDealerGroups = page.locator("div.container>div>div.row>div>h3")
    this.filterResultsByDealer = page.locator("div.card-box")
    this.addOrRemoveUserLeftPanel = page.locator("//span[text()='Add / Remove Users']")
    this.customersLeftPanel = page.locator("//div[@id='sidebar-menu'] //span[text()='Customers']")
    this.oidcFlagCheck = page.locator("input#tenant_oidc_enabled")
    this.addNewCustomerButton = page.locator("//h1[text()='Customers']/following-sibling::button")
    this.addcustomerButton = page.locator("input[value='Add Customer']")
    this.customerCreateConfirmation = page.locator("//div[text()='Customer was successfully created.']")
    this.OIDCUpdateButton = page.locator("//div[@class='card-box']/h3[text()='Enable OpenID Connect']/following-sibling::input");
    this.OIDCUpdateSuccess = page.locator("//div[@class='alert fade in alert-success ']")
  }

  async setPage(page: Page) {
    this.page = page;
  }

  async navigateToLandingPage() {
    await this.page.goto(urls.snapcellPage);
    try {
    // Wait for the email field to be visible with a timeout
    await this.email.waitFor({ state: 'visible', timeout: 5000 });
    
    // If we reach here, the email field is visible, so proceed with login
    await this.email.fill("gautham@tradepending.com");
    await this.continueButton.click();
  } catch (error) {
    // If timeout occurs or element isn't found, just continue with the flow
    console.log("Email field not found within timeout. Skipping login step.");
  }
  }

  async navigateToVideoLibrary(){
    await this.page.locator("//li[@data-original-title='Video Library']//a[contains(@href,'videos')]").click();
  }

  async selectUsersSection(){
    const navigationPromise = this.page.waitForEvent('load');
    await this.page.locator("//a[@href='/superadmin/users'][text()='Users']").click();
    await navigationPromise;
  }

  async navigateToCustomersPage(){
    await this.page.locator("//li[@data-original-title='Customers']//a").click();
  }

  async navigateToSuccessAcademy(){
    const navigationPromise = this.page.waitForEvent('load');
    await this.page.locator("//li[@data-original-title='Success Academy']//a[contains(@href,'training_center')]").click();
    await navigationPromise;
  }

  async navigateToConnectCentral(){
    const navigationPromise = this.page.waitForEvent('load');
    await this.page.locator("//li[@data-original-title='Connect Central']//a").click();
    await navigationPromise;
  }
  async navigateToLocationSettings(){
    const navigationPromise = this.page.waitForEvent('load');
    await this.page.locator("//li[@data-original-title='Location Settings']//a").click();
    await navigationPromise;
  }

  async navigateToReportsSection(){
    const navigationPromise = this.page.waitForEvent('load');
    await this.page.locator("//li[@data-original-title='Reports']//a").click();
    await navigationPromise;
  }

  async validateTotalVideoSentInReport(enabledState:string){
    const VideoText =  await this.page.locator("//p[text()='Total Videos Sent']").count();
    if(enabledState.toLowerCase()=='yes'){
      await expect(VideoText).toEqual(1);
    }
    else{
      await expect(VideoText).toEqual(0);
    }
   
  }

  async validateVideoWatchRateInReport(enabledState:string){
    const VideoText =  await this.page.locator("//p[text()='Watch Rate']").count();
    if(enabledState.toLowerCase()=='yes'){
      await expect(VideoText).toEqual(1);
    }
    else{
      await expect(VideoText).toEqual(0);
    }
  }

  async validateMainVideoStatsInReport(enabledState:string){
    const VideoText =  await this.page.locator("//div[@id='videostats_div']").count();
    if(enabledState.toLowerCase()=='yes'){
      await expect(VideoText).toEqual(1);
    }
    else{
      await expect(VideoText).toEqual(0);
    }
   
  }

  async selectVideoAndValidateMessageHeader(context:BrowserContext){
    await this.page.locator("(//table/tbody/tr[1]/td[2]/a)[1]").waitFor({timeout:6000});
    const [newPage] = await Promise.all([
      context.waitForEvent('page'),
      this.page.locator("//table/tbody/tr[1]/td[2]/a").first().click()
    ]);
    return newPage;
  }

  async validateCustomMessageHeader(page:Page,enabledState:string){
    if(enabledState.toLowerCase()=='yes'){
      await expect(page.locator("//div[contains(@class,'top-logo')]/p")).toHaveCount(1)
    }
    else{
      await expect(page.locator("//div[contains(@class,'top-logo')]/p")).toHaveCount(0)
    }
    
  }

  async setCustomMessage(customMessage:string,enabled:string){
    if(enabled.toLowerCase()=='yes'){
      await this.page.locator("(//div[@class='tox-split-button'])[1]").click();
      await this.page.waitForSelector('#franchise_custom_header_box_ifr');
  
      // Focus on the rich text editor iframe
      const editorFrame = this.page.frameLocator('#franchise_custom_header_box_ifr');
      
      // Find the editable body element within the iframe
      const editorBody = editorFrame.locator('#tinymce');
      await editorBody.click();
      // Clear existing content (if needed)
      await editorBody.click();
      await editorBody.press('Control+A');
      await editorBody.press('Delete');
      
      // Type new content into the rich text editor
      await editorBody.fill(customMessage);
      await this.page.locator("//h1[text()='Custom Message Header']/parent::div //input[@value='Update']").click();
    }
  }

  async toggleCustomMessageHeader(enabledState: string) {
    const enabledLabel = this.page.locator("//h1[text()='Custom Message Header']/parent::div //input[@name='franchise[custom_header_box_enabled]' and @checked='checked']");
    const disabledLabel = this.page.locator("//h1[text()='Custom Message Header']/parent::div //label[text()='Disabled']");
    
    // Check which label is active
    const isCurrentlyEnabled = await enabledLabel.isVisible();
    console.log(`Current toggle state: ${isCurrentlyEnabled ? 'enabled' : 'disabled'}`);
    
    // Determine if we need to click
    const desiredState = enabledState.toLowerCase();
    const needToClick = 
      (desiredState === "yes" && !isCurrentlyEnabled) ||
      (desiredState === "no" && isCurrentlyEnabled);
    
    if (needToClick) {
      console.log(`Changing toggle state to: ${desiredState === "yes" ? 'enabled' : 'disabled'}`);
      
      // Get the appropriate label to click
      const targetLabel = this.page.locator("input[name='franchise[custom_header_box_enabled]']+[data-toggle='toggle']")
      // Force click the label (since the input is hidden)
      const navigationPromise = this.page.waitForEvent('load');
      await targetLabel.click({ force: true });
      await navigationPromise;
      
      // Verify the change
      const newEnabledLabel = this.page.locator("//h1[text()='Custom Message Header']/parent::div //label[text()='Enabled']");
      const newState = await newEnabledLabel.isVisible();
      console.log(`New toggle state: ${newState ? 'enabled' : 'disabled'}`);
      await this.page.waitForTimeout(4000);
    } else {
      console.log(`Toggle already in desired state (${desiredState}). No click needed.`);
    }  
  }

  async setTotalVideosSettings(enabledState:string){
    const checkbox = this.page.locator("//td[text()='Total Videos Sent']/following-sibling::td/input");
  // Wait for the checkbox to be visible
  await checkbox.waitFor({ state: 'visible' });
  
  // Get the current state of the checkbox
  const isCurrentlyChecked = await checkbox.isChecked();
  console.log(`Current checkbox state: ${isCurrentlyChecked ? 'checked' : 'unchecked'}`);

  //New CODE
  let shouldBeChecked: boolean;
  if (enabledState.toLowerCase() === "yes") {
    shouldBeChecked = true;
  } else if (enabledState.toLowerCase() === "no") {
    shouldBeChecked = false;
  } else {
    throw new Error(`Invalid enabled state: ${enabledState}. Must be 'yes' or 'no'`);
  }

    // Check if we need to change the current state
    if (shouldBeChecked !== isCurrentlyChecked) {
      console.log(`Changing checkbox state from ${isCurrentlyChecked ? 'checked' : 'unchecked'} to ${shouldBeChecked ? 'checked' : 'unchecked'}`);
      
      // Force click the checkbox
      await checkbox.click({ force: true });
      
      // Add a small delay to let the click take effect
      await this.page.waitForTimeout(500);
      
      // Verify the change happened
      const newState = await checkbox.isChecked();
      console.log(`New checkbox state: ${newState ? 'checked' : 'unchecked'}`);
      
      // Validate that the change worked
      if (newState !== shouldBeChecked) {
        console.error("Failed to change checkbox state!");
        throw new Error(`Failed to set checkbox to ${shouldBeChecked ? 'checked' : 'unchecked'} state.`);
      }
    } else {
      console.log(`Checkbox already in desired state (${shouldBeChecked ? 'checked' : 'unchecked'}). No click needed.`);
    }
  const navigationPromise = this.page.waitForEvent('load');
  await this.page.locator("//input[@value='Update Reports Page Settings']").click();
  await navigationPromise;
  await this.page.locator("//div[text()='Location was successfully updated.']").isVisible({timeout:4000});
}

async setMainVideoStatsSettings(enabledState:string){
  const checkbox = this.page.locator("//td[text()='Main Video Stats']/following-sibling::td/input");
  // Wait for the checkbox to be visible
  await checkbox.waitFor({ state: 'visible' });
  
  // Get the current state of the checkbox
  const isCurrentlyChecked = await checkbox.isChecked();
  console.log(`Current checkbox state: ${isCurrentlyChecked ? 'checked' : 'unchecked'}`);

  //NEW  CODE
  let shouldBeChecked: boolean;
  if (enabledState.toLowerCase() === "yes") {
    shouldBeChecked = true;
  } else if (enabledState.toLowerCase() === "no") {
    shouldBeChecked = false;
  } else {
    throw new Error(`Invalid enabled state: ${enabledState}. Must be 'yes' or 'no'`);
  }
  if (shouldBeChecked !== isCurrentlyChecked) {
    console.log(`Changing checkbox state from ${isCurrentlyChecked ? 'checked' : 'unchecked'} to ${shouldBeChecked ? 'checked' : 'unchecked'}`);
    
    // Force click the checkbox
    await checkbox.click({ force: true });
    
    // Add a small delay to let the click take effect
    await this.page.waitForTimeout(500);
    
    // Verify the change happened
    const newState = await checkbox.isChecked();
    console.log(`New checkbox state: ${newState ? 'checked' : 'unchecked'}`);
    
    // Validate that the change worked
    if (newState !== shouldBeChecked) {
      console.error("Failed to change checkbox state!");
      throw new Error(`Failed to set checkbox to ${shouldBeChecked ? 'checked' : 'unchecked'} state.`);
    }
  } else {
    console.log(`Checkbox already in desired state (${shouldBeChecked ? 'checked' : 'unchecked'}). No click needed.`);
  }

  const navigationPromise = this.page.waitForEvent('load');
  await this.page.locator("//input[@value='Update Reports Page Settings']").click();
  await navigationPromise;
  await this.page.locator("//div[text()='Location was successfully updated.']").isVisible({timeout:4000});
}

async setVideoWatchRateSettings(enabledState:string){
  const checkbox = this.page.locator("//td[text()='Videos Watch Rate']/following-sibling::td/input");
  // Wait for the checkbox to be visible
  await checkbox.waitFor({ state: 'visible' });
  
  // Get the current state of the checkbox
  const isCurrentlyChecked = await checkbox.isChecked();
  console.log(`Current checkbox state: ${isCurrentlyChecked ? 'checked' : 'unchecked'}`);

  //NEW  CODE
  let shouldBeChecked: boolean;
  if (enabledState.toLowerCase() === "yes") {
    shouldBeChecked = true;
  } else if (enabledState.toLowerCase() === "no") {
    shouldBeChecked = false;
  } else {
    throw new Error(`Invalid enabled state: ${enabledState}. Must be 'yes' or 'no'`);
  }
  if (shouldBeChecked !== isCurrentlyChecked) {
    console.log(`Changing checkbox state from ${isCurrentlyChecked ? 'checked' : 'unchecked'} to ${shouldBeChecked ? 'checked' : 'unchecked'}`);
    
    // Force click the checkbox
    await checkbox.click({ force: true });
    
    // Add a small delay to let the click take effect
    await this.page.waitForTimeout(500);
    
    // Verify the change happened
    const newState = await checkbox.isChecked();
    console.log(`New checkbox state: ${newState ? 'checked' : 'unchecked'}`);
    
    // Validate that the change worked
    if (newState !== shouldBeChecked) {
      console.error("Failed to change checkbox state!");
      throw new Error(`Failed to set checkbox to ${shouldBeChecked ? 'checked' : 'unchecked'} state.`);
    }
  } else {
    console.log(`Checkbox already in desired state (${shouldBeChecked ? 'checked' : 'unchecked'}). No click needed.`);
  }

  const navigationPromise = this.page.waitForEvent('load');
  await this.page.locator("//input[@value='Update Reports Page Settings']").click();
  await navigationPromise;
  await this.page.locator("//div[text()='Location was successfully updated.']").isVisible({timeout:4000});
}

  async clickOnAddNewCustomer(){
    await this.page.locator("//a[contains(text(),'Add New Customer')]").click();
  }

  async clickOnCreateNewEvent(){
    const navigationPromise = this.page.waitForEvent('load');
    await this.page.locator("//a[text()='Create New Event']").click();
    await navigationPromise;
  }

  async submitEventDetails(eventName:string,trainingType:string){
    await this.page.locator("//input[@id='title']").fill(eventName);
    await this.page.locator("//textarea[@id='description']").fill("Sample");
    await this.page.selectOption('select#training_type', { label: trainingType });
    await this.page.locator("//input[@id='host']").fill("Gautam Manda");
    await this.page.locator("//input[@id='zoom_link']").fill("http://abc.com");
    await this.page.locator("//input[@value='Save']").click();
    const dateText = await this.page.locator("//input[@id='datetime']").inputValue();
  console.log("Current Date is " + dateText);
  const day1 = dateText.split("-")[2].split(" ")[0];

    await this.page.locator("//div[text()='Training Event Created.']").waitFor({timeout:10000});
    await this.page.waitForTimeout(3000);
    await this.page.locator("//li[@data-original-title='Video Library']//a").click();
    await this.page.locator("//li[@data-original-title='Success Academy']//a").click();
    await this.navigateToSuccessAcademy;
    return day1
  }

  async validateEventDetails(eventType:string,eventName:string,text:string){

    const dayElements = await this.page.locator("//div[contains(@class,'day')]/a").all();

// Loop through them to find the one with text "29"
for (const element of dayElements) {
  const text = await element.textContent() || "";
  
  // Check if the text is exactly "29" or contains "29"
  if (text.trim() === "29" || text.includes("29")) {
    // Click the element when found
    await element.click();
    console.log("Clicked on day 29");
    break; // Exit the loop after clicking
  }
}
    const dateText = await this.page.locator("//div[@class='card-box training-date-viewing']/h3").textContent();
  console.log('Date found on page:', dateText);

   // Parse the date from the text
   const dateMatch = dateText?.match(/(\w+)\s+(\d+),\s+(\d+)/);
  
   if (dateMatch) {
     const [_, month, day, year] = dateMatch;
     const dateString = `${month} ${day}, ${year}`;
     const date = new Date(dateString);
     
     // Get the day of the week (0 for Sunday, 6 for Saturday)
     const dayOfWeek = date.getDay();
     
     // Check if the day is Saturday (6) or Sunday (0)
     const isWeekend = dayOfWeek === 0 ;
     console.log(`Date ${dateString} is ${isWeekend ? 'a weekend' : 'not a weekend'}`);
     
     // If it's a weekend, click the first anchor
     if (isWeekend) {
       console.log('Weekend detected, clicking first anchor');
       // Click the first anchor element
       const navigationPromise = this.page.waitForEvent('load');
       await this.page.locator("//div[@class='chooser-pagination']/a[2]").click();
       await navigationPromise;
       await this.page.locator("//div[@class='day  '][1]/a").first().click();
       await navigationPromise;
       console.log('Successfully clicked the first anchor');
     } else {
       console.log('Not a weekend, no action taken');
     }
    }
  
  
    if(eventType.toLowerCase()=='sales'){
      const elements = await this.page.locator("//h4[text()='Sales']/parent::div //div[@class='card-box']/div/p/strong").all();
      const textContents = await Promise.all(elements.map(element => element.innerText()));
  
      //const listOfEvents = await this.page.locator("//h4[text()='Sales']/parent::div //div[@class='card-box']/div/p/strong").innerText();
      const expectedText = "TestAutomation";
      await expect(textContents).toContain(eventName);
    }
    else if(eventType.toLowerCase()==''){
      const elements = await this.page.locator("//h4[text()='Service']/parent::div //div[@class='card-box']/div/p/strong").all();
      const textContents = await Promise.all(elements.map(element => element.innerText()));
  
      //const listOfEvents = await this.page.locator("//h4[text()='Sales']/parent::div //div[@class='card-box']/div/p/strong").innerText();
      const expectedText = "TestAutomation";
      await expect(textContents).toContain(eventName);
    }
    
  }


  async validateEventDetailsNew(eventType:string,eventName:string,dayNumber:string){
    let dayFound = false;
    let maxPaginationAttempts = 2; // Limit pagination attempts to avoid infinite loops
    
   
    const text = await this.page.locator("//div[@class='card-box training-date-viewing']/h3").textContent();
    
    if (text) {
    // Split by spaces
    const dateParts = text.split(" ");
    console.log("All parts:", dateParts);
    
    // Get first attribute (index 1, not 0)
    const firstAttribute = dateParts[1];
    console.log("First attribute:", firstAttribute);
    console.log("Day number",dayNumber);
       if(firstAttribute && firstAttribute.includes(dayNumber)){  
          for (let attempt = 0; attempt < maxPaginationAttempts && !dayFound; attempt++) {
            try {
              // Try to find the day element with the provided day number
              //const dayElement = this.page.locator(`//div[contains(@class,'day')]/a[normalize-space(.)='${dayNumber}' or contains(text(),'${dayNumber}')]`);
              const dayElement = this.page.locator(`//div[contains(@class,'day')]/a[normalize-space(.)='${parseInt(dayNumber)}']`);
              // Check if the element exists with a short timeout
              const isVisible = await dayElement.isVisible({ timeout: 2000 });
              
              if (isVisible) {
                await dayElement.click();
                console.log(`Clicked on day ${dayNumber}`);
                dayFound = true;
              } else {
                // If day not found, click on pagination to load more days
                console.log(`Day ${dayNumber} not found, clicking pagination to load more days...`);
                await this.page.locator("//div[@class='chooser-pagination']/a[2]").click();
                
                // Wait for possible page update/loading
                await this.page.waitForTimeout(1000);
              }
            } catch (error) {
              // If day not found, click on pagination to load more days
              console.log(`Error finding day ${dayNumber}, clicking pagination to load more days...`);
              
              try {
                await this.page.locator("//div[@class='chooser-pagination']/a[2]").click();
                // Wait for possible page update/loading
                await this.page.waitForTimeout(1000);
              } catch (paginationError) {
                console.log("Error clicking pagination:", paginationError.message);
                break; // Exit if pagination fails
              }
            }
          }    
    }
    
    // After all attempts, if day not found, fail the test
    if (!dayFound) {
      throw new Error(`Failed to find and click day ${dayNumber} after multiple pagination attempts`);
    }

    await this.page.waitForTimeout(2000);

    if(eventType.toLowerCase()=='sales'){
      const elements = await this.page.locator("//h4[text()='Sales']/parent::div //div[@class='card-box']/div/p/strong").all();
      const textContents = await Promise.all(elements.map(element => element.innerText()));
  
      //const listOfEvents = await this.page.locator("//h4[text()='Sales']/parent::div //div[@class='card-box']/div/p/strong").innerText();
      const expectedText = "TestAutomation";
      await expect(textContents).toContain(eventName);
    }
    else if(eventType.toLowerCase()==''){
      const elements = await this.page.locator("//h4[text()='Service']/parent::div //div[@class='card-box']/div/p/strong").all();
      const textContents = await Promise.all(elements.map(element => element.innerText()));
  
      //const listOfEvents = await this.page.locator("//h4[text()='Sales']/parent::div //div[@class='card-box']/div/p/strong").innerText();
      const expectedText = "TestAutomation";
      await expect(textContents).toContain(eventName);
    }
  }
  }

  
  async deleteEventDetails(eventName:string){
    const navigationPromise = this.page.waitForEvent('load');
    await this.page.locator("//strong[text()='"+eventName+"']/parent::p/parent::div/a[text()='View Details']").click();
    await navigationPromise;
    await this.page.locator("//a[text()='Edit']").click();
    await navigationPromise;
    // const dialog = await dialogPromise;
    // await dialog.accept();
     this.page.on('dialog', async dialog => {
      console.log(`Dialog message: ${dialog.message()}`);
      // Click the OK button in the dialog
      await dialog.accept();
      
    });
    await this.page.locator("//a[text()='Cancel Event']").click();
    
    await navigationPromise;
    await this.page.locator("//div[text()='Training Event Canceled.']").waitFor({timeout:10000});
  }
  async filterVideoLibraryBySeeOnly(seeOnly:string){
    const selectValueWithPlus = seeOnly.replace(/\s/g, '+');
    const navigationPromise = this.page.waitForEvent('load');
    await this.page.selectOption('select[name="filter_status"]', seeOnly);
    await this.page.waitForResponse(response => {
      const url = response.url();
      return url.includes('/videos') && 
             url.includes(selectValueWithPlus) && 
             response.status() === 200;
    }, { timeout: 30000 });
    await navigationPromise;
  }

  async filterVideoLibraryByCurrentlyViewing(currentlyViewing:string){
    var urlIncludes = "";
    if(currentlyViewing.toLowerCase()=="videos"){
      urlIncludes = "videos";
    }
    else if(currentlyViewing.toLowerCase()=="from customer"){
      urlIncludes= "videos_from_customer"
    }
    else if(currentlyViewing.toLowerCase()=="livestreams"){
      urlIncludes= "livestreams"
    }
    else if(currentlyViewing.toLowerCase()=="deleted"){
      urlIncludes= "deleted"
      
    }
    else{
      console.log("Invalid filter selected")
    }

    const navigationPromise = this.page.waitForEvent('load');
    await this.page.locator("//li[contains(@class,'page-item')]/a[text()='"+currentlyViewing+"']").click();
    // await this.page.waitForResponse(response => {
    //   const url = response.url();
    //   return url.includes(urlIncludes) && 
    //          response.status() === 200;
    // }, { timeout: 30000 });
    await this.page.waitForTimeout(1000);
    await navigationPromise;
  }

  async searchForVideoInLibrary(searchCriteria:string){
    const navigationPromise = this.page.waitForEvent('load');
    await this.page.locator("//input[@name='video_search']").waitFor();
    await this.page.locator("//input[@name='video_search']").fill(searchCriteria);
    await this.page.locator("//input[@name='video_search']").press("Enter");
    await navigationPromise;
  }

  async navigateToAddRemoveUsers(){
    await this.addOrRemoveUserLeftPanel.click();
  }

  async searchForTeamMember(name:string){
    await this.page.waitForTimeout(4000);
    await Promise.all([
      this.page.waitForResponse(response => 
        response.url().includes('/tenants') && response.url().includes('users.json')
      ),
      this.page.locator("//div[@id='user-company-settings-datatable_filter']/label/input").pressSequentially(name,{timeout:1000})
    ]);
    
    await this.page.waitForTimeout(2000);
    await expect(
      this.page.locator("//tbody/tr"),
      `Expected 1 customer(s) in the filtered list
    Filter criteria: ${name}
    Test: Customer list filtering`
    ).toHaveCount(1, { timeout: 5000 });

    const name1 = await this.page.locator("//tbody/tr/td[1]").textContent();
    await expect(async () => {
      expect(name1, 
        `Expected email to match \n` +
        `Test: Customer list filtering`
      ).toContain(name);
    }).toPass({ timeout: 5000 });
  }

  async validateTeamMemberWithEmail(email:string){
    await this.page.waitForTimeout(4000);
    await Promise.all([
      this.page.waitForResponse(response => 
        response.url().includes('/tenants') && response.url().includes('users.json')
      ),
      this.page.locator("//div[@id='user-company-settings-datatable_filter']/label/input").pressSequentially(email,{timeout:1000})
    ]);
    
    await this.page.waitForTimeout(2000);
    await expect(
      this.page.locator("//tbody/tr/td[2]"),
      `Expected 1 customer(s) in the filtered list
    Filter criteria: ${email}
    Test: Customer list filtering`
    ).toHaveCount(1, { timeout: 5000 });

    const email1 = await this.page.locator("//tbody/tr/td[2]").textContent({timeout:4000});
    await expect(async () => {
      expect(email1?.toLowerCase(), 
        `Expected email to match \n` +
        `Test: Customer list filtering`
      ).toContain(email.toLowerCase());
    }).toPass({ timeout: 5000 });
  }


  async validateTeamMemberWithUsername(email:string,username:string){
    await this.page.waitForTimeout(4000);
    await Promise.all([
      this.page.waitForResponse(response => 
        response.url().includes('/tenants') && response.url().includes('users.json')
      ),
      this.page.locator("//div[@id='user-company-settings-datatable_filter']/label/input").pressSequentially(email,{timeout:1000})
    ]);
    
    await this.page.waitForTimeout(2000);
    await expect(
      this.page.locator("//tbody/tr/td[2]"),
      `Expected 1 customer(s) in the filtered list
    Filter criteria: ${email}
    Test: Customer list filtering`
    ).toHaveCount(1, { timeout: 5000 });

    const username1 = await this.page.locator("//tbody/tr/td[1]").textContent({timeout:4000});
    await expect(async () => {
      expect(username1?.toLowerCase(), 
        `Expected username to match \n` +
        `Test: Customer list filtering`
      ).toContain(username.toLowerCase());
    }).toPass({ timeout: 5000 });
  }

  async searchForTeamMemberAdmin(name:string){
    await this.page.waitForTimeout(4000);
    await Promise.all([
      this.page.waitForResponse(response => 
        response.url().includes('/tenants') && response.url().includes('users.json')
      ),
      this.page.locator("//div[@id='users-datatable_filter']/label/input").pressSequentially(name,{timeout:1000})
    ]);
    
    await this.page.waitForTimeout(2000);
    await expect(
      this.page.locator("//tbody/tr"),
      `Expected 1 customer(s) in the filtered list
    Filter criteria: ${name}
    Test: Customer list filtering`
    ).toHaveCount(1, { timeout: 5000 });

    const name1 = await this.page.locator("//tbody/tr/td[1]").textContent();
    await expect(async () => {
      expect(name1, 
        `Expected email to match \n` +
        `Test: Customer list filtering`
      ).toContain(name);
    }).toPass({ timeout: 5000 });
  }

  async searchForDeletedTeamMember(name:string){
    await Promise.all([
      this.page.waitForResponse(response => 
        response.url().includes('/tenants') || response.url().includes('users.json')
      ),
      this.page.locator("//div[contains(@id,'datatable_filter')]/label/input").fill(name)
    ]);

    await this.page.waitForTimeout(5000)
    const textContentOfNoMatch = await this.page.locator("//tbody/tr").textContent();
    await expect(async () => {
      expect(textContentOfNoMatch, 
        `Expected 0 customer(s) in the filtered list\n` +
        `Filter criteria: ${name}\n` +
        `Test: Customer list filtering`
      ).toContain("No matching records found");
    }).toPass({ timeout: 5000 });
  }

  async filteredVideoWithResults(searchCriteria:string){
    await this.page.waitForTimeout(3000);
    const alertMesg = await this.page.locator("//div[@class='well']/div[contains(@class,'alert')]").textContent();

    if(alertMesg?.toLowerCase()!="No videos found"){
      const textContent = await this.page.locator("//table/tbody/tr/td[3]/span/a[contains(@href,'videos')]").allTextContents();
      for (let text of textContent) {
          text = text.toLowerCase();
          expect(text).toEqual(searchCriteria.toLowerCase());
      }
    }
    else{
      console.log("No videos exists")
    }
    
  }

  async validateCurrentlyViewingFilterApplied(currentlyViewing:string){
      
  const classAttributeValue = await this.page.$eval('#wrapper', (el) => el.getAttribute('class'));
    if(currentlyViewing.toLowerCase()=="videos"){

        console.log('ID attribute value:', classAttributeValue);
            await expect(async () => {
              expect(classAttributeValue, 
                `Expected text to equal below.\n` 
              ).toContain("videos-action");
            }).toPass({ timeout: 5000 });
    }
    else if(currentlyViewing.toLowerCase()=="from customer"){
      
      console.log('ID attribute value:', classAttributeValue);
      await expect(async () => {
        expect(classAttributeValue, 
          `Expected text to equal below.\n` 
        ).toContain("videos_from_customers-action");
      }).toPass({ timeout: 5000 });
    }
    else if(currentlyViewing.toLowerCase()=="livestreams"){

await expect(async () => {
  expect(this.page.locator("//div[@class='page-header']/h3"), 
    `Expected header to contain text as below.\n` +
    `Test: Customer list filtering`
  ).toContainText("Livestream Archive");
}).toPass({ timeout: 5000 });

    }
    else if(currentlyViewing.toLowerCase()=="deleted"){
      
      console.log('ID attribute value:', classAttributeValue);
      await expect(async () => {
        expect(classAttributeValue, 
          `Expected text to equal below.\n` 
        ).toContain("videos-action");
      }).toPass({ timeout: 5000 });
    }
    

  }

  async validateSeeOnlyAppliedFilter(seeOnly:string){
    const selectedValue = await this.page.$eval('select[name="filter_status"]', (el): string => {
      if (el instanceof HTMLSelectElement) {
        return el.value;
      }
      throw new Error('Element is not an HTMLSelectElement');
    });
    console.log('Selected value:', selectedValue);
    await expect(async () => {
      expect(selectedValue, 
        `Expected text to equal below.\n` +
        `Filter criteria: ${seeOnly}\n` +
        `Test: Customer list filtering`
      ).toEqual(seeOnly);
    }).toPass({ timeout: 5000 });

  }

  async clickOnAddUserButton(dealer: string) {
    await this.listOfDealerGroups.last().waitFor();
    const elements = this.listOfDealerGroups;
    const count = await elements.count();
    console.log(count);
    for(let i=0;i<count;i++){
        const elementText = await elements.nth(i).innerText();
        console.log(elementText)
        const elementText1 = elementText.split("New Location")[0];
        console.log(elementText1)
        if(elementText1.trim() === dealer){
            await elements.nth(i).locator("a>i.fa.fa-users").click();
            break;
        }
    }
   // await this.listOfDealerGroups.locator("//a[text()=' Add / Remove Users']").first().click();
  }

  async fillUserDetails(userDetails: { firstName: string, lastName: string, email: string, telephone: string,usertype: string, approval:string }){
    await this.page.locator("input#user_first_name").fill(userDetails.firstName)
    await this.page.locator("input#user_last_name").fill(userDetails.lastName)
    await this.page.locator("input#user_email").fill(userDetails.email)
    await this.page.locator("input#user_telephone").fill(userDetails.telephone)
    await this.page.locator("select#user_user_type").selectOption(userDetails.usertype)
    await this.page.locator("input[value='Create User and Invite']").click();
    await this.page.locator("div.alert.fade.alert.fade.in.alert-success>button").waitFor();
  }

  async waitForTextVisible(selector: string, expectedText: string, timeout = 30000) {
    const locator = this.page.locator(selector);
    await locator.waitFor({ state: 'visible', timeout });
    await expect(locator).toContainText(expectedText, { timeout });
  }

  async attachVideoToCustomer(videoName:string){
    const navigationPromise = this.page.waitForEvent('load');
    await this.page.locator("//a[contains(@href,'/videos/search')]").click();
    await navigationPromise;
    await this.page.locator("//span[@id='select2-select2videos-container']").click();
    await this.page.locator("//input[@class='select2-search__field']").fill(videoName);
    await this.page.locator("//ul/li[@class='select2-results__option']").last().waitFor({timeout:4000});
    await this.page.locator("//ul/li[@class='select2-results__option']").first().click();
    await this.page.locator("//span[text()='Send Video']/parent::button").click();
    await this.page.locator("//div[text()='Video has been sent successfully.']").isVisible();
  }

  async searchForUserCreated(firstName: string, lastName: string, email: string){
    await this.page.locator("input[aria-controls='user-company-settings-datatable']").pressSequentially(email)
    const resultElement = this.page.locator("div.dataTables_info");
    this.waitForTextVisible("div.dataTables_info","Showing 1 to 1")
    await resultElement.waitFor({ state: 'visible', timeout: 10000 });
    const resultsLoad = resultElement.innerText();
    console.log(resultsLoad);
    expect(await resultsLoad).toContain("Showing 1 to 1");
    console.log(this.page.locator("table.table-striped.dataTable.no-footer>tbody>tr>td>a:nth-child(1)").innerText())
    expect(await this.page.locator("table.table-striped.dataTable.no-footer>tbody>tr>td>a:nth-child(1)").innerText()).toContain(firstName+" "+lastName)
  }

  async loginToSnapApplication() {
    // await this.email.waitFor();
    // await this.email.fill("gautham@tradepending.com")
    // if(await this.continue.isVisible()){
    //   await this.continueButton.click();
    // }
    await this.password.waitFor();
    await this.password.fill("Shalujuly@2024");
    await this.SignIn.click();
    const result = await this.page.waitForSelector("input#formMFA", { 
      state: 'visible', 
      timeout: 3000 
    }).then(() => true).catch(() => false);
  
    
    if(result){
      const reusableCode = new Reusablecode();
      const mfacode = await reusableCode.getMFACode();
      //await new Promise(resolve => setTimeout(resolve, 10000));
      await this.mfaInput.fill(mfacode);
      await this.continue.click();
    }
   
  }

  async filterResultsByState(state:string){
    await this.filterByState.waitFor();
    await this.filterByState.fill(state);
    await this.filterButton.click();
  }

  async selectAndFilterDealer(dealer:string){
    //Admin permissions changes here
    await this.filterByState.waitFor();
    await this.filterByState.fill(dealer);
    await this.filterButton.click();
    //await this.page.locator("//a[contains(text(),'"+dealer+" [')]").click();
    await this.page.locator(`//a[starts-with(translate(text(), 'ABCDEFGHIJKLMNOPQRSTUVWXYZ', 'abcdefghijklmnopqrstuvwxyz'), '${dealer.toLowerCase()} [')]`).click();
    //await this.page.locator('//a[starts-with(translate(text(), "ABCDEFGHIJKLMNOPQRSTUVWXYZ", "abcdefghijklmnopqrstuvwxyz"), "'${dealer.toLowerCase()}' [")]').click();
    //await this.filterResultsByDealer.getByText(dealer,{ exact: true }).click();

    //Dealer changes here
    const navigationPromise = this.page.waitForEvent('load');
    // if(dealer.toLowerCase()== 'produce snap dealership'){
    //   dealer = 'Product SNAP DealerShipPage';
    // }
    // await this.page.locator("li.dropdown.hideonmobile").click();
    // await this.page.locator("//ul[@class='dropdown-menu scrollable']/li/a[text()='"+dealer+"']").click();
    await this.page.waitForTimeout(6000);

  }


  async checkForOIDCFlag(oidcFlag:string){
    await this.addOrRemoveUserLeftPanel.click();
    await this.selectCheckboxIfNeeded(this.oidcFlagCheck,oidcFlag);
  }

  async selectCheckboxIfNeeded(checkbox: Locator, condition: string) {
    
    // Convert string to boolean
    const shouldBeChecked = condition.toLowerCase() === 'yes';
    
    await checkbox.waitFor({ state: 'visible' });
  
    const isChecked = await checkbox.isChecked();
  
    if (shouldBeChecked && !isChecked) {
      await checkbox.check();
      await this.OIDCUpdateButton.click({timeout:3000});
      await this.OIDCUpdateSuccess.waitFor();
      console.log(`Checkbox was not checked. Now checked based on condition: ${condition}`);
    } else if (!shouldBeChecked && isChecked) {
      await checkbox.uncheck({timeout:4000});
      await this.OIDCUpdateButton.click();
      await this.OIDCUpdateSuccess.waitFor();
      console.log(`Checkbox was checked. Now unchecked based on condition: ${condition}`);
    } else {
      console.log(`Checkbox state already matches the condition (${condition}). No action taken.`);
    }

  }

  async searchForCustomer(telephone:string){
    await this.page.waitForTimeout(2000);
    await this.page.locator("div#customers-datatable_filter>label>input").pressSequentially(telephone, {delay: 500});
    await this.page.waitForTimeout(2000);
 // Wait for the loading indicator to disappear
   await this.page.waitForSelector("div#customers-datatable_processing", { state: 'hidden' });
  }

  async navigateToCustomerDetailsPage(){
    const countOfCustomers = await this.page.locator("//tr/td[2]/a").count();
    await expect(async () => {
      expect(countOfCustomers, 
        `Expected 1 customer(s) in the filtered list, but found ${countOfCustomers}.\n` +
               `Test: Customer list filtering`
      ).toEqual(1)
    }).toPass({ timeout: 5000 });

    const navigationPromise = this.page.waitForEvent('load');
    await this.page.locator("//tr/td[2]").click()
    await navigationPromise;
  }

  async navigateToTeamDetailsPage(){
    const countOfCustomers = await this.page.locator("//tr/td/a[text()='Edit']").count();
    await expect(async () => {
      expect(countOfCustomers, 
        `Expected 1 customer(s) in the filtered list, but found ${countOfCustomers}.\n` +
               `Test: Customer list filtering`
      ).toEqual(1)
    }).toPass({ timeout: 5000 });

    const navigationPromise = this.page.waitForEvent('load');
    await this.page.locator("//tr/td/a[text()='Edit']").click()
    await navigationPromise;
  }

  async validateCustomerDetailsAdded(name:string,email:string,locationName:string){
    const checkedIcon = await this.page.locator(
      `//label[contains(translate(text(), 'ABCDEFGHIJKLMNOPQRSTUVWXYZ', 'abcdefghijklmnopqrstuvwxyz'), '${locationName.toLowerCase()}')]/preceding-sibling::i[contains(@class, 'fa-check-square')]`
    );
    await expect(checkedIcon.isVisible()).toBeTruthy();
    const emailText = await this.page.locator("//strong[text()='Email']/parent::div").textContent();
    const extractedEmail = emailText?.trim().replace("Email", "").trim();
    await expect(extractedEmail?.toLowerCase()).toContain(email.toLowerCase());
    const selectedText = await this.page
    .locator("select[name='user[account_manager]']")
    .evaluate((element) => {
      const select = element as HTMLSelectElement;
      return select.options[select.selectedIndex].text;
    });
  await expect(selectedText.trim().toLowerCase()).toContain("no");
  }

  async validateCustomerDetailsDeleted(name:string,email:string,locationName:string){
    const checkedIcon = await this.page.locator(
      `(//label[contains(translate(text(), 'ABCDEFGHIJKLMNOPQRSTUVWXYZ', 'abcdefghijklmnopqrstuvwxyz'), '${locationName.toLowerCase()}')]/preceding-sibling::i)[1]`
    );
    await expect(checkedIcon).toHaveClass(/fa-square-o|fa-square/);
    const emailText = await this.page.locator("//strong[text()='Email']/parent::div").textContent();
    const extractedEmail = emailText?.trim().replace("Email", "").trim();
    await expect(extractedEmail?.toLowerCase()).toContain(email.toLowerCase());
    const selectedText = await this.page
    .locator("select[name='user[account_manager]']")
    .evaluate((element) => {
      const select = element as HTMLSelectElement;
      return select.options[select.selectedIndex].text;
    });
  await expect(selectedText.trim().toLowerCase()).toContain("no");
  }

  async validateNewDealerCustomerDetailsAdded(name:string,email:string,locationName:string,newDealer:String,dealerSelected:string){
    var checkedIcon = await this.page.locator(
      `//label[contains(translate(text(), 'ABCDEFGHIJKLMNOPQRSTUVWXYZ', 'abcdefghijklmnopqrstuvwxyz'), '${locationName.toLowerCase()}')]/preceding-sibling::i[contains(@class, 'fa-check-square')]`
    );

      await expect(checkedIcon.isVisible()).toBeTruthy();
   

    checkedIcon = await this.page.locator(
      `(//label[contains(translate(text(), 'ABCDEFGHIJKLMNOPQRSTUVWXYZ', 'abcdefghijklmnopqrstuvwxyz'), '${newDealer.toLowerCase()}')]/preceding-sibling::i)[1]`
    );

    if (dealerSelected.toLowerCase() === "selected") {
      await expect(checkedIcon).toHaveClass(/fa-check-square/);
    } else if (dealerSelected.toLowerCase() === "deselected") {
      await expect(checkedIcon).toHaveClass(/fa-square-o|fa-square/);
    }

    
    const emailText = await this.page.locator("//strong[text()='Email']/parent::div").textContent();
  
    const extractedEmail = emailText?.trim().replace("Email", "").trim();

    // Compare using lowercase for both sides
    await expect(extractedEmail?.toLowerCase()).toContain(email.toLowerCase());

    const selectedText = await this.page
    .locator("select[name='user[account_manager]']")
    .evaluate((element) => {
      const select = element as HTMLSelectElement;
      return select.options[select.selectedIndex].text;
    });
  
  await expect(selectedText.trim().toLowerCase()).toContain("no");
  }

  async validateActivityTabDetails(){
    await expect(this.page.locator("//div/blockquote/p[contains(text(),'detailed vehicle report')]")).toHaveCount(1);
    await expect(this.page.locator("//div/blockquote/p[contains(text(),'detailed vehicle report')]")).toBeVisible({timeout:5000});
  }

  async navigateToInventorySection(){
    await this.page.locator("//li[@data-original-title='Inventory']//a").click();
  }

  async searchForVehicleInInventory(VIN:string){
    await this.page.waitForTimeout(2000);
    await Promise.all([
      await this.page.locator("//input[@placeholder='Search # or Vin...']").pressSequentially(VIN,{timeout:3000}),
      this.page.waitForResponse(response => 
        response.url().includes('inventory.json?') && response.status() === 200
      ),
      // Add more specific API calls if needed
    ]);
    await this.page.waitForTimeout(2000)

    await expect(await this.page.locator("//table/tbody/tr")).toHaveCount(1,{timeout:6000});
  }

  async sendAutobioFromInventoryButton(){
    await this.page.locator("//a[text()='Send AutoBio']").click();
  }

  async sendAutobioToExistingCustomer(phoneNo:string){
    await this.page.locator("//span[@id='select2-select2customers-container']").click();
    await this.page.locator("//span[@class='select2-search select2-search--dropdown']/input").fill(phoneNo);
    await expect(this.page.locator("//ul[@class='select2-results__options']/li")).toHaveCount(1,{timeout:5000});
    await this.page.locator("//ul[@class='select2-results__options']/li").click();
    await this.page.locator("//input[@value='Send AutoBio Report']").click();
    await expect(this.page.locator("//div[text()='Autobio sent']")).toBeVisible({timeout:20000});
  }

  async updateMaxUploadSizeLimit(maxUploadSize:string){
    await this.page.locator("//input[@id='franchise_custom_max_upload']").fill(maxUploadSize);
   const navigationPromise = this.page.waitForEvent('load');
    await this.page.locator("//h1[text()='Custom Max Upload Size']/parent::div //input[@value='Update']").click();
    await navigationPromise;
  }

  async clickOnUploadVideoButton(){
    const navigationPromise = this.page.waitForEvent('load');
    await this.page.locator("//li[@data-original-title='Upload A Video']/a").click();
    await navigationPromise;
  }

  async enterDetailsInVideoUploadForm(){
    await this.page.locator("//input[@id='video-title-input']").fill("RandomTest");
    await this.page.locator("//input[@id='customer_name']").fill("Random");
    await this.page.locator("//input[@id='customer-email-input']").fill("Random@gmail.com");
    await this.page.locator("//input[@id='customer_mobile']").fill("6655889785");
    await this.page.selectOption('#message-type-dropdown', 'AutoBio');
    ///NENW CODE
  //   const fileChooserPromise = this.page.waitForEvent('filechooser');
  //   await this.page.click('input[type="file"]')
  //   //const fileChooser = await fileChooserPromise;
  //  // const filePath = path.join(__dirname, '../path/to/your/video.mp4');
  //   await fileChooser.setFiles(filePath);
  //   await this.page.locator("//button[text()='Upload Video']").click();

    //NEW CODE
    await this.page.locator("//span[@id='select2-select2vehicles-container']/parent::span").click();
    await this.page.locator("//input[@class='select2-search__field']").pressSequentially("MN372029")
    //TP0058MN372029
    await this.page.waitForTimeout(2000);
    await this.page.locator("//li/span[contains(text(),'MN372029')]").click();
    const filePath = path.join(__dirname, '..', 'testData', 'SampleFileForUpload', 'SampleVideoLarge.mp4');
    await this.page.setInputFiles('input[type="file"]', filePath);

    // Wait for the file chooser to appear
    const [fileChooser] = await Promise.all([
      this.page.waitForEvent('filechooser'),
      this.page.click('input[type="file"]')
    ]);
    await fileChooser.setFiles(filePath);
    await this.page.locator("//button[text()='Upload Video']").click();
 }

 async validateVideoTooLargeMessage(){
  // const alertMessage = this.page.locator('.alert-dialog-message, .modal-body');
  // await expect(alertMessage).toBeVisible();
  // await expect(alertMessage).toContainText('It is not possible to upload this video. The file is too large.');
  // const okButton = this.page.locator('button:has-text("OK")');
  // await expect(okButton).toBeVisible();
  // await okButton.click();
  //await expect(this.page.locator("//input[@name='video_search']")).not.toBeVisible({timeout:})
  await expect(this.page.locator("//input[@name='video_search']")).not.toBeVisible({timeout:10000});
 }

  async attachVehicleFromVehicleDetailPage(VIN:string){
    await this.page.locator("//a[@id='attach-vehicle']").click();
    await this.page.waitForTimeout(5000);
    await this.page.locator("//input[@id='insert-vehicle-input']").fill(VIN);
    await this.page.waitForTimeout(2000);
    const countOfVehicleCards = await this.page.locator("//div[@class='vehicle-image-container']").count();
    await expect(async () => {
      expect(countOfVehicleCards, 
        `Expected 1 vehicle(s) in the filtered list, but found ${countOfVehicleCards}.\n` +
               `Test: Customer list filtering`
      ).toEqual(1)
    }).toPass({ timeout: 5000 });
    await this.page.selectOption('[id*="select-vehicle-options"]', 'AutoBio - Detailed Records');
    await this.page.locator("//input[@value='Send AutoBio Report']").click();
    await this.page.waitForTimeout(2000);
  }

  async validateCustomerDetails(arg1:string,arg2:string,arg3:string,oidc:string){

    const shouldPerformOIDC = oidc.toLowerCase() === 'yes';
    console.log(shouldPerformOIDC)

    if (shouldPerformOIDC) {
      console.log("First scenario here")
      const customerName = await this.page.locator("table.table-striped.dataTable.no-footer>tbody>tr>td>a").textContent();
      const customerEmail = await this.page.locator("table.table-striped.dataTable.no-footer>tbody>tr>td:nth-child(3)").textContent();
      const customerTelephone = await this.page.locator("table.table-striped.dataTable.no-footer>tbody>tr>td:nth-child(4)").textContent();
      console.log(customerName)
      expect(arg1+" "+arg2).toEqual(customerName);
      expect(arg3.toLowerCase()).toEqual(customerEmail?.toLowerCase())
    }
    else{
      console.log("Second scenario run here")
      const infoText = await this.page.locator("div#customers-datatable_info").textContent() || 'No info available'
      await expect(async () => {
        expect(this.page.locator("td.dataTables_empty"), 
          `Expected 0 customer(s) in the filtered list, but found ${infoText}.\n` +
          `Filter criteria: ${arg2}\n` +
          `Test: Customer list filtering`
        ).toHaveText("No matching records found");
      }).toPass({ timeout: 5000 });
      //await expect(this.page.locator("td.dataTables_empty")).toHaveText("No matching records found", { timeout: 5000 });
      //expect(await this.page.locator("td.dataTables_empty").textContent()).toHave("No matching records found");
    }
    
  }


  async editCustomerDetails(editedName:string,condition:string){

    const shouldBeChecked = condition.toLowerCase() === 'yes';
    
    if(shouldBeChecked){
      await this.page.locator("table#customers-datatable>tbody>tr>td:nth-child(2)>a").click();
      await this.page.locator("div.panel a.btn.btn-default.btn-sm").click();
      await this.customerName.fill(editedName);
      await this.page.locator("input[value='Update']").click();
      await this.OIDCUpdateSuccess.waitFor();
    }
    else{
      console.log(`Since {condition} is not met hence not updating customer details`);
    }
    
  }

  async deleteCustomerIfExist(telephone:string){
    await this.page.locator("div#customers-datatable_filter>label>input").pressSequentially(telephone);
    await this.page.waitForTimeout(3000);
    const count = await this.page.locator("//input[@name='customer_ids[]']").count();
    console.log(count);
    if(count>0){
      await this.page.locator("//input[@name='customer_ids[]']").click();
      await this.page.locator("//a[@id='delete-leads']").click();
      const dialog = await this.page.waitForSelector('[role="dialog"]');
      const okButton = await dialog.$('button:text("Ok")');
      if(okButton){
          await okButton.click();
          console.log("Delete the customer success");
      }
      await this.OIDCUpdateSuccess.waitFor();
    }
    else{
      console.log("No existing customers found")
    }
   
  }
  async navigateToCustomerDetails(){
    await this.customersLeftPanel.click();
    //await this.deleteCustomerIfExist(details.telephone);
    await this.addNewCustomerButton.waitFor();
  }

  async addCustomerDetails(details: { customerName: string, email: string, telephone: string}){
        await this.customersLeftPanel.click();
        //await this.deleteCustomerIfExist(details.telephone);
        await this.addNewCustomerButton.waitFor();
        await this.addNewCustomerButton.click();
        await this.customerName.fill(details.customerName)
        await this.page.waitForTimeout(1000);
        await this.customerEmail.fill(details.email)
        await this.customerPhone.fill(details.telephone)
        await this.addcustomerButton.click();
        await this.customerCreateConfirmation.waitFor();

  }

  async addNewCustomerDetails(details: { customerName: string, email: string, telephone: string}){
    await this.page.locator("//form[@class='new_customer'] //input[@id='customer_name']").fill(details.customerName)
    await this.page.locator("//form[@class='new_customer'] //input[@id='customer_email']").fill(details.email)
    await this.page.locator("//form[@class='new_customer'] //input[@id='customer_telephone']").fill(details.telephone)
    await this.addcustomerButton.click();
    await this.customerCreateConfirmation.waitFor();
}

async validateNewCustomerDetails(property:string,expectedText:string){
  await this.page.waitForTimeout(4000);
    await this.page.locator("//input[@id='customer-search-input']").pressSequentially(property,{delay:10});
    await this.page.waitForTimeout(3000);
    const headers = await this.page.locator("//div[@class='card-header']/h5").all();
  
  // Extract text content from each element
  const headerTexts = await Promise.all(
    headers.map(async (header) => await header.textContent())
  );
  
  // Filter out null values and trim whitespace
  const cleanedTexts = headerTexts
    .filter((text): text is string => text !== null)
    .map(text => text.trim());
  
  console.log('Found header texts:', cleanedTexts);

  await expect(cleanedTexts).toContain(expectedText);

}

async validateNoMessageSentToCustomer(){
  const count = await this.page.locator("//div[@class='customer-card']").count();
  expect(count).toEqual(1);
  await this.page.locator("//div[@class='customer-card']").click();
  await expect(this.page.locator('#submit-message')).toBeDisabled();
}

async fileUploadMech(){
  const filePath = path.join(__dirname, '..', 'testData', 'SampleFileForUpload', 'FileUpload.docx');
  await this.page.setInputFiles('input[type="file"]', filePath);

    // Wait for the file chooser to appear
    const [fileChooser] = await Promise.all([
      this.page.waitForEvent('filechooser'),
      this.page.click('span[data-original-title="Upload a File"]') 
    ]);
    await fileChooser.setFiles(filePath);
}
  async clickOnFileUpload(){
    await this.fileUploadMech();
    await this.page.locator("//input[@value='Send']").click();
    await this.page.locator("//div[@class='alert fade in alert-success ']").waitFor({timeout:5000});
  }

  async selectCustomer(){
    const count = await this.page.locator("//div[@class='customer-card']").count();
    expect(count).toEqual(1);
    await this.page.locator("//div[@class='customer-card']").click();
  }
  
  async validateNoFileUploadSentToCustomer(){
    await this.selectCustomer()
    await this.fileUploadMech();
    await this.page.waitForTimeout(3000);
    await expect(this.page.locator('#submit-message')).toBeDisabled();
  }

  async validateSendMessageDisabled(){
    await this.page.waitForTimeout(3000);
    await expect(this.page.locator('#submit-message')).toBeDisabled();
  }
  

}
