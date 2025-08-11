// src/pageObjects/LandingPage.ts

import { Page, Locator, expect } from '@playwright/test';
import { urls } from '../utilities/config';
import { Reusablecode } from '../utilities/Reusable';
import { time } from 'console';
import { TIMEOUT } from 'dns';



export class DashboardPage {
  private page: Page;
  private searchBox:Locator
  private username:Locator;
  private password:Locator;
  private signIn:Locator;
  private mfaInput:Locator;
  private continue:Locator;


  constructor(page: Page) {
    this.page = page;
    this.searchBox = page.locator("input[name='search']")
    this.username = page.locator("input#formUsername");
    this.password = page.locator("input#formPassword");
    this.signIn = page.getByRole("button",{name: "Sign In"});
    this.mfaInput = page.locator("input#formMFA");
    this.continue = page.getByRole("button",{name: "Continue"});
    
  }
  async setPage(page: Page) {
    this.page = page;
  }

  async navigateToURL() {
    console.log("Navigating to URL again")
    await this.page.goto(urls.dashboardPage);
  }

  async loginToApplicationOld(){
    try {
      const isLoginNeeded = await this.username.isVisible({ timeout: 7000 });
      if (!isLoginNeeded) {
          console.log('Login page not detected, proceeding without login.');
          return;
      }
      await this.username.waitFor({ state: 'visible', timeout: 30000 });
      await this.username.fill("gautham@tradepending.com");
      await this.password.fill("Shalujuly@2024");
      await this.signIn.click();
      const reusableCode = new Reusablecode();
      const mfacode = await reusableCode.getMFACode();
      await this.mfaInput.fill(mfacode);
      await this.continue.click();
    } catch (error) {
      console.log('Username field not visible, skipping login.');
    }
}

async loginToApplicationNew() {
  try {
      // First wait for the page to stabilize
      await this.page.waitForLoadState('networkidle');
      //await this.page.waitForTimeout(5000);
      const isAlreadyLoggedIn = await this.searchBox.first().isVisible({ timeout: 6000 })
          .catch(() => false);
      
      
      console.log("IS already logged in"+isAlreadyLoggedIn);
      console.log(isAlreadyLoggedIn);
      if (isAlreadyLoggedIn) {
          console.log('Already logged in, proceeding.');
          return;
      }

      await this.username.waitFor({ state: 'visible', timeout: 5000 });
      if(!await this.username.isVisible()){
        await this.page.waitForTimeout(2000);
      }
      else{
        await this.username.fill("gautham@tradepending.com");
        await this.password.fill("Shalujuly@2024");
        await this.signIn.click();
  
        // Handle MFA
        const reusableCode = new Reusablecode();
        const mfacode = await reusableCode.getMFACode();
        await this.mfaInput.waitFor({ state: 'visible', timeout: 10000 });
        await this.mfaInput.fill(mfacode);
        await this.continue.click();
        console.log('Successfully logged in');
      }


  } catch (error) {
      console.error('Login failed:', error.message);
      throw error; // Re-throw the error for proper error handling upstream
  }
}

async loginToApplication() {
  try {
      // First wait for the page to stabilize
      await this.page.waitForLoadState('networkidle');
      const visibleElement = await this.searchBox.first()
            .or(this.username)
            .waitFor({ state: 'visible', timeout: 15000 });
      //await this.page.waitForTimeout(5000);
      const isSearchBoxVisible = await this.searchBox.first().isVisible();
      const isUsernameVisible = await this.username.isVisible();

    console.log("Is search box visible"+isSearchBoxVisible);
      console.log("Is username field visibile"+isUsernameVisible); 

      if (isSearchBoxVisible) {
        console.log('Already logged in, proceeding.');
        return;
      } else if (isUsernameVisible) {
        console.log('Login required, proceeding with login.');
        await this.username.fill("gautham@tradepending.com");
        await this.password.fill("Shalujuly@2024");
        await this.signIn.click();
  
        // Handle MFA
        const reusableCode = new Reusablecode();
        const mfacode = await reusableCode.getMFACode();
        await this.mfaInput.waitFor({ state: 'visible', timeout: 10000 });
        await this.mfaInput.fill(mfacode);
        await this.continue.click();
        console.log('Successfully logged in');
      }


      // const isAlreadyLoggedIn = await this.searchBox.first().isVisible({ timeout: 4000 })
      //     .catch(() => false);
      
      // console.log("IS already logged in"+isAlreadyLoggedIn);
      // console.log(isAlreadyLoggedIn);    
      // if (isAlreadyLoggedIn) {
      //     console.log('Already logged in, proceeding.');
      //     return;
      // }

      // await this.username.waitFor({ state: 'visible', timeout: 5000 });
      // if(!await this.username.isVisible()){
      //   await this.page.waitForTimeout(2000);
      // }
      // else{
      //   await this.username.fill("gautham@tradepending.com");
      //   await this.password.fill("Shalujuly@2024");
      //   await this.signIn.click();
  
      //   // Handle MFA
      //   const reusableCode = new Reusablecode();
      //   const mfacode = await reusableCode.getMFACode();
      //   await this.mfaInput.waitFor({ state: 'visible', timeout: 10000 });
      //   await this.mfaInput.fill(mfacode);
      //   await this.continue.click();
      //   console.log('Successfully logged in');
      // }


  } catch (error) {
      console.error('Login failed:', error.message);
      throw error; // Re-throw the error for proper error handling upstream
  }
}

