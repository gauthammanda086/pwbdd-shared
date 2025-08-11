// src/pageObjects/LandingPage.ts

import { Page, Locator, expect, FrameLocator } from '@playwright/test';
import { urls } from '../utilities/config';
import { Reusablecode } from '../utilities/Reusable';
import { format } from 'date-fns-tz'
import { time } from 'console';
import { start } from 'repl';


export class PaymentsPage {
  private page: Page;
  private carSearchInput: Locator;
  private firstCarSuggestion: Locator;
  private username:Locator;
  private password:Locator;
  private signIn:Locator;
  private mfaInput:Locator;
  private continue:Locator;
  private dealersTab:Locator
  private dealersTabTest:Locator
  private productsTab:Locator;
  private generalTab:Locator;
  private editButton:Locator;
  private revealSettings:Locator
  private explorerSettings:Locator
  private approveSettings:Locator
  private frameDrive: FrameLocator;
  private frameAutobio:FrameLocator;
  private frameTestDriveMain:FrameLocator;
  
  constructor(page: Page) {
    this.page = page;
    this.frameAutobio = page.frameLocator("//iframe[contains(@src,'apps/autobio')]");
    this.frameTestDriveMain = this.frameAutobio.frameLocator("//iframe[contains(@src,'drive')]")
    this.frameDrive = page.frameLocator("//iframe[contains(@src,'/drive/')]");
    this.carSearchInput = page.locator("input#tradepending-vehicle-typeahead");
    this.firstCarSuggestion = page.locator("div.tp-tt-suggestion").first();
    this.username = page.locator("input#formUsername");
    this.password = page.locator("input#formPassword");
    this.signIn = page.getByRole("button",{name: "Sign In"});
    this.mfaInput = page.locator("input#formMFA");
    this.continue = page.getByRole("button",{name: "Continue"});
    this.dealersTab = page.locator("a[data-original-title='Dealers']");
    this.dealersTabTest = page.locator("a[data-original-title='Switch Dealers']");
    this.productsTab = page.locator("//a[text()='Products']")
    this.generalTab = page.locator("//a[text()='General']");
    this.editButton = page.locator("//span[text()='Edit']/parent::a")
    this.revealSettings = page.locator("a[href='#revealSettings']")
    this.explorerSettings = page.locator("a[href='#paymentExplorerSettings']")
    this.approveSettings = page.locator("a[href='#approveSettings']")
  }

  async setPage(page: Page) {
    this.page = page;
  }

  async getLinkByText(text:string){
    const element = await this.page.locator(`//tr/td[1]//a`).filter({
      hasText: new RegExp(text, 'i')
  });
    return element;
  }

  async getLinkByTextInTest(text:string){
    const selector = `//div[contains(text(),'${text}')]/parent::div/parent::td/parent::tr//td/form/a | //div[contains(text(),'${text}')]/parent::div/parent::td/parent::tr//td/form/button`;
    return this.page.locator(selector);
  }

  async NavigateToURL(){
    // if(portal.toLowerCase()=='admin'){
    //   await this.page.goto(urls.paymentsBackEndPage);
    // }
    // else{
      await this.page.goto(urls.paymentsBackEndTestPage);   
 }

 
 async NavigateToAdminURL(){
    await this.page.goto(urls.paymentsBackEndPage); 
}

async navigateToLeadTab(){
  const navigationPromise = this.page.waitForEvent('load');
  await this.page.locator("//a[@href='/leads']").click();
  await navigationPromise;
}


async selectAdminDealership(dealer:string){

  const navigationPromise = this.page.waitForEvent('load');
  await this.dealersTab.click();
  await navigationPromise;
  await this.page.locator("input#Search").fill(dealer);
  await this.page.locator("div.input-group-append>button").click();
  await navigationPromise;
  console.log(dealer)
  if(dealer.toLowerCase()==='support snap dealership'){
      dealer = "Support SNAP Dealership"
  }
  else if(dealer.toLowerCase()==='product snap dealership'){
    dealer = "Product SNAP Dealership"
    console.log(dealer)
}

await Promise.all([
  this.page.waitForEvent('load'),
  (await (this.getLinkByText(dealer))).click()
 ]);
  

  console.log(dealer)
  await navigationPromise;
}

 async selectDealership(dealer:string){
    // Wait for navigation and page load
    //ADMIN PORTAL CHANGES
    const navigationPromise = this.page.waitForEvent('load');
    await this.dealersTab.click();
    await navigationPromise;
    await this.page.locator("input#Search").fill(dealer);
    await this.page.locator("div.input-group-append>button").click();
    await navigationPromise;
    if(dealer.toLowerCase()==='support snap dealership'){
        dealer = "Support SNAP Dealership"
    }
    (await this.getLinkByText(dealer)).click();
    await navigationPromise;

    //TEST PORTAL CHANGES
    // const navigationPromise = this.page.waitForEvent('load');
    // await this.dealersTabTest.click();
    // await navigationPromise;
    // await this.page.locator("input#Search").fill(dealer);
    // await this.page.locator("div.input-group-append>button").click();
    // await navigationPromise;
    // if(dealer.toLowerCase()==='support snap dealership'){
    //   dealer = "Support SNAP Dealership"
    // }
    // else if(dealer.toLowerCase()==='product snap dealership'){
    //   dealer = "Product SNAP Dealership"
    // }
    // (await this.getLinkByTextInTest(dealer)).click();
    // await navigationPromise;
 }

 async navigateToProducts(){
    const navigationPromise = await this.page.waitForEvent('load');
    const timeout = 10000
    const dropdownSelector = "//a[@data-target='#subMenuSettings']";
    //await this.productsTab.click();
    // Wait for the dropdown to be visible and enabled
    await this.page.waitForSelector(dropdownSelector, { state: 'visible', timeout });
    await this.page.waitForTimeout(2000);
    await this.page.locator(dropdownSelector).click();
    await this.page.locator("//li[@class='side-nav-menu-item']/a[text()='Product Settings']").click();
    await navigationPromise;
 }

