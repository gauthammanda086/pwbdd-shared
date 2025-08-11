import { createBdd } from 'playwright-bdd';
import { PageObjectManager } from '../page-objects/PageObjectManager'
import allure from '@playwright/test';

const { Given, When, Then,Before } = createBdd();

let pageObjectManager: PageObjectManager;
const context = {
  userDetailsSnap: { firstName: '', lastName: '', email: ''},
  customerDetailsSnap:{customerName:'',email:'',telephone:''},
  selectDealership: '',
  editedCustomerName:'',
  dayPartOnCalender:''
};

// Before hook
Before(async ({ page }) => {
  if (!pageObjectManager) {
    pageObjectManager = new PageObjectManager(page);
  } else {
    pageObjectManager.updatePage(page);
  }
});

Given('user logs into new console application', async ({ page }) => {
    pageObjectManager = new PageObjectManager(page);
    await pageObjectManager.getDealerShipPage().navigateToLandingPage();
    await pageObjectManager.getDealerShipPage().loginToApplication();
  });

  Given('user logs into snapcell landing page', async ({ page }) => {
    pageObjectManager = new PageObjectManager(page);
    await pageObjectManager.getSnapLandingPage().navigateToLandingPage();
    await pageObjectManager.getSnapLandingPage().loginToSnapApplication();
  });

  When('user navigates to snapcell application and selects user section', async ({page},dealer:string) =>{
    await pageObjectManager.getSnapLandingPage().navigateToLandingPage();
    await pageObjectManager.getSnapLandingPage().selectUsersSection();
  });

  Then('user is able to validate the customer details with {string} and {string} and {string}', async ({ page },name:string,email:string,locationName:string) => {
    pageObjectManager = new PageObjectManager(page);
    await pageObjectManager.getSnapLandingPage().navigateToTeamDetailsPage();
    await pageObjectManager.getSnapLandingPage().validateCustomerDetailsAdded(name,email,locationName);
  });

  Then('user is able to validate the deleted customer details with {string} and {string} and {string}', async ({ page },name:string,email:string,locationName:string) => {
    pageObjectManager = new PageObjectManager(page);
    await pageObjectManager.getSnapLandingPage().navigateToTeamDetailsPage();
    await pageObjectManager.getSnapLandingPage().validateCustomerDetailsDeleted(name,email,locationName);
  });


  Then('user is able to validate the new dealer in customer details with {string} and {string} and {string} and {string} as {string}', async ({ page },name:string,email:string,locationName:string,newDealer:string,dealerSelected:string) => {
    pageObjectManager = new PageObjectManager(page);
    await pageObjectManager.getSnapLandingPage().navigateToTeamDetailsPage();
    await pageObjectManager.getSnapLandingPage().validateNewDealerCustomerDetailsAdded(name,email,locationName,newDealer,dealerSelected);
  });


  When('searches the dealer as {string} and filters the results', async ({ page }, dealer: string) => {
    context.selectDealership = dealer;
    await pageObjectManager.getSnapLandingPage().selectAndFilterDealer(dealer);
  });


  When('marks Enable OpenID Connect checkbox as {string}', async ({ page }, oidcFlag: string) => {
    await pageObjectManager.getSnapLandingPage().checkForOIDCFlag(oidcFlag);
  });

  When('user adds customer details as', async function ({ page }, dataTable){
      const customerDetails = dataTable.hashes()[0];
      context.customerDetailsSnap.customerName = customerDetails.customerName;
      context.customerDetailsSnap.email = customerDetails.email;
      context.customerDetailsSnap.telephone = customerDetails.telephone;

      const detailsString = Object.entries(context.customerDetailsSnap)
  .map(([key, value]) => `${key}: "${value}"`)
  .join(', ');
    await allure.step(`User added customer details: ${detailsString}`, async () => {
      await pageObjectManager.getSnapLandingPage().addCustomerDetails(customerDetails);
  });
});

When('user adds new customer details as', async function ({ page }, dataTable){
  const customerDetails = dataTable.hashes()[0];
  context.customerDetailsSnap.customerName = customerDetails.customerName;
  context.customerDetailsSnap.email = customerDetails.email;
  context.customerDetailsSnap.telephone = customerDetails.telephone;

  const detailsString = Object.entries(context.customerDetailsSnap)
.map(([key, value]) => `${key}: "${value}"`)
.join(', ');
await allure.step(`User added customer details: ${detailsString}`, async () => {
  await pageObjectManager.getSnapLandingPage().addNewCustomerDetails(customerDetails);
});
});