  async getAdvertisingCost(){
    await this.page.waitForTimeout(3000);
    await this.page.locator("//dt[text()='Advertising']/following-sibling::dd[1]").waitFor({timeout:4000});
    const advertising =  await this.page.locator("//dt[text()='Advertising']/following-sibling::dd[1]").textContent();
    console.log("Advertising cost retrieving is:"+advertising)
    return advertising ?? '';
  }

  async getOverHeadCost(){
    const overheadCost =  await this.page.locator("//dt[text()='Overhead']/following-sibling::dd[1]").textContent();
    return overheadCost ?? '';
  }

  async getProfit(){
    const profit =  await this.page.locator("//dt[text()='Profit']/following-sibling::dd[1]").textContent();
    return profit ?? '';
  }




  async searchForDealer(dealer:string){
    await this.page.waitForTimeout(4000);
    await this.searchBox.first().pressSequentially(dealer);
    // const navigationPromise = this.page.waitForEvent('load');
    // await this.searchBox.first().pressSequentially(dealer);
    // await this.page.locator("div.tt-menu.tt-open").waitFor();
    await this.page.locator("div.tt-suggestion.tt-selectable").first().click();
    await this.page.locator("//small[text()='Dealership:']/following-sibling::h3").waitFor();
    return await this.page.locator("//small[text()='Dealership:']/parent::div/small[2]/a").textContent();
  }

  async selectsValueFromConfig(itemText:string){
      await this.page.locator("//a[text()='Config']").click();
      const xpathLocator = `//a[text()='Config']/following-sibling::ul/li/a[translate(text(),'ABCDEFGHIJKLMNOPQRSTUVWXYZ','abcdefghijklmnopqrstuvwxyz')='${itemText.toLowerCase()}']`;
      await this.page.locator(xpathLocator).click();
      await this.page.locator('//h2[text()="Trade Configuration"]').waitFor({ state: 'visible' });
      await this.page.waitForTimeout(2000);
  }

  async selectDropDownValForContactForm(dropdown:string){
    await this.page.locator("//select[@name='form_templates']").click();
    // Alternative approach - Find the option value first, then select it
  const optionElement = await this.page.locator(`//select[@name='form_templates']/option[translate(text(),'ABCDEFGHIJKLMNOPQRSTUVWXYZ','abcdefghijklmnopqrstuvwxyz')='${dropdown.toLowerCase()}']`);
  const value = await optionElement.getAttribute('value');
  await this.page.selectOption("//select[@name='form_templates']", value || '');
  await this.page.waitForTimeout(3000);
  }

  async changeLeadValidation(arg1:string){
   await this.page.locator("//h3[text()='Trade+ Configuration']/parent::div/following-sibling::div[@class='panel-footer']/a[text()='Edit']").click({timeout:4000});
   if(arg1.toLowerCase()=='user choice email'){
    arg1 = 'User Choice'
   }
   else if(arg1.toLowerCase()=='user choice phone'){
     arg1 = 'User Choice'
   }
   await this.page.selectOption("select[name='lead_validation']",arg1);
  
  }

  async changeVerificationCode(arg1:string){
// Normalize the input state
const shouldBeChecked = arg1.toLowerCase().trim() === 'yes';
const checkboxName = 'use_code_verification';
// Locate the visible checkbox
const checkbox: Locator = this.page.locator(`input[name="${checkboxName}"][type="checkbox"]`);

// Ensure the checkbox is present
await checkbox.waitFor({ state: 'attached' });

// Get current state of the checkbox
const isCurrentlyChecked = await checkbox.isChecked();

console.log(`Checkbox current state: ${isCurrentlyChecked ? 'checked' : 'unchecked'}, Desired state: ${shouldBeChecked ? 'checked' : 'unchecked'}`);

// Change state if necessary
if (isCurrentlyChecked !== shouldBeChecked) {
  if (shouldBeChecked) {
    await checkbox.check();
  } else {
    await checkbox.uncheck();
  }
  console.log(`Changed checkbox state to ${shouldBeChecked ? 'checked' : 'unchecked'}`);
} else {
  console.log(`Checkbox is already in the desired state: ${shouldBeChecked ? 'checked' : 'unchecked'}`);
}

// Verify final state
const finalCheckboxState = await checkbox.isChecked();
console.log(`Final checkbox state: ${finalCheckboxState ? 'checked' : 'unchecked'}`);

if (finalCheckboxState !== shouldBeChecked) {
  throw new Error(`Failed to set checkbox to desired state. Current state: ${finalCheckboxState ? 'checked' : 'unchecked'}`);
}
   
  }

  async saveLeadConfig(){
    await this.page.locator("//button[text()='Save']").click();
    await this.page.locator("//a[contains(@href,'snapNumbers')]").last().isVisible();
  }

  async clickOnDealerTab(){
    await this.page.locator("//ul/li/a[@href='/adminDealerships'][text()='Dealers']").click();
    await this.page.locator("//tbody/tr/td[5]").last().waitFor({timeout:10000});
    await this.page.waitForTimeout(2000);
  }

