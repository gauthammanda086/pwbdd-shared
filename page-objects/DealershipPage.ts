import { FrameLocator, Page ,Dialog, Frame} from "@playwright/test";
import{test,expect,Locator} from "@playwright/test";
import { Reusablecode } from '../utilities/Reusable'
import { urls } from '../utilities/config'
import { TIMEOUT } from "dns";
import * as fs from 'fs'; 
import exp from "constants";
import { time } from "console";

export class DealerShipPage{

    
    private page:Page;
    private username:Locator;
    private password:Locator;
    private signIn:Locator;
    private mfaInput:Locator;
    private continue:Locator;
    private dealerDropdown:Locator;
    private dealerMoreResults:Locator;
    private dealerDropDownResults:Locator;
    private customerDataList:Locator;
    private customerSearchBox:Locator;
    private customerList:Locator;
    private customerMoreDetailsButton:Locator;
    private customerDeleteButton:Locator;
    private customerDeletedConfirmation:Locator
    private addCustomerButton:Locator;
    private firstName:Locator;
    private lastName:Locator;
    private email:Locator
    private phone:Locator;
    private saveButton:Locator
    private frame:FrameLocator;
    private frame4:FrameLocator;
    private frameTestDrive:FrameLocator;
    private frameCalculatePayment:FrameLocator

    constructor(page:Page){
        this.page = page;
        this.frameTestDrive=page.frameLocator("//iframe[contains(@src,'test_drive')]")
        this.frameCalculatePayment = this.frameTestDrive.frameLocator("//iframe[contains(@src,'/reveal')]")
        this.frame = page.frameLocator("//iframe[contains(@src,'apps/autobio')]");
        this.frame4 = this.frame.frameLocator("//iframe[contains(@src,'/reveal')]")
        this.username = page.locator("input#formUsername");
        this.password = page.locator("input#formPassword");
        this.signIn = page.getByRole("button",{name: "Sign In"});
        this.addCustomerButton = page.locator("div.pageButtonsContainer>a")
        this.firstName = page.locator("input[name='first_name']")
        this.lastName = page.locator("input[name='last_name']")
        this.email = page.locator("input[name='email']")
        this.phone = page.locator("input[name='phone']")
        this.saveButton = page.locator("//button[text()='Save']")
        this.mfaInput = page.locator("input#formMFA");
        this.continue = page.getByRole("button",{name: "Continue"});
        this.dealerDropdown = page.locator("div[class*='cursor-pointer']>div>h6.dealer-name");
        this.dealerMoreResults = page.getByPlaceholder("Search for more results");
        this.dealerDropDownResults = page.locator("//a[@class='dropdown-item']");
        this.customerDataList = page.locator("table.mb-1.table>tbody>tr>td:nth-child(2)");
        this.customerSearchBox = page.getByPlaceholder("Search by Name, Email, or Phone");
        this.customerList = page.locator("table.mb-1.table>tbody>tr");
        this.customerMoreDetailsButton = page.locator("div.pageButtonsContainer>div>button");
        this.customerDeleteButton = page.locator("//div[@class='dropdown-menu show']/a[text()='Delete Customers']");
        this.customerDeletedConfirmation = page.locator("//div[text()='Success! Selected customers deleted.']");
    }

    async setPage(page: Page) {
      this.page = page;
    }

    async selectAutobioFromTopRightCorner(){
      await this.page.locator("//div[contains(@class,'pageButtonsContainer')]/span[@class='share-autobio-button']/a").waitFor();
      await this.page.locator("//div[contains(@class,'pageButtonsContainer')]/span[@class='share-autobio-button']/a").click();
    }

    async navigateToTeamMemberSection(){
      await this.page.waitForTimeout(3000);
      await this.page.locator("//div[@class='accordion'] //button").click();
      await this.page.waitForTimeout(2000);
      await this.page.locator("//a[contains(@href,'settings/users')]").click();
      await this.page.waitForTimeout(1000);
      await this.page.locator("//tr/td[1]").last().waitFor();
    }

    async navigateToAnalyticsSection(){
      await this.page.locator("//span[text()='Analytics']/parent::a").click();
    }

    async extractConversioNFunnelData(){
      await this.page.locator("iframe.quicksight-embedding-iframe").first().waitFor({ state: 'attached', timeout: 30000 });

      // Create a frameLocator for the first iframe
      const firstFrame = this.page.frameLocator("iframe.quicksight-embedding-iframe").first();
      
      // Wait for the content inside the first frame to load
      await firstFrame.locator("body").waitFor({ state: 'visible', timeout: 30000 });
      await firstFrame.locator("iframe[src*='highcharts']").first().waitFor({ state: 'attached', timeout: 30000 });

      const mainGraphFrame = firstFrame.frameLocator("iframe[src*='highcharts']").first();
      await mainGraphFrame.locator("body").waitFor({ state: 'visible', timeout: 30000 });
      try {
        const svgTextElements = await mainGraphFrame.locator("svg").count();
        console.log("Count of svg text elements: " + svgTextElements);
      } catch (error) {
        console.error("Failed to count SVG elements:", error);
      }
      const dataLabelTextElements = await mainGraphFrame.locator("svg g.highcharts-label.highcharts-data-label text").count();
        console.log("Count of data label text elements: " + dataLabelTextElements);
        if (dataLabelTextElements > 0) {
          for (let i = 0; i < dataLabelTextElements; i++) {
            const textContent = await mainGraphFrame.locator("svg g.highcharts-label.highcharts-data-label text").nth(i).textContent();
            console.log(`Data label text ${i+1}: ${textContent}`);
          }
        }
    }

    async validateBadgesInTeamMemberSection(){
      await this.page.waitForSelector("input[name='config_my_users']", { timeout: 5000 }) 
      const checkboxElement = await this.page.$("input[name='config_my_users']");
      if (checkboxElement) {
        const isChecked = await (await checkboxElement.getProperty('checked')).jsonValue();
        console.log(isChecked);
        if (isChecked) {
          await checkboxElement.uncheck();
          await this.page.locator("//div[text()='Success! Permissions changed.']").waitFor({timeout:4000});
          await checkboxElement.check();
          await this.page.locator("//div[text()='Success! Permissions changed.']").waitFor({timeout:4000})
        } else {
          await checkboxElement.check();
          await this.page.locator("//div[text()='Success! Permissions changed.']").waitFor({timeout:4000})
          await checkboxElement.uncheck();
          await this.page.locator("//div[text()='Success! Permissions changed.']").waitFor({timeout:4000})
        }
      }
     
    }

    async submitprequalifyCustomerDetail(shareType:string){
      await this.page.locator("//div[@id='next-steps-actions'] //button[text()='Prequalify']").waitFor({timeout:5000});
      await this.page.locator("//div[@id='next-steps-actions'] //button[text()='Prequalify']").click();
      if(shareType.toLowerCase()=='phone'){
        await this.page.locator("//input[@id='phone']").click();
      }
      else if(shareType.toLowerCase()=='email'){
        await this.page.locator("//input[@id='email']").click();
      }

      await this.page.locator("//button[text()='Share']").click();
    }

    async validateSuccessMessagePreQualify(){
      const infoText = await this.page.locator("//div[contains(@class,'background-softGrey')]/div[@class='toast-body']").textContent();

      await expect(async () => {
        expect(this.page.locator("//div[contains(@class,'background-softGrey')]/div[@class='toast-body']"), 
          `Expected success text to be visible, but found ${infoText}.\n` +
           +
          `Test: Validate text found`
        ).toHaveText("Success! Approve link shared.");
      }).toPass({ timeout: 5000 });
    }


    async searchAndSelectTeamMember(teammemberName:string){
      await this.page.locator("//input[@placeholder='Search by Name, Email, or Position']").pressSequentially(teammemberName,{delay:500});
      await expect(this.page.locator("//table/tbody/tr")).toHaveCount(1,{timeout:4000});
      await this.page.locator("//table/tbody/tr/td[1]").click();
    }

    async searchTeamMember(teammemberName:string){
      await this.page.locator("//input[@placeholder='Search by Name, Email, or Position']").fill(teammemberName);
      await this.page.waitForResponse(response => 
        response.url().includes("/dealer_users/api/dealership/users/find") && (response.url().includes(encodeURIComponent(teammemberName)) || response.url().includes(teammemberName)) && response.status() === 200
      );
      await expect(this.page.locator("//table/tbody/tr/td[1]")).toHaveCount(1, { timeout: 10000 });
    }

    async searchTeamMemberNoName(teammemberName:string){
      await this.page.locator("//input[@placeholder='Search by Name, Email, or Position']").fill(teammemberName);
      await expect(this.page.locator("//table/tbody/tr/td[1]")).toHaveCount(1, { timeout: 6000 });
    }




    async clickOnEditInfoForTeamMember(){
      await this.page.locator("(//button[text()='Edit Info'])[1]").click();
    }