 async navigateToAdminProducts(){
  const navigationPromise = this.page.waitForEvent('load');
  await this.productsTab.click();
  await navigationPromise;
}

async navigateToAdminGeneral(){
  const navigationPromise = await this.page.waitForEvent('load');
  await this.generalTab.click();
  await navigationPromise;
}

async cancelGeneralSettings(){
  await Promise.all([
   this.page.waitForEvent('load'),
   this.page.locator("//span[text()='Cancel']/parent::a").click()
  ]);
  
}

async selectTimeZone(){
  await Promise.all([
    this.page.waitForEvent('load'),
    this.page.locator('//a[@title="Edit Time Zone"]').click()
   ]);
   await this.page.waitForTimeout(2000);
   await this.page.locator("//select[@id='TimeZoneId']").selectOption("(UTC-07:00) Mountain Time (US & Canada)");
   const timeInput = await this.page.locator("//input[@id='Monday-Start']");
   const timeValue = await timeInput.getAttribute('value');
   await this.page.locator("//span[text()='Save']/parent::button").click();
   await this.page.waitForEvent('load');
   console.log("Time start is:" + timeValue);
   
   return timeValue || ""; // Return empty string if value is null
}

async getMountainStandardTime(sameDayDisabled:string, hours:string,startTime:string){
 
  const mountainTime = new Date().toLocaleString('en-US', { 
    timeZone: 'America/Denver',
    hour: 'numeric',
    minute: 'numeric',
    hour12: false
  });

  const currentDate = new Date().toLocaleString('en-US', { 
    timeZone: 'America/Denver',
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    hour12: false
  });

  const [time, dateString] = [mountainTime, currentDate];
  let [hour, minute] = time.split(':').map(Number);
  
  // Split the date and trim to handle potential whitespace
  const dateParts = dateString.trim().split(' ');
  const monthName = dateParts[0];
  let day = parseInt(dateParts[1].replace(',', ''), 10);
  const year = parseInt(dateParts[2], 10);

    // Create a Date object for the current mountain time
    const currentMountainDate = new Date(Date.UTC(year, new Date(`${monthName} 1, 2000`).getMonth(), day));
    const dayOfWeek = currentMountainDate.getUTCDay(); // 0 = Sunday, 6 = Saturday
  
    let initialDay = day;
    let dayRolledOver = false;
    // Adjust for weekends
    if (dayOfWeek === 0) { // Sunday
      currentMountainDate.setUTCDate(day + 1); // Move to Monday
      day = currentMountainDate.getUTCDate();
      dayRolledOver=true
    } else if (dayOfWeek === 6) { // Saturday
      currentMountainDate.setUTCDate(day + 2); // Move to Monday
      day = currentMountainDate.getUTCDate();
      dayRolledOver=true;
      // hour = 6;
      // minute = 0;
    }
  // Update day and month after weekend adjustment
  const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const adjustedMonthName = monthNames[currentMountainDate.getUTCMonth()];


  if(sameDayDisabled === 'no'){
    if(minute>30){
      hour+=1;
      minute = 0;
    } else {
      minute = 30;
    }
    hour+=parseInt(hours)

    // while(hour>=24){
    //   hour-=24;
    //   day+=1;
    //    // Create new date object to handle month rollover
    //    currentMountainDate.setUTCDate(day);
    //    day = currentMountainDate.getUTCDate();
    // }
    if (hour >= 24) {
      day += 1;
      // Create new date object to handle month rollover
      currentMountainDate.setUTCDate(day);
      day = currentMountainDate.getUTCDate();
      dayRolledOver = true;
      // Reset time to 6 AM for day rollover
      // hour = 6;
      // minute = 0;
    }
    // if (hour < 6 || dayRolledOver) {
    //   hour = 6;
    //   minute = 0;
    //   console.log("Hour value set to 6 AM");
    // }
  }
  else if(sameDayDisabled === 'yes'){
    day+=1;
     // Handle month rollover for next day
     currentMountainDate.setUTCDate(day);
     day = currentMountainDate.getUTCDate();
     dayRolledOver = true;
    // minute = 0;
    // hour = 6;
  }
 // If day rolled over or initial day changed, reset to 6 AM
 if (dayRolledOver || day !== initialDay) {
  hour = parseInt(startTime,10);
  minute = 0;
}
if (hour < 6) {
  hour =  parseInt(startTime,10);
  minute = 0;
}

  const formattedDay = day.toString().padStart(2, '0');
  const formattedHour = hour.toString().padStart(2,'0')
  const formattedMinute = minute.toString().padStart(2,'0')

  const result = {
    fullTimeString: `${hour.toString().padStart(2, '0')}:${minute.toString().padStart(2, '0')}`,
    hour:formattedHour,
    minute:formattedMinute,
    day:formattedDay,
    month: monthName
  };

  console.log('Mountain Time Details:', {
    fullTimeString: result.fullTimeString,
    hour: result.hour,
    minute: result.minute,
    day: result.day,
    month: result.month
  });

  return result;
}

async getMountainStandardTimeScrap(sameDayDisabled, hours,startTime) {
  const mountainTime = new Date().toLocaleString('en-US', { 
    timeZone: 'America/Denver',
    hour: 'numeric',
    minute: 'numeric',
    hour12: false
  });

  const currentDate = new Date().toLocaleString('en-US', { 
    timeZone: 'America/Denver',
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    hour12: false
  });

  const [time, dateString] = [mountainTime, currentDate];
  let [hour, minute] = time.split(':').map(Number);
  
  // Split the date and trim to handle potential whitespace
  const dateParts = dateString.trim().split(' ');
  const monthName = dateParts[0];
  let day = parseInt(dateParts[1].replace(',', ''), 10);
  const year = parseInt(dateParts[2], 10);

  // Create a Date object for the current mountain time
  const currentMountainDate = new Date(Date.UTC(year, new Date(`${monthName} 1, 2000`).getMonth(), day));
  const dayOfWeek = currentMountainDate.getUTCDay(); // 0 = Sunday, 6 = Saturday
  
  let dayRolledOver = false;
  let initialDay = day;
  
  // First handling weekend adjustments (move to Monday)
  if (dayOfWeek === 0) { // Sunday
    // Move to Monday
    currentMountainDate.setUTCDate(day + 1);
    day = currentMountainDate.getUTCDate();
    dayRolledOver = true;
  } else if (dayOfWeek === 6) { // Saturday
    // Move to Monday
    currentMountainDate.setUTCDate(day + 2);
    day = currentMountainDate.getUTCDate();
    dayRolledOver = true;
  }

  // Now handle the additional logic
  if (sameDayDisabled === 'no') {
    // Adjust time
    if (minute > 30) {
      hour += 1;
      minute = 0;
    } else {
      minute = 30;
    }
    
    if (hours) {
      hour += parseInt(hours);
    }

    // Handle hour overflow
    if (hour >= 24) {
      const daysToAdd = Math.floor(hour / 24);
      hour = hour % 24;
      
      // Only add days if we're already adding hours that push into next day
      if (daysToAdd > 0) {
        currentMountainDate.setUTCDate(day + daysToAdd);
        day = currentMountainDate.getUTCDate();
        dayRolledOver = true;
      }
    }
  } 
  else if (sameDayDisabled === 'yes') {
    // If we are on a weekend, we're already moved to Monday, don't add another day
    if (!dayRolledOver) {
      day += 1;
      currentMountainDate.setUTCDate(day);
      day = currentMountainDate.getUTCDate();
      dayRolledOver = true;
    }
  }

  // Apply business hours constraint (6am is earliest)
  if (dayRolledOver || day !== initialDay) {
    hour = startTime;
    minute = 0;
  }
  
  // Ensure hour is never earlier than 6am
  if (hour < startTime) {
    hour = startTime;
    minute = 0;
  }

  // Format the output
  let period = hour >= 12 ? "PM" : "AM";
let hour12 = hour % 12;
if (hour12 === 0) hour12 = 12; 
  const formattedDay = day.toString().padStart(2, '0');
  const formattedHour = hour12.toString().padStart(2, '0');
  const formattedMinute = minute.toString().padStart(2, '0');

  // Get the correct month name after all date adjustments
  const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const adjustedMonthName = monthNames[currentMountainDate.getUTCMonth()];

  const result = {
    fullTimeString: `${formattedHour}:${formattedMinute}`,
    hour: formattedHour,
    minute: formattedMinute,
    day: formattedDay,
    month: adjustedMonthName
  };

  console.log('Mountain Time Details:', result);
  return result;
}

async selectScheduleTestDriveDateAndTime(){
  await this.frameDrive.locator("//span[contains(text(),'Continue')]/parent::button").click();
  await this.frameDrive.locator("//button[contains(@class,'btn-outline-primary btn-white btn-date') and not(@disabled)]").first().click();
  await this.frameDrive.locator("//span[contains(text(),'Continue')]/parent::button").click();
}

async validateScheduleTestDriveDateAndTime(sameDayDisabled:string,hours:string,timeZoneValue:string){
  await this.frameDrive.locator("//span[contains(text(),'Continue')]/parent::button").click();
  const buttonDateElements = this.frameDrive.locator("//button[contains(@class,'btn-outline-primary btn-white btn-date') and not(@disabled)]").first();
  var buttonText = await buttonDateElements.textContent();
  console.log("Button text is"+buttonText);
  const timeAndDay = await this.getMountainStandardTime(sameDayDisabled,hours,timeZoneValue);
  //const timeAndDay = await this.getTimeZoneDetails(hours);

  if(sameDayDisabled.toLowerCase()=='no'){  
    var timeAndDayString = timeAndDay.month+timeAndDay.day
    console.log("Appended Date:",timeAndDayString)
    console.log('Month:', timeAndDay.month);
    console.log('Day:', timeAndDay.day);
    console.log('Time:', timeAndDay.fullTimeString);
    await expect(async () => {
      expect(buttonText, 
        `Test: Validate Date and Month`
      ).toContain(timeAndDayString);
    }).toPass({ timeout: 5000 });
    await this.frameDrive.locator("//button[contains(@class,'btn-outline-primary btn-white btn-date') and not(@disabled)]").first().click();
    const firstSelectValue =await this.frameDrive.locator('select > option:first-of-type');
    const timeDisplayed = await firstSelectValue.textContent();
    console.log("Time displayed value is:"+timeDisplayed)
    if (timeDisplayed !== null) {
      let hour = parseInt(timeDisplayed.trim().split(":")[0]);
      console.log("Hour value is:"+hour);

      let period = timeDisplayed.trim().split(" ")[1];
      console.log("Period value is:"+period);
      if (period === "PM" && hour !== 12) {
      hour += 12;
      console.log("Now hour value is:"+hour)
      }
      
      const timeDisplayedOnUI = hour.toString().padStart(2, '0') + ":" + timeDisplayed.split(":")[1];
      console.log("Time displayed is: " + hour.toString().padStart(2, '0') + ":" + timeDisplayed.split(":")[1]);
      // await expect(async () => {
      //   expect(timeDisplayedOnUI, 
      //     `Test: Validate Date and Month`
      //   ).toContain(timeAndDay.fullTimeString.trim());
      // }).toPass({ timeout: 5000 });
      await this.frameDrive.locator("//span[contains(text(),'Continue')]/parent::button").click();
      } else {
      console.log("Unable to retrieve time value.");
      }
  }
  else if(sameDayDisabled.toLowerCase()=='yes'){
    var timeAndDayString = timeAndDay.month+timeAndDay.day;
    console.log("Appended Date:",timeAndDayString)
    console.log('Month:', timeAndDay.month);
    console.log('Day:', timeAndDay.day);
    console.log('Time:', timeAndDay.fullTimeString);
    await this.frameDrive.locator("//button[contains(@class,'btn-outline-primary btn-white btn-date') and not(@disabled)]").first().click();
    const firstSelectValue =await this.frameDrive.locator('select > option:first-of-type');
    const timeDisplayed = await firstSelectValue.textContent();
    if (timeDisplayed !== null) {
      let hour = parseInt(timeDisplayed.trim().split(":")[0]);
      let period = timeDisplayed.trim().split(" ")[1];
      if (period === "PM" && hour !== 12) {
      hour += 12;
      }
      console.log("Time displayed is: " + hour.toString().padStart(2, '0') + ":" + timeDisplayed.split(":")[1]);
      const timeDisplayedOnUI = hour.toString().padStart(2, '0') + ":" + timeDisplayed.split(":")[1];
      console.log("Time displayed is: " + hour.toString().padStart(2, '0') + ":" + timeDisplayed.split(":")[1]);
      // await expect(async () => {
      //   expect(timeDisplayedOnUI, 
      //     `Test: Validate Date and Month`
      //   ).toContain(timeAndDay.fullTimeString.trim());
      // }).toPass({ timeout: 5000 });
      await this.frameDrive.locator("//span[contains(text(),'Continue')]/parent::button").click();
      } else {
      console.log("Unable to retrieve time value.");
      }
  }
}

async submitScheduledTestDrive(details: { FirstName: string, LastName: string, Email: string, Phone: string, Zip:string}){
  await this.frameDrive.locator("//span[contains(text(),'Continue')]/parent::button").click();
  await this.frameDrive.locator("//span[contains(text(),'Continue')]/parent::button").click();
  await this.frameDrive.locator("//input[@id='firstName']").fill(details.FirstName)
  await this.frameDrive.locator("//input[@id='lastName']").fill(details.LastName)
  await this.frameDrive.locator("//input[@id='email']").fill(details.Email)
  await this.frameDrive.locator("//input[@id='phone']").fill(details.Phone)
  await this.frameDrive.locator("//input[@id='zipPartialAddress']").fill(details.Zip)
  await this.page.waitForTimeout(3000);
  await this.frameDrive.locator("//span[contains(text(),'Continue')]/parent::button").click();
}

async submitScheduledTestDriveInsideAutobio(details: { FirstName: string, LastName: string, Email: string, Phone: string, Zip:string}){
  await this.frameTestDriveMain.locator("//input[@id='firstName']").fill(details.FirstName)
  await this.frameTestDriveMain.locator("//input[@id='lastName']").fill(details.LastName)
  await this.frameTestDriveMain.locator("//input[@id='email']").fill(details.Email)
  await this.frameTestDriveMain.locator("//input[@id='phone']").fill(details.Phone)
  await this.frameTestDriveMain.locator("//input[@id='zipPartialAddress']").fill(details.Zip)
  await this.page.waitForTimeout(3000);
  await this.frameTestDriveMain.locator("//span[contains(text(),'Continue')]/parent::button").click();
}


async validateTestDriveCertificate(){
  const textContentOfDrive = await this.frameDrive.locator("//div[@class='row justify-content-center text-center']/div/p").textContent();
  await expect(async () => {
    expect(textContentOfDrive, 
      `Test: Validate testDrive Text`
    ).toContain("You have successfully");
  }).toPass({ timeout: 5000 });
}

async validateTestDriveCertificateAutobio(){
  const textContentOfDrive = await this.frameTestDriveMain.locator("//div[@class='row justify-content-center text-center']/div/p").textContent();
  await expect(async () => {
    expect(textContentOfDrive, 
      `Test: Validate testDrive Text`
    ).toContain("You have successfully");
  }).toPass({ timeout: 5000 });
}

async getTimeZoneDetailsOld(){
  const navigationPromise = await this.page.waitForEvent('load');
  await this.page.locator('//a[@title="Edit Time Zone"]').click();
  await navigationPromise;
  await this.page.waitForTimeout(2000);
  const timeZoneSelector = await this.page.$('select[id="TimeZoneId"]');
  await this.page.waitForTimeout(2000);
  if (timeZoneSelector) {
    const selectedOption = await timeZoneSelector.$('option[selected]');
    if (selectedOption) {
      const selectedText = await selectedOption.innerText();
  
      // Use a regular expression to extract the UTC offset
      const utcOffsetMatch = selectedText.match(/\(UTC([+-]\d{2}:\d{2})\)/);
      if (utcOffsetMatch) {
        const utcOffset = utcOffsetMatch[1];
        console.log(utcOffset);
        const currentUtcTime = (new Date()).toUTCString().substring(17,22)
      
        console.log(`Current UTC time: ${currentUtcTime}`);
        const match = utcOffset.match(/([+-])(\d{2}):(\d{2})/);
        console.log
              if (match) {
        const [_, offsetSign, offsetHours, offsetMinutes] = match;

        // Convert offset to total minutes
        const offsetInMinutes = (parseInt(offsetHours) * 60) + parseInt(offsetMinutes);
        const totalOffsetInMinutes = offsetSign === '-' ? -offsetInMinutes : offsetInMinutes;

        // Get the current UTC time in minutes
        const currentUtcDate = new Date();
        const currentUtcMinutes = currentUtcDate.getUTCHours() * 60 + currentUtcDate.getUTCMinutes();

        // Adjust the current UTC time by the offset
        const adjustedUtcMinutes = currentUtcMinutes + totalOffsetInMinutes;

        // Calculate the adjusted hours and minutes
        let adjustedHours = Math.floor(adjustedUtcMinutes / 60) % 24;
        let adjustedMinutes = adjustedUtcMinutes % 60;

        // Format the adjusted time as a string
        let adjustedTime = `${String(adjustedHours).padStart(2, '0')}:${String(adjustedMinutes).padStart(2, '0')}`;
        console.log(`Adjusted time with offset: ${adjustedTime}`);
        if (adjustedMinutes < 30) {
          // If minutes are less than 30, round to 30
          adjustedMinutes = 30;
        } else {
          // If minutes are 30 or greater, round to the next hour (00 minutes)
          adjustedMinutes = 0;
          adjustedHours = (adjustedHours + 1) % 24; // Increment hour and wrap around if 24
        }
        adjustedTime = `${String(adjustedHours).padStart(2, '0')}:${String(adjustedMinutes).padStart(2, '0')}`;
        console.log(`Rounded adjusted time: ${adjustedTime}`);
      } 
      }
    } else {
      console.log('Failed to find the selected option element');
    }
  } else {
    console.log('Failed to find the time zone selector element');
  }
}

async convertUTCToCurrentTimeZone(){
  
}