  async clickOnContractsTabSubMenu(){
    await this.page.locator("//ul/li/a[text()='Contracts']").click();
    //await this.page.locator("//a[text()='Contracts']/parent::li[@class='dropdown active open']").last().waitFor({timeout:10000});
    await this.page.waitForTimeout(2000);
  }

  async clickOnClearFiltersInContracts(){
    await this.page.locator("//button[text()='Clear All Filters']").click();
    await this.page.locator("//div[@class='spinner-container']").waitFor({ 
      state: 'hidden',
      timeout: 30000 // optional timeout in milliseconds
    });
    await this.page.waitForTimeout(2000);
  }


  async clickOnSubMenuUnderContracts(option:string){
    await this.page.locator("//a[text()='"+option+"']").click();
    await this.page.locator("//div[@class='spinner-container']").waitFor({ 
      state: 'hidden',
      timeout: 30000 // optional timeout in milliseconds
    });
  }

  async validateFilterPresentInProductsDropdown(filters: string[]){
    await this.page.locator("//label[text()='Products']/parent::div//li[@class='select2-search-field']/input").click();
    await this.validateElementFromListOfFilters(filters)
  }

  async validateElementFromListOfFilters(filters:string[]){
    for (const filter of filters) {
      const filterElement = this.page.locator(`//li[@class='select2-results-dept-0 select2-result select2-result-selectable']//div[contains(text(),'${filter}')]`).first();
      await expect(filterElement).toBeVisible({timeout:5000});
    }
  }

  
  async validateFiltersPresent(filters: string[], locatorTemplate: string, timeout: number = 5000) {
    for (const filter of filters) {
      const filterElement = this.page.locator(locatorTemplate.replace('{filter}', filter)).first();
      await expect(filterElement).toBeVisible({ timeout });
    }
  }
  
  async validateFilterPresentInDealershipBadges(filters:string[]){
    await this.validateFiltersPresent(
      filters, 
      `//div[@class='col-md-4 dealership-badges']/h5/span[contains(text(),'{filter}')]`
    );
  }

  async validateFilterPresentInProductsListOfDealers(filters: string[]) {
    const textElement = this.page.locator("//td/a[text()='Product SNAP Dealership']/parent::td/parent::tr/td[5]");
    await expect(textElement).toBeVisible({timeout: 5000});
    const textContent = await textElement.textContent();
    
    for (const filter of filters) {
      expect(textContent).toContain(filter);
    }
  }

  async validateProductInAllContractsDealers(dealer: string, filter: string) {
    await expect(this.page.locator("//a[translate(text(),'ABCDEFGHIJKLMNOPQRSTUVWXYZ','abcdefghijklmnopqrstuvwxyz')='" + dealer.toLowerCase() + "']/parent::td/following-sibling::td[1][text()='"+filter+"']")).toBeVisible({ timeout: 5000 });
  }

  async validateProductsListInDealers(productName: string){
    try {
        // Get all product name cells from the table
        const productCells = await this.page.locator('//tbody/tr/td[5]').all();
        
        // If no products found, throw an error
        if (productCells.length === 0) {
            throw new Error('No products found in the dealers table');
        }

        // Get text content of all product cells
        const productTexts = await Promise.all(
            productCells.map(async (cell) => await cell.textContent())
        );

        // Filter out null values and check if product name exists
        const filteredTexts = productTexts.filter((text): text is string => text !== null);
        
        console.log(filteredTexts);
        // Check if any product matches the given product name
        const productExists = filteredTexts.some(
            (text) => text.trim().toLowerCase().includes(productName.toLowerCase())
        );

        // Return true if product is NOT found (validation passes)
        await expect(async () => {
          expect(productExists, 
            `Making sure product exists somewhere.\n` +
            `Test: Dealer product  list filtering`
          ).toBeTruthy()
        }).toPass({ timeout: 5000 });

        const productShouldNotExists = filteredTexts.some(
          (text) => text.trim().toLowerCase() === "snapcell"
      );

      await expect(async () => {
        expect(productShouldNotExists, 
          `Making sure product exists somewhere.\n` +
          `Test: Dealer product  list filtering`
        ).toBeFalsy()
      }).toPass({ timeout: 5000 });

    } catch (error) {
        console.error(`Error validating products in dealers: ${error}`);
        throw error;
    }
}

  async navigateToTradependingSite(url:string){
    await this.page.goto(url);
  }

  async clickOnLeadsFromHeader(){
    await this.page.locator("//a[text()='Leads']").click();
    await this.page.locator("//div[@class='spinner-container']").waitFor({ 
      state: 'hidden',
      timeout: 30000 // optional timeout in milliseconds
    });
  }

  async validateWantVehicleDetailsA(vehicleString:string,email:string){
    const vehicleCell = this.page.locator(`//td[text()='${email}']/following-sibling::td[1]`).first();
    const text = await vehicleCell.textContent({timeout:6000}) || '';
    
    console.log('=== DEBUG INFO ===');
    console.log('Raw cell content:', JSON.stringify(text));
    console.log('Expected vehicle:', vehicleString);
    
    const lines = text.split('\n');
    for (const line of lines) {
        if (line.includes('Want Vehicle:')) {
            const cleanLine = line.trim();
            console.log('Found Want Vehicle line:', cleanLine);
            console.log('Formatted result:', cleanLine);
            
            // Assert that the formatted result contains the expected vehicle string
            await expect(cleanLine.toLowerCase()).toContain(vehicleString.toLowerCase());
            console.log('✓ Vehicle validation passed');
            return;
        }
    }
    
    // If we reach here, Want Vehicle line was not found
    throw new Error('Want Vehicle line not found');
  }
  
