// src/step-definitions/valueYourTrade.steps.ts

import { createBdd } from 'playwright-bdd';
import { PageObjectManager } from '../page-objects/PageObjectManager'
import { sharedContext } from '../utilities/sharedContext';
import allure from '@playwright/test';

const { Given, When, Then,Before} = createBdd();

let pageObjectManager: PageObjectManager;
const context = {
    userDetails: { firstName: '', lastName: '', email: '', phoneNo: '' },
    selectDealership: '',
    Advertising:'',
    Overhead:'',
    Profit:''
};

// Before hook
Before(async ({ page }) => {
  if (!pageObjectManager) {
    pageObjectManager = new PageObjectManager(page);
  } else {
    pageObjectManager.updatePage(page);
  }
});


Given('user saves the dealer trade configuration for {string}',async({page},dealer:string)=>{
  await pageObjectManager.getdashBoardPage().navigateToURL();
  await pageObjectManager.getdashBoardPage().loginToApplication();
  await pageObjectManager.getdashBoardPage().searchForDealer(dealer);
  context.Advertising = await pageObjectManager.getdashBoardPage().getAdvertisingCost();
  context.Overhead= await pageObjectManager.getdashBoardPage().getOverHeadCost();
  context.Profit= await pageObjectManager.getdashBoardPage().getProfit()
})

Given('I am on Tradepending website landing page for {string}', async ({ page },env:string) => {
  await pageObjectManager.getLandingPage().navigate(env);
});

Given('I am on Tradepending website landing page for support', async ({ page }) => {
  await pageObjectManager.getLandingPage().navigateSupport();
});

Given('I am on Tradepending website landing page for prod', async ({ page }) => {
  await pageObjectManager.getLandingPage().navigateProd();
});



When('user selects schedule test drive option', async ({ page }) => {
  await pageObjectManager.getValueYourTradePage().navigateToScheduleTestDrivePayments();
});

When('user enters {string} on value your trade search box', async ({ page }, carNameModel: string) => {
  await pageObjectManager.getLandingPage().enterCarModel(carNameModel);
});

When('user selects first car from list of cars displayed', async ({ page }) => {
  await pageObjectManager.getLandingPage().selectFirstCar();
});

Then('user is show with pop up to enter lead details', async ({ page }) => {
  await pageObjectManager.getValueYourTradePage().waitForLeadDetailsPopup();
});

When('user selects dealership as {string}', async ({ page }, dealership: string) => {
  await pageObjectManager.getValueYourTradePage().selectDealership(dealership);
  context.selectDealership = dealership;
});

When('user enters the details', async ({ page }, dataTable) => {
  const userDetails = dataTable.hashes()[0];
  console.log("UserDetails", userDetails);
  if(!userDetails|| !userDetails.phoneNo){
    throw new Error("User details are missing or incomplete")
  }
  context.userDetails.firstName = userDetails.firstName;
  context.userDetails.lastName = userDetails.lastName;
  context.userDetails.email = userDetails.email;
  context.userDetails.phoneNo = userDetails.phoneNo;
  // await pageObjectManager.getValueYourTradePage().enterDetails(userDetails);
  const detailsString = Object.entries(context.userDetails)
  .map(([key, value]) => `${key}: "${value}"`)
  .join(', ');
    await allure.step(`User enters details: ${detailsString}`, async () => {
    console.log('User Details:', JSON.stringify(context.userDetails, null, 2), 'application/json');
      await pageObjectManager.getValueYourTradePage().enterDetails(userDetails);
     
    });
});

When('user enters the details in value tracker form', async ({ page }, dataTable) => {
  const userDetails = dataTable.hashes()[0];
  console.log("UserDetails", userDetails);
  if(!userDetails|| !userDetails.Phone){
    throw new Error("User details are missing or incomplete")
  }
 
  const detailsString = Object.entries(userDetails)
  .map(([key, value]) => `${key}: "${value}"`)
  .join(', ');
    await allure.step(`User enters details: ${detailsString}`, async () => {
    console.log('User Details:', JSON.stringify(userDetails, null, 2), 'application/json');
      await pageObjectManager.getValueYourTradePage().enterDetailsInValueTracker(userDetails);
    });
});

