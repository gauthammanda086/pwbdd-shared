// src/pageObjects/LandingPage.ts

import { Page, Locator, expect, FrameLocator, Frame, BrowserContext } from '@playwright/test';
import { urls } from '../utilities/config';
import exp from 'constants';
import { time } from 'console';



export class RevealPage {
  private page: Page;
  private frame: FrameLocator;
  private frame1:FrameLocator;
  private frameTestDrive:FrameLocator;
  private frameTestDriveMain:FrameLocator;
  private frame2:FrameLocator;
  private frame3:FrameLocator;
  private frame4:FrameLocator;
  private frame5:Locator;
  private frame6:Locator;
  private frame7:Locator;
  private frame8:Locator;
  private frameAutobio:FrameLocator;
  private framePreQualifiedInAutobio:FrameLocator
  private frameValueTrade:FrameLocator
  private valueTradeFloaterFrame:FrameLocator
  private  valueTradeFrameInsideAutobio:FrameLocator;
  private context:BrowserContext;
  private nestedContactForm:FrameLocator;

  constructor(page: Page,context:BrowserContext) {
    this.page = page;
    this.context = context;
    this.frameValueTrade = page.frameLocator("//iframe[contains(@src,'contact?')]").last()
    this.valueTradeFloaterFrame = page.frameLocator("//iframe[contains(@src,'snap')] | //iframe[contains(@src,'contact')]").last()
    this.frameAutobio = page.frameLocator("//iframe[contains(@src,'apps/autobio')]").last();
    this.valueTradeFrameInsideAutobio = this.frameAutobio.frameLocator("//iframe[contains(@src,'snap')]").last()
    this.frameTestDriveMain = this.frameAutobio.frameLocator("//iframe[contains(@src,'drive')]").last()
    this.framePreQualifiedInAutobio = this.frameAutobio.frameLocator("//iframe[contains(@src,'/approve')]");
    this.frame = page.frameLocator("//iframe[contains(@src,'/explorer')]");
    this.frame1 = page.frameLocator("//iframe[contains(@src,'/approve')]").last();
    this.frameTestDrive = page.frameLocator("//iframe[contains(@src,'drive')]").last();
    this.frame2 = page.frameLocator("//iframe[contains(@src,'/contact/form?type=availability')]").last();
    this.frame3 = page.frameLocator("//iframe[contains(@src,'/contact/form?type=')]").last();
    this.nestedContactForm = this.frameAutobio.frameLocator("//iframe[contains(@src,'/contact/form?type=')]").last();
    this.frame4 = page.frameLocator("//iframe[contains(@src,'/reveal')]").last();
    this.frame5 = page.locator("//app-explorer/div[@class='container']").last();
    this.frame7 = page.locator("//app-reveal //app-verification-code").last();
    this.frame6= page.locator("//app-certificate/div[contains(@class,'row certificate')]").last();
    this.frame8 = page.locator("//app-verification-code").last()
  }


  async setPage(page: Page) {
    this.page = page;
  }

  

 async navigateToURLReveal(dealerCode:string,VIN:string){
    var baseURLReveal = urls.baseURLPayments;
    baseURLReveal = baseURLReveal+"reveal/"+dealerCode+"/"+VIN;
    await this.page.goto(baseURLReveal);
 }


async validateErrorMessageForOptIn(optIn:string){
  if(optIn.toLowerCase()=='yes'){
    await expect(this.page.locator("//div[@class='invalid-feedback']/div")).toBeVisible({timeout:10000});
  }
  else if(optIn.toLowerCase()=='no'){
    await expect(this.page.locator("//div[@class='invalid-feedback']/div")).toBeHidden({timeout:10000})
  }
}
 async navigateTillCreditScore(){
    await this.page.locator("//span[text()='Continue ']/parent::button").click();
    if(await this.page.locator("//h2[text()=' Incentives ']").count()==1){
      await this.page.locator("//span[text()='Continue ']/parent::button").click();
    }
    if(await this.page.locator("//h2[text()=' Service & Protection Plans ']").count()==1){
      await this.page.locator("//span[text()='Continue ']/parent::button").click();
    }
    if(await this.page.locator("//h2[text()=' Accessories ']").count()==1){
      await this.page.locator("//span[text()='Continue ']/parent::button").click();
    }
    await this.page.waitForURL((url) => url.href.includes("down-payment"), { timeout: 5000 });
    await this.page.locator("//input[@formcontrolname='downPayment']").fill("500");
    await this.page.locator("//span[text()='Continue ']/parent::button").click();
    await this.page.waitForURL((url) => url.href.includes("trade-in"), { timeout: 5000 });
    await this.page.locator("//span[text()='No']/parent::button").click();
    await this.page.waitForURL((url) => url.href.includes("title"), { timeout: 5000 });
    await this.page.locator("//span[text()='Me Only']/parent::button").click();
    await this.page.waitForURL((url) => url.href.includes("bankruptcy"), { timeout: 5000 }); 
    await this.page.locator("//span[text()='No']/parent::button").click();
    await this.page.waitForURL((url) => url.href.includes("repo"), { timeout: 5000 });
    await this.page.locator("//span[text()='No']/parent::button").click();
    await this.page.waitForURL((url) => url.href.includes("credit-score"), { timeout: 5000 });

 }