 async clickOnEditButton(){
  //ADMIN PORTAL CHECK
    //await this.editButton.click();

    //TEST PORTAL CHECK
 }

 async clickOnEditButtonInAdmin(){
  //ADMIN PORTAL CHECK
    await this.editButton.click();

    //TEST PORTAL CHECK
 }

 async loginToAdminApplication(){
  await this.page.waitForTimeout(4000);
  try {
    // Try to wait for username field, but don't throw error if not found
    const isUsernameVisible = await this.username.isVisible().catch(() => false);
    
    if (!isUsernameVisible) {
        console.log('Username field is not visible, skipping login operation');
        return; // Exit gracefully without throwing error
    }

    // Proceed with login only if username is visible
    await this.username.fill("gautham@tradepending.com");
    await this.password.fill("Shalujuly@2024");
    await this.signIn.click();
    
    const reusableCode = new Reusablecode();
    const mfacode = await reusableCode.getMFACode();
    await this.mfaInput.fill(mfacode);
    await this.continue.click();
} catch (error) {
    console.log('Login operation skipped:', error.message);
    return; // Exit gracefully on any other errors
}
    // await this.username.waitFor();
    // await this.username.fill("gautham@tradepending.com");
    // await this.password.fill("Shalujuly@2024");
    // await this.signIn.click();
    // const reusableCode = new Reusablecode();
    // //await new Promise(resolve => setTimeout(resolve, 10000));
    // //await this.mfaInput.fill(mfacode);
    // const mfacode = await reusableCode.getMFACode();
    // await this.mfaInput.fill(mfacode);
    // await this.continue.click();
 }

