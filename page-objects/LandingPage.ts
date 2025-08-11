// src/pageObjects/LandingPage.ts

import { Page, Locator, FrameLocator } from '@playwright/test';



export class LandingPage {
  private page: Page;
  private carSearchInput: Locator;
  private firstCarSuggestion: Locator;
  private valueTradeFloaterFrame: FrameLocator;
  private carSearchInputFrame: Locator;
  private carSearchInputFrameAutobio:Locator;
  private frameAutobio:FrameLocator;
  private firstCarSuggestionFrame: Locator;
  private valueTradeFrameInsideAutobio:FrameLocator;
  private firstCarSuggestionFrameAutobio:Locator;

  constructor(page: Page) {
    this.page = page;
    this.frameAutobio = page.frameLocator("//iframe[contains(@src,'apps/autobio')]");
    this.valueTradeFrameInsideAutobio = this.frameAutobio.frameLocator("//iframe[contains(@src,'snap')]")
    this.carSearchInput = page.locator("input#tradepending-vehicle-typeahead");
    this.valueTradeFloaterFrame = page.frameLocator("//iframe[contains(@src,'snap')] | //iframe[contains(@src,'contact')]")
    this.carSearchInputFrame = this.valueTradeFloaterFrame.locator("input#tradepending-vehicle-typeahead")
    this.carSearchInputFrameAutobio = this.valueTradeFrameInsideAutobio.locator("input#tradepending-vehicle-typeahead")
    this.firstCarSuggestion = page.locator("div.tp-tt-suggestion").last();
    this.firstCarSuggestionFrame = this.valueTradeFloaterFrame.locator("div.tp-tt-suggestion,div.tt-suggestion").last();
    this.firstCarSuggestionFrameAutobio = this.valueTradeFrameInsideAutobio.locator("div.tp-tt-suggestion,div.tt-suggestion").last();
  }
  async setPage(page: Page) {
    this.page = page;
  }

  async navigate(environment:string) {
   // await this.page.goto('/');
    if(environment.toLowerCase()=='support'){
      await this.page.goto('https://tps.inventory.test.tradepending.com/');
    }
    else if(environment.toLowerCase().startsWith('prod')){
      await this.page.goto('https://inventory.qa-automation.tradependingapp.com/');
    }
    else if(environment.toLowerCase().startsWith('reg')){
      await this.page.goto('https://inventory.regression-test-n2j6ue.tradependingapp.com/');
    }
    else if(environment.toLowerCase().startsWith('newdealer')){
      await this.page.goto('https://www.3rdpartytest.nabthat.com/');
    }
  }

  async navigateSupport() {
    await this.page.goto('https://tps.inventory.test.tradepending.com/');
  }
  async navigateProd(){
    await this.page.goto('https://inventory.qa-automation.tradependingapp.com/');
  }

  private async getWorkingLocator(selector: string): Promise<Locator> {
    // First try the main page
    const mainPageLocator = this.page.locator(selector);
    if (await mainPageLocator.count() > 0) {
      return mainPageLocator;
    }
    
    // If not found, try in the first frame
    const firstFrameLocator = this.valueTradeFloaterFrame.locator(selector);
    if (await firstFrameLocator.count() > 0) {
      return firstFrameLocator;
    }
    
    // If not found in first frame, try in the second frame
    // const secondFrameLocator = this.frame.locator(selector);
    // if (await secondFrameLocator.count() > 0) {
    //   return secondFrameLocator;
    // }
    
    // If not found anywhere, return the main page locator (which will lead to appropriate failure)
    return mainPageLocator;
  }

  private getElement(selector: string): Locator {
    // Try both locations and use whichever one exists
    return this.page.locator(selector).or(this.valueTradeFloaterFrame.locator(selector));
  }


  async enterCarModel(carNameModel: string) {
    await this.carSearchInput.pressSequentially(carNameModel);
  }

  async selectFirstCar() {
    await this.firstCarSuggestion.last().click();
}

  async enterCarModelInFrame(carNameModel: string) {
    await this.carSearchInputFrame.pressSequentially(carNameModel);
  }

  async enterCarModelInFrameAutobio(carNameModel: string) {
    await this.carSearchInputFrameAutobio.pressSequentially(carNameModel);
  }

  async selectFirstCarInFrame() {
    await this.firstCarSuggestionFrame.click();
  }

  async selectFirstCarInFrameAutobio() {
    await this.firstCarSuggestionFrameAutobio.click();
  }
}