 async submitTestDrive(){
  await this.frameTestDrive.locator("//span[text()='Continue ']/parent::button").click({timeout:20000});
  await this.frameTestDrive.locator('button:not([disabled])').first().click();
  await this.frameTestDrive.locator("//span[text()='Continue ']/parent::button").click({timeout:20000})
  if(await this.frameTestDrive.locator("//span[text()=' Location ']/parent::h2").isVisible()){
    await this.frameTestDrive.locator("//span[text()='Continue ']/parent::button").click({timeout:20000})
  }
  if(await this.frameTestDrive.locator("//span[text()=' Goals ']/parent::h2").isVisible()){
    await this.frameTestDrive.locator("//span[text()='Continue ']/parent::button").click({timeout:20000})
  }
  if(await this.frameTestDrive.locator("//span[text()=' Goals ']/parent::h2").isVisible()){
    await this.frameTestDrive.locator("//span[text()='Continue ']/parent::button").click({timeout:20000})
  }
 }

 async submitTestDriveInsideAutobio(){
  await this.frameTestDriveMain.locator("//span[text()='Continue ']/parent::button").click({timeout:20000});
  await this.frameTestDriveMain.locator('button:not([disabled])').first().click();
  await this.frameTestDriveMain.locator("//span[text()='Continue ']/parent::button").click({timeout:20000})
  if(await this.frameTestDriveMain.locator("//span[text()=' Location ']/parent::h2").isVisible()){
    await this.frameTestDriveMain.locator("//span[text()='Continue ']/parent::button").click({timeout:20000})
  }
  if(await this.frameTestDriveMain.locator("//span[text()=' Goals ']/parent::h2").isVisible()){
    await this.frameTestDriveMain.locator("//span[text()='Continue ']/parent::button").click({timeout:20000})
  }
  if(await this.frameTestDriveMain.locator("//span[text()=' Goals ']/parent::h2").isVisible()){
    await this.frameTestDriveMain.locator("//span[text()='Continue ']/parent::button").click({timeout:20000})
  }
 }

 async clickonCreditScore(){
  await this.page.locator("//a[contains(@href,'credit-score')]").click();
  await this.page.waitForURL((url) => url.href.includes("personal"), { timeout: 5000 });
 }

 async slideCreditScoreButton(score:string){
  const slider = await this.page.$('input[type="range"]');
  await slider?.fill(score);
  await this.page.waitForTimeout(2000);
  await this.page.locator("//span[text()='Continue ']/parent::button").click();
 }