  async validateWantVehicleDetails(vehicleString: string, email: string) {
    const vehicleCell = this.page.locator(`//td[text()='${email}']/following-sibling::td[1]`).first();
    
    // One-liner with error handling
    const text = await vehicleCell.isVisible({ timeout: 6000 })
        ? await vehicleCell.textContent() || ''
        : '';
    
    if (!text) {
        throw new Error(`Vehicle cell not found for email: ${email}`);
    }
    
    console.log('=== DEBUG INFO ===');
    console.log('Raw cell content:', JSON.stringify(text));
    console.log('Expected vehicle:', vehicleString);
    
    const lines = text.split('\n');
    for (const line of lines) {
        if (line.includes('Want Vehicle:')) {
            const cleanLine = line.trim();
            console.log('Found Want Vehicle line:', cleanLine);
            
            await expect(cleanLine.toLowerCase()).toContain(vehicleString.toLowerCase());
            console.log('✓ Vehicle validation passed');
            return;
        }
    }
    
    throw new Error('Want Vehicle line not found');
}

  async clickOnContractsTab(){
    await this.page.waitForTimeout(1000);
    await this.page.click("//ul[contains(@class,'dealer-tabs')]//a[text()='Contracts ']",{timeout:4000});
    await this.page.locator("//button[text()='Add Contract']").waitFor({timeout:10000});
  }

  async clickOnContractsButton(){
    await this.page.locator("//button[text()='Add Contract']").click();
  }

  async clickOnUsersTab(){
    await this.page.locator("//ul/li/a[contains(@href,'users')][contains(text(),'Users')]").last().click();
    await this.page.waitForURL(/.*users.*/,{timeout:5000});
    await this.page.locator("//button[text()='Add User']").waitFor({timeout:10000});
  }

  async addUserWithEmail(email:string){
    await this.page.locator("//input[@name='email']").fill(email)
    await this.page.locator("//button[text()='Add User']").click();
    await this.page.waitForSelector('div[role="progressbar"].spinner', { state: 'detached' });
  }

  async deleteUserWithEmail(email:string){    
    await this.page.locator("//td/a[text()='"+email.toLowerCase()+"']/parent::td/following-sibling::td/a[@title='Delete User']").click();
    await this.page.locator("//button[text()='OK']").click();
    await this.page.waitForTimeout(2000);
  }


  async validateUserPresentViaEmail(emailToFind:string){
    await this.page.waitForSelector("//tbody/tr/td[@data-label='Email:']", {
      state: "visible",
      timeout: 5000
    });
    const emails = await this.page.locator("//tbody/tr/td[@data-label='Email:']").allTextContents();
  
    const emailExists = emails.some(email => email.trim().toLowerCase() === emailToFind.toLowerCase());
    if (!emailExists) {
      throw new Error(`Email "${emailToFind}" was not found in the list of user emails`);
    }

    await expect(emailExists).toBeTruthy();
  }

  async editExistingUser(email:string){
    await this.page.locator("//td/a[text()='"+email.toLowerCase()+"']/parent::td/following-sibling::td/a[@title='Edit User']").click();
  }

  async validateExistingUser(dealer:string){
    const checkbox = await this.page.locator("//input[@id='config_my_users']/following-sibling::input");

// Verify the checkbox is unchecked
    const isChecked = await checkbox.isChecked();
    expect(isChecked).toBeFalsy();


    const dealerName = await this.page.locator("//button[contains(@class,'btn-primary')][contains(@class,'btn-dealership')]").textContent();
    await expect(dealerName?.toLowerCase()).toEqual(dealer.toLowerCase())
  }
  async validateUserPresent(emailToFind:string,nameToFind:string,dealerToFind:string){
    
    await this.validateUserPresentViaEmail(emailToFind);
    await this.page.waitForSelector("//tbody/tr/td[@data-label='Name:']", {
      state: "visible",
      timeout: 5000
    });
    const names = await this.page.locator("//tbody/tr/td[@data-label='Name:']/a").allTextContents();
  
    const namesexist = names.some(names => names.trim().toLowerCase() === nameToFind.toLowerCase());
    if (!namesexist) {
      throw new Error(`Name "${nameToFind}" was not found in the list of user names`);
    }

    await expect(namesexist).toBeTruthy();
  }
  async validateValueTrackerProduct(productName:string){
    const productsInContract = await this.page.locator("//div[@class='well']/div[@class='row']/div/h3");
    const count = await productsInContract.count();
    for(let i=0;i< count;i++){
      const productText = await productsInContract.nth(i).innerText();
      console.log("ProductText is"+productText);
      if (productText.includes(productName)) {
        console.log("Product found in contracts page")
        return true; // Return true if a match is found
    }
    }
    return false;
  }
  