 async loginToApplication(){

  // //aDMIN PORTAL CHECK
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
    await this.mfaInput.fill(mfacode);
    await this.continue.click();
    

  //test payment portal
  // await this.username.waitFor();
  // await this.username.fill("gautham@tradepending.com");
  // await this.password.fill("Shalujuly@2024");
  // await this.signIn.click();
  // const reusableCode = new Reusablecode();
  // const mfacode = await reusableCode.getMFACode();
  // await this.mfaInput.fill(mfacode);
  // await this.continue.click();
}
  async enterCarModel(carNameModel: string) {
    await this.carSearchInput.pressSequentially(carNameModel);
  }

  async navigateToRevealSettings(){
    this.revealSettings.click();
  }

  async navigateToExplorerSettings(){
    this.explorerSettings.click();
  }

  
  async navigateToApproveSettings(){
    this.approveSettings.click();
  }

  //New change to handle toggle swtiches on reveal
  async setToggleSwitch(switchLabel: string, desiredState: string): Promise<void> {
    // Normalize the input state
    const normalizedState = desiredState.toLowerCase().trim();
  
    // Validate input
    if (normalizedState !== 'yes' && normalizedState !== 'no') {
      throw new Error(`Invalid state provided: ${desiredState}. Expected 'yes' or 'no'.`);
    }
  
    // Construct the selector for the label
    const labelSelector = `label[for="${switchLabel}"]`;
  
    // Wait for the label to be visible
    await this.page.waitForSelector(labelSelector, { state: 'visible' });
  
    // Check the current state
    const currentState = await this.page.evaluate((selector) => {
      const label = document.querySelector(selector);
      const onSpan = label?.querySelector('.switch-on');
      return window.getComputedStyle(onSpan as Element).display !== 'none' ? 'yes' : 'no';
    }, labelSelector);
  
    console.log(`Current state: ${currentState}, Desired state: ${normalizedState}`);
  
    // If the current state doesn't match the desired state, click the switch
    if (currentState !== normalizedState) {
      await this.page.click(labelSelector);
      console.log(`Switched toggle from ${currentState} to ${normalizedState}`);
    } else {
      console.log(`Toggle is already in the desired state: ${normalizedState}`);
    }
  
    // Verify the new state
    const newState = await this.page.evaluate((selector) => {
      const label = document.querySelector(selector);
      const onSpan = label?.querySelector('.switch-on');
      return window.getComputedStyle(onSpan as Element).display !== 'none' ? 'yes' : 'no';
    }, labelSelector);
  
    console.log(`New state after action: ${newState}`);
  
    // Final verification
    if (newState !== normalizedState) {
      throw new Error(`Failed to set toggle to desired state. Current state: ${newState}, Desired state: ${normalizedState}`);
    }
  }