    async enterTeamMemberName(name:string){
      await this.page.locator("//input[@placeholder='First Last']").clear();
      await this.page.locator("//input[@placeholder='First Last']").fill(name);
    }
    async searchDealershipForMember(dealerName:string){
      await this.page.locator("//h6[text()='Search Dealer Group']/parent::div/following-sibling::div/form/div/input").scrollIntoViewIfNeeded();
      await this.page.waitForTimeout(3000);
        await this.page.locator("//h6[text()='Search Dealer Group']/parent::div/following-sibling::div/form/div/input").pressSequentially(dealerName);
        await expect(this.page.locator("//tbody/tr")).toHaveCount(1,{timeout:6000});
    }

    async selectDealerShipCheckbox(dealershipName:string){
      const checkboxDealer = await this.page.locator(`(//tbody/tr/td[translate(text(), 'ABCDEFGHIJKLMNOPQRSTUVWXYZ', 'abcdefghijklmnopqrstuvwxyz')='${dealershipName.toLowerCase()}']/parent::tr/td[1]/div/input)[1]`);
      const checkboxChecked = await checkboxDealer.isChecked();
      if (!checkboxChecked) {
        // Click the checkbox if it's not already checked
        await checkboxDealer.click();
        await expect(await this.page.locator("//div[contains(@class,'toast-container')]/div/div[text()='Success! Stores changed.']")).toBeVisible({timeout:6000})
        // Verify the checkbox is now checked
        await expect(await checkboxDealer).toBeChecked();
    }

  }

  async deselectDealerShipCheckbox(dealershipName:string){
    const checkboxDealer = await this.page.locator(`(//tbody/tr/td[translate(text(), 'ABCDEFGHIJKLMNOPQRSTUVWXYZ', 'abcdefghijklmnopqrstuvwxyz')='${dealershipName.toLowerCase()}']/parent::tr/td[1]/div/input)[1]`);
    const checkboxChecked = await checkboxDealer.isChecked();
    if (checkboxChecked) {
      // Click the checkbox if it's not already checked
      await checkboxDealer.click();
      await expect(await this.page.locator("//div[contains(@class,'toast-container')]/div/div[text()='Success! Stores changed.']")).toBeVisible({timeout:6000})
      // Verify the checkbox is now checked
      await expect(await checkboxDealer).not.toBeChecked();
  }

}


    async saveTeamMemberDetails(){
      await this.page.locator("//button[text()='Save']").click();
      await this.page.locator("//div[contains(@class,'toast-container')]/div/div[text()='Success! Team Member information saved.']").waitFor({timeout:10000});
    }

    async validateTeamMemberDetails(name:string,email:string){
      const nameFound = await this.page.locator("(//div[@class='row']//button[text()='Delete'])[1]/parent::div/parent::div/div/h4").textContent();
      await expect(nameFound?.trim().toLowerCase()).toEqual(name.toLowerCase());
      const emailFound = await this.page.locator("//h4[text()='Email']/following-sibling::p").textContent();
      await expect(emailFound?.trim().toLowerCase()).toEqual(email.toLowerCase());
    }
    
    async selectAutobioFromBottomRightCorner(){
      await this.page.locator("//div[@class='new-message-actions-container']/span/a/i[contains(@class,'fa-book-blank')]/parent::a").waitFor();
      await this.page.locator("//div[@class='new-message-actions-container']/span/a/i[contains(@class,'fa-book-blank')]/parent::a").click();
    }

    async navigateToLandingPage() {
        await this.page.goto(urls.backEndPage);
      }

      async searchForExistingCustomerInAutobio(firstName:string,lastName:string){
        await this.page.waitForTimeout(1000);
        await this.page.locator("//div[@class='fade modal show'] //input[@placeholder='Search by Name, Email, or Phone']").pressSequentially(firstName+" "+lastName);
        await this.page.waitForResponse(response => 
          response.url().includes("/leads/search/?q="+firstName+"%20"+lastName+"") && response.status() === 200
        );
        const customerList = this.page.locator("//div[@id='customer-typeahead']/a");
        try {
          await expect(async () => {
            const count = await customerList.count();
            expect(count).toBe(1);
          }).toPass({ timeout: 5000 });
        } catch (error) {
          // Generate a custom error message if the assertion fails
          const count = await customerList.count();
          const customMessage = 
            `Expected ${1} customer(s) in the filtered list, but found ${count}.\n` +
            `Filter criteria: ${firstName}\n` +
            `Test: Customer list filtering`;
          
          throw new Error(customMessage);
        }
        await customerList.click();
        await this.page.locator("//button[text()='Continue']").click();

      }

    async loginToApplication(){
      try {
        await this.username.waitFor({state: 'visible', timeout: 6000});
        // Element is visible, no need to refresh
      } catch (error) {
        console.log("Username field not visible within timeout, refreshing page...");
        await this.page.reload();
        await this.username.waitFor({timeout: 6000});
      }
      await this.username.fill("gautham@tradepending.com");
      await this.password.fill("Shalujuly@2024");
      await this.signIn.click();
      const reusableCode = new Reusablecode();
      //await new Promise(resolve => setTimeout(resolve, 10000));
      //await this.mfaInput.fill(mfacode);
      const mfacode = await reusableCode.getMFACode();
      try {
        await this.mfaInput.waitFor({state: 'visible', timeout: 6000});
        // Element is visible, no need to refresh
      } catch (error) {
        console.log("Username field not visible within timeout, refreshing page...");
        await this.page.reload();
        await this.mfaInput.waitFor({timeout: 6000});
      }
      await this.mfaInput.fill(mfacode);
      await this.continue.click();

    }

    async clearFilters(){
      await Promise.all([
        this.page.locator("//button[contains(@class, 'btn-link') and contains(., 'Filter') and i[contains(@class, 'fa-bars-filter')]]").click(),
        this.page.locator("//button[text()='Clear Filters']").click(),
        this.page.waitForResponse(
          response => response.url().includes('/save_customer_filter') && response.status() === 200
        )
      ]);
    }

    async selectFilterFromCustomersPage(){
      await this.page.locator("//button[contains(@class, 'btn-link') and contains(., 'Filter') and i[contains(@class, 'fa-bars-filter')]]").click();
      await this.page.waitForTimeout(2000);
    }

    async selectCustomerTypeFilter(customerType:string){
      let checkbox: Locator | null = null;
      if (customerType.toLowerCase() === 'subscribers') {
        checkbox = this.page.locator("input[name='types.subscribers']");
      } else if (customerType.toLowerCase() === 'sales leads') {
        checkbox = this.page.locator("input[name='types.sales_leads']");
      }
      
      if (!checkbox) {
        console.error(`Invalid customer type: ${customerType}`);
        return;
      }
      
      try {
        const isCurrentlyChecked = await checkbox.isChecked();
        if (!isCurrentlyChecked) {
          await checkbox.check();
          console.log(`${customerType} checkbox was unchecked, now checked`);
        } else {
          console.log(`${customerType} checkbox was already checked, no action needed`);
        }
      } catch (error) {
        console.error('Error checking checkbox state:', error);
      }
      await this.page.locator("//button[text()='Apply']").click();
      await this.page.waitForTimeout(2000);
    }

    async clickOnArtifactsSection(){
      await this.page.locator("//button[@id='customer-detail-tabs-tab-artifacts']").click();
    }

    async validateValueWatchReport(vehicle:string,mileage:string,substatus:string){
        await this.page.locator("//button[contains(text(),'Reports for Value Watch')]").click();
        const mileageElement = this.page.locator(`//h3[translate(text(), 'ABCDEFGHIJKLMNOPQRSTUVWXYZ', 'abcdefghijklmnopqrstuvwxyz')='${vehicle.toLowerCase()}']/parent::div/parent::div/parent::div[@class='accordion-body']//span[text()='Mileage']/following-sibling::span`)
        await mileageElement.waitFor({ state: 'visible' });

        const subElement=this.page.locator(`//h3[translate(text(), 'ABCDEFGHIJKLMNOPQRSTUVWXYZ', 'abcdefghijklmnopqrstuvwxyz')='${vehicle.toLowerCase()}']/parent::div/parent::div/parent::div[@class='accordion-body']//span[text()='Subscription Status']/following-sibling::span`)
        await subElement.waitFor({ state: 'visible' });
        
        try {
          // Get the text content
          const actualText = await mileageElement.textContent();
              if (!actualText) {
                console.error('Mileage value not found or empty');
                return false;
              }
              const cleanedActualValue = actualText.replace(/,/g, '').trim();
              console.log(`Actual mileage: "${cleanedActualValue}"`);
              console.log("Expected mileage:"+mileage);
              await expect(mileage).toEqual(cleanedActualValue);

        }catch (error) {
              console.error('Error retrieving or comparing mileage value:', error);
              return false;
        }

        try {
          // Get the text content
          const actualSubText = await subElement.textContent();
              if (!actualSubText) {
                console.error('subsription status value not found or empty');
                return false;
              }
              const cleanedActualSubValue = actualSubText.replace(/,/g, '').trim();
              console.log(`Actual subscription status: "${cleanedActualSubValue}"`);
              console.log("Expected subscription status:"+substatus);
              await expect(substatus).toEqual(cleanedActualSubValue);

        }catch (error) {
              console.error('Error retrieving or comparing sub status value:', error);
              return false;
        }

}
    