When('clicks on get your report button to check the market report generated', async ({ page }) => {
  await pageObjectManager.getValueYourTradePage().clickGetMarketReport();
  await pageObjectManager.getValueYourTradePage().enterValueYourTradeInterimDetails();
});

When('user navigates to inventory page for new cars', async ({ page }) => {
  await pageObjectManager.getValueYourTradePage().navigateToNewInventoryPage();
});

When('user navigates to pre owned inventory page for used cars', async ({ page }) => {
  await pageObjectManager.getValueYourTradePage().navigateToUsedPreOwnedInventoryPage();
});

When('user navigates to inventory page for used cars', async ({ page }) => {
  await pageObjectManager.getValueYourTradePage().navigateToUsedInventoryPage();
});

When('user navigates to value watch from services', async ({ page }) => {
  await pageObjectManager.getValueYourTradePage().navigateToValueWatchFromServices();
});

When('user selects value your trade from new dropdown', async ({ page }) => {
  await pageObjectManager.getValueYourTradePage().clickOnNewDropDown();
  await pageObjectManager.getValueYourTradePage().navigateToValueTrade();
});

When('I navigate to value your trade section', async ({ page }) => {
  await pageObjectManager.getValueYourTradePage().navigateToValueTrade();
});

When('user selects Value Trade floating button', async ({ page }) => {
  await pageObjectManager.getValueYourTradePage().clickOnValueTradeFloater();
});

When('user clicks on value trade CTA button', async ({ page }) => {
  await pageObjectManager.getValueYourTradePage().clickOnValueTradeCTAButton();
});

When('user clicks on value trade CTA button inside autobio', async ({ page }) => {
  await pageObjectManager.getValueYourTradePage().clickOnValueTradeCTAButtonInsideAutobio();
});


When('user selects value your trade from used dropdown', async ({ page }) => {
  await pageObjectManager.getValueYourTradePage().clickOnUsedDropDown();
  await pageObjectManager.getValueYourTradePage().navigateToValueTrade();
});

When('user clicks on continue button in car selection screen', async ({ page }) => {
  await pageObjectManager.getValueYourTradePage().navigateToNewInventoryPage();
});

When('I click on new dropdown', async ({ page }) => {
  await pageObjectManager.getValueYourTradePage().clickOnNewDropDown();
  })

  When('user navigates to prequalified banner', async ({ page }) => {
    await pageObjectManager.getValueYourTradePage().clickOnGetPreQualifiedBanner();
    })

    When('user navigates to prequalified banner in SRP', async ({ page }) => {
      await pageObjectManager.getValueYourTradePage().clickOnGetPreQualifiedBannerInSRP();
      })

      When('user clicks on prequalify CTA button', async ({ page }) => {
        await pageObjectManager.getValueYourTradePage().clickOnGetPreQualifiedBannerCTA();
        await pageObjectManager.getRevealPage().clickOnContinueInPreQualified();
        })
  

  When('I click on used dropdown', async ({ page }) => {
    await pageObjectManager.getValueYourTradePage().clickOnUsedDropDown();
    })

    When('I click on finance dropdown', async ({ page }) => {
      await pageObjectManager.getValueYourTradePage().clickOnFinanceDropDown();
      })
  

When('I navigate to what is my buying power selection', async ({ page }) => {
  await pageObjectManager.getValueYourTradePage().navigateToWhatsByBuyingPower();
  })

  When('I enter desired payment on home screen for buying power', async ({ page }) => {
    await pageObjectManager.getValueYourTradePage().navigateToWhatsByBuyingPowerFromHome();
    })
  

  When('user selects get prequalified option', async ({ page }) => {
    await pageObjectManager.getValueYourTradePage().navigateToGetPreQualified();
    })

    When('user selects confirm availability', async ({ page }) => {
      await pageObjectManager.getValueYourTradePage().navigateToConfirmAvailability();
      })

      
    When('user selects eprice', async ({ page }) => {
      await pageObjectManager.getValueYourTradePage().navigateToEPrice();
      })

    When('user selects calculate payments option', async ({ page }) => {
        await pageObjectManager.getValueYourTradePage().navigateToCalculatePayments();
    })

    When('user selects calculate payments option for prod', async ({ page }) => {
      await pageObjectManager.getValueYourTradePage().navigateToCalculatePaymentsProd();
  })