  async handleCodeVerificationSettings(code:string,codeSkipVerify:string){
    //Admin Portal

    const codeSkipVerification = this.page.locator("//input[@id='SkipVerification']/following-sibling::span[2]/span");
    const codeVerificationSkip = await codeSkipVerification.textContent();
    if(codeVerificationSkip !== null && codeSkipVerify!==codeVerificationSkip.trim()){
        await this.page.locator("//input[@id='SkipVerification']/following-sibling::span[1]/span").click();
    }

    const toggleElement = this.page.locator("//input[@id='UseCodeVerification']/following-sibling::span[2]/span");
    const currentVerificationToggle = await toggleElement.textContent();
    if(currentVerificationToggle !== null && code!==currentVerificationToggle.trim()){
        await this.page.locator("//input[@id='UseCodeVerification']/following-sibling::span[1]/span").click();
    }
    

    //Test Portal
    // await this.page.waitForTimeout(3000);
    // const ifdisabled = await this.page.locator("//input[@id='contact-method-Email']").isDisabled();
    // console.log(ifdisabled);
    // if(ifdisabled){
    //   await this.page.locator("label[for='UseCodeVerification']").click();
    // }
    // await this.page.locator("//input[@id='contact-method-Email']").isEnabled({timeout:3000});
//Test PORTAL NEW
    // const switchLabel = "UseCodeVerification";
    // await this.setToggleSwitch(switchLabel, code);
    // const skipVerification = "SkipVerification";
    // await this.setToggleSwitch(skipVerification, codeSkipVerify);
  }

  //Code for test site used above and below

  // async handleCodeVerificationSettingsApprove(code:string){
  //     const toggleElement = this.page.locator("//input[@id='UseCodeVerification']/following-sibling::span[2]/span");
  //     const currentVerificationToggle = await toggleElement.textContent();
  //     if(currentVerificationToggle !== null && code!==currentVerificationToggle.trim()){
  //         await this.page.locator("//input[@id='UseCodeVerification']/following-sibling::span[1]/span").click();
  //     }
  //   }
  
  // }




  
  async handleCodeVerificationSettingsExplore(code:string,codeSkipVerify:string){

    //Admin portal
    const codeSkipVerification = this.page.locator("//input[@id='SkipVerificationPe']/following-sibling::span[2]/span");
    const codeVerificationSkip = await codeSkipVerification.textContent();
    if(codeVerificationSkip !== null && codeSkipVerify!==codeVerificationSkip.trim()){
        await this.page.locator("//input[@id='SkipVerificationPe']/following-sibling::span[1]/span").click();
    }

    const toggleElement = this.page.locator("//input[@id='UseCodeVerificationPe']/following-sibling::span[2]/span");
    const currentVerificationToggle = await toggleElement.textContent();
    if(currentVerificationToggle !== null && code!==currentVerificationToggle.trim()){
        await this.page.locator("//input[@id='UseCodeVerificationPe']/following-sibling::span[1]/span").click();
    }

 

    //TEST PORTAL NEW CHANGES
    // const switchLabel = "UseCodeVerificationPe";
    // await this.setToggleSwitch(switchLabel, code);
    // const skipVerification = "SkipVerification";
    // await this.setToggleSwitch(skipVerification, codeSkipVerify);
    
    // const ifdisabled = await this.page.locator("//input[@id='contact-method-explorer-Email']").isDisabled();
    // if(ifdisabled){
    //   await this.page.locator("label[for='UseCodeVerificationPe']").click();
    // }
    // await this.page.locator("//input[@id='contact-method-explorer-Email']").isEnabled({timeout:3000});
  }