    async applyStatusFilters(filter:string){
      await this.selectFilterFromCustomersPage();
      await this.page.waitForSelector('select[name="status"]', { state: 'visible' });
      

  // Select the specified status option
  await this.page.selectOption('select[name="status"]', { label: filter });

  console.log(`Selected "${filter}" from the status dropdown`);
  // await Promise.all([
    await this.page.locator("//button[text()='Apply']").click()
    await this.page.waitForTimeout(5000);
    await this.page.locator("//div[@class='ms-2 dropdown']").click();
    const selector = "//div[contains(@class,'dropdown-menu show')] //a[text()='100']";
await this.page.locator(selector).waitFor({ state: 'visible' });
if (!(await this.page.locator(selector).isDisabled())) {
  await this.page.locator(selector).click();
}
    }

    

  async checkAllPagesAwaitingVideo(arg1:string){
    await this.page.setDefaultTimeout(300000);
      let allAwaitingVideo = true;
      let hasNextPage = true;
      let pageNumber = 1;

      console.log(`Checking page ${pageNumber}...`);
      // Wait for the table or a possible "no records" indicator
      await this.page.waitForSelector('//table/tbody/tr | //div[@class="dropdown"]/following-sibling::span[contains(text(),"0 results")]', { state: 'visible' });
      
       // Check if there are any records
      const records = await this.page.$$("//table/tbody/tr");
      if (records.length === 0) {
        console.log("No records found. Ending search.");
        return true; // or return any other value that indicates "no records" in your use case
      }

      while (true) {
       // console.log(`Checking page ${pageNumber}...`);
    
        // Wait for the table rows to be visible
        await this.page.waitForSelector('//table/tbody/tr', { state: 'visible' });
    
        // Get all status cells
        const statusCells = await this.page.$$("//table/tbody/tr/td[contains(@class,'col-customer_status')]/div");
        
        if (statusCells.length === 0) {
          console.log("No records found on this page.");
          return allAwaitingVideo; // Return current value of allAwaitingVideo
        }

        for (const cell of statusCells) {
          const status = await cell.textContent();
          if (status?.trim() !== arg1) {
            console.log(`Found non-matching status: ${status}`);
            allAwaitingVideo = false;
            // Uncomment the next line if you want to stop checking after finding the first mismatch
            // return false;
          }
        }
    
        // Check if there's a next page
        const nextPageButton = await this.page.$("//a[@class='page-link']/span[text()='Next']/parent::a/span[1]");
        const isNextPageDisabled = await this.page.locator("//a[@class='page-link']/span[text()='Next']/parent::a/span[1]").isVisible();
    
        if (nextPageButton && isNextPageDisabled) {
          await nextPageButton.click();
          await this.page.waitForTimeout(2000);
          pageNumber++;
          if(pageNumber>3){
            break;
          }
        } else {
          break;
        }
      }
    
      return allAwaitingVideo;
    }

    async getRecordsSortedFromTheCustomersNameList(){
      let allData: string[] = [];
      while (true) {
        const hasRecords = await this.page.isVisible("//table/tbody/tr/td[contains(@class,'col-name')]/h6");
        if (hasRecords) {
          // Extract text from all matching elements on the current page
          const pageData = await this.page.$$eval(
            "//table/tbody/tr/td[contains(@class,'col-name')]/h6",
            (elements) => elements.map((el) => el.textContent?.trim() || '')
          );
          allData = allData.concat(pageData);
        }
        // Check if there's a next page
        const nextPageButton = await this.page.$("//a[@class='page-link']/span[text()='Next']/parent::a/span[1]");
        const isNextPageDisabled = await this.page.locator("//a[@class='page-link']/span[text()='Next']/parent::a/span[1]").isVisible();
    
        if (nextPageButton && isNextPageDisabled) {
          await nextPageButton.click();
          await this.page.waitForTimeout(2000);
        }else{
          break;
        }
      }
      if (allData.length === 0) {
        console.log("No records found in the table across all pages.");
        return [];
      }
      return allData;
    }

    async sortTheRecords(arg1:string,allData:string[]){
      if (!allData || allData.length === 0) {
        return []; // or handle this case as appropriate for your use case
      }
      const sortedArray = allData.sort((a, b) => {
        if (arg1.toLowerCase() == 'asc') {
          return a.localeCompare(b);
        } else {
          return b.localeCompare(a);
        }
      });
      return sortedArray;
    }

    async searchForVehicleInInventory(vehicleName:string){
        await this.page.locator("input[placeholder='Search by Stock #, VIN, or YMMT']").waitFor();
        await this.page.locator("input[placeholder='Search by Stock #, VIN, or YMMT']").fill(vehicleName);
        const promiseOfAPI = await this.page.waitForResponse(response => 
          response.url().includes('search?vinOrStockNumber'));
          await this.page.locator("input[placeholder='Search by Stock #, VIN, or YMMT']").fill(vehicleName);
          await promiseOfAPI;

          await this.page.waitForSelector("//tbody/tr");

        const rowCount = await this.page.locator("//tbody/tr").count();
        expect(rowCount).toEqual(1);
    }

    async compareVehicleInventory(vehicleName:string){
        const vehicleNameObtained = await this.page.locator("//tbody/tr/td[3]").textContent();
        expect(vehicleNameObtained?.toLowerCase()).toEqual(vehicleName.toLowerCase())
    }


    async selectDealer(arg1:string){
        await this.dealerDropdown.click();
        await this.dealerMoreResults.pressSequentially(arg1);
        const expectedText = arg1.toLowerCase();
        const element = this.dealerDropDownResults.getByText(new RegExp(expectedText, 'i'));
        const navigationPromise = this.page.waitForEvent('load',{timeout:15000});
        await element.isVisible();
        await element.click();
        await navigationPromise;
        await this.page.locator("//span[text()='Customers']").click();
        //await this.dealerDropDownResults.getByText(arg1,{exact:true}).isVisible();
        //await this.dealerDropDownResults.getByText(arg1,{exact:true}).click();
        await this.customerDataList.last().isEnabled();
    }
    async validateLeadStatus(){
        const statusHeader = this.page.locator('th:has(div > div:text-is("Status"))');

        // Get the column index of the Status header
        const columnIndex = await statusHeader.evaluate((el) => {
          const parent = el.parentElement;
          if (!parent) {
            throw new Error('Status header has no parent element');
          }
          return Array.from(parent.children).indexOf(el) + 1;
        });

        if (columnIndex <= 0) {
            throw new Error('Could not determine the Status column index');
          }
        const status:string = await this.customerList.locator(`td:nth-child(${columnIndex})`).innerText();
        await expect(status).toEqual("Awaiting Video");
    }

    async validateLeadDetailsWithPhone(arg2:string,arg3:string){       
        await this.customerSearchBox.pressSequentially(arg2,{timeout:1000});
        const customerFilteredList = await this.customerList.locator("td:nth-child(3)");
        try {
          await expect(async () => {
            const count = await customerFilteredList.count();
            expect(count).toBe(1);
          }).toPass({ timeout: 5000 });
        } catch (error) {
          // Generate a custom error message if the assertion fails
          const count = await customerFilteredList.count();
          const customMessage = 
            `Expected ${1} customer(s) in the filtered list, but found ${count}.\n` +
            `Filter criteria: ${arg2}\n` +
            `Test: Customer list filtering`;
          
          throw new Error(customMessage);
        }
        
        //await expect(customerFilteredList).toHaveCount(1,{timeout:15000});
        const phoneNo:string = await this.customerList.locator("td:nth-child(3)").innerText();
        var name:string = await this.customerList.locator("td:nth-child(2)").innerText();
        const namearr = name.split(",")
        name = namearr[1].trim()+" "+namearr[0].trim();
        await expect(phoneNo.replace(/-/g,"")).toContain(arg2);
        await expect(name).toContain(arg3);
        }
      

        async validateLeadDetailsWithEmail(arg1:string,arg2:string,arg3:string){     
            await this.customerSearchBox.clear();
            await this.customerSearchBox.pressSequentially(arg1);
            await this.page.waitForResponse(response => 
                response.url().includes('search') && response.status() === 200
              );
            const customerFilteredList = await this.customerList.locator("td:nth-child(3)");
            //await expect(customerFilteredList).toContainText(arg1);
            await expect(customerFilteredList).toHaveCount(1,{timeout:15000});
            const phoneNo:string = await this.customerList.locator("td:nth-child(3)").innerText();
            var name:string = await this.customerList.locator("td:nth-child(2)").innerText();
            const namearr = name.split(",")
            name = namearr[1].trim()+" "+namearr[0].trim();
            await expect(phoneNo.replace(/-/g,"")).toContain(arg2);
            await expect(name).toContain(arg3);
        }    