  async validateValueTrackerInContract(productName:string){
    if(!await this.validateValueTrackerProduct(productName)){
      await this.page.locator("//button[text()='Add Contract']").click();
      await this.page.locator("//h4[text()='Select Products']/following-sibling::div[@class='form-group']/label").last().waitFor();
      const ProductsInAddContract = await this.page.locator("//h4[text()='Select Products']/following-sibling::div[@class='form-group']/label");  
      const count = await ProductsInAddContract.count();
      for(let i=0;i< count;i++){
        const productText = await ProductsInAddContract.nth(i).innerText();
        if (productText.includes(productName)) {
          console.log("Product found in contracts addition page")
          return true; // Return true if a match is found
      }
      }
      return false;
    }
    else{
      return true;
    }
  }

  async addDealerToGroup(dealer:string,dealergroup:string,contractName:string,url:string){
    await this.searchForDealerGroup(dealergroup);
    await this.addDealerToDealerGrouo(dealer,url);
    await this.selectProductsFromContract(contractName);
  }

  async clickOnAddDealerContract(){
    await this.page.locator("//a[text()='Add Dealer Contract']").click();
  }
  async enterDealerGroupName(dealerGroup:string){
    await this.page.locator("//input[@id='name']").fill(dealerGroup);
    await this.page.locator("//button[text()='Next']").click();
  }

  async selectDealerGroupName(dealerGroup:string){
    await this.page.locator("//input[@id='group-typeahead']").fill(dealerGroup);
    const lowerCaseName = dealerGroup.toLowerCase();
    const dealerGroupName = this.page.locator(`//div[@class='tt-suggestion tt-selectable'][translate(text(), 'ABCDEFGHIJKLMNOPQRSTUVWXYZ', 'abcdefghijklmnopqrstuvwxyz')='${lowerCaseName}']`);
    await dealerGroupName.click();
  }

  async navigateToDealerPage(){
    await this.page.locator("//ul[@class='nav nav-tabs admin-subheader-tabs'] //a[@href='/adminDealerships']").click();
  }

  async searchForDealerGroup(dealergroup:string){
    await this.searchBox.first().fill(dealergroup);
    await this.page.locator("div.tt-menu.tt-open").waitFor();
    await this.page.locator("div.tt-suggestion.tt-selectable").first().click();
    await this.page.locator("//ul[@id='dealer-navigation-list']/li[@class='add-dealer-item']/a").waitFor();
  }

  async addDealershipToDealerGroup(make:string,dealer:string,url:string){
    await this.page.locator("input#website").waitFor();
    await this.page.locator("input#website").fill(url);
    await this.page.locator("input#name").fill(dealer);
    await this.page.locator("input#zip_code").fill("50001");
    await this.page.locator("input#street").click();
      // Wait for the spinner to appear (it might take a moment to show up)
    await this.page.waitForSelector("//div[@id='spinner']", { state: 'visible', timeout: 5000 }).catch(() => {
    console.log("Spinner did not appear");
  });

  // Wait for the spinner to disappear
    await this.page.waitForSelector("//div[@id='spinner']", { state: 'hidden', timeout: 3000 });
    await this.page.locator("input#street").fill("121");
    if( await this.page.locator("input[name='skip_inventory_feed_setup'][type='checkbox']").isVisible({timeout:1000})){
      await this.page.locator("input[name='skip_inventory_feed_setup'][type='checkbox']").click({timeout:4000});
    }
    await this.page.locator("//li[@class='select2-search-field']/input").fill(make);
    await this.page.waitForTimeout(2000);
    await expect(this.page.locator("//div[@class='select2-result-label']/span")).toContainText(make);
    await this.page.locator("//div[@class='select2-result-label']/span").click();
    await this.page.locator("//button[text()='Save']").click({timeout:5000});
    const selectProductsHeading = this.page.locator("//h4[text()='Select Products']");
    await selectProductsHeading.waitFor({ 
        state: 'visible',
        timeout: 30000 // 30 seconds timeout
    });
  }

  async clickOnAddDealershipButton(){
    await this.page.locator("//ul[@id='dealer-navigation-list']/li[@class='add-dealer-item']/a").click();
  }

  async addDealerToDealerGrouo(dealer:string,url:string){
    await this.clickOnAddDealershipButton();
    await this.page.locator("input#website").waitFor();
    await this.page.locator("input#website").fill(url);
    await this.page.locator("input#name").fill(dealer);
    await this.page.locator("input#zip_code").fill("50001");
    await this.page.locator("input#street").click();
      // Wait for the spinner to appear (it might take a moment to show up)
    await this.page.waitForSelector("//div[@id='spinner']", { state: 'visible', timeout: 5000 }).catch(() => {
    console.log("Spinner did not appear");
  });

  // Wait for the spinner to disappear
    await this.page.waitForSelector("//div[@id='spinner']", { state: 'hidden', timeout: 3000 });
    await this.page.locator("input#street").fill("121");
    if( await this.page.locator("input[name='skip_inventory_feed_setup'][type='checkbox']").isVisible({timeout:1000})){
      await this.page.locator("input[name='skip_inventory_feed_setup'][type='checkbox']").click({timeout:4000});
    }
    await this.page.locator("//li[@class='select2-search-field']/input").fill("Acura");
    await this.page.waitForTimeout(2000);
    await this.page.locator("//div[@class='select2-result-label']/span").click();
    await this.page.locator("//button[text()='Save']").click({timeout:5000});
  }