When('user selects {string} and navigates to vehicle details page', async ({ page },carModel:string) => {
  //await pageObjectManager.getValueYourTradePage().navigateToNewInventoryPage();
  await pageObjectManager.getValueYourTradePage().selectVehicleFromInventory(carModel);
});

When('user selects {string} and clicks on schedule test drive form button', async ({ page },carModel:string) => {
  //await pageObjectManager.getValueYourTradePage().navigateToNewInventoryPage();
  await pageObjectManager.getValueYourTradePage().clickOnScheduleTestDriveFromSRP(carModel);
});

When('user selects {string} and clicks on schedule test drive form button trade', async ({ page },carModel:string) => {
  //await pageObjectManager.getValueYourTradePage().navigateToNewInventoryPage();
  await pageObjectManager.getValueYourTradePage().clickOnScheduleTestDriveTradeFromSRP(carModel);
});

When('user selects {string} and clicks on prequalify CTA button', async ({ page },carModel:string) => {
  //await pageObjectManager.getValueYourTradePage().navigateToNewInventoryPage();
  await pageObjectManager.getValueYourTradePage().selectPreQualifyCTAFromSRP(carModel);
});

When('user selects {string} and clicks on value trade CTA button', async ({ page },carModel:string) => {
  //await pageObjectManager.getValueYourTradePage().navigateToNewInventoryPage();
  await pageObjectManager.getValueYourTradePage().clickOnValueTradeCTAFromSRP(carModel);
});

When('user selects {string} and clicks on confirm availability CTA button', async ({ page },carModel:string) => {
  //await pageObjectManager.getValueYourTradePage().navigateToNewInventoryPage();
  await pageObjectManager.getValueYourTradePage().clickOnConfirmAvailabilityCTAFromSRP(carModel);
});

When('user selects {string} and clicks on get eprice CTA button', async ({ page },carModel:string) => {
  //await pageObjectManager.getValueYourTradePage().navigateToNewInventoryPage();
  await pageObjectManager.getValueYourTradePage().clickOnGetEPriceCTAFromSRP(carModel);
});



When('user selects {string} and navigates to calculate your payments option', async ({ page },carModel:string) => {
  await pageObjectManager.getValueYourTradePage().navigateToCalculatePaymentsFromSRP(carModel);
});

When('user selects {string} and clicks on view detailed records', async ({ page },carModel:string) => {
  await pageObjectManager.getValueYourTradePage().navigateToDetailedRecordsFromSRP(carModel);
});

When('user clicks on view detailed records', async ({ page },carModel:string) => {
  await pageObjectManager.getValueYourTradePage().viewDetailedRecords();
});

Then('user is able to validate success message on form submission', async ({ page })=>{
  await pageObjectManager.getRevealPage().validateConfirmAvailabilitySuccess();
});

Then('user is able to validate success message on form submission in autobio section', async ({ page })=>{
  await pageObjectManager.getRevealPage().validateConfirmAvailabilitySuccessAutobio();
});

Then('user selects value trade button inside confirm availability window', async ({ page })=>{
  await pageObjectManager.getRevealPage().selectValueTradeInsideConfirmAvailability();
});

Then('user selects value trade button inside eprice window', async ({ page })=>{
  await pageObjectManager.getRevealPage().selectValueTradeInsideEPrice();
});

Then('user selects value trade button inside schedule test drive window', async ({ page })=>{
  await pageObjectManager.getRevealPage().selectValueTradeInsideTestDrive();
});