    async selectDealershipFromList(selectDealership:string){
        await this.dealerDropdown.last().click();
        await this.dealerMoreResults.last().pressSequentially(selectDealership);
        await this.dealerDropDownResults.last().waitFor();
       // await this.dealerDropDownResults.locator("//div[text()='"+selectDealership+"']/parent::a").isVisible();
       //await this.dealerDropDownResults.locator(`//div[contains(translate(text(), 'ABCDEFGHIJKLMNOPQRSTUVWXYZ', 'abcdefghijklmnopqrstuvwxyz'), '${selectDealership.toLowerCase()}')]/parent::a`).isVisible(); 
       await this.dealerDropDownResults.locator(`//div[translate(normalize-space(text()), 'ABCDEFGHIJKLMNOPQRSTUVWXYZ', 'abcdefghijklmnopqrstuvwxyz') = '${selectDealership.toLowerCase()}']/parent::a`).isVisible();
       // Wait for navigation and page load
        const navigationPromise = this.page.waitForEvent('load');
       // await this.dealerDropDownResults.locator("//div[text()='"+selectDealership+"']/parent::a").click();
       await this.dealerDropDownResults.locator(`//div[translate(text(), 'ABCDEFGHIJKLMNOPQRSTUVWXYZ', 'abcdefghijklmnopqrstuvwxyz')='${selectDealership.toLowerCase()}']/parent::a`).click();
        await navigationPromise;
        await this.page.locator("//span[text()='Customers']").click();
        await this.page.waitForTimeout(2000);
        await this.clearFilters();
        await this.page.waitForTimeout(2000);
    }

    async searchForCustomer(customerPhone:string){
      await Promise.all([
        await this.page.locator("//a[contains(@href,'customers')]").click(),
        await this.page.waitForTimeout(1000)
      ]);
      await this.page.locator("//a[contains(@href,'inventory')]").click();
      await this.page.waitForTimeout(1000);
      await Promise.all([
        await this.page.locator("//a[contains(@href,'customers')]").click(),
        await this.page.waitForTimeout(3000)
      ]);
      await Promise.all([
        await this.customerSearchBox.pressSequentially(customerPhone),
        await this.page.waitForResponse(
          response => 
            response.url().includes("/search/?q="+customerPhone+"") 
        )
      ]);
      const customerFilteredList = await this.customerList.locator("td:nth-child(3)");
            //const customerFilteredListCount = await customerFilteredList.count();
            await expect(async () => {
              const customerFilteredListCount = await customerFilteredList.count();
              expect(customerFilteredListCount, 
                `Expected 1 customer(s) in the filtered list, but found ${customerFilteredListCount}.\n` +
                `Filter criteria: ${customerPhone}\n` +
                `Test: Customer list filtering`
              ).toBe(1);
            }).toPass({ timeout: 5000 });
    }

    async selectColumnFilter(arg1:string){
      await this.page.locator("//span[contains(text(),'Columns')]/parent::span/parent::div").click();
      const isChecked = await this.page.locator("//label[text()='"+arg1+"']/parent::div/input").isChecked();
      if(!isChecked){
        await this.page.locator("//label[text()='"+arg1+"']/parent::div/input").click();
      }
      else{
        console.log("Already Checked");
      }
      await this.customerSearchBox.click();
      await this.page.locator("//div[text()='Success! Column configuration saved.']").waitFor();
    }

    async uncheckColumnFilter(arg1:string){
      await this.page.locator("//span[contains(text(),'Columns')]/parent::span/parent::div").click();
      const isChecked = await this.page.locator("//label[text()='"+arg1+"']/parent::div/input").isChecked();
      if(!isChecked){
        console.log("Already checked need to uncheck")
      }
      else{
        await this.page.locator("//label[text()='"+arg1+"']/parent::div/input").click();
      }
      await this.customerSearchBox.click();
      await this.page.locator("//div[text()='Success! Column configuration saved.']").waitFor();
    }

    async validateColumnFilterApplied(arg1:string){
      if(arg1.toLowerCase()=='hot leads'){
        expect(this.page.locator("//th[contains(@class,'header-status')]")).toBeVisible();
      }
      else if(arg1.toLowerCase()=='upcoming appointment'){
        expect(this.page.locator("//th[contains(@class,'header-appointment')]")).toBeVisible();
      }
      else if(arg1.toLowerCase()=='trade ymmt'){
        expect(this.page.locator("//th[contains(@class,'header-trade_ymmt')]")).toBeVisible();
      }
    }


    async filterForCustomerNewConsole(selectDealership:string,arg2:string,arg3:string){
        await this.dealerDropdown.click();
        await this.dealerMoreResults.pressSequentially(selectDealership);
        await this.dealerDropDownResults.last().waitFor();
        await this.dealerDropDownResults.locator("//div[text()='"+selectDealership+"']/parent::a").isVisible();
          // Wait for navigation and page load
          const navigationPromise = this.page.waitForEvent('load');
        await this.dealerDropDownResults.locator("//div[text()='"+selectDealership+"']/parent::a").click();
        await navigationPromise;
        await this.page.locator("//span[text()='Customers']").click();
        await this.customerDataList.last().isEnabled();
        await this.customerSearchBox.pressSequentially(arg2);
        await this.page.waitForResponse(
          (response) => response.url().includes("search/?q="+arg2+"") && response.status() === 200,
          { timeout:10000 }
        )
        const shouldPerformOIDC = arg3.toLowerCase() === 'yes';
        if (shouldPerformOIDC && selectDealership.toLowerCase()==="product snap dealership" ) {
            const customerFilteredList = await this.customerList.locator("td:nth-child(3)");
            //const customerFilteredListCount = await customerFilteredList.count();
            await expect(async () => {
              const customerFilteredListCount = await customerFilteredList.count();
              expect(customerFilteredListCount, 
                `Expected 1 customer(s) in the filtered list, but found ${customerFilteredListCount}.\n` +
                `Filter criteria: ${arg2}\n` +
                `Test: Customer list filtering`
              ).toBe(1);
            }).toPass({ timeout: 5000 });
            //await expect(customerFilteredList).toHaveCount(1);
        }
        else{
            const customerFilteredList = await this.customerList.locator("td:nth-child(3)");
            await expect(customerFilteredList).toHaveCount(0); 
        }
}

async editCustomerName(editName:string){
    await this.page.locator("//tbody/tr/td[2]").click();
    await this.page.locator("div.card-body>div>div[class*='align-items-center']:nth-child(2)>button").click();
    await this.page.locator("input[name='first_name']").fill(editName);
    await this.page.locator("//button[text()='Save']").click();
    await this.page.locator("div.card-body>div>div[class*='align-items-center']:nth-child(2)>button").waitFor();
    await this.page.waitForTimeout(3000);
}   

    async validateLeadDetailsWithOIDC(selectDealership:string,oidcflag:string,arg1:string,arg2:string,arg3:string){
        await this.dealerDropdown.click();
        var temp = "";
        if(selectDealership.toLowerCase()==="product snap dealership service"){
            temp = selectDealership.toLowerCase();
            selectDealership = "Product SNAP Dealership"
        }
        await this.dealerMoreResults.pressSequentially(selectDealership);
        await this.dealerDropDownResults.last().waitFor();
 
        await this.dealerDropDownResults.locator("//div[text()='"+selectDealership+"']/parent::a").isVisible();
          // Wait for navigation and page load
          const navigationPromise = this.page.waitForEvent('load');
        await this.dealerDropDownResults.locator("//div[text()='"+selectDealership+"']/parent::a").click();
        if(temp==="product snap dealership service"){
            selectDealership = temp;
        }
        console.log(temp)
        await navigationPromise;
        await this.page.locator("//span[text()='Customers']").click();
        await this.customerDataList.last().isEnabled();
        await this.customerSearchBox.pressSequentially(arg2);
        const shouldPerformOIDC = oidcflag.toLowerCase() === 'yes';
        await this.page.waitForResponse(response => 
          response.url().includes("/search/?q="+arg2+"") 
        );
        if (shouldPerformOIDC && selectDealership.toLowerCase()==="product snap dealership" ) {
            const customerFilteredList = await this.customerList.locator("td:nth-child(3)");
            const countOfCustomers = customerFilteredList.count();
            await expect(async () => {
              const actualCount = await customerFilteredList.count();
              expect(actualCount, 
                `Expected 1 customer(s) in the filtered list, but found ${actualCount}.\n` +
                `Filter criteria: ${arg2}\n` +
                `Test: Customer list filtering`
              ).toBe(1);
            }).toPass({ timeout: 10000 });
            const phoneNo:string = await this.customerList.locator("td:nth-child(3)").innerText();
            var name:string = await this.customerList.locator("td:nth-child(2)").innerText();
            const namearr = name.split(",")
            name = namearr[1].trim()+" "+namearr[0].trim();
            const status:string = await this.customerList.locator("td:nth-child(5)").innerText();
            await expect(phoneNo.replace(/-/g,"")).toContain(arg2);
            await expect(name).toContain(arg3);
            await expect(status).toEqual("Awaiting Video");
        }     
        else{
            const customerFilteredList = await this.customerList.locator("td:nth-child(3)");
            await expect(async () => {
              const actualCount = await customerFilteredList.count();
              expect(actualCount, 
                `Expected 0 customer(s) in the filtered list, but found ${actualCount}.\n` +
                `Filter criteria: ${arg2}\n` +
                `Test: Customer list filtering`
              ).toBe(0);
            }).toPass({ timeout: 10000 });

        }
        }