  async disableRevealLeadRouting(){
    await this.page.locator("//input[@id='contact-method-Email']").waitFor();
    const ifdisabled = await this.page.locator("//input[@id='contact-method-Email']").isDisabled();
    console.log(ifdisabled)
    if(!ifdisabled){
      await this.page.locator("label[for='UseCodeVerification']").click();
    }
    await this.page.locator("//input[@id='contact-method-Email']").isDisabled({timeout:3000});

  }

  async handleLeadRoutinExplore(leadRouting:string){

    //Admin portal
    const toggleElement = this.page.locator("//input[@id='EnableLeadRouting']/following-sibling::span[2]/span");
    const currentVerificationToggle = await toggleElement.textContent();
    if(leadRouting.toLowerCase()=="yes"){
      if(currentVerificationToggle !== null && currentVerificationToggle.trim().toLowerCase()=='no'){
        await this.page.locator("//input[@id='EnableLeadRouting']/following-sibling::span[1]/span").click();
    }
    }
    else if(leadRouting.toLowerCase()=="no"){
      if(currentVerificationToggle !== null && currentVerificationToggle.trim().toLowerCase()=='yes'){
        await this.page.locator("//input[@id='EnableLeadRouting']/following-sibling::span[1]/span").click();
    }
    }


  }

  async handleLeadRoutinSelectionMechanism(selection:string){
    if(selection.toLowerCase()=='buttons'){
      const val= await this.page.locator("input#selection-mechanism-type-Buttons").isChecked();
      if(!val){
        await this.page.locator("//input[@id='selection-mechanism-type-Buttons']/following-sibling::label").click();
      }
    }
    else if(selection.toLowerCase()=='single dropdown list'){
      const val= await this.page.locator("input#selection-mechanism-type-SingleDropdownList").isChecked();
      if(!val){
        await this.page.locator("//input[@id='selection-mechanism-type-SingleDropdownList']/following-sibling::label").click();
      }
    }
  }

  async multiDealerOptionVerify(selectionMechanism:string,dealer1:string,dealer2:string){
    if(selectionMechanism.toLowerCase()=='buttons'){
        const buttonLocator=await this.page.locator("//span[text()=' Select your preferred dealer ']/following-sibling::div //button");
        const size = await buttonLocator.count();
        expect(size).toEqual(2);
        // Get the text of all buttons
        const buttonTexts = await buttonLocator.allInnerTexts();
        const sortedButtonTexts = buttonTexts.sort();

        // Define the expected button texts
        const expectedTexts = [dealer1, dealer2];
        const expectedSortedTexts = expectedTexts.sort();

        expect(sortedButtonTexts).toEqual(expectedSortedTexts);
    }
    else if(selectionMechanism.toLowerCase()=='single dropdown list'){
      const selectLocator=await this.page.locator("//span[text()=' Select your preferred dealer ']/following-sibling::select");
      // Get all option elements
      const options = selectLocator.locator('option');
      // Get the text content of all options, excluding the specified one
  const optionTexts = await options.evaluateAll((elements, excludeText) => {
    return elements
      .map(el => el.textContent?.trim())
      .filter(text => text !== '' && text !== excludeText);
  }, 'Select your preferred dealer');
  
  const sortedOptionTexts = optionTexts.sort();

      // Define the expected button texts
      const expectedTexts = [dealer1, dealer2];
      const expectedSortedTexts = expectedTexts.sort();

      expect(sortedOptionTexts).toEqual(expectedSortedTexts);
  }
  }


  async selectSpecificOptions(textToSelect: string[]) {
    // Wait for the select element to be visible
    await this.page.waitForSelector('select#LeadRoutingDealers');
    const optionsMap = await this.page.$$eval('select[name="LeadRoutingDealers"] option', (options) => {
      return options.map(option => {
        // Cast to HTMLOptionElement to access value property
        const opt = option as HTMLOptionElement;
        return {
          value: opt.value,
          text: opt.textContent?.trim() || ''
        };
      });
    });
    
    // Find the values of options that match the text (case-insensitive)
    const valuesToSelect = optionsMap
      .filter(option => 
        textToSelect.some(text => 
          option.text.toLowerCase() === text.toLowerCase() ||
          option.text.toLowerCase().includes(text.toLowerCase())
        )
      )
      .map(option => option.value);
    
    // Select by values (more reliable)
    if (valuesToSelect.length > 0) {
      await this.page.selectOption('select[name="LeadRoutingDealers"]', valuesToSelect);
    } else {
      console.warn('No matching options found for:', textToSelect);
    }
    // const optionsToSelect = textToSelect.map(text => ({ label: text }));
  
    // // Select the options
    // await this.page.selectOption('select[name="LeadRoutingDealers"]', optionsToSelect);
  
  //   // Get all option values that contain any of the specified texts
  //   const optionValues = await this.page.$$eval('select#LeadRoutingDealers option', (options, texts) => {
  //     return options
  //     .filter(option => 
  //       texts.some(text => option.textContent?.includes(text))
  //     )
  //     .map(option => (option as HTMLOptionElement).value)
  //     .filter(value => value !== undefined);
  // }, textToSelect);
  
  //   // Select the options
  //   await this.page.selectOption('select#LeadRoutingDealers', optionValues);

  //   const selectedOptions = await this.page.$$eval('select#LeadRoutingDealers option:checked', 
  //     (options) => options.map((opt) => (opt as HTMLOptionElement).textContent));
  //   console.log('Selected options:', selectedOptions);

  }
  