  async selectProductsFromContract(contractName:string){
    //await this.page.locator("//button[text()='Add Contract']").click();
    const count = await this.page.locator("//div[@class='form-group']/label[text()='"+contractName+"']").count();
    await expect(this.page.locator("//div[@class='form-group']/label[text()='"+contractName+"']"), 
        `Expected ${contractName} in product list, but found ${count}.\n` +
        `Test: ${contractName} present or not`
      ).toBeVisible();
      await this.page.waitForTimeout(1000);
    await this.page.locator("//div[@class='form-group']/label[text()='"+contractName+"']/following-sibling::div/input[@class=' product-checkbox']").click();
    const isChecked = await this.page.locator("//div[@class='form-group']/label[text()='"+contractName+"']/following-sibling::div/input[@class=' product-checkbox']").isChecked();

if (isChecked) {
    console.log('Checkbox is checked');
} else {
    console.log('Checkbox is not checked, checking again');
    await this.page.locator("//div[@class='form-group']/label[text()='"+contractName+"']/following-sibling::div/input[@class=' product-checkbox']").click();
}
    await this.page.locator("//button[text()='Next']").click();
    await this.page.locator("//select[@name='payment_group_id']").waitFor();
    await this.page.selectOption("//select[@name='payment_group_id']",{index:1});
    await this.page.locator("//input[@id='amount']").fill("0");
    await this.page.locator("//button[text()='Save']").click();
    await this.uncheckAllEmails();
    await this.page.locator("//button[text()='Complete']").click();
  }

  async deleteDealerFromContract(){
    await this.page.locator("//ul[contains(@class,'dealer-tabs')] //a[text()='Details']").click();
    await this.page.locator("//a[@title='Delete this dealership']").click();
    await this.page.locator("//form[@class='bootbox-form']/input").fill("DELETE");
    await this.page.locator("//button[text()='OK']").click();
    await this.page.waitForTimeout(4000);
  }

  async clickOnAnalyticsTab(){
    await this.page.locator("//ul/li/a[contains(text(),'Analytics ')]").click();
  }

  async clickOnDealershipMap(){
    await this.page.locator("//a[contains(text(),'Dealership Map')]").click({timeout:4000});
  }

  async validateMakeInMakesDropdown(...makes: string[]){
    const makeSelect = this.page.locator('select[name="make"]');
    
    // First ensure the select is visible
    await expect(makeSelect).toBeVisible();
    
    // Validate each make
    for (const make of makes) {
        // Check if option exists in DOM (regardless of visibility)
        const optionByValue = makeSelect.locator(`option[value="${make}"]`);
        const optionByText = makeSelect.locator(`option:has-text("${make}")`);
        
        // Use toHaveCount instead of toBeVisible to check existence, not visibility
        await expect.soft(optionByValue.or(optionByText)).toHaveCount(1, {
            timeout: 5000
        });
    }
  }

  async deleteContract(contractName:string){
    await this.page.locator("//ul[@class='nav nav-pills nav-justified dealer-tabs'] //a[contains(@href,'viewContract')]").click();
    await this.page.locator("//h3[text()='"+contractName+"']/parent::div/following-sibling::div //button[contains(@class,'delete')]").click();
    await this.page.waitForTimeout(1000);
    await this.page.locator("//button[text()='OK']").click();
    await this.page.waitForTimeout(2000);
  }

  async revokeAndDeleteAddedContract(contractName:string){
    await this.page.locator("//div/h3[text()='"+contractName+"']/parent::div/following-sibling::div //button[text()='Revoke Acceptance']").click();
    await this.page.locator("//button[text()='OK']").click();
    await this.page.locator("//div/h3[text()='"+contractName+"']/parent::div/following-sibling::div //button[contains(@class,'btn-delete')]").click();
    await this.page.locator("//button[text()='OK']").click();
    await this.page.waitForTimeout(3000);
  }
  async uncheckAllEmails() {
    // Use the provided XPath to locate all email labels
    const emailLabels = this.page.locator("//form[@id='complete-wizard'] //div/label");
    
    // Get the count of email labels
    const count = await emailLabels.count();
    
    // Iterate through each label
    for (let i = 0; i < count; i++) {
      const label = emailLabels.nth(i);
      
      // Find the associated checkbox input
      const checkbox = label.locator("input[type='checkbox']");
      
      // Check if the checkbox is checked
      const isChecked = await checkbox.isChecked();
      
      // If it's checked, uncheck it
      if (isChecked) {
        await checkbox.uncheck();
        console.log(`Unchecked: ${await label.textContent()}`);
      }
    }
    
    console.log("All checked emails have been unchecked.");
  }

  async validateContractStatus(status:string,contract:string){
    await this.page.locator("//ul[@class='nav nav-pills nav-justified dealer-tabs'] //a[contains(@href,'viewContract')]").click();
    await expect(await this.page.locator("//h3[text()='"+contract+"']/parent::div/parent::div/parent::div //dt[text()='Status']/following-sibling::dd[1]").innerText(), 
    `Expected ${contract} in product list with status as ${status}.\n` +
    `Test: ${status} present or not`
  ).toContain(status);
  }