     async deleteCustomerDetails(){
        await this.page.locator("//div[@aria-label='Column Header']//input[@class=' cursor-pointer form-check-input']").click();
        //await this.customerList.locator("td:nth-child(1)>div>input").check();
        await this.customerMoreDetailsButton.click();
        await this.customerDeleteButton.click();
        const dialog = await this.page.waitForSelector('[role="dialog"]');
        const deleteButton = await dialog.$('button:text("Delete")');
        if(deleteButton){
            await deleteButton.click();
            console.log("Delete the customer success");
        }
       // await this.page.getByRole('dialog').locator("//button][text()='Delete']").click();
        await this.customerDeletedConfirmation.waitFor();
     }  

     async isUsernameVisible(timeout: number = 10000): Promise<boolean> {
        try {
          // Wait for the username field to be visible
          await this.username.waitFor({ state: 'visible', timeout: timeout });
          return true;
        } catch (error) {
          // If the element doesn't become visible within the timeout, return false
          return false;
        }
      }



    async NavigateToURL(){
       // console.log("navigating to URL");
      
        await this.page.goto(urls.backEndPage);
        await this.page.waitForLoadState('domcontentloaded');

        // Wait for either the username field or dealer dropdown to be visible
        const currentUrl = this.page.url();

    if (currentUrl.includes('/oidc')) {
      console.log('Login URL detected. Proceeding with login flow.');
      await this.loginToApplication();
    }
    }

    async addCustomerDetails(details: { FirstName: string, LastName:string, email: string, telephone: string}){
            await this.addCustomerButton.click();
            await this.firstName.waitFor();
            await this.firstName.fill(details.FirstName)
            await this.lastName.fill(details.LastName)
            await this.email.fill(details.email)
            await this.phone.fill(details.telephone)
            await this.page.waitForTimeout(2000);
            await this.saveButton.click({ force: true });
            await this.page.locator("//div[@class='shadow-card customer-details-card card']").waitFor();
            await this.page.waitForTimeout(1000);
  }


  async addTeamMemberDetails(details: { Name: string, Position:string, Phone: string, Email: string}){
    await this.page.locator("//div[contains(@class,'pageButtonsContainer')]/a").click();
    await this.page.locator("//input[@name='name']").waitFor();
    await this.page.locator("//input[@name='name']").fill(details.Name);
    await this.page.locator("//input[@name='position']").fill(details.Position);
    await this.page.locator("//input[@name='phone']").fill(details.Phone);
    await this.page.locator("//input[@name='email']").fill(details.Email);
    if(await this.page.locator("//select[@name='snapCellRole']").isVisible() && await this.page.locator("//select[@name='snapCellRole']").isEnabled() ){
      await this.page.locator("//select[@name='snapCellRole']").selectOption('bdc');
    }
    if(await this.page.locator("//input[@id='autoaprr']").isVisible() && await this.page.locator("//input[@id='autoaprr']").isEnabled()){
      await this.page.locator("//input[@id='autoaprr']").click();
    }
    if(await this.page.locator("//select[@name='autoAprRole']").isVisible() && await this.page.locator("//select[@name='autoAprRole']").isEnabled()){
      await this.page.locator("//select[@name='autoAprRole']").selectOption('DEALER_ADMIN');
    }
    
    await this.page.locator("//button[text()='Add']").click();
    await this.page.locator("//div[@class='toast-body']").waitFor({timeout:7000});
}

async deleteTeamMemberDetails(name:string){
  await this.page.locator("//input[@placeholder='Search by Name, Email, or Position']").fill(name);
  await this.page.waitForTimeout(4000);
  const countOfteamMembers = await this.page.locator("//tbody/tr").count();
  await expect(async () => {
    expect(countOfteamMembers, 
      `Expected 1 customer(s) in the filtered list\n` +
      `Test: Customer list filtering`
    ).toEqual(1);
  }).toPass({ timeout: 5000 });
  await this.page.locator("//tbody/tr").click();
  await this.page.locator("(//button[text()='Delete'])[1]").click();
  await this.page.locator("//div[@role='dialog'] //button[text()='Delete']").click();
  await this.page.locator("//div[@class='toast-body']").waitFor();
}

  async navigateToInventory(){
    await this.page.locator("a[href*='inventory']").click();
    await this.customerDataList.last().isEnabled();
  }

  async navigateToCustomersPage(){
    await this.page.locator("a[href*='customers']").click();
    await this.customerDataList.last().isEnabled();
  }

  async filterVehicleInInventory(vehicle:string){
    await this.page.locator("input[placeholder*='Search by Stock']").pressSequentially(vehicle);
    await this.page.waitForResponse(response =>
      response.url().includes('/search?vinOrStockNumber') && response.status() === 200
    );
    await this.page.locator("tbody>tr").click();
  }

  async selectAutoBio(){
    await this.page.locator("//button[text()='View AutoBio']").click();
  }

  async calculatePaymentsFromDetailedRecords(){
    await this.frame.locator('h5.font-darkGray:has-text("Highlights")').waitFor({ state: 'visible' });
    await this.frame.locator("//a[text()='Calculate Your Payments']").click();
  }

  async valueTradeFromDetailedRecords(){
    await this.frame.locator('h5.font-darkGray:has-text("Highlights")').waitFor({ state: 'visible' });
    await this.frame.locator("//a[text()='Value Your Trade']").click();
  }

  async calculatePaymentsInTestDrive(){
    await this.frameTestDrive.locator("//a[text()='Calculate Your Payments']").click();
  }

  async getPrequalifiedInTestDrive(){
    await this.frameTestDrive.locator("//a[text()='Get Prequalified']").click();
  }

  async getPrequalifiedFromDetailedRecords(){
    await this.frame.locator('h5.font-darkGray:has-text("Highlights")').waitFor({ state: 'visible' });
    await this.frame.locator("//a[contains(text(),'Get Prequalified')]").click();
  }


  async navigateTillCreditScoreRevealInsideTestDrive(){
      if(await this.frameTestDrive.locator("//button[contains(text(),'Get Started ')]").isVisible()){
        await this.frameTestDrive.locator("//button[contains(text(),'Get Started ')]").click();
      }
      await this.frameTestDrive.locator("//span[text()='Continue ']/parent::button").click();
      if(await this.frameTestDrive.locator("//h2[text()=' Incentives ']").isVisible()){
        await this.frameTestDrive.locator("//span[text()='Continue ']/parent::button").click();
      }
      await this.frameTestDrive.locator("//input[@formcontrolname='downPayment']").fill("500");
      await this.frameTestDrive.locator("//span[text()='Continue ']/parent::button").click();
      await this.frameTestDrive.locator("//span[text()='No']/parent::button").waitFor();
      await this.frameTestDrive.locator("//span[text()='No']/parent::button").click();
      await this.frameTestDrive.locator("//span[text()='Me Only']/parent::button").waitFor();
      await this.frameTestDrive.locator("//span[text()='Me Only']/parent::button").click();
      await this.frameTestDrive.locator("//span[text()='No']/parent::button").waitFor();
      await this.frameTestDrive.locator("//span[text()='No']/parent::button").click();
      await this.frameTestDrive.locator("//span[text()='No']/parent::button").waitFor();
      await this.frameTestDrive.locator("//span[text()='No']/parent::button").click();
      await this.frameTestDrive.locator("//a[contains(@href,'credit-score')]").click();
    }

    async navigateTillCreditScoreRevealInsideDetailRecords(){
      if(await this.frame4.locator("//button[contains(text(),'Get Started ')]").isVisible()){
        await this.frame4.locator("//button[contains(text(),'Get Started ')]").click();
      }
      await this.frame4.locator("//span[text()='Continue ']/parent::button").click();
      if(await this.frame4.locator("//h2[text()=' Incentives ']").isVisible()){
        await this.frame4.locator("//span[text()='Continue ']/parent::button").click();
      }
      if(await this.frame4.locator("//h2[text()=' Service & Protection Plans ']").isVisible()){
        await this.frame4.locator("//span[text()='Continue ']/parent::button").click();
      }
      if(await this.frame4.locator("//h2[text()=' Accessories ']").isVisible()){
        await this.frame4.locator("//span[text()='Continue ']/parent::button").click();
      }
      await this.frame4.locator("//input[@formcontrolname='downPayment']").fill("500");
      await this.frame4.locator("//span[text()='Continue ']/parent::button").click();
      await this.frame4.locator("//span[text()='No']/parent::button").waitFor();
      await this.frame4.locator("//span[text()='No']/parent::button").click();
      await this.frame4.locator("//span[text()='Me Only']/parent::button").waitFor();
      await this.frame4.locator("//span[text()='Me Only']/parent::button").click();
      await this.frame4.locator("//span[text()='No']/parent::button").waitFor();
      await this.frame4.locator("//span[text()='No']/parent::button").click();
      await this.frame4.locator("//span[text()='No']/parent::button").waitFor();
      await this.frame4.locator("//span[text()='No']/parent::button").click();
      await this.frame4.locator("//a[contains(@href,'credit-score')]").click();
    }
      