  async changeGeneralSettingsForTradeIn(tradeInFlag:string){
    const tradeInStepVal = await this.page.locator("//input[@id='ShowTradeInStep']/parent::label/span[@class='toggle-switch-content']/span").textContent();
    if (
      (tradeInFlag.toLowerCase() === 'yes' && tradeInStepVal?.toLowerCase() === 'yes') ||
      (tradeInFlag.toLowerCase() !== 'yes' && tradeInStepVal?.toLowerCase() === 'no')
    ) {
      console.log('Toggle switch already in the desired state, no need to click');
      return;
    }
    await this.page.locator("//input[@id='ShowTradeInStep']/parent::label/span[@class='toggle-switch-content']").click();
}

  
async changeGeneralSettingsForManualTradeIn(tradeInFlag:string){
  const tradeInStepVal = await this.page.locator("//input[@id='TradeInOverride']/parent::label/span[@class='toggle-switch-content']/span").textContent();
  if (
    (tradeInFlag.toLowerCase() === 'yes' && tradeInStepVal?.toLowerCase() === 'yes') ||
    (tradeInFlag.toLowerCase() !== 'yes' && tradeInStepVal?.toLowerCase() === 'no')
  ) {
    console.log('Toggle switch already in the desired state, no need to click');
    return;
  }
  await this.page.locator("//input[@id='TradeInOverride']/parent::label/span[@class='toggle-switch-content']").click();
}


async changeGeneralSettingsForIntro(introStep:string){
  const introStepVal = await this.page.locator("//input[@id='ShowIntroStep']/parent::label/span[@class='toggle-switch-content']/span").textContent();
  if (
    (introStep.toLowerCase() === 'yes' && introStepVal?.toLowerCase() === 'yes') ||
    (introStep.toLowerCase() !== 'yes' && introStepVal?.toLowerCase() === 'no')
  ) {
    console.log('Toggle switch already in the desired state, no need to click');
    return;
  }
  await this.page.locator("//input[@id='ShowIntroStep']/parent::label/span[@class='toggle-switch-content']").click();
}

async changeGeneralSettingsForOptIn(optin:string){
  const optInVal = await this.page.locator("//input[@id='RequireOptInForContactSubmission']/parent::label/span[@class='toggle-switch-content']/span").textContent();
  if (
    (optin.toLowerCase() === 'yes' && optInVal?.toLowerCase() === 'yes') ||
    (optin.toLowerCase() !== 'yes' && optInVal?.toLowerCase() === 'no')
  ) {
    console.log('Toggle switch already in the desired state, no need to click');
    return;
  }
  await this.page.locator("//input[@id='RequireOptInForContactSubmission']/parent::label/span[@class='toggle-switch-content']").click();
}

async changeGeneralSettingsForIntroStep(tradeInFlag:string){
  const tradeInStepVal = await this.page.locator("//input[@id='ShowIntroStep']/parent::label/span[@class='toggle-switch-content']/span").textContent();
  if (
    (tradeInFlag.toLowerCase() === 'yes' && tradeInStepVal?.toLowerCase() === 'yes') ||
    (tradeInFlag.toLowerCase() !== 'yes' && tradeInStepVal?.toLowerCase() === 'no')
  ) {
    console.log('Toggle switch already in the desired state, no need to click');
    return;
  }
  await this.page.locator("//input[@id='ShowIntroStep']/parent::label/span[@class='toggle-switch-content']").click();
}

async changeDisableSameDayAppointment(SameDayEnabled:string){
  const disableSameDayAppointment = await this.page.locator("//input[@id='DisableSameDayAppointments']/parent::label/span[@class='toggle-switch-content']/span").textContent();
  if (
    (SameDayEnabled.toLowerCase() === 'yes' && disableSameDayAppointment?.toLowerCase() === 'yes') ||
    (SameDayEnabled.toLowerCase() !== 'yes' && disableSameDayAppointment?.toLowerCase() === 'no')
  ) {
    console.log('Toggle switch already in the desired state, no need to click');
    return;
  }
  await this.page.locator("//input[@id='DisableSameDayAppointments']/parent::label/span[@class='toggle-switch-content']").click();
}

async enterHoursUntilAppointment(hours:string,sameDayEnabled:string){
  if(sameDayEnabled.toLowerCase()!='yes'){
      await this.page.locator("//input[@id='HoursUntilAppointment']").fill(hours);
  }
}

  async disableExploreLeadRouting(){
    await this.page.locator("//input[@id='contact-method-pe-Email']").waitFor();
    const ifdisabled = await this.page.locator("//input[@id='contact-method-pe-Email']").isDisabled();
    console.log(ifdisabled)
    if(!ifdisabled){
      await this.page.locator("label[for='UseCodeVerificationPe']").click();
    }
    await this.page.locator("//input[@id='contact-method-pe-Email']").isDisabled({timeout:3000});

  }

  async disableExplorerRoutingDealers(){
    const isVisible = await this.page.locator("//input[@id='selection-mechanism-type-Buttons']").isVisible({timeout:4000});
    if(isVisible){
      await this.page.locator("input#EnableLeadRouting']").click();
    }
  }
  

  async handleContactMethodReveal(contactMethod:string){
    const contactMethodText = await this.page.locator("//input[@id='contact-method-Text']").isChecked();
    const contactMethodEmail = await this.page.locator("//input[@id='contact-method-Email']").isChecked();
    const contactMethodUserChoice = await this.page.locator("//input[@id='contact-method-UserChoice']").isChecked();
    if(contactMethod.toLowerCase() == "text"){
        if(contactMethodText == false){
            await this.page.locator("label[for='contact-method-Text']").click();
        }
    }
    else if (contactMethod.toLowerCase() == "email"){
        if(contactMethodEmail == false){
            await this.page.locator("label[for='contact-method-Email']").click();
        }
    }

    else if (contactMethod.toLowerCase().includes("user choice")){
      if(contactMethodUserChoice == false){
          await this.page.locator("label[for='contact-method-UserChoice']").click();
      }
  }

  //ADMIN CHANGES HERE
    // const navigationPromise = this.page.waitForEvent('load');
    // await this.page.locator("//span[text()='Save']/parent::button").click();
    // await navigationPromise;
    // await this.page.locator("//p/strong[text()='Success!']").waitFor();
  }

  async handleContactMethodApprove(contactMethod:string){
    const contactMethodText = await this.page.locator("//input[@id='contact-method-ap-Text']").isChecked();
    const contactMethodEmail = await this.page.locator("//input[@id='contact-method-ap-Email']").isChecked();
    const contactMethodUserChoice = await this.page.locator("//input[@id='contact-method-ap-UserChoice']").isChecked();
    if(contactMethod.toLowerCase() == "text"){
        if(contactMethodText == false){
            await this.page.locator("label[for='contact-method-ap-Text']").click();
        }
    }
    else if(contactMethod.toLowerCase().includes("user choice")){
      if(contactMethodUserChoice == false){
          await this.page.locator("label[for='contact-method-ap-UserChoice']").click();
      }
  }
    else if (contactMethod.toLowerCase() == "email"){
        if(contactMethodEmail == false){
            await this.page.locator("label[for='contact-method-ap-Email']").click();
        }
    }
  }

