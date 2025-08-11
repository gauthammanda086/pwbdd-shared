// src/pageObjects/PageObjectManager.ts

import { BrowserContext, Page } from '@playwright/test';
import { LandingPage } from './LandingPage'
import { ValueYourTradePage } from './ValueTradePage'
import { DealerShipPage } from './DealershipPage';
import { SnapLandingPage } from './SnapLandingPage';
import { PaymentsPage } from './PaymentsPage';
import { RevealPage } from './RevealPage';
import { DashboardPage } from './DashboardPage';
import { ExplorePage } from './ExplorePage';
import { ApprovePage } from './ApprovePage';
import { GmailPage } from './GmailPage';
import { ServiceOffersPage } from './ServiceOffersPO/SerivceOffersPage';

export class PageObjectManager {
  private page: Page;
  private context:BrowserContext;
  private landingPage: LandingPage | null = null;
  private valueYourTradePage: ValueYourTradePage | null = null;
  private dealerShipPage: DealerShipPage | null = null;
  private snapLandingPage: SnapLandingPage |null = null;
  private paymentsPage: PaymentsPage |null = null;
  private revealPage: RevealPage |null = null;
  private dashBoardPage:DashboardPage|null=null;
  private explorePage:ExplorePage|null=null;
  private approvePage:ApprovePage|null=null;
  private gmailPage: GmailPage|null=null;
  private serviceOffersPage: ServiceOffersPage|null=null;

  constructor(page: Page) {
    this.page = page;
  }

  getLandingPage(): LandingPage {
    if (!this.landingPage) {
      this.landingPage = new LandingPage(this.page);
    }
    return this.landingPage;
  }

  getServiceOffersPage(): ServiceOffersPage {
    if (!this.serviceOffersPage) {
      this.serviceOffersPage = new ServiceOffersPage(this.page);
    }
    return this.serviceOffersPage;
  }


  getSnapLandingPage(): SnapLandingPage {
    if (!this.snapLandingPage) {
      this.snapLandingPage = new SnapLandingPage(this.page);
    }
    return this.snapLandingPage;
  }

  getGmailPage(): GmailPage {
    if (!this.gmailPage) {
      this.gmailPage = new GmailPage(this.page);
    }
    return this.gmailPage;
  }

  getValueYourTradePage(): ValueYourTradePage {
    if (!this.valueYourTradePage) {
      this.valueYourTradePage = new ValueYourTradePage(this.page);
    }
    return this.valueYourTradePage;
  }

  getdashBoardPage(): DashboardPage {
    if (!this.dashBoardPage) {
      this.dashBoardPage = new DashboardPage(this.page);
    }
    return this.dashBoardPage;
  }

  getPaymentsPage(): PaymentsPage {
    if (!this.paymentsPage) {
      this.paymentsPage = new PaymentsPage(this.page);
    }
    return this.paymentsPage;
  }

  getDealerShipPage(): DealerShipPage {
    if (!this.dealerShipPage) {
      this.dealerShipPage = new DealerShipPage(this.page);
    }
    return this.dealerShipPage;
  }

  getRevealPage(): RevealPage {
    if (!this.revealPage) {
      this.revealPage = new RevealPage(this.page,this.context);
    }
    return this.revealPage;
  }

  
  getExplorePage(): ExplorePage {
    if (!this.explorePage) {
      this.explorePage = new ExplorePage(this.page);
    }
    return this.explorePage;
  }

  getApprovePage(): ApprovePage {
    if(!this.approvePage){
      this.approvePage = new ApprovePage(this.page);
    }
    return this.approvePage;
  }
  updatePage(page: Page) {
    this.page = page;
    this.landingPage = null; 
    this.dealerShipPage=null;
    this.dashBoardPage=null;
    this.snapLandingPage=null;
    this.explorePage=null;
    this.paymentsPage=null;
    this.valueYourTradePage=null;
    this.revealPage = null;
    this.approvePage=null;
    this.serviceOffersPage=null;
  }

}