  async validateContactMethodAsSetupInRevealInsideDetailRecords(contactMethod:string){
    if(contactMethod.toLowerCase()=='email'){
        expect(await this.frame4.locator("//label[text()='Email address']/parent::div/parent::div //span").textContent()).toEqual
        ("Make sure your email is accurate - you will receive a verification code in order to reveal your payment certificate.")
    }
    else if(contactMethod.toLowerCase()=='text'){
        expect(await this.frame4.locator("//label[text()='Email address']/parent::div/parent::div //span").textContent()).toEqual
        ("Make sure your phone number is accurate - you will receive a verification code in order to reveal your payment certificate.")
    }
    else if(contactMethod.toLowerCase().includes('user choice')){
      const dropDown = this.frame4.locator("select#selectedContactMethod")
      expect(dropDown).toBeVisible();
    }
  }

  async validateContactMethodAsSetupInRevealInsideTestDrive(contactMethod:string){
    if(contactMethod.toLowerCase()=='email'){
        expect(await this.frameTestDrive.locator("//label[text()='Email address']/parent::div/parent::div //span").textContent()).toEqual
        ("Make sure your email is accurate - you will receive a verification code in order to reveal your payment certificate.")
    }
    else if(contactMethod.toLowerCase()=='text'){
        expect(await this.frameTestDrive.locator("//label[text()='Email address']/parent::div/parent::div //span").textContent()).toEqual
        ("Make sure your phone number is accurate - you will receive a verification code in order to reveal your payment certificate.")
    }
    else if(contactMethod.toLowerCase().includes('user choice')){
      const dropDown = this.frameTestDrive.locator("select#selectedContactMethod")
      expect(dropDown).toBeVisible();
    }
  }


  async enterDetailsInRevealFrameInViewAutobioSection(details: { FirstName: string, LastName: string, Email: string, Phone: string , Address:string,City:string,State:string,Zip:string,ContactMethod:string}){
    await this.frame4.locator("input#firstName").fill(details.FirstName)
    await this.frame4.locator("input#lastName").fill(details.LastName)
    await this.frame4.locator("input#email").fill(details.Email)
    await this.frame4.locator("input#phone").fill(details.Phone)
    await this.frame4.locator("input#address").pressSequentially(details.Address);
    await this.frame4.locator("input#city").fill(details.City);
    await this.frame4.locator("input#zip").fill(details.Zip);
    await this.frame4.locator("input#state").fill(details.State);
    if(details.ContactMethod.toLowerCase().includes("user choice")){
      const lowercaseInput = details.ContactMethod.toLowerCase();
      let choice = "user choice";
      let method = "";
  
          if (lowercaseInput.includes("email")) {
            method = "Email";
          } else if (lowercaseInput.includes("text")) {
            method = "Text";
          }
          await this.frame4.locator('select#selectedContactMethod').selectOption({ label: method });
    }
    await this.frame4.locator("//span[text()='Continue ']/parent::button").click();
  }


  async enterDetailsInRevealFrameInTestDrive(details: { FirstName: string, LastName: string, Email: string, Phone: string , Address:string,City:string,State:string,Zip:string,ContactMethod:string}){
    await this.frameTestDrive.locator("input#firstName").fill(details.FirstName)
    await this.frameTestDrive.locator("input#lastName").fill(details.LastName)
    await this.frameTestDrive.locator("input#email").fill(details.Email)
    await this.frameTestDrive.locator("input#phone").fill(details.Phone)
    await this.frameTestDrive.locator("input#address").pressSequentially(details.Address);
    await this.frameTestDrive.locator("input#city").fill(details.City);
    await this.frameTestDrive.locator("input#zip").fill(details.Zip);
    await this.frameTestDrive.locator("input#state").fill(details.State);
    if(details.ContactMethod.toLowerCase().includes("user choice")){
      const lowercaseInput = details.ContactMethod.toLowerCase();
      let choice = "user choice";
      let method = "";
  
          if (lowercaseInput.includes("email")) {
            method = "Email";
          } else if (lowercaseInput.includes("text")) {
            method = "Text";
          }
          await this.frameTestDrive.locator('select#selectedContactMethod').selectOption({ label: method });
    }
    await this.frameTestDrive.locator("//span[text()='Continue ']/parent::button").click();
  }

  async validateContactMethodCodeVerificationInRevealFrameInViewAutobioSection(arg1:string,arg2:string){
    await this.frame4.locator("input#verificationCodeConfirmation").waitFor();
    if(arg1.toLowerCase().includes('text')){
      const actualMessage = await this.frame4.locator("h2").textContent();
      const trimmedMessage = actualMessage ? actualMessage.trim() : ""; 
      await expect(trimmedMessage).toEqual("Verification Text Sent!");
    }
    else if(arg1.toLowerCase().includes('email')){
      const actualMessage = await this.frame4.locator("h2").textContent();
      const trimmedMessage = actualMessage ? actualMessage.trim() : ""; 
      await expect(trimmedMessage).toEqual("Verification Email Sent!");
    }
   }

   async validateContactMethodCodeVerificationInRevealFrameInTestDrive(arg1:string,arg2:string){
    await this.frameTestDrive.locator("input#verificationCodeConfirmation").waitFor();
    if(arg1.toLowerCase().includes('text')){
      const actualMessage = await this.frameTestDrive.locator("h2").textContent();
      const trimmedMessage = actualMessage ? actualMessage.trim() : ""; 
      expect(trimmedMessage).toEqual("Verification Text Sent!");
    }
    else if(arg1.toLowerCase().includes('email')){
      const actualMessage = await this.frameTestDrive.locator("h2").textContent();
      const trimmedMessage = actualMessage ? actualMessage.trim() : ""; 
      expect(trimmedMessage).toEqual("Verification Email Sent!");
    }
   }

   async enterVerificationCodeViewAutobio(code: string) {
    // await this.frame.locator("input#verificationCodeConfirmation").fill(code)
    // await this.frame.locator('button:has-text("Continue")').click();
    const frames = [this.frame,this.frame4];
      
    for (const frameLocator of frames) {
      try {
        const inputLocator = frameLocator.locator("input#verificationCodeConfirmation");
        const buttonLocator = frameLocator.locator('button:has-text("Continue")');
        
        // Check if the input is visible in this frame
        const isVisible = await inputLocator.isVisible({ timeout: 5000 });
        
        if (isVisible) {
          await inputLocator.fill(code);
          await buttonLocator.click();
          return; // Exit the method after successful interaction
        }
      } catch (error) {
        console.log(`Frame not available or elements not found: ${error.message}`);
        // Continue to the next frame if this one fails
      }
    }
    
    // If we've gone through all frames without success, throw an error
    throw new Error("Verification code input not found in any available frame");
  }

  async enterVerificationCodeTestDrive(code: string) {
    // await this.frame.locator("input#verificationCodeConfirmation").fill(code)
    // await this.frame.locator('button:has-text("Continue")').click();
    const frames = [this.frame,this.frame4,this.frameTestDrive];
      
    for (const frameLocator of frames) {
      try {
        const inputLocator = frameLocator.locator("input#verificationCodeConfirmation");
        const buttonLocator = frameLocator.locator('button:has-text("Continue")');
        
        // Check if the input is visible in this frame
        const isVisible = await inputLocator.isVisible({ timeout: 5000 });
        
        if (isVisible) {
          await inputLocator.fill(code);
          await buttonLocator.click();
          return; // Exit the method after successful interaction
        }
      } catch (error) {
        console.log(`Frame not available or elements not found: ${error.message}`);
        // Continue to the next frame if this one fails
      }
    }
    
    // If we've gone through all frames without success, throw an error
    throw new Error("Verification code input not found in any available frame");
  }
  
  async validatePaymentCertificateDetailsInViewAutobio(arg1:string,arg2:string) {
    if (arg1.toLowerCase()=="email") {
      const frames = [this.frame, this.frame4,this.frameTestDrive];
      let foundInFrame = false;
  
      for (const frameLocator of frames) {
        try {
  
          console.log("Checking in frame:"+frameLocator)
          // Wait for a short time to see if the frame is available
          await frameLocator.locator("//h2[text()='Your Information']/parent::div/*[self::h4 or self::h5]").waitFor({ timeout: 5000 });
  
          // If we reach here, the frame is available, so we proceed with checks
          // await expect(frameLocator.locator("//p[contains(@class,'fw-bold font-orange')]"))
          //   .toContainText("How is this calculated?");
  
          const fullText = await frameLocator.locator("//h2[text()='Your Information']/parent::div/*[self::h4 or self::h5]").innerText();
          await expect(fullText.toLowerCase()).toContain(arg2.toLowerCase());
  
          await expect(frameLocator.locator("//h4[text()=' Payment Certificate ']")).toBeVisible();
          await expect(frameLocator.locator("//h2[text()='Next Steps']")).toBeVisible();
  
          foundInFrame = true;
          console.log(`Content found in frame: ${frameLocator}`);
          break; // Exit the loop if we've found and validated the content
        } catch (error) {
          console.log(`Frame not available or elements not found: ${error.message}`);
          // Continue to the next frame if this one fails
        }
      }
  
      if (!foundInFrame) {
        throw new Error("Content not found in any of the specified frames");
      }
    } else {
      console.log("Validation skipped: arg1 does not include 'email'");
    }
  }