 async navigateTillCreditScoreReveal(){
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
  if(await this.frame4.locator("//span[text()='No']/parent::button").isVisible()){
    await this.frame4.locator("//span[text()='No']/parent::button").click();
  }
  if(await this.frame4.locator("//span[text()='Me Only']/parent::button").isVisible()){
    await this.frame4.locator("//span[text()='Me Only']/parent::button").click();
  }

  await this.frame4.locator("//span[text()='No']/parent::button").waitFor();
  await this.frame4.locator("//span[text()='No']/parent::button").click();
  await this.frame4.locator("//span[text()='No']/parent::button").waitFor();
  await this.frame4.locator("//span[text()='No']/parent::button").click();
  await this.frame4.locator("//a[contains(@href,'credit-score')]").click();
}


async navigateTillCreditScoreRevealWithTradeIn(tradeinFlag:string,tradein:string,introStep:string){
  if(introStep.toLowerCase()=='yes'){
    await expect(async () => {
      await expect(await this.frame4.locator("//div/h2[text()=' What is Reveal? ']"), 
        `Expected trade in settings but found none.\n` +
        `Filter criteria: ${introStep}\n` +
        `Test: Trade in flag set`
      ).toBeVisible();
    }).toPass({ timeout: 10000 });
    await this.frame4.locator("//button[contains(text(), 'Get Started')]").click();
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
  if(tradeinFlag.toLowerCase()=='yes'){
    await expect(async () => {
      expect(this.frame4.locator("//span[text()=' Trade-In? ']"), 
        `Expected trade in settings but found none.\n` +
        `Filter criteria: ${tradeinFlag}\n` +
        `Test: Trade in flag set`
      ).toBeVisible();
    }).toPass({ timeout: 5000 });
    if(tradein.toLowerCase()=='no'){
      await expect(async () => {
        expect(this.frame4.locator("//span[text()=' Trade-In? ']"), 
          `Expected no trade in settings but found none.\n` +
          `Filter criteria: ${tradeinFlag}\n` +
          `Test: Trade in flag set`
        ).toBeHidden();
      }).toPass({ timeout: 5000 });
      await this.frame4.locator("//span[text()='No']/parent::button").click();
    }
    else{
      await this.frame4.locator("//span[text()='Yes']/parent::button").click();
      await this.frame4.locator("//input[@placeholder='Enter year make model trim']").fill("2020 Hyundai Palisade SEL");
      await this.page.waitForTimeout(3000);
      await this.frame4.locator("//button[contains(@class,'dropdown-item active')]").first().click();
      await this.frame4.locator("//input[@id='mileage']").fill("4000");
      await this.frame4.locator("//select[@id='drivetrain']").waitFor();
      await this.frame4.locator("//select[@id='drivetrain']").selectOption("AWD");
      await this.frame4.locator("//h5[text()='Good']/parent::div/parent::div/parent::div").click();
      await this.frame4.locator("//span[text()='Continue ']/parent::button").click();
      await this.frame4.locator("//span[text()=' Trade-In Payoff ']").waitFor();
      await this.frame4.locator("//input[@id='tradeInPayoff']").fill("1000");
      await this.frame4.locator("//span[text()='Continue ']/parent::button").click();
    }
    
  }
  else{
    console.log("Trade in flag is disabled so should not be present")
  }
  await this.frame4.locator("//span[text()='Me Only']/parent::button").waitFor();
  await this.frame4.locator("//span[text()='Me Only']/parent::button").click();
  await this.frame4.locator("//span[text()='No']/parent::button").waitFor();
  await this.frame4.locator("//span[text()='No']/parent::button").click();
  await this.frame4.locator("//span[text()='No']/parent::button").waitFor();
  await this.frame4.locator("//span[text()='No']/parent::button").click();
  await this.frame4.locator("//a[contains(@href,'credit-score')]").click();
}

 async validateContactMethodAsSetup(contactMethod:string){
    if(contactMethod.toLowerCase()=='email'){
        // expect(await this.page.locator("//label[text()='Email address']/parent::div/parent::div //span").textContent()).toEqual
        // ("Make sure your email is accurate - you will receive a verification code in order to reveal your payment certificate.")
        await expect(async () => {
          const content = await this.page.locator("//label[text()='Email address']/parent::div/parent::div //span").textContent();
          expect(content).toEqual("Make sure your email is accurate - you will receive a verification code in order to reveal your payment certificate.");
        }).toPass({
          timeout: 5000,
        });
      }
    else if(contactMethod.toLowerCase()=='text'){
        // expect(await this.page.locator("//label[text()='Email address']/parent::div/parent::div //span").textContent()).toEqual
        // ("Make sure your phone number is accurate - you will receive a verification code in order to reveal your payment certificate.")
        await expect(async () => {
          const content = await this.page.locator("//label[text()='Email address']/parent::div/parent::div //span").textContent();
          expect(content).toEqual("Make sure your phone number is accurate - you will receive a verification code in order to reveal your payment certificate.");
        }).toPass({
          timeout: 5000,
        });
    }
    else if(contactMethod.toLowerCase().includes('user choice')){
      const dropDown = this.page.locator("select#selectedContactMethod")
      expect(dropDown).toBeVisible({timeout:5000});
    }
 }

 async validateContactMethodAsSetupInRevealFrame(contactMethod:string){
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

 async validateContactMethodAsSetupInPreQualified(contactMethod:string){
  if(contactMethod.toLowerCase()=='email'){
      expect(await this.frame1.locator("//label[text()='Email address']/parent::div/parent::div //span").textContent()).toEqual
      ("Make sure your email is accurate - you will receive a verification code in order to reveal your payment certificate.")
  }
  else if(contactMethod.toLowerCase()=='text'){
      expect(await this.frame1.locator("//label[text()='Email address']/parent::div/parent::div //span").textContent()).toEqual
      ("Make sure your phone number is accurate - you will receive a verification code in order to reveal your payment certificate.")
  }
  else if(contactMethod.toLowerCase().includes('user choice')){
    const dropDown = this.frame1.locator("select#selectedContactMethod")
    expect(dropDown).toBeVisible();
  }
}

async validateContactMethodAsSetupInPreQualifiedInAutobio(contactMethod:string){
  if(contactMethod.toLowerCase()=='email'){
      expect(await this.framePreQualifiedInAutobio.locator("//label[text()='Email address']/parent::div/parent::div //span").textContent()).toEqual
      ("Make sure your email is accurate - you will receive a verification code in order to reveal your payment certificate.")
  }
  else if(contactMethod.toLowerCase()=='text'){
      expect(await this.framePreQualifiedInAutobio.locator("//label[text()='Email address']/parent::div/parent::div //span").textContent()).toEqual
      ("Make sure your phone number is accurate - you will receive a verification code in order to reveal your payment certificate.")
  }
  else if(contactMethod.toLowerCase().includes('user choice')){
    const dropDown = this.framePreQualifiedInAutobio.locator("select#selectedContactMethod")
    expect(dropDown).toBeVisible();
  }
}

async validateContactMethodAsSetupInPreQualifiedInTestDrive(contactMethod:string){
    await this.frameTestDrive.locator("//span[text()='Continue ']/parent::button").click({timeout:20000});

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



 async validateContactMethodAsSetupForBuyingPower(contactMethod:string){
  if(contactMethod.toLowerCase()=='email'){
    expect(await this.frame.locator("//label[text()='Email address']/parent::div/parent::div //span").textContent({timeout:5000})).toEqual
    ("Make sure your email is accurate - you will receive a verification code in order to reveal your payment certificate.")
}
else if(contactMethod.toLowerCase()=='text'){
    expect(await this.frame.locator("//label[text()='Email address']/parent::div/parent::div //span").textContent({timeout:5000})).toEqual
    ("Make sure your phone number is accurate - you will receive a verification code in order to reveal your payment certificate.")
}
  if(contactMethod.toLowerCase().includes('user choice')){
    const dropDown = this.frame.locator("select#selectedContactMethod")
    await dropDown.waitFor({ timeout: 5000 });
    expect(dropDown).toBeVisible();
  }
}

 async enterDetails(details: { FirstName: string, LastName: string, Email: string, Phone: string , Address:string,City:string,State:string,Zip:string,ContactMethod:string}){
    await this.page.locator("input#firstName").fill(details.FirstName)
    await this.page.locator("input#lastName").fill(details.LastName)
    await this.page.locator("input#email").fill(details.Email)
    await this.page.locator("input#phone").fill(details.Phone)
    if(await this.page.locator("input#address").isVisible()){
      await this.page.locator("input#address").pressSequentially(details.Address);
      await this.page.locator("input#city").fill(details.City);
      await this.page.locator("input#zip").fill(details.Zip);
      await this.page.locator("input#state").fill(details.State);
    }
    else{
      await this.page.locator("input#zipPartialAddress").fill(details.Zip)
      await this.page.locator("//span/input[@formcontrolname='cityStateLabel']").waitFor({timeout:3000})
    }
    
    
    if(details.ContactMethod.toLowerCase().includes("user choice")){
      const lowercaseInput = details.ContactMethod.toLowerCase();
      let choice = "user choice";
      let method = "";

          if (lowercaseInput.includes("email")) {
            method = "Email";
          } else if (lowercaseInput.includes("text")) {
            method = "Text";
          }
          await this.page.selectOption('select#selectedContactMethod', { label: ""+method+"" });
    }
    await this.clickOnContinueButtonInForm();
 }

 async clickOnContinueButtonInForm(){
  await this.page.locator("//span[text()='Continue ']/parent::button").click();
 }

 async enterDetailsInRevealFrame(details: { FirstName: string, LastName: string, Email: string, Phone: string , Address:string,City:string,State:string,Zip:string,ContactMethod:string}){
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

 async enterDetailsInBuyingPower(details: { FirstName: string, LastName: string, Email: string, Phone: string , Address:string,City:string,State:string,Zip:string,ContactMethod:string}){
  await this.frame.locator("input#firstName").fill(details.FirstName)
  await this.frame.locator("input#lastName").fill(details.LastName)
  await this.frame.locator("input#email").fill(details.Email)
  await this.frame.locator("input#phone").fill(details.Phone)
  await this.frame.locator("input#address").pressSequentially(details.Address);
  await this.frame.locator("input#city").fill(details.City);
  await this.frame.locator("input#zip").fill(details.Zip);
  await this.frame.locator("input#state").fill(details.State);
  if(details.ContactMethod.toLowerCase().includes("user choice")){
    const lowercaseInput = details.ContactMethod.toLowerCase();
    let choice = "user choice";
    let method = "";

        if (lowercaseInput.includes("email")) {
          method = "Email";
        } else if (lowercaseInput.includes("text")) {
          method = "Text";
        }
        const selectElement = this.frame.locator('select#selectedContactMethod');
        await selectElement.selectOption(method);
  }
  await this.frame.locator("//span[text()='Continue ']/parent::button").click();
  
}

async enterDetailsInAvailabilityWindow(details: { FirstName: string, LastName: string, Email: string, Phone: string}){
  await this.frame2.locator("input#firstName").fill(details.FirstName)
  await this.frame2.locator("input#lastName").fill(details.LastName)
  await this.frame2.locator("input#email").fill(details.Email)
  await this.frame2.locator("input#phone").fill(details.Phone)
  await this.frame2.locator("//button[text()='Submit']").click();
}

async enterDetailsInAvailabilityWindowAutobio(details: { FirstName: string, LastName: string, Email: string, Phone: string}){
  await this.nestedContactForm.locator("input#firstName").fill(details.FirstName)
  await this.nestedContactForm.locator("input#lastName").fill(details.LastName)
  await this.nestedContactForm.locator("input#email").fill(details.Email)
  await this.nestedContactForm.locator("input#phone").fill(details.Phone)
  await this.nestedContactForm.locator("//button[text()='Submit']").click();
}

async enterDetailsInEPrice(details: { FirstName: string, LastName: string, Email: string, Phone: string}){
  await this.frame3.locator("input#firstName").fill(details.FirstName)
  await this.frame3.locator("input#lastName").fill(details.LastName)
  await this.frame3.locator("input#email").fill(details.Email)
  await this.frame3.locator("input#phone").fill(details.Phone)
  await this.frame3.locator("//button[text()='Submit']").click();
}

async enterDetailsInEPriceAutobio(details: { FirstName: string, LastName: string, Email: string, Phone: string}){
  await this.nestedContactForm.locator("input#firstName").fill(details.FirstName)
  await this.nestedContactForm.locator("input#lastName").fill(details.LastName)
  await this.nestedContactForm.locator("input#email").fill(details.Email)
  await this.nestedContactForm.locator("input#phone").fill(details.Phone)
  await this.nestedContactForm.locator("//button[text()='Submit']").click();
}


async validateConfirmAvailabilitySuccess(){
  await this.frame2.locator("//a[text()='Value a Trade']").waitFor();
  const successText = await this.frame2.locator("//div[@class='container-header']/h1").innerText();
  expect(successText).toEqual("Success!");
  const infoText = await this.frame2.locator("//div[@class='container-header']/p[1]").innerText();
  expect(infoText).toEqual("Thank you, someone on our team will be in touch right away!");
}

async validateConfirmAvailabilitySuccessAutobio(){
  await this.nestedContactForm.locator("//a[text()='Value a Trade']").waitFor();
  const successText = await this.nestedContactForm.locator("//div[@class='container-header']/h1").innerText();
  expect(successText).toEqual("Success!");
  const infoText = await this.nestedContactForm.locator("//div[@class='container-header']/p[1]").innerText();
  expect(infoText).toEqual("Thank you, someone on our team will be in touch right away!");
}


async selectValueTradeInsideConfirmAvailability(){
  await this.frame2.locator("//a[text()='Value a Trade']").click();
}

async selectValueTradeInsideEPrice(){
  await this.frame3.locator("//a[text()='Value a Trade']").click();
}

async selectValueTradeInsideTestDrive(){
  await this.frame3.locator("//a[text()='Value a Trade']").click();
}



async validateEPriceSuccess(){
  await this.frame3.locator("//a[text()='Value a Trade']").waitFor();
  const successText = await this.frame3.locator("//div[@class='container-header']/h1").innerText();
  expect(successText).toEqual("Success!");
  const infoText = await this.frame3.locator("//div[@class='container-header']/p[1]").innerText();
  expect(infoText).toEqual("Thank you, someone on our team will be in touch right away with your personalized pricing!");
}

async validateEPriceSuccessAutobio(){
  await this.nestedContactForm.locator("//a[text()='Value a Trade']").waitFor();
  const successText = await this.nestedContactForm.locator("//div[@class='container-header']/h1").innerText();
  expect(successText).toEqual("Success!");
  const infoText = await this.nestedContactForm.locator("//div[@class='container-header']/p[1]").innerText();
  expect(infoText).toEqual("Thank you, someone on our team will be in touch right away with your personalized pricing!");
}


async clickOnContinueInPreQualified(){
  await this.frame1.locator("//span[text()='Continue ']/parent::button").click();
}


async enterDetailsInTestDrive(details: { FirstName: string, LastName: string, Email: string, Phone: string}){
  if(await this.frameTestDrive.locator("//input[text()='Continue ']/parent::button").isVisible({timeout:3000})){
    await this.frameTestDrive.locator("//span[text()='Continue ']/parent::button").click();
  }
  await this.frameTestDrive.locator("input#firstName").waitFor({timeout:20000});
  await this.frameTestDrive.locator("input#firstName").fill(details.FirstName)
  await this.frameTestDrive.locator("input#lastName").fill(details.LastName)
  await this.frameTestDrive.locator("input#email").fill(details.Email)
  await this.frameTestDrive.locator("input#phone").fill(details.Phone)
  const dateSelect = this.frameTestDrive.locator("select[name='date']");
await dateSelect.waitFor({ state: 'visible' });
await this.frameTestDrive.locator("select[id='date']").click()
await dateSelect.press('ArrowDown');
await dateSelect.press('Enter');  
  // await this.frameTestDrive.locator("select[name='date']").selectOption({ index: 1 });
  // await this.frameTestDrive.locator("input#phone").click();
  // await this.page.waitForTimeout(2000);
  await this.page.waitForTimeout(2000);
  await this.frameTestDrive.locator("select[name='time']").selectOption({ index: 1 });
  await this.frameTestDrive.locator("input#phone").click();
  await this.page.waitForTimeout(2000);
  await this.frameTestDrive.locator("select[name='date']").selectOption({ index: 1 });
  await this.frameTestDrive.locator("button[type='submit']").click();
  await expect(this.frameTestDrive.locator("//div[@class='container-header']/h1")).toContainText("Success");
}

async clickOnScheduleTestDriveCTA(){
  await this.page.waitForURL(/.*vdp.*/, { timeout: 10000 });
  //await this.page.waitForURL("/.*vdp.*/, { timeout: 10000 }");
  await this.page.locator("(//span[text()='Schedule a Test Drive']/parent::span/parent::div/parent::button)").last().click();
}

async clickOnScheduleTestDriveCTAInViewAutobio(){
  //await this.page.waitForURL("/.*vdp.*/, { timeout: 10000 }");
  await this.frameAutobio.locator("//a[text()='Schedule a Test Drive']").click();
}

async clickOnGetInternetPriceCTAInViewAutobio(){
  //await this.page.waitForURL("/.*vdp.*/, { timeout: 10000 }");
  await this.frameAutobio.locator("//a[contains(text(),'Price')]").click();
}

async clickOnConfirmAvailabilityCTAInViewAutobio(){
  //await this.page.waitForURL("/.*vdp.*/, { timeout: 10000 }");
  await this.frameAutobio.locator("//a[contains(text(),'Availability')]").click();
}


async enterDetailsInPreQualified(details: { FirstName: string, LastName: string, Email: string, Phone: string , Address:string,City:string,State:string,Zip:string,ContactMethod:string}){
  // if(await this.frame1.locator("//span[text()='Continue ']/parent::button").isVisible({timeout:3000})){
  //   await this.frame1.locator("//span[text()='Continue ']/parent::button").click();
  // }

  try {
    if(await this.frame1.last().locator("//span[text()='Continue ']/parent::button").isVisible({timeout:6000})){
      await this.frame1.last().locator("//span[text()='Continue ']/parent::button").click();
    }
  } catch (error) {
    console.log('Continue button not found, proceeding...');
  }

  await this.frame1.last().locator("input#firstName").waitFor();
  await this.frame1.last().locator("input#firstName").fill(details.FirstName)
  await this.frame1.last().locator("input#lastName").fill(details.LastName)
  await this.frame1.last().locator("input#email").fill(details.Email)
  await this.frame1.last().locator("input#phone").fill(details.Phone)
  await this.frame1.last().locator("input#address").pressSequentially(details.Address);
  await this.frame1.last().locator("input#city").fill(details.City);
  await this.frame1.last().locator("input#zip").fill(details.Zip);
  await this.frame1.last().locator("input#state").fill(details.State);
  if(details.ContactMethod.toLowerCase().includes("user choice")){
    const lowercaseInput = details.ContactMethod.toLowerCase();
    let choice = "user choice";
    let method = "";

        if (lowercaseInput.includes("email")) {
          method = "Email";
        } else if (lowercaseInput.includes("text")) {
          method = "Text";
        }
        const selectElement = this.frame1.last().locator('select#selectedContactMethod');
        await selectElement.selectOption(method);
  }
  await this.frame1.last().locator("//span[text()='Continue ']/parent::button").click();
  
}

async enterDetailsInPreQualifiedInsideAutobio(details: { FirstName: string, LastName: string, Email: string, Phone: string , Address:string,City:string,State:string,Zip:string,ContactMethod:string}){
  try {
    if(await this.framePreQualifiedInAutobio.locator("//span[text()='Continue ']/parent::button").isVisible({timeout:3000})){
      await this.framePreQualifiedInAutobio.locator("//span[text()='Continue ']/parent::button").click();
    }
  } catch (error) {
    console.log('Continue button not found, proceeding...');
  }
  await this.framePreQualifiedInAutobio.locator("input#firstName").waitFor();
  await this.framePreQualifiedInAutobio.locator("input#firstName").fill(details.FirstName)
  await this.framePreQualifiedInAutobio.locator("input#lastName").fill(details.LastName)
  await this.framePreQualifiedInAutobio.locator("input#email").fill(details.Email)
  await this.framePreQualifiedInAutobio.locator("input#phone").fill(details.Phone)
  await this.framePreQualifiedInAutobio.locator("input#address").pressSequentially(details.Address);
  await this.framePreQualifiedInAutobio.locator("input#city").fill(details.City);
  await this.framePreQualifiedInAutobio.locator("input#zip").fill(details.Zip);
  await this.framePreQualifiedInAutobio.locator("input#state").fill(details.State);
  if(details.ContactMethod.toLowerCase().includes("user choice")){
    const lowercaseInput = details.ContactMethod.toLowerCase();
    let choice = "user choice";
    let method = "";

        if (lowercaseInput.includes("email")) {
          method = "Email";
        } else if (lowercaseInput.includes("text")) {
          method = "Text";
        }
        const selectElement = this.framePreQualifiedInAutobio.locator('select#selectedContactMethod');
        await selectElement.selectOption(method);
  }
  await this.framePreQualifiedInAutobio.locator("//span[text()='Continue ']/parent::button").click();
  
}

async enterDetailsInPreQualifiedInsideTestDrive(details: { FirstName: string, LastName: string, Email: string, Phone: string , Address:string,City:string,State:string,Zip:string,ContactMethod:string}){
  try {
    if(await this.frameTestDrive.locator("//span[text()='Continue ']/parent::button").isVisible({timeout:3000})){
      await this.frameTestDrive.locator("//span[text()='Continue ']/parent::button").click();
    }
  } catch (error) {
    console.log('Continue button not found, proceeding...');
  }
  await this.frameTestDrive.locator("input#firstName").waitFor({timeout:6000});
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
        const selectElement = this.frameTestDrive.locator('select#selectedContactMethod');
        await selectElement.selectOption(method);
  }
  await this.frameTestDrive.locator("//span[text()='Continue ']/parent::button").click();
  
}

async clickOnBackButtonInCodeVerification(){
  await this.page.locator("input#verificationCodeConfirmation").waitFor();
  await this.page.locator("//button[text()=' Back ']").click();
}

async errorObjectNotPresentOnCreditScoreEntry(){
  const errorLocator = this.page.getByText('Error: [object Object]');
await expect(errorLocator).not.toBeVisible();
}

 async validateContactMethodCodeVerification(arg1:string,arg2:string){
  await this.page.locator("input#verificationCodeConfirmation").waitFor();
  if(arg1.toLowerCase().includes('text')){
    const actualMessage = await this.page.locator("h2").textContent();
    const trimmedMessage = actualMessage ? actualMessage.trim() : ""; 
    expect(trimmedMessage).toEqual("Verification Text Sent!");
  }
  else if(arg1.toLowerCase().includes('email')){
    const actualMessage = await this.page.locator("h2").textContent();
    const trimmedMessage = actualMessage ? actualMessage.trim() : ""; 
    expect(trimmedMessage).toEqual("Verification Email Sent!");
  }
 }

 async validateContactMethodCodeVerificationInRevealFrame(arg1:string,arg2:string){
  await this.frame4.locator("input#verificationCodeConfirmation").waitFor();
  if(arg1.toLowerCase().includes('text')){
    const actualMessage = await this.frame4.locator("h2").textContent();
    const trimmedMessage = actualMessage ? actualMessage.trim() : ""; 
    expect(trimmedMessage).toEqual("Verification Text Sent!");
  }
  else if(arg1.toLowerCase().includes('email')){
    const actualMessage = await this.frame4.locator("h2").textContent();
    const trimmedMessage = actualMessage ? actualMessage.trim() : ""; 
    expect(trimmedMessage).toEqual("Verification Email Sent!");
  }
 }

 async validateContactMethodCodeVerificationForBuyingPower(arg1:string,arg2:string){
  await this.frame.locator("input#verificationCodeConfirmation").waitFor();
  if(arg1.toLowerCase().includes('text')){
    const actualMessage = await this.frame.locator("h2").textContent();
    const trimmedMessage = actualMessage ? actualMessage.trim() : ""; 
    expect(trimmedMessage).toEqual("Verification Text Sent!");
  }
  else if(arg1.toLowerCase().includes('email')){
    const actualMessage = await this.frame.locator("h2").textContent();
    const trimmedMessage = actualMessage ? actualMessage.trim() : ""; 
    expect(trimmedMessage).toEqual("Verification Email Sent!");
  }
 }

 async validateContactMethodCodeVerificationForPreQualified(arg1:string,arg2:string){
  await this.frame1.locator("input#verificationCodeConfirmation").waitFor();
  if(arg1.toLowerCase().includes('text')){
    const actualMessage = await this.frame1.locator("h2").textContent();
    const trimmedMessage = actualMessage ? actualMessage.trim() : ""; 
    expect(trimmedMessage).toEqual("Verification Text Sent!");
  }
  else if(arg1.toLowerCase().includes('email')){
    const actualMessage = await this.frame1.locator("h2").textContent();
    const trimmedMessage = actualMessage ? actualMessage.trim() : ""; 
    expect(trimmedMessage).toEqual("Verification Email Sent!");
  }
 }

 async validateContactMethodCodeVerificationForPreQualifiedInsideAutobio(arg1:string,arg2:string){
  await this.framePreQualifiedInAutobio.locator("input#verificationCodeConfirmation").waitFor();
  if(arg1.toLowerCase().includes('text')){
    const actualMessage = await this.framePreQualifiedInAutobio.locator("h2").textContent();
    const trimmedMessage = actualMessage ? actualMessage.trim() : ""; 
    expect(trimmedMessage).toEqual("Verification Text Sent!");
  }
  else if(arg1.toLowerCase().includes('email')){
    const actualMessage = await this.framePreQualifiedInAutobio.locator("h2").textContent();
    const trimmedMessage = actualMessage ? actualMessage.trim() : ""; 
    expect(trimmedMessage).toEqual("Verification Email Sent!");
  }
 }

 async validateContactMethodCodeVerificationForPreQualifiedInsideTestDrive(arg1:string,arg2:string){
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


 async enterConfirmationCodeOnTestReveal(code:string){
  await this.page.locator("//input[@id='verificationCodeConfirmation']").fill(code);
  await this.page.locator("//span[text()='Continue ']/parent::button").click();
  await this.page.waitForTimeout(5000);
 }

 async validateCreditScoreInPaymentCertificate(arg1:string,arg2:string){
  if(arg2.toLowerCase()=='email'){
    await this.page.locator("//span[text()='View Information']").click();
    const textContent = await this.page.locator("//p[text()='Est. credit score:']/parent::div/following-sibling::div/span").textContent();
    await expect(async () => {
      expect(textContent, 
        `Filter criteria: ${arg1}\n` +
        `Test: Credit Score Checker in Payment Certificate`
      ).toContain(arg1);
    }).toPass({ timeout: 5000 });
  }
 }

 async reenterVerificationCode(code: string,certPage:Page) {
   
  if(certPage){
    await certPage.bringToFront();
    await certPage.locator("//app-verification-code //input[@id='verificationCodeConfirmation']").fill(code);
  }else {
    throw new Error('Certificate page is null');
  }
 
}

 async enterVerificationCode(code: string) {
  // await this.frame.locator("input#verificationCodeConfirmation").fill(code)
  // await this.frame.locator('button:has-text("Continue")').click();
  const frames = [this.frame, this.frame1,this.frame4,this.frame5,this.frame7,this.frame8,this.framePreQualifiedInAutobio,this.frameTestDrive,this.frameValueTrade,this.valueTradeFloaterFrame,this.valueTradeFrameInsideAutobio];
    
  for (const frameLocator of frames) {
    try {
      const inputLocator = frameLocator.locator("input[id^='verificationCode']");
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

async validatePaymentCertificateDetailsInApp(arg1:string,arg2:string){
 // await this.frame6.locator("//p[contains(@class,'fw-bold font-orange')]").waitFor({ timeout: 5000 });
 await this.frame6.locator("//h2[text()='Your Information']/parent::div/*[self::h4 or self::h5]").waitFor({timeout:5000})
        // If we reach here, the frame is available, so we proceed with checks
        // await expect(this.frame6.locator("//p[contains(@class,'fw-bold font-orange')]"))
        //   .toContainText("How is this calculated?");

        // const fullText = await this.frame6.locator("//h2[text()='Your Information']/parent::div/h5").innerText();
        // expect(fullText.toLowerCase()).toContain(arg2.toLowerCase());

        await expect(this.frame6.locator("//h4[text()=' Payment Certificate ']")).toBeVisible();
        await expect(this.frame6.locator("//h2[text()='Next Steps']")).toBeVisible();

        await this.frame6.locator("//span[text()='View Information']").click();
        const certCode = await this.frame6.locator("//p[text()='Certificate code:']/parent::div/parent::div/div/span").textContent();
        if (certCode === null) {
          throw new Error('Certificate code not found');
      }
        return certCode;

}

async validatePaymentCertificateDetails(arg1:string,arg2:string) {
  if (arg1.toLowerCase()=="email") {
    const frames = [this.frame,this.frame1, this.frame4,this.frame5,this.frame6];
    let foundInFrame = false;

    for (const frameLocator of frames) {
      try {

        console.log("Checking in frame:"+frameLocator)
        // Wait for a short time to see if the frame is available
        //await frameLocator.locator("//p[contains(@class,'fw-bold font-orange')]").waitFor({ timeout: 5000 });
        await frameLocator.locator("//h2[text()='Your Information']/parent::div/*[self::h4 or self::h5]").waitFor({timeout:5000})
        // If we reach here, the frame is available, so we proceed with checks
        //await expect(frameLocator.locator("//p[contains(@class,'fw-bold font-orange')]"))
          //.toContainText("How is this calculated?");

        const fullText = await frameLocator.locator("//h2[text()='Your Information']/parent::div/*[self::h4 or self::h5]").innerText();
        expect(fullText.toLowerCase()).toContain(arg2.toLowerCase());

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

 
//   if(arg1.toLowerCase().includes("email")){

// await this.frame.locator("//p[contains(@class,'fw-bold font-orange')]").waitFor();
//   expect(this.frame.locator("//p[contains(@class,'fw-bold font-orange')]")).toContainText("How is this calculated?");
//   const fullText = await this.frame.locator("//h2[text()='Your Information']/parent::div/h5").innerText();
//   expect(fullText.toLowerCase()).toContain(arg2.toLowerCase());
//   expect(this.frame.locator("//h4[text()=' Payment Certificate ']")).toBeVisible();
//   expect(this.frame.locator("//h2[text()='Next Steps']")).toBeVisible();
//   }


async validatePreQualificationCertificateDetails(arg1:string,arg2:string) {
  if(arg1.toLowerCase()=="email"){
  const fullText = await this.frame1.locator("//h2[text()='Your Information']/parent::div/*[self::h4 or self::h5]").innerText({timeout:10000});
  expect(fullText.toLowerCase()).toContain(arg2.toLowerCase());
  expect(this.frame1.locator("//h4[text()=' Prequalification Certificate ']")).toBeVisible();
  expect(this.frame1.locator("//h2[text()='Next Steps']")).toBeVisible();
  }
}

async validatePreQualificationCertificateDetailsInsideAutobio(arg1:string,arg2:string) {
  if(arg1.toLowerCase()=="email"){
  const fullText = await this.framePreQualifiedInAutobio.locator("//h2[text()='Your Information']/parent::div/*[self::h4 or self::h5]").innerText();
  expect(fullText.toLowerCase()).toContain(arg2.toLowerCase());
  expect(this.framePreQualifiedInAutobio.locator("//h4[text()=' Prequalification Certificate ']")).toBeVisible();
  expect(this.framePreQualifiedInAutobio.locator("//h2[text()='Next Steps']")).toBeVisible();
  }
}


async validatePreQualificationCertificateDetailsInsideTestDrive(arg1:string,arg2:string) {
  if(arg1.toLowerCase()=="email"){
  const fullText = await this.frameTestDrive.locator("//h2[text()='Your Information']/parent::div/*[self::h4 or self::h5]").innerText();
  expect(fullText.toLowerCase()).toContain(arg2.toLowerCase());
  expect(this.frameTestDrive.locator("//h4[text()=' Prequalification Certificate ']")).toBeVisible();
  expect(this.frameTestDrive.locator("//h2[text()='Next Steps']")).toBeVisible();
  }
}
}