  async handleLeadRoutingToggle(code:string){
    const toggleElement = this.page.locator("//input[@id='EnableLeadRouting']/following-sibling::span[2]/span");
    const currentVerificationToggle = await toggleElement.textContent();
    if(currentVerificationToggle !== null && code!==currentVerificationToggle.trim()){
        await this.page.locator("//input[@id='EnableLeadRouting']/following-sibling::span[1]/span").click();
    }
  }

  async handleLeadRouting(selectionMechanism:string,leadRouting:string){

    if(leadRouting.toLowerCase()=="yes"){
      const button = await this.page.locator("//label[@for='selection-mechanism-type-Buttons']/parent::div/input").isChecked();
      const singleDropDownList = await this.page.locator("//label[@for='selection-mechanism-type-SingleDropdownList']/parent::div/input").isChecked();
      if(selectionMechanism.toLowerCase() == "buttons"){
          if(button == false){
              await this.page.locator("//label[@for='selection-mechanism-type-Buttons']").click();
          }
      }
      else if (selectionMechanism.toLowerCase() == "single dropdown list"){
          if(singleDropDownList == false){
              await this.page.locator("//label[@for='selection-mechanism-type-SingleDropdownList']").click();
          }
      }
    }
    
  }

  async searchForCreditScoreMasked(){
    await expect(async () => {
      expect(this.page.locator("//table/tbody/tr/td[5]"), 
        `Expected masking of details\n` +
        `Test: Customer list filtering`
      ).toContainText("***");
    }).toPass({ timeout: 5000 });
  }

  async searchForLeadInLeadTab(lastName:string, firstName:string){
    await this.page.locator("//input[@id='Search']").fill(lastName+", "+firstName);
    await this.page.waitForTimeout(4000)
    await Promise.all([
      this.page.waitForEvent('load'),
      this.page.locator("//input[@id='Search']/parent::div/div[@class='input-group-append']/button").click()
     ]);

     await expect(async () => {
      expect(this.page.locator("//table/tbody/tr/td[2]"), 
        `Expected 1 customer(s) in the filtered list\n` +
        `Test: Customer list filtering`
      ).toHaveCount(1);
    }).toPass({ timeout: 5000 });

     const leadName = await this.page.locator("//table/tbody/tr/td[2]").first().textContent();

     await expect(async () => {
      expect(leadName, 
        `Expected lead name to match\n` 
      ).toContain(lastName+", "+firstName);
    }).toPass({ timeout: 5000 });
  }

  async searchForLeadWithGivenOption(option:string,optionParam:string,certCode:string){
    if(option.toLowerCase()=='vin'){
      await this.page.locator("select[name='SearchType']").selectOption({ label: 'VIN' });
      await this.page.waitForTimeout(1000)
      await this.page.locator("//input[@id='Search']").fill(optionParam);
    }
    else if(option.toLowerCase()=='name'){
      await this.page.locator("select[name='SearchType']").selectOption({ label: 'Name' });
      await this.page.waitForTimeout(1000)
      await this.page.locator("//input[@id='Search']").fill(optionParam+", "+certCode);
    }
    else if(option.toLowerCase()=='email'){
      await this.page.locator("select[name='SearchType']").selectOption({ label: 'Email' });
      await this.page.waitForTimeout(1000)
      await this.page.locator("//input[@id='Search']").fill(optionParam);
    }

    await this.page.waitForTimeout(2000)
    await Promise.all([
      this.page.waitForEvent('load'),
      this.page.locator("//input[@id='Search']/parent::div/div[@class='input-group-append']/button").click()
     ]);
  }

  async validateLeadDetailsWithCertCode(certCode:string){
    await this.page.waitForSelector(`//tr/td[1]/a[contains(text(), "${certCode}")]`, {
      state: 'visible',
      timeout: 5000
    });
  }

  async searchForLeadInLeadTabWithCertCode(certCode:string,lastName:string,firstName:string){
    await this.page.locator("select[name='SearchType']").selectOption({ label: 'Certificate Code' });
    await this.page.waitForTimeout(1000)
    await this.page.locator("//input[@id='Search']").fill(certCode);
    await this.page.waitForTimeout(2000)
    await Promise.all([
      this.page.waitForEvent('load'),
      this.page.locator("//input[@id='Search']/parent::div/div[@class='input-group-append']/button").click()
     ]);

     await expect(async () => {
      expect(this.page.locator("//table/tbody/tr/td[2]"), 
        `Expected 1 customer(s) in the filtered list\n` +
        `Test: Customer list filtering`
      ).toHaveCount(1);
    }).toPass({ timeout: 5000 });

     const leadName = await this.page.locator("//table/tbody/tr/td[2]").first().textContent();

     await expect(async () => {
      expect(leadName, 
        `Expected lead name to match\n` 
      ).toContain(lastName+", "+firstName);
    }).toPass({ timeout: 5000 });
  }

  async handleContactMethodExplore(contactMethod:string){
    await this.page.waitForTimeout(2000);
    const contactMethodTextPe = await this.page.locator("//input[@id='contact-method-pe-Text']").isChecked();
    const contactMethodEmailPe = await this.page.locator("//input[@id='contact-method-pe-Email']").isChecked();
    const contactMethodUserChoicePe = await this.page.locator("//input[@id='contact-method-pe-UserChoice']").isChecked();
    if(contactMethod.toLowerCase() == "text"){
        if(contactMethodTextPe == false){
            await this.page.locator("label[for='contact-method-pe-Text']").click();
        }
    }
    else if (contactMethod.toLowerCase() == "email"){
        if(contactMethodEmailPe == false){
            await this.page.locator("label[for='contact-method-pe-Email']").click();
        }
    }
    else if (contactMethod.toLowerCase().includes("user choice")){
      if(contactMethodUserChoicePe == false){
          await this.page.locator("label[for='contact-method-pe-UserChoice']").click();
      }
  }

  }

  async saveSettingsOnPaymentsChanges(){
    const navigationPromise = this.page.waitForEvent('load');
    await this.page.locator("//span[text()='Save']/parent::button").click();
    await navigationPromise;
    await this.page.locator("//p/strong[text()='Success!']").waitFor();
  }
}