  async extractHighlights(){
 // Wait for the highlights section to be visible in the frame
 await this.frame.locator('h5.font-darkGray:has-text("Highlights")').waitFor({ state: 'visible' });


 const highlights: Record<string, string> = {};

  // Get all highlight items
  const items = this.frame.locator('.justify-content-center.row').filter({ hasText: /Badges|Awards|Avg MPG/ });
  const count = await items.count();

  const itemsHeader = this.frame.locator("//h5[text()='Highlights']/parent::div //div[@class='justify-content-center row']/div/h4");
  const itemsVal = this.frame.locator("//h5[text()='Highlights']/parent::div //div[@class='justify-content-center row']/div/h1");
  for (let i = 0; i < count; i++) {
    const itemHeader = itemsHeader.nth(i);
    const itemVal = itemsVal.nth(i);
    const value = await itemVal.innerText();
    const label = await itemHeader.innerText();

    if (label && value) {
      highlights[label.trim()] = value.trim();
    }
  }

  return highlights;
}

async extractBadges(){
  // Wait for the highlights section to be visible in the frame
  await this.frame.locator('h6[class*="font-darkGrey"]:has-text("Badges")').waitFor({ state: 'visible' });
 
 
  const badges: Record<string, string> = {};
 
   // Get all highlight items
   const items = this.frame.locator("//h5[text()='Badges']/parent::div //div[contains(@class,'font-stormyBlue')]");
   const count = await items.count();
 
   const BadgeTitle = this.frame.locator("//h5[text()='Badges']/parent::div //div[contains(@class,'font-stormyBlue')]");
   const BadgeHeader = this.frame.locator("//h5[text()='Badges']/parent::div //h4/span[@class='text-capitalize']");
   const BadgeTextContent = this.frame.locator("//h5[text()='Badges']/parent::div //div[@class='mb-2']");

   for (let i = 0; i < count; i++) {
     const itemBadgeTitle = BadgeTitle.nth(i);
     const itemBadgeHeader = BadgeHeader.nth(i);
     const itemBadgeTextContent = BadgeTextContent.nth(i);
     const title = await itemBadgeTitle.innerText();
     const header = await itemBadgeHeader.innerText();
     const textContent = await itemBadgeTextContent.innerText();

 
     if (title && header && textContent) {
      badges[title.trim()] = `${header.trim()}\n${textContent.trim()}`;
     }
   }
 
   return badges;
 }

 async extractWarrantyDetails(){
  // Wait for the highlights section to be visible in the frame
  await this.frame.locator("//div/h5[text()='Warranties']").waitFor({ state: 'visible' });
  await this.frame.locator("//a[@href='#Warranties']").click();
 
 
  const warranties: Record<string, string> = {};
  // Wait for the table to be loaded
  
    // First, locate the h5 element with text "Warranties"
    const warrantyHeader = this.frame.locator('h5', { hasText: 'Warranties' });
    await warrantyHeader.waitFor({ state: 'visible' });

    // Then, find the table relative to this h5 element
    const table = warrantyHeader.locator('xpath=./following-sibling::div//table[contains(@class, "section-content-table")]');
    await table.waitFor({ state: 'visible' });

    // Extract all rows from the table
    const rows = table.locator('tbody tr');
    const count = await rows.count();

    for (let i = 0; i < count; i++) {
      const row = rows.nth(i);
      const warrantyName = await row.locator('td:first-child').textContent();
      const mileage = await row.locator('td:nth-child(2)').textContent();
      const months = await row.locator('td:last-child').textContent();

      if (warrantyName && (mileage || months)) {
        warranties[warrantyName.trim()] = `Miles ${mileage?.trim() || ''} Month ${months?.trim() || ''}`;
      }
    }

    return warranties;
  }

 async extractAwards(){
  // Wait for the highlights section to be visible in the frame
  await this.frame.locator('h6[class*="font-darkGrey"]:has-text("Awards")').waitFor({ state: 'visible' });
 
 
  const awards: Record<string, string> = {};
 
   // Get all highlight items
   const year = this.frame.locator("//h5[text()='Awards']/parent::div //tr/td[1]/p");
   const count = await year.count();
 
   const yearTitle = this.frame.locator("//h5[text()='Awards']/parent::div //tr/td[1]/p");
   const AwardTitle = this.frame.locator("//h5[text()='Awards']/parent::div //tr/td[2]/p");

   for (let i = 0; i < count; i++) {
     const itemYearTitle = yearTitle.nth(i);
     const itemYearTitleContent = AwardTitle.nth(i);
     const title = await itemYearTitle.innerText();
     const textContent = await itemYearTitleContent.innerText();

     if (title && textContent) {
      const trimmedTitle = title.trim();
      const trimmedContent = textContent.trim();
      // If an award for this year already exists, append the new award
      if (awards[trimmedTitle]) {
        // If an award for this year already exists, append the new award
        awards[trimmedTitle] += ` | ${trimmedContent}`;
      } else {
        // If it's the first award for this year, just set it
        awards[trimmedTitle] = trimmedContent;
      }
     }
   }
   return awards;
 }

 async selectNoOfRecordsForDisplay(){
  const selector = "//div[@class='pagesize-menu dropdown-menu show']//a[text()='100']";
  await this.page.locator("//i[@class='fal fa-chevron-down']").click();
  const element = this.page.locator(selector);
  await element.waitFor({ state: 'visible', timeout: 5000 });

  const isDisabled = await element.evaluate((el) => {
    return el.hasAttribute('disabled') || el.classList.contains('disabled') || el.getAttribute('aria-disabled') === 'true';
  });

  if (!isDisabled) {
    console.log(`Element ${selector} is enabled. Clicking...`);
    await element.click();
    await this.page.waitForResponse(response => 
      response.url().includes('/customers') && response.url().includes('pageSize') &&response.status() === 200
    );
  } else {
    console.log(`Element ${selector} is disabled. Cannot click.`);
  }
 }


 async sortFieldsInOrder(arg1:string,arg2:string){
  if(await this.page.locator("//a[@class='page-link'][text()='1']").isVisible()){
    await this.page.locator("//a[@class='page-link'][text()='1']").click();
    await this.page.waitForTimeout(2000);
}
  if(arg2.toLowerCase()=='name'){
     // Locator for the unsorted state
      const unsortedLocator = this.page.locator(`//div[text()='${arg2}']/i[@class='me-2 font-softGrey fa-solid fa-sort']`);
      // Locator for the sorted ascending state
      const sortedAscLocator = this.page.locator(`//div[text()='${arg2}']/i[@class='me-2 font-softGrey fa-solid fa-sort-asc']`);
      // Locator for the sorted descending state
      const sortedDescLocator = this.page.locator(`//div[text()='${arg2}']/i[@class='me-2 font-softGrey fa-solid fa-sort-desc']`);

      if(arg1.toLowerCase()=='asc'){
        if (await unsortedLocator.isVisible()) {
          // If the column is unsorted, click to sort
              await unsortedLocator.click();
              await this.page.waitForTimeout(2000);
              console.log(`Clicked to sort the '${arg2}' column.`);
            // Wait for the sorted state to appear
              await sortedAscLocator.waitFor({ state: 'visible', timeout: 5000 });
        }else if (await sortedAscLocator.isVisible()) {
          // If the column is already sorted, show a message
          console.log(`The '${arg2}' column is already sorted in ascending order.`);
        }else if(await sortedDescLocator.isVisible()){
          await sortedDescLocator.click();
          await this.page.waitForTimeout(2000);
          console.log(`The '${arg2}' column is sorted in ascending order.`);
        }
      }
      else if(arg1.toLowerCase()=='desc'){
        if (await unsortedLocator.isVisible()) {
          // If the column is unsorted, click to sort
              await unsortedLocator.click();
              console.log(`Clicked to sort the '${arg2}' column.`);
            // Wait for the sorted state to appear
              await sortedAscLocator.waitFor({ state: 'visible', timeout: 5000 });
              await sortedAscLocator.click();
              await this.page.waitForTimeout(2000);
                  // Wait for the sorted state to appear
              await sortedDescLocator.waitFor({ state: 'visible', timeout: 5000 });
              console.log(`The '${arg2}' column is sorted in descending order.`);
        }else if (await sortedAscLocator.isVisible()) {
          // If the column is already sorted, show a message
              await sortedAscLocator.click();
              await this.page.waitForTimeout(2000);
              await sortedDescLocator.waitFor({ state: 'visible', timeout: 5000 });
              console.log(`The '${arg2}' column is sorted in descending order.`);
        }else if(await sortedDescLocator.isVisible()){
              // If the column is already sorted, show a message
              console.log(`The '${arg2}' column is already sorted in descending order.`);
        }
      }
      } 
 }

 async clickOnAutoBioLeftPanel(){
  await this.page.waitForTimeout(2000);
  await this.page.waitForSelector("//button[text()='Share AutoBio']");
  await this.page.locator("//button[text()='Share AutoBio']").click();
 }

 async addNewCustomerInAutoBioDialog(){
  await this.page.locator("//a[text()='Add New Customer']").click();
 }

 async searchVehicleInAutoBioInventory(vehicleName:string){
  
  await Promise.all([
    await this.page.locator("//input[@placeholder='Search vehicle inventory']").fill(vehicleName),
    this.page.waitForResponse(response => 
      response.url().includes('search?vinOrStockNumber') && response.status() === 200
    ),
    // Add more specific API calls if needed
  ]);
  await this.page.locator("//div[@class='rbt-menu dropdown-menu show']/a").click();
  await this.page.locator("//button[text()='View AutoBio']").waitFor();
 }