Then('user validates the user with {string} and {string}', async ({page},email:string,customerName:string) =>{
  await pageObjectManager.getSnapLandingPage().validateNewCustomerDetails(email,customerName);
});

Then('user is unable to send message for the customer', async ({page}) =>{
  await pageObjectManager.getSnapLandingPage().validateNoMessageSentToCustomer();
});

  
  When('user navigates to snapcell and edits the customer name as {string} for Enable OpenID Connect set as {string} and for customer with phone as {string}', async ({page},editedName, oidc, telephone) =>{
    context.editedCustomerName = editedName;
    await pageObjectManager.getSnapLandingPage().navigateToLandingPage();
    await pageObjectManager.getSnapLandingPage().selectAndFilterDealer(context.selectDealership);
    await pageObjectManager.getSnapLandingPage().navigateToCustomerDetails();
    await pageObjectManager.getSnapLandingPage().searchForCustomer(telephone);
    await pageObjectManager.getSnapLandingPage().editCustomerDetails(editedName,oidc);
  });

  When('user navigates to customer details page in snapcell', async ({page}) =>{
    await pageObjectManager.getSnapLandingPage().navigateToCustomerDetailsPage();
  });

  When('user navigates to customers page in snapcell portal', async ({page}) =>{
    await pageObjectManager.getSnapLandingPage().navigateToCustomersPage();
  });

  When('user navigates to customers page in dealer portal', async ({page}) =>{
    await pageObjectManager.getDealerShipPage().navigateToCustomersPage();
  });

  When('user navigates to inventory section', async ({page}) =>{
    await pageObjectManager.getSnapLandingPage().navigateToInventorySection();
  });

  When('user searches for vehicle using {string}', async ({page},VIN:string) =>{
    await pageObjectManager.getSnapLandingPage().searchForVehicleInInventory(VIN);
  });

  When('user selects send autobio option', async ({page}) =>{
    await pageObjectManager.getSnapLandingPage().sendAutobioFromInventoryButton();
  });

  Then('user sends autobio to the customer with {string}',async ({page},phoneNo:string) =>{
    await pageObjectManager.getSnapLandingPage().sendAutobioToExistingCustomer(phoneNo);
  });

  When('user maximum upload size to {string} mb',async ({page},maxUploadSize:string) =>{
    await pageObjectManager.getSnapLandingPage().updateMaxUploadSizeLimit(maxUploadSize);
  });

  Then('user clicks on upload video button',async ({page}) =>{
    await pageObjectManager.getSnapLandingPage().clickOnUploadVideoButton();
  });

  Then('user enters all the details in upload video form',async ({page}) =>{
    await pageObjectManager.getSnapLandingPage().enterDetailsInVideoUploadForm();
    await pageObjectManager.getSnapLandingPage().validateVideoTooLargeMessage();
  });


  Then('user searches for customer using {string}', async ({page},phoneNo:string) =>{
    await pageObjectManager.getSnapLandingPage().searchForCustomer(phoneNo);
  });

  When('user attaches vehicle with {string} and sends report to customer', async ({page},VIN) =>{
    await pageObjectManager.getSnapLandingPage().attachVehicleFromVehicleDetailPage(VIN);
  });

  Then('user navigates to customer detail page and checks autobio send activity is displayed',async ({page}) =>{
    await pageObjectManager.getSnapLandingPage().navigateToCustomerDetailsPage();
    await pageObjectManager.getSnapLandingPage().validateActivityTabDetails();
  });

 

  Then('user navigates to new console to check the user migrated or not based on Enable OpenID Connect set as {string}', async ({ page }, oidcFlag: string) => {
    await pageObjectManager.getDealerShipPage().NavigateToURL();
    //await pageObjectManager.getDealerShipPage().loginToApplication();
    await pageObjectManager.getDealerShipPage().validateLeadDetailsWithOIDC(context.selectDealership,oidcFlag,context.selectDealership,context.customerDetailsSnap.telephone,context.customerDetailsSnap.customerName);
  });

  Then('user navigates to new console',async({page})=>{
    await pageObjectManager.getDealerShipPage().NavigateToURL();
  })

  Then('validates the user details and checks activitiy tab for {string} for customer {string} and {string} with phone as {string}', async ({ page }, dealer:string,customerType:string,sharingOption:string,phone:string) => {
    await pageObjectManager.getDealerShipPage().selectDealer(dealer);
    await pageObjectManager.getDealerShipPage().searchForCustomer(phone);
    await pageObjectManager.getDealerShipPage().navigateToCustomerDetailWindow();
    await pageObjectManager.getDealerShipPage().navigateToActivityTabInCustomerDetailWindow(customerType,sharingOption);

  });


  Then('user navigates to new console to check the edited user migrated or not based on Enable OpenID Connect set as {string}', async ({ page }, oidcFlag: string) => {
    await pageObjectManager.getDealerShipPage().NavigateToURL();
    //await pageObjectManager.getDealerShipPage().loginToApplication();
    await pageObjectManager.getDealerShipPage().validateLeadDetailsWithOIDC(context.selectDealership,oidcFlag,context.selectDealership,context.customerDetailsSnap.telephone,context.editedCustomerName);
  });

  When('selects the location as {string} and filters the results', async ({ page }, location: string) => {
    await pageObjectManager.getSnapLandingPage().filterResultsByState(location);
  });

  When('user uploads the file present in directory',async({page})=>{
    await pageObjectManager.getSnapLandingPage().clickOnFileUpload();
  })

  When('user is unable to upload file to the customer',async({page})=>{
    await pageObjectManager.getSnapLandingPage().validateNoFileUploadSentToCustomer();
  })

  Then('user validates send message button is disabled',async({page})=>{
    await pageObjectManager.getSnapLandingPage().validateSendMessageDisabled();
  })

  Then('user clicks on found user',async({page})=>{
    await pageObjectManager.getSnapLandingPage().selectCustomer();
  })

  Then('validates the user details and checks the customer connect tab for {string} for customer with {string} file upload document',async({page},dealer:string,phone:string)=>{
    await pageObjectManager.getDealerShipPage().selectDealer(dealer);
    await pageObjectManager.getDealerShipPage().searchForCustomer(phone);
    await pageObjectManager.getDealerShipPage().navigateToCustomerDetailWindow();
    await pageObjectManager.getDealerShipPage().validateInConnectTabFileUploadExists();
  })
 
  Given('user navigates to video library', async ({page}) => {
    await pageObjectManager.getSnapLandingPage().navigateToVideoLibrary();
  });

  When('user selects the video and validates the custom message header is displayed for enabled state as {string}', async ({page,context},enabledState:string) => {
    const videoPage = await pageObjectManager.getSnapLandingPage().selectVideoAndValidateMessageHeader(context);
    await pageObjectManager.getSnapLandingPage().validateCustomMessageHeader(videoPage,enabledState);
  });

  Given('user navigates to success academy', async ({page}) => {
    await pageObjectManager.getSnapLandingPage().navigateToSuccessAcademy();
  });

  Given('user navigates to connect central', async ({page}) => {
    await pageObjectManager.getSnapLandingPage().navigateToConnectCentral();
  });

  Given('user navigates to location settings', async ({page}) => {
    await pageObjectManager.getSnapLandingPage().navigateToLocationSettings();
  });

  Given('user sets checkbox to {string} for total videos', async ({page},enabledState:string) => {
    await pageObjectManager.getSnapLandingPage().setTotalVideosSettings(enabledState);
  });


  Given('user sets checkbox to {string} for main video stats', async ({page},enabledState:string) => {
    await pageObjectManager.getSnapLandingPage().setMainVideoStatsSettings(enabledState);
  });

  Given('user sets checkbox to {string} for video watch rate', async ({page},enabledState:string) => {
    await pageObjectManager.getSnapLandingPage().setVideoWatchRateSettings(enabledState);
  });

  Given('user sets checkbox to {string} for custom message header', async ({page},enabledState:string) => {
    await pageObjectManager.getSnapLandingPage().toggleCustomMessageHeader(enabledState);
  });

  When('sets custom message as {string} for enabled state as {string}', async ({page},customMessage:string, enabledState:string) => {
    await pageObjectManager.getSnapLandingPage().setCustomMessage(customMessage,enabledState);
  });

  When('user navigates to reports section', async ({page}) => {
    await pageObjectManager.getSnapLandingPage().navigateToReportsSection();
  });

  Then('user validates total video sent is displayed in reports section for enabled state as {string}', async ({page},enabledState:string) => {
    await pageObjectManager.getSnapLandingPage().validateTotalVideoSentInReport(enabledState);
  });

  Then('user validates video watch rate sent is displayed in reports section for enabled state as {string}', async ({page},enabledState:string) => {
    await pageObjectManager.getSnapLandingPage().validateVideoWatchRateInReport(enabledState);
  });

  Then('user validates main video stats is displayed in reports section for enabled state as {string}', async ({page},enabledState:string) => {
    await pageObjectManager.getSnapLandingPage().validateMainVideoStatsInReport(enabledState);
  });

    Given('user clicks on add new customer', async ({page}) => {
    await pageObjectManager.getSnapLandingPage().clickOnAddNewCustomer();
  });


  When('user clicks on create new event', async ({page}) => {
    await pageObjectManager.getSnapLandingPage().clickOnCreateNewEvent();
  });

  When('user submits event details with {string} and {string}', async ({page},eventName:string,trainingType:string) => {
    context.dayPartOnCalender = await pageObjectManager.getSnapLandingPage().submitEventDetails(eventName,trainingType);
  });

  When('user validates the event details submitted for {string} and {string}', async ({page},eventType:string,eventName:string) => {
    await pageObjectManager.getSnapLandingPage().validateEventDetailsNew(eventType,eventName,context.dayPartOnCalender);
  });

  
  When('user deletes the created event for {string}', async ({page},eventName:string) => {
    await pageObjectManager.getSnapLandingPage().deleteEventDetails(eventName);
  });

  When('user filters the see only as {string}',async ({page},seeOnly:string) => {
    await pageObjectManager.getSnapLandingPage().filterVideoLibraryBySeeOnly(seeOnly);
  });

  When('user selects currently viewing as {string}',async ({page},currentlyViewing:string) => {
    await pageObjectManager.getSnapLandingPage().filterVideoLibraryByCurrentlyViewing(currentlyViewing);
  });
  Then('video library is filtered and records are displayed successfully as per {string}',async ({page},seeOnly:string) => {
    await pageObjectManager.getSnapLandingPage().validateSeeOnlyAppliedFilter(seeOnly);
  });

  Then('video library is filtered as per currently viewing set as {string}',async ({page},currentlyViewing:string) => {
    await pageObjectManager.getSnapLandingPage().validateCurrentlyViewingFilterApplied(currentlyViewing);
  });

  When('user navigates to add remove users section',async ({page}) => {
    await pageObjectManager.getSnapLandingPage().navigateToAddRemoveUsers();
  });

  Then('user searches for added customer with {string}',async ({page},email:string) => {
    await pageObjectManager.getSnapLandingPage().searchForTeamMember(email);
  });

  Then('user searches for added customer with email {string}',async ({page},email:string) => {
    await pageObjectManager.getSnapLandingPage().validateTeamMemberWithEmail(email);
  });

  Then('user searches for added customer with email {string} and validates username displayed as {string}',async ({page},email:string,username:string) => {
    await pageObjectManager.getSnapLandingPage().validateTeamMemberWithUsername(email,username);
  });

  Then('user searches for added customer as superadmin with email as {string}',async ({page},email:string) => {
    await pageObjectManager.getSnapLandingPage().searchForDeletedTeamMember(email);
  });
  
  Then('user searches for deleted customer with {string}',async ({page},name:string) => {
    await pageObjectManager.getSnapLandingPage().searchForDeletedTeamMember(name);
  });

  When('user searches for video with {string}',async ({page},videoName:string) => {
    await pageObjectManager.getSnapLandingPage().searchForVideoInLibrary(videoName);
  });

  When('video library is filtered as per video name searched with {string}',async ({page},videoName:string) => {
    await pageObjectManager.getSnapLandingPage().filteredVideoWithResults(videoName);
  });

  When('selects {string} clicking on Add user', async ({page},dealer: string) => {
    await pageObjectManager.getSnapLandingPage().clickOnAddUserButton(dealer);

  });

  
  When('user enters the below details', async ({page},dataTable) => {
    const userDetails1 = dataTable.hashes()[0];
    context.userDetailsSnap.firstName = userDetails1.firstName;
    context.userDetailsSnap.lastName = userDetails1.lastName;
    context.userDetailsSnap.email = userDetails1.email;
    await pageObjectManager.getSnapLandingPage().fillUserDetails(userDetails1);
  });

  When('user saves the user details',async({page})=>{
    
  })


  
  Then('user is able to validate the user in users list', async () => {
    await pageObjectManager.getSnapLandingPage().searchForUserCreated(context.userDetailsSnap.firstName,context.userDetailsSnap.lastName,context.userDetailsSnap.email)
  });

  Then('user attaches existing video with name {string}',async({page},videoName:string)=>{
      await pageObjectManager.getSnapLandingPage().attachVideoToCustomer(videoName);
  })