Then('user is able to validate success message on form submission in eprice window', async ({ page })=>{
  await pageObjectManager.getRevealPage().validateEPriceSuccess();
});

Then('user is able to validate success message on form submission in eprice window in autobio section', async ({ page })=>{
  await pageObjectManager.getRevealPage().validateEPriceSuccessAutobio();
});

When('user is able to validate all the sections in vehicle details page', async ({ page }) => {
  await pageObjectManager.getValueYourTradePage().validateVehicleDetailsPageSection();
});


Then('checks all the fields in the report are displayed for {string}', async ({ page },leadValidation:string) => {
  if(leadValidation.toLowerCase().includes("none") || leadValidation.toLowerCase()==="email" ){
    await pageObjectManager.getValueYourTradePage().checkReportFields();
    await pageObjectManager.getValueYourTradePage().checkReportFieldContents(context.Advertising,context.Overhead,context.Profit)
  }

});

Then('checks all the fields in the report are displayed for {string} in VT frame', async ({ page },leadValidation:string) => {
  if(leadValidation.toLowerCase().includes("none") || leadValidation.toLowerCase()==="email" ){
    await pageObjectManager.getValueYourTradePage().checkReportFieldsFrame();
    await pageObjectManager.getValueYourTradePage().checkReportFieldContentsFrame(context.Advertising,context.Overhead,context.Profit)
  }

});

Then('checks all the fields in the report are displayed for {string} in VT frame inside autobio section', async ({ page },leadValidation:string) => {
  if(leadValidation.toLowerCase().includes("none") || leadValidation.toLowerCase()==="email" ){
    await pageObjectManager.getValueYourTradePage().checkReportFieldsFrameAutobio();
    await pageObjectManager.getValueYourTradePage().checkReportFieldContentsFrameAutobio(context.Advertising,context.Overhead,context.Profit)
  }

});

Then('user validates the lead details in backend', async ({ page }) => {
    await pageObjectManager.getDealerShipPage().NavigateToURL();
    //await pageObjectManager.getDealerShipPage().loginToApplication();
    await pageObjectManager.getDealerShipPage().selectDealer(context.selectDealership);
    await pageObjectManager.getDealerShipPage().validateLeadDetailsWithPhone(context.userDetails.phoneNo,context.userDetails.firstName)
    await pageObjectManager.getDealerShipPage().deleteCustomerDetails();
  });

  Then('user is able to validate form display for {string} value set in value trade form', async ({ page },configValue:string) => {
    await pageObjectManager.getValueYourTradePage().validateConfigValueInValueTradeForm(configValue)
  });

  Then('user validates the lead details in dealership portal', async ({ page }) => {
    await pageObjectManager.getDealerShipPage().NavigateToURL();
    //await pageObjectManager.getDealerShipPage().loginToApplication();
    await pageObjectManager.getDealerShipPage().selectDealer(context.selectDealership);
    await pageObjectManager.getDealerShipPage().clearFilters();
    await pageObjectManager.getDealerShipPage().navigateToInventory();
    await pageObjectManager.getDealerShipPage().navigateToCustomersPage();
    await pageObjectManager.getDealerShipPage().validateLeadDetailsWithPhone(context.userDetails.phoneNo,context.userDetails.firstName)
    await pageObjectManager.getDealerShipPage().validateLeadDetailsWithEmail(context.userDetails.email,context.userDetails.phoneNo,context.userDetails.firstName)
    await pageObjectManager.getDealerShipPage().deleteCustomerDetails();
  });

  Given('user is on dealership landing page and selects the {string}',async({page},dealer:string)=>{
    await pageObjectManager.getDealerShipPage().NavigateToURL();
    //await pageObjectManager.getDealerShipPage().loginToApplication();
    await pageObjectManager.getDealerShipPage().selectDealershipFromList(dealer);
  })

  When('user enters {string} on value tracker search box',async({page},vehicleName:string)=>{
    await pageObjectManager.getValueYourTradePage().searchForVehicleInValueTracker(vehicleName);
  })