 async selectSharingOptionInAutoBio(sharingOption:string){
  await this.page.locator("//label[text()='"+sharingOption+"']/parent::div/input").click();
 }

 async enterCustomMesgInAutoBio(customMesg:string){
  await this.page.locator("textarea#messageTextArea").fill(customMesg);
 }

 async searchForCustomerInNewConsole(arg1:string){
  await this.page.locator("//input[@placeholder='Search by Name, Email, or Phone']").pressSequentially(arg1,{delay:200});
  await this.page.waitForTimeout(2000);
  const customerFilteredList = await this.customerList.locator("td:nth-child(3)");
  const countOfCustomers = customerFilteredList.count();
  await expect(async () => {
    const actualCount = await customerFilteredList.count();
    expect(actualCount, 
      `Expected 1 customer(s) in the filtered list, but found ${actualCount}.\n` +
      `Filter criteria: ${arg1}\n` +
      `Test: Customer list filtering`
    ).toBe(1);
  }).toPass({ timeout: 10000 });
 }

 async navigateToCustomerDetailWindow(){
  await this.page.locator("//tbody/tr/td[2]").click();
  await this.page.locator("//button[@id='customer-detail-tabs-tab-artifacts']").waitFor({ state: 'visible' });
 }

 async validateWantVehicleDetailsInNewConsole(vehicleName:string){
  const element = this.page.locator("//h3[text()='Vehicles of Interest']/parent::div/parent::div/parent::div/parent::div/div[2]/div/div[@class='fw-bold text-truncate col']");
  
  const actualText = await element.textContent({timeout:4000});
  
  if (!actualText) {
    return false;
  }
  
  await expect(actualText.toLowerCase().trim()).toEqual(vehicleName.toLowerCase().trim());
 }

async validateInConnectTabFileUploadExists(){
  await this.page.locator("//button[@id='customer-detail-tabs-tab-connect']").click();
  const docxLink = await this.page.locator('//div[@class="p-2 card-body"]//a[contains(@href, "FileUpload.docx")]').last();
await expect(docxLink).toBeVisible();
const href = await docxLink.getAttribute('href');
expect(href).toContain('FileUpload.docx');
}

 async clickOnActivityTabInCustomerDetailWindow(){
  await this.page.locator("//button[@id='customer-detail-tabs-tab-activity']").click();
  await this.page.locator("div.shadow-card.activity-card.card").last().waitFor();
 }

 async navigateToActivityTabInCustomerDetailWindow(customerType:string,sharingOption:string){
  await this.clickOnActivityTabInCustomerDetailWindow();
  const extractedTexts = await this.extracTextsFromActivityTab();
  console.log(customerType);
  console.log(sharingOption);
   this.compareTextsWithJson(extractedTexts,customerType,sharingOption);
 }

 async extracTextsFromActivityTab(){
  const activityCards = await this.page.$$('div.shadow-card.activity-card.card');
  // Explicitly declare the type of extractedTexts as a string array
  const extractedTexts: string[] = [];
     for (const card of activityCards) {
       const textContent = await card.textContent();
       extractedTexts.push(textContent?.trim() || '');
     }
    
     console.log(extractedTexts);
     return extractedTexts;
 }

 async compareInActivtyTabForPreQualify(customerType:string,sharingOption:string){
  await this.clickOnActivityTabInCustomerDetailWindow();
  await this.page.waitForTimeout(2000);
  const extractedTexts = await this.extracTextsFromActivityTab();
  console.log('extractedTexts:', extractedTexts);
  console.log('Type of extractedTexts:', typeof extractedTexts);
  console.log('Is Array:', Array.isArray(extractedTexts));
  await this.compareTextsWithJson(extractedTexts,customerType,sharingOption);
 }

 async normalizeText(text: string){
  return text
    .replace(/\u00A0/g, ' ')  // Replace non-breaking spaces (&nbsp;) with regular spaces
    .trim()                    // Trim leading and trailing spaces
    .replace(/\s+/g, ' ');     // Replace multiple spaces with a single space
}

 async compareTextsWithJson(extractedTexts: string[],customerType:string,sharingOption:string) {
  // Load the JSON file content using 'fs'
  var jsonData;
  if(customerType.toLowerCase()=='new'){
    jsonData = JSON.parse(fs.readFileSync("src\\testData\\ActivityUpdates\\AutobioNewCustomerShare.json", 'utf8'));
  }
  else if(customerType.toLowerCase()=='existing'){
    jsonData = JSON.parse(fs.readFileSync("src\\testData\\ActivityUpdates\\AutobioExistingCustomerShare.json", 'utf8'));
  }
  else if(customerType.toLowerCase()=='newdetail'){
    jsonData = JSON.parse(fs.readFileSync("src\\testData\\ActivityUpdates\\AutobioDetailCustomerShare.json", 'utf8'));
  }

  else if(customerType.toLowerCase()=='newdetail'){
    jsonData = JSON.parse(fs.readFileSync("src\\testData\\ActivityUpdates\\AutobioDetailCustomerShare.json", 'utf8'));
  }


  console.log(jsonData);

  var jsonTexts;
  if(sharingOption.toLowerCase()=='email customer'){
    jsonTexts= jsonData.cards;
  }
  else if(sharingOption.toLowerCase()=='text customer'){
    jsonTexts= jsonData.cardsForPhone;
  }
  else if(sharingOption.toLowerCase()=='share video'){
    jsonTexts= jsonData.cardsForShareVideo;
  }
  else if(sharingOption.toLowerCase()=='search existing video'){
    jsonTexts= jsonData.cardsForSearchExistingVideo;
  }
  else if(sharingOption.toLowerCase()=='prequalify'){
    jsonTexts= jsonData.cardsForPreQualify;
  }
  console.log(jsonTexts);
  console.log(extractedTexts);
   // Compare the number of extracted texts and JSON texts
   expect(extractedTexts.length).toBe(jsonTexts.length);
     // Compare each extracted text with the corresponding JSON text
  extractedTexts.forEach((extractedText, index) => {
    const expectedText = jsonTexts[index];
    const normalizedText = extractedText.replace(/ /g, " ")
    expect(normalizedText).toContain(expectedText);  // Use Playwright's expect for comparison
  });
 }

 async validateActivityPageDetailsForNewCustomerAutobio(arg1:string,arg2:string,sharingOption:string,dealer:string){
  await this.page.bringToFront();
  // await this.page.reload();
  await this.selectDealershipFromList(dealer);
  await this.page.locator("//span[text()='Inventory']").click();
  await this.page.locator("//input[@placeholder='Search by Stock #, VIN, or YMMT']").waitFor({timeout:10000});
  await this.page.locator("//span[text()='Customers']").click();
  await this.page.waitForTimeout(1000);
  await this.searchForCustomerInNewConsole(arg2);
  await this.navigateToCustomerDetailWindow();
  await this.navigateToActivityTabInCustomerDetailWindow(arg1,sharingOption);
 }

 async shareAutoBio(){
  await this.page.locator("//button[text()='Share']").isEnabled({timeout:2000});
  await this.page.locator("//button[text()='Share']").click();
  await Promise.all([
    this.page.waitForResponse(response => 
      response.url().includes('/share') && response.status() === 200
    ),
    // Add more specific API calls if needed
  ]);
 }

 async enterDetailsInAutoBioNewCustomer(details: { Name:string,Phone:string,Email:string }){
  await this.page.locator("//input[@name='name']").fill(details.Name);
  await this.page.locator("//input[@name='phone']").fill(details.Phone);
  await this.page.locator("//input[@name='email']").fill(details.Email);
  await this.page.locator("//button[text()='Continue']").click();
 }

async validateActivityTabPreQualify(customerType,shareType){
  await this.navigateToActivityTabInCustomerDetailWindow(customerType,shareType);
}

 async extractFuelAndSafety(){
  // Wait for the highlights section to be visible in the frame

  const fuelandsafety: Record<string, string> = {};


  const combinedMpg = await this.frame.locator('h2.font-stormyBlue').first().innerText();
  const cityMpg = await this.frame.locator('div.col-auto h2.font-stormyBlue').first().innerText();
  const highwayMpg = await this.frame.locator('div.col-auto h2.font-stormyBlue').nth(2).innerText();
  
  const airPollutionScore = await this.frame.locator("//h5[text()='Air Pollution Score']/parent::div //div[@class='progress-bar']").innerText();
  const greenhouseGasScore = await this.frame.locator("//h5[text()='Greenhouse Gas Score']/parent::div //div[@class='progress-bar']").innerText();

  fuelandsafety['Combined City/Highway'] = `${combinedMpg}`;
  fuelandsafety['City'] = cityMpg;
  fuelandsafety['Highway'] = highwayMpg;
  fuelandsafety['Air Pollution Score'] = airPollutionScore;
  fuelandsafety['Greenhouse Gas Score'] = greenhouseGasScore;
  return fuelandsafety;
 }

 async addDealershipToGroup(dealershipGroup){
  
 }
  }

  
module.exports={DealerShipPage};