  async validateValueWatchInPlugins(status:string){
    await this.page.locator("//ul[@class='nav nav-pills nav-justified dealer-tabs'] //a[contains(@href,'plugins')]").click();
    if(status.toLowerCase()=='pending'){
      await expect(await this.page.locator("//ul[@class='nav nav-pills nav-justified dealer-tabs'] //a[contains(@href,'plugins')]"), 
      `Expected Add Value Watch button is present in plugins section.\n` +
      `Test: ${status} present or not`
    ).toBeHidden();
    }
  }

  async validateContractInConfig(product:string,status:string){

    await this.page.locator("//a[text()='Config']").click();
    // Get all dropdown items
  const dropdownItems = this.page.locator("//a[text()='Config']/following-sibling::ul/li/a");
  
  // Get the text content of all items
  const itemTexts = await dropdownItems.allTextContents();
  
  if (status.toLowerCase()=='pending') {
    // Check if the excluded value is not in the list
    const containsExcludedValue = itemTexts.includes(product);
    
    if (containsExcludedValue) {
      throw new Error(`Dropdown contains '${product}' when status is pending`);
    }
  }
  
  // Log the items for debugging
  console.log("Dropdown items:", itemTexts);
  
}

async approveContract(product:string){

  await this.page.locator("//ul[@class='nav nav-pills nav-justified dealer-tabs'] //a[text()='Contracts ']").click();
  // Get all dropdown items
  await expect(async () => {
    await expect(
      this.page.locator("//h3[text()='"+product+"']/parent::div/parent::div //button[text()='Accept']"),
      "Expected 'Accept' button in ValueTracker section to be visible"
    ).toBeVisible();
  }).toPass({ timeout: 5000 });

  await expect(async () => {
    await expect(
      this.page.locator("//h3[text()='"+product+"']/parent::div/parent::div //button[text()='Accept With Dealer']"),
      "Expected 'Accept' button in ValueTracker section to be visible"
    ).toBeVisible();
  }).toPass({ timeout: 5000 });

  await this.page.locator("//h3[text()='"+product+"']/parent::div/parent::div //button[text()='Accept']").click();
  await this.page.locator("//button[contains(@class, 'btn-select-user') and contains(., 'gautham+tpop@tradepending.com')]").click();
  await this.page.waitForTimeout(2000);
  await expect(async () => {
    await expect(
      this.page.locator("//h3[text()='"+product+"']/parent::div/parent::div //button[text()='Make Ready']"),
      "Expected 'Make Ready' button in ValueTracker section to be visible"
    ).toBeVisible();
  }).toPass({ timeout: 5000 });
}

async addServiceOffersURLToContract(URL:string, contract:string){
  await this.page.locator("//a[text()='Config']").click();
  await expect(async () => {
    await expect(
      this.page.locator("//ul[@class='dropdown-menu']/li/a[text()='"+contract+"']"),
      "Expected 'Value tracker' button in config to be visible"
    ).toBeVisible();
  }).toPass({ timeout: 5000 });
  await this.page.locator("//ul[@class='dropdown-menu']/li/a[text()='"+contract+"']").click();
  await this.page.locator("//input[@name='service_offers_page_url']").waitFor();
  await this.page.locator("//input[@name='service_offers_page_url']").fill(URL);
  await this.page.locator("//button[text()='Save']").click();
  await this.page.locator("//button[text()='Add']").last().waitFor();
}

async validateProductExistsInContract(contractName:string){
  await this.page.locator("//ul[@class='nav nav-pills nav-justified dealer-tabs'] //a[contains(@href,'viewContract')]").click();
  await this.page.locator("//button[text()='Add Contract']").click();
  await this.page.locator("//h4[text()='Select Products']/following-sibling::div[@class='form-group']/label").last().waitFor();
  const ProductsInAddContract = await this.page.locator("//h4[text()='Select Products']/following-sibling::div[@class='form-group']/label");  
  const count = await ProductsInAddContract.count();
  var boolFlag = false;
  for(let i=0;i< count;i++){
    const productText = await ProductsInAddContract.nth(i).innerText();
    if (productText==contractName) {
      boolFlag = true; // Return true if a match is found
    }
  }
  await expect(boolFlag).toBeFalsy();
  await this.page.locator("//button[text()='Cancel']").click();
  await this.page.locator("//button[text()='OK']").click();
}

async clickOnPluginsTab(){
  await this.page.locator("//ul[@class='nav nav-pills nav-justified dealer-tabs'] //a[contains(@href,'plugins')]").click();
  await this.page.waitForSelector("//div[@id='spinner']", { state: 'visible', timeout: 5000 }).catch(() => {
    console.log("Spinner did not appear");
  });

  // Wait for the spinner to disappear
    await this.page.waitForSelector("//div[@id='spinner']", { state: 'hidden', timeout: 10000 });
}

async validateContractInPlugin(contractName:string){
  await this.clickOnPluginsTab();
  await expect(async () => {
    expect(this.page.locator("(//h3[text()='"+contractName+"'])[1]"), 
      `Expected value tracker configuration to be available\n` +
      `Filter criteria: ${contractName}\n` +
      `Test: Value Tracker Configuration Present`
    ).toBeVisible({ timeout: 15000 });
  }).toPass({ timeout: 15000 });
 
}

async addValueTrackerLocation(contractName:string,locationName:string){
  await this.validateContractInPlugin(contractName);
  // await expect(async () => {
  //   await expect(this.page.locator(`//h3[text()='${contractName}']/following-sibling::dl/dt[text()='${locationName}']`), 
  //     `Expected element with selector "td.dataTables_empty" to be absent, but it was found.\n` +
  //     `Filter criteria: ${locationName}\n` +
  //     `Test: Customer list filtering`
  //   ).toBeHidden({ timeout: 5000 });
  // }).toPass({ timeout: 5000 });

  const locPresent = await this.page.locator(`//h3[text()='${contractName}']/following-sibling::dl/dt[text()='${locationName}']`).isVisible();


  // await expect(async () => {
  //   const isVisible = await this.page
  //     .locator(`//h3[text()='${contractName}']/following-sibling::dl/dt[text()='${locationName}']`)
  //     .isVisible({ timeout: 5000 });
    
  //   if (isVisible) {
  //     throw new Error(
  //       `Value tracker location name ${locationName} configuration is present, but it should not be.\n` +
  //       `Filter criteria: ${locationName}\n` +
  //       `Test: Value Tracker Configuration Present`
  //     );
  //   }
  // }).rejects.not.toThrow();
  if(!locPresent){
    await this.page.locator("//button[text()='Value Watch']").first().click();
    await this.page.waitForTimeout(4000);
    await this.page.locator("//input[contains(@class,'bootbox-input-text')]").fill(locationName);
    await this.page.locator("//button[text()='OK']").click();
    await this.page.locator("//button[text()='Save & Close']").waitFor();
    await this.page.locator("//button[text()='Save & Close']").click();
  }
 
}

async editValueTrackerLocationTemplate(valueTrackerLocation:string,testMesg:string){
  await this.editLocationValueTrackerOption(valueTrackerLocation);
  const valueWatchBannerTemp = await this.page.locator("//button[text()='Add Value Watch Banner Template']").isVisible();
  if(valueWatchBannerTemp){
    await this.page.locator("//button[text()='Add Value Watch Banner Template']").click();
    await this.page.locator("//td/button").first().click();
    await this.page.waitForTimeout(3000);
  }
  
  await this.editBannerInValueTrackerLocation(valueTrackerLocation,testMesg);
}

async editLocationValueTrackerOption(valueTrackerLocation:string){
  await this.page.locator(`//h3[text()='Value Watch']/following-sibling::dl/dt[text()='${valueTrackerLocation}']/following-sibling::dd/a[contains(@href,'editValueWatch') and contains(@href,'vdp')]`).click();
  await this.page.locator("//button[text()='Save & Close']").waitFor();
}

async validateAddValueTrackerButton(){
  const valueTrackerSelector = "//button[text()='Add Value Watch']";
const errorMessage = 'Expected value watch to be present but not found.\nTest: Add Value Watch button';

await expect(async () => {
  const element = this.page.locator(valueTrackerSelector);
  await expect(element, errorMessage).toBeVisible({ timeout: 5000 });
}).toPass({ timeout: 5000 });
}

async editBannerInValueTrackerLocation(valueTrackerLocation:string,testMesg:string){
  await this.page.locator("//button[text()='Save & Close']").waitFor();
  await this.page.locator("//form[@id='form-value_tracker_banner']/div/h4/span[2]").click();
  await this.page.locator("//input[@id='selector']").fill("div#tradepending-container");
  await this.page.locator("input[id*='_var_desktop-h2-text']").fill(testMesg)
  await this.page.locator("//button[text()='Save & Close']").click();
  await this.page.waitForTimeout(2000);
}

async validateValueTrackerInVehicleDetails(){
  await expect(async () => {
    await expect(this.page.locator("//div[@id='tradepending-panel'] //div/input[@id='value_tracker_typeahead']"), 
      `Expected value tracker to be present but not found.\n` +
      +
      `Test: Customer list filtering`
    ).toBeVisible({ timeout: 5000 });
  }).toPass({ timeout: 5000 });
}

async clickOnValueTrackerInPlugin(){
  await this.page.locator("//ul[@class='nav nav-pills nav-justified dealer-tabs'] //a[contains(@href,'plugins')]").click();
  await this.page.locator("//button[text()='Add Value Watch']").click();
  await expect(async () => {
    await expect(this.page.locator("//div[@class='plugin-container'] //div/h3[text()='Value Watch']"), 
      `Expected value watch configuration to be present but not found.\n` +
      +
      `Test: Value watch present or not`
    ).toBeVisible({ timeout: 5000 });
  }).toPass({ timeout: 5000 });
}

async deleteValueTrackerConfigurationInPlugin(){
  await this.page.locator("//ul[@class='nav nav-pills nav-justified dealer-tabs'] //a[contains(@href,'plugins')]").click();
  await this.page.locator("//div[@class='plugin-container'] //div/h3[text()='Value Watch']/parent::div/span/button[contains(@class,'btn-delete')]").click();
  await this.page.locator("//button[text()='OK']").click();
  await this.page.locator("//button[text()='Add Value Watch']").waitFor();
}

async deleteValueWatchInContract(contractName:string){
  await this.page.locator("//h3[text()='Value Watch']/parent::div/parent::div //button[@class='btn btn-default btn-sm btn-delete']").click();
  
}
}