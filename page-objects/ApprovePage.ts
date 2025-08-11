// src/pageObjects/LandingPage.ts

import { Page, Locator, expect, FrameLocator } from '@playwright/test';
import { urls } from '../utilities/config';



export class ApprovePage {
  private page: Page;
  private frame: Locator;
  

  constructor(page: Page) {
    this.page = page;
    this.frame = page.locator("//app-certificate/div[contains(@class,'row certificate')]");
  }

  async setPage(page: Page) {
   this.page = page;
 }
 async navigateToURLApprove(dealerCode:string){
    var baseURLApprove = urls.baseURLPayments;
    baseURLApprove = baseURLApprove+"approve/"+dealerCode;
    await this.page.goto(baseURLApprove);
 }

 async waitForFields(){
    await this.page.locator("input#firstName").waitFor();
 }


 async validatePaymentCertificateDetailsInApprove(arg1:string,arg2:string) {

        await expect(this.frame.locator("//div[@class='row text-center'] //h4"))
          .toContainText("Prequalification Certificate");

        const fullText = await this.frame.locator("//h2[text()='Your Information']/parent::div/*[self::h4 or self::h5]").innerText();
        expect(fullText.toLowerCase()).toContain(arg2.toLowerCase());

        await expect(this.frame.locator("//h2[text()='Next Steps']")).toBeVisible();
        await this.frame.locator("//span[text()='View Information']").click();
        const certCode = await this.frame.locator("//p[text()='Certificate code:']/parent::div/parent::div/div/span").textContent();
        if (certCode === null) {
          throw new Error('Certificate code not found');
      }
        return certCode;

}
}