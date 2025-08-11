import { createBdd } from 'playwright-bdd';
import { PageObjectManager } from '../page-objects/PageObjectManager'
import allure, { expect } from '@playwright/test';

const { Given, When, Then,Before } = createBdd();

let pageObjectManager: PageObjectManager;

Before(async ({ page }) => {
  if (!pageObjectManager) {
    pageObjectManager = new PageObjectManager(page);
  } else {
    pageObjectManager.updatePage(page);
  }
});

const context = {
    tradependingURL: '',
    userDetailsTrade: { firstName: '', lastName: '', email: '',phoneNo:'',Dealer:''},
    CarModel:'',
    valueTrackerProduct: true
}

Given('user is on dashboard landing page', async ({ page }) => {
    pageObjectManager = new PageObjectManager(page);
    await pageObjectManager.getdashBoardPage().navigateToURL();
    await pageObjectManager.getdashBoardPage().loginToApplication();
  });
  
  When('user clicks on users section', async ({ page }) => {
    await pageObjectManager.getdashBoardPage().clickOnUsersTab();
  });

  When('user adds the user email with email as {string}', async ({ page },email:string) => {
    await pageObjectManager.getdashBoardPage().addUserWithEmail(email);
  });

  When('user deletes the user added with {string}', async ({ page },email:string) => {
    await pageObjectManager.getdashBoardPage().deleteUserWithEmail(email);
  });

  Then('user searches for created user with email as {string} and name as {string} for {string}', async ({ page },email:string,name:string,dealer:string) => {
    await pageObjectManager.getdashBoardPage().validateUserPresent(email,name,dealer);
  });

  Then('user edits the user created with email as {string}', async ({ page },email:string) => {
    await pageObjectManager.getdashBoardPage().editExistingUser(email);
  });

  Then('user validates the user added is dealer only user with {string} added', async ({ page },dealer:string) => {
    await pageObjectManager.getdashBoardPage().validateExistingUser(dealer);
  });

  Then('user searches for created user with email as {string}', async ({ page },email:string) => {
    await pageObjectManager.getdashBoardPage().validateUserPresentViaEmail(email);
  });



  Given('user searches for {string} and filters the results', async ({ page }, dealer: string) => {
    context.tradependingURL = (await pageObjectManager.getdashBoardPage().searchForDealer(dealer))!;
  });
  
  When('user edits trade configuration and changes lead gating to {string}', async ({ page }, leadValidation: string) => {
    await pageObjectManager.getdashBoardPage().changeLeadValidation(leadValidation);
  });

  When('user clicks on config and selects {string} config', async ({ page },itemText:string) => {
    await pageObjectManager.getdashBoardPage().selectsValueFromConfig(itemText);
  });

  When('user selects {string} value from contact method selection', async ({ page },dropdownVal:string) => {
    await pageObjectManager.getdashBoardPage().selectDropDownValForContactForm(dropdownVal);
  });


  When('user sets code for verification for reports to {string}', async ({ page }, codeVerification: string) => {
    await pageObjectManager.getdashBoardPage().changeVerificationCode(codeVerification);
    await pageObjectManager.getdashBoardPage().saveLeadConfig();
  });
  
  Given('user selects dealers tab', async ({ page }) => {
    await pageObjectManager.getdashBoardPage().clickOnDealerTab();
  });

  Then('user is able to validate {string} is displayed in list of products', async ({ page },productName:string) => {
    await pageObjectManager.getdashBoardPage().validateProductsListInDealers(productName);
  });


  When('user saves trade config',async ({page})=>{
    await pageObjectManager.getdashBoardPage().saveLeadConfig();
  })
  When('user navigates to tradepending site', async ({ page }) => {
   await pageObjectManager.getdashBoardPage().navigateToTradependingSite(context.tradependingURL);
  });

  When('user clicks on leads section', async ({ page }) => {
    await pageObjectManager.getdashBoardPage().clickOnLeadsFromHeader();
   });

   Then('user navigates to customer details page', async ({ page }) => {
    await pageObjectManager.getdashBoardPage().clickOnLeadsFromHeader();
   });

   Then('user validates want vehicle details for {string} for {string}', async ({ page },vehicleString:string,email:string) => {
    await pageObjectManager.getdashBoardPage().validateWantVehicleDetails(vehicleString,email);
   });

  When('user selects {string} in value trade dropdown', async ({ page }, carmodel:string) => {
    context.CarModel = carmodel;
  });

  When('user completes value your trade flow with below user details', async function({ page }, dataTable) {

      const userDetails = dataTable.hashes()[0];
      console.log("UserDetails", userDetails);
      context.userDetailsTrade.Dealer = userDetails.Dealer;
      context.userDetailsTrade.firstName = userDetails.firstName;
      context.userDetailsTrade.lastName = userDetails.lastName;
      context.userDetailsTrade.email = userDetails.email;
      context.userDetailsTrade.phoneNo = userDetails.phoneNo;
      console.log("Processed UserDetails:", context.userDetailsTrade);

      // Create a formatted string for Allure report
  const detailsString = Object.entries(context.userDetailsTrade)
  .map(([key, value]) => `${key}: "${value}"`)
  .join(', ');
    await allure.step(`User enters details: ${detailsString}`, async () => {
    console.log('User Details:', JSON.stringify(context.userDetailsTrade, null, 2), 'application/json');
      await pageObjectManager.getLandingPage().enterCarModel(context.CarModel);
      await pageObjectManager.getLandingPage().selectFirstCar();
      await pageObjectManager.getValueYourTradePage().waitForLeadDetailsPopup();
      await pageObjectManager.getValueYourTradePage().selectDealerIfPresent(context.userDetailsTrade.Dealer);
      await pageObjectManager.getValueYourTradePage().enterDetails(userDetails);
    });
  });


  When('user completes value your trade flow with below user details in VT frame', async ({ page }, dataTable) => {
    const userDetails = dataTable.hashes()[0];
    console.log("UserDetails", userDetails);
    context.userDetailsTrade.Dealer = userDetails.Dealer;
    context.userDetailsTrade.firstName = userDetails.firstName;
    context.userDetailsTrade.lastName = userDetails.lastName;
    context.userDetailsTrade.email = userDetails.email;
    context.userDetailsTrade.phoneNo = userDetails.phoneNo;
    console.log("Processed UserDetails:", context.userDetailsTrade);

    // Create a formatted string for Allure report
const detailsString = Object.entries(context.userDetailsTrade)
.map(([key, value]) => `${key}: "${value}"`)
.join(', ');
  await allure.step(`User enters details: ${detailsString}`, async () => {
  console.log('User Details:', JSON.stringify(context.userDetailsTrade, null, 2), 'application/json');
    await pageObjectManager.getLandingPage().enterCarModelInFrame(context.CarModel);
    await pageObjectManager.getLandingPage().selectFirstCarInFrame();
    await pageObjectManager.getValueYourTradePage().waitForLeadDetailsPopupInFrame();
    await pageObjectManager.getValueYourTradePage().selectDealerIfPresentInFrame(context.userDetailsTrade.Dealer);
    await pageObjectManager.getValueYourTradePage().enterDetailsInFrame(userDetails);
  });
});

When('user completes value your trade flow with below user details in VT frame inside autobio section', async ({ page }, dataTable) => {
  const userDetails = dataTable.hashes()[0];
  console.log("UserDetails", userDetails);
  context.userDetailsTrade.Dealer = userDetails.Dealer;
  context.userDetailsTrade.firstName = userDetails.firstName;
  context.userDetailsTrade.lastName = userDetails.lastName;
  context.userDetailsTrade.email = userDetails.email;
  context.userDetailsTrade.phoneNo = userDetails.phoneNo;
  console.log("Processed UserDetails:", context.userDetailsTrade);

  // Create a formatted string for Allure report
const detailsString = Object.entries(context.userDetailsTrade)
.map(([key, value]) => `${key}: "${value}"`)
.join(', ');
await allure.step(`User enters details: ${detailsString}`, async () => {
console.log('User Details:', JSON.stringify(context.userDetailsTrade, null, 2), 'application/json');
  await pageObjectManager.getLandingPage().enterCarModelInFrameAutobio(context.CarModel);
  await pageObjectManager.getLandingPage().selectFirstCarInFrameAutobio();
  await pageObjectManager.getValueYourTradePage().waitForLeadDetailsPopupInFrameAutobio();
  await pageObjectManager.getValueYourTradePage().selectDealerIfPresentInFrameAutobio(context.userDetailsTrade.Dealer);
  await pageObjectManager.getValueYourTradePage().enterDetailsInFrameAutobio(userDetails);
});
});
  
  Then('user verifies market report display for leadgating set as {string} and code for verification set to {string}', async ({ page }, leadValidation: string,codeVerification:string) => {
    await pageObjectManager.getValueYourTradePage().checkLeadValidationEnabled(leadValidation,codeVerification);
  });

  Then('user verifies market report display for leadgating set as {string} and code for verification set to {string} in VT frame', async ({ page }, leadValidation: string,codeVerification:string) => {
    await pageObjectManager.getValueYourTradePage().checkLeadValidationEnabledInFrame(leadValidation,codeVerification);
  });

  Then('user verifies market report display for leadgating set as {string} and code for verification set to {string} in VT frame inside autobio section', async ({ page }, leadValidation: string,codeVerification:string) => {
    await pageObjectManager.getValueYourTradePage().checkLeadValidationEnabledInFrameAutobio(leadValidation,codeVerification);
  });

  
  When('user navigates to contract', async ({ page }) => {
    await pageObjectManager.getdashBoardPage().clickOnContractsTab();
    //await pageObjectManager.getdashBoardPage().clickOnContractsButton();
  });


  When('user clicks on contracts button', async ({ page }) => {
      await pageObjectManager.getdashBoardPage().clickOnContractsButton();
  });


  Then('user validates whether {string} is displayed as product under contracts or add contracts button',async ({ page },productName:string) =>{
   const returnVal =  await pageObjectManager.getdashBoardPage().validateValueTrackerInContract(productName);
   await expect(returnVal).toBeTruthy();
  })

  // Then('user validates whether {string} is displayed as product under contracts',async ({ page },productName:string) =>{
  //   context.valueTrackerProduct =  await pageObjectManager.getdashBoardPage().validateValueTrackerProduct(productName);
  //  })

  Then('user validates whether {string} is displayed as product under contracts',async ({ page },productName:string) =>{
    const returnVal =  await pageObjectManager.getdashBoardPage().validateValueTrackerProduct(productName);
    context.valueTrackerProduct = returnVal;
    //await expect(returnVal).toBeTruthy();
   })

     Then('user validates whether {string} is displayed as product under add contracts button',async ({ page },productName:string) =>{
    const returnVal =  await pageObjectManager.getdashBoardPage().validateValueTrackerInContract(productName);
    await expect(returnVal).toBeTruthy();
   })

  Then('user revokes and deletes {string} contract',async ({ page },contractName:string) =>{
    await pageObjectManager.getdashBoardPage().revokeAndDeleteAddedContract(contractName);
  })

  Given('user adds the dealer {string} to the dealership group {string} with contract as {string} and URL as {string}',async({page},dealer,dealershipgroup:string,contractName:string,url:string)=>{
    await pageObjectManager.getdashBoardPage().addDealerToGroup(dealer,dealershipgroup,contractName,url);
  })

  Given('user searches the dealership group {string}',async({page},dealershipgroup:string)=>{
    await pageObjectManager.getdashBoardPage().searchForDealerGroup(dealershipgroup);
  })

  When('user clicks on add dealership button',async({page})=>{
    await pageObjectManager.getdashBoardPage().clickOnAddDealershipButton();
  })

  When('user is able to save {string} in add dealership page with {string} and {string}',async({page},make:string,dealer:string,url:string)=>{
    await pageObjectManager.getdashBoardPage().addDealershipToDealerGroup(make,dealer,url);
  })

  When('user clicks on add dealer contract',async ({ page }) =>{
    await pageObjectManager.getdashBoardPage().clickOnAddDealerContract();
  })

  When('user enters {string} in create new dealer group field',async ({ page },dealerGroup:string) =>{
    await pageObjectManager.getdashBoardPage().enterDealerGroupName(dealerGroup);
  })

  When('user selects {string} in search dealer group field',async ({ page },dealerGroup:string) =>{
    await pageObjectManager.getdashBoardPage().selectDealerGroupName(dealerGroup);
  })

  When('user navigates to dealer home page',async({page})=>{
    await pageObjectManager.getdashBoardPage().navigateToDealerPage();
  })

  When('user clicks on add contract button',async({page})=>{
    await pageObjectManager.getdashBoardPage().clickOnContractsButton();
  })

  When('user selects {string} contract and completes the flow',async({page},contractName:string)=>{
    await pageObjectManager.getdashBoardPage().selectProductsFromContract(contractName);
  })

  When('user clicks on contract button',async({page})=>{
    await pageObjectManager.getdashBoardPage().clickOnContractsButton();
  })

When('user is able to validate {string} and {string} and {string} in makes dropdown',async({page},make1:string,make2:string,make3:string)=>{
      await pageObjectManager.getdashBoardPage().validateMakeInMakesDropdown(make1,make2,make3);
})

When('user is able to validate {string} in makes dropdown',async({page},make1:string)=>{
  await pageObjectManager.getdashBoardPage().validateMakeInMakesDropdown(make1);
})


When('user navigates to dealership map under analytics tab',async({page})=>{
  await pageObjectManager.getdashBoardPage().clickOnAnalyticsTab();
  await pageObjectManager.getdashBoardPage().clickOnDealershipMap();
})

  Then('user is able to delete the dealer added',async({page})=>{
    await pageObjectManager.getdashBoardPage().deleteDealerFromContract();
  })

  Given('user clicks on Dealers tab',async({page})=>{
    await pageObjectManager.getdashBoardPage().clickOnDealerTab();
  })

  
  Given('user clicks on contracts tab submenu',async({page})=>{
    await pageObjectManager.getdashBoardPage().clickOnContractsTabSubMenu();
  })

  When('user clears all the filters in contracts page',async({page})=>{
    await pageObjectManager.getdashBoardPage().clickOnClearFiltersInContracts();
  })

  When('user selects {string} option',async({page},option:string)=>{
    await pageObjectManager.getdashBoardPage().clickOnSubMenuUnderContracts(option);
  })


  Then('user validates in products filter {string} is present',async({page},filter1:string)=>{
    await pageObjectManager.getdashBoardPage().validateFilterPresentInProductsDropdown([filter1]);
  })

  Then('user validates in dealership badges filters {string} is present',async({page},filter1:string)=>{
    await pageObjectManager.getdashBoardPage().validateFilterPresentInDealershipBadges([filter1]);
  })

  Then('user validates in products tab from list of dealers {string} and {string} and {string} are present',async({page},filter1:string,filter2:string,filter3:string)=>{
    await pageObjectManager.getdashBoardPage().validateFilterPresentInProductsListOfDealers([filter1,filter2,filter3]);
  })

  Then('user validates in products tab for a dealer {string} that {string} is present in all contracts page',async({page},dealer:string,filter:string)=>{
    await pageObjectManager.getdashBoardPage().validateProductInAllContractsDealers(dealer,filter);
  })

  Then('user navigates to dealers tab',async({page})=>{
    await pageObjectManager.getdashBoardPage().clickOnDealerTab();
  })
  
  Then('user is able to delete the contract of {string}',async({page},contractName:string)=>{
    await pageObjectManager.getdashBoardPage().deleteContract(contractName);
  })


  Then('user is able to validate value tracker in {string} status for {string}',async({page},status:string,contract:string)=>{
    await pageObjectManager.getdashBoardPage().validateContractStatus(status,contract);
  });

  Then('user deletes {string} contract',async({page},contract:string)=>{
    await pageObjectManager.getdashBoardPage().deleteContract(contract);
  });

  Then('user deletes {string} contract if found',async({page},contract:string)=>{
    if(context.valueTrackerProduct){
      await pageObjectManager.getdashBoardPage().deleteContract(contract);
    }
    
  });



  Then('user is able to validate for {string} whether add value watch button is there in plugins',async({page},status:string)=>{
    await pageObjectManager.getdashBoardPage().validateValueWatchInPlugins(status);
  });


  Then('user is able to validate in config if {string} product is present for {string}',async({page},productName:string,status:string)=>{
    await pageObjectManager.getdashBoardPage().validateContractInConfig(productName,status);
  });

  Then('user is able to approve the {string} contract',async({page},productName:string)=>{
    await pageObjectManager.getdashBoardPage().approveContract(productName);
  });

  Then('user is able to add service offers {string} to config of {string}',async({page},URL:string,config:string)=>{
    await pageObjectManager.getdashBoardPage().addServiceOffersURLToContract(URL,config);
  });

  Then('user is not able to see {string} in contract section',async({page},contractName:string)=>{
    await pageObjectManager.getdashBoardPage().validateProductExistsInContract(contractName);
  });

  Given('user navigates to plugin tab and validates {string} configuration and add value tracker location as {string}',async({page},contractName:string,valueTrackerLocName:string)=>{
    await pageObjectManager.getdashBoardPage().addValueTrackerLocation(contractName,valueTrackerLocName);
  });

  Given('user navigates to plugin tab',async({page})=>{
    await pageObjectManager.getdashBoardPage().clickOnPluginsTab();
  });

  Then('user is able to validate value tracker button is displayed in plugin',async({page})=>{
    await pageObjectManager.getdashBoardPage().validateAddValueTrackerButton();
  });

  When('user modifies the location {string} added with value tracker banner template with temp name as {string}',async({page},valueTrackerLocName:string,testMesg:string)=>{
    await pageObjectManager.getdashBoardPage().editValueTrackerLocationTemplate(valueTrackerLocName,testMesg);
  });

  When('user modifies the location {string} added with existing value tracker banner template with temp name as {string}',async({page},valueTrackerLocName:string,testMesg:string)=>{
    await pageObjectManager.getdashBoardPage().editLocationValueTrackerOption(valueTrackerLocName);
    await pageObjectManager.getdashBoardPage().editBannerInValueTrackerLocation(valueTrackerLocName,testMesg);
  });

  Then('user validates value tracker is visible in the section defined',async({page})=>{
    await pageObjectManager.getdashBoardPage().validateValueTrackerInVehicleDetails();
  });

  Then('user selects the add value tracker button in plugins',async({page})=>{
    await pageObjectManager.getdashBoardPage().clickOnValueTrackerInPlugin();
  });

  Then('user deletes the added value tracker configuration in plugins',async({page})=>{
    await pageObjectManager.getdashBoardPage().deleteValueTrackerConfigurationInPlugin();
  });





