import { createBdd } from 'playwright-bdd';
import { PageObjectManager } from '../page-objects/PageObjectManager'
import { sharedContext, sharedContext1 } from '../utilities/sharedContext'
import { expect } from '@playwright/test';
import allure from '@playwright/test';

const { Given, When, Then ,Before} = createBdd();

let pageObjectManager: PageObjectManager;
Before(async ({ page }) => {
  if (!pageObjectManager) {
    pageObjectManager = new PageObjectManager(page);
  } else {
    pageObjectManager.updatePage(page);
  }
});
const context = {
    userDetailsSnap: { firstName: '', lastName: '', email: ''},
    customerDetailsNewConsole:{FirstName:'',LastName:'',email:'',telephone:''},
    selectDealership: '',
    selectDealershipNewConsole:'',
   // highlights: {} as { [key: string]: string }
  };

Then('user navigates to new console and filters the {string}', async ({ page }, dealer: string) => {
    context.selectDealershipNewConsole = dealer;
    //pageObjectManager = new PageObjectManager(page);
    await pageObjectManager.getDealerShipPage().NavigateToURL();
    await pageObjectManager.getDealerShipPage().selectDealershipFromList(dealer);
  });

  When('user adds customer details in new console as', async ({ page }, dataTable) => {
    const customerData = dataTable.hashes()[0]; // Get the first (and only) row of data
    context.customerDetailsNewConsole.FirstName = customerData.FirstName;
    context.customerDetailsNewConsole.LastName = customerData.LastName;
    context.customerDetailsNewConsole.email = customerData.email;
    context.customerDetailsNewConsole.telephone = customerData.telephone;
    await pageObjectManager.getDealerShipPage().addCustomerDetails(customerData)
  });

  When('user adds the team member with below details', async ({ page }, dataTable) => {
    const teamMemberData = dataTable.hashes()[0]; // Get the first (and only) row of data
    await pageObjectManager.getDealerShipPage().addTeamMemberDetails(teamMemberData)
  });

  When('user validates the team member details with {string} and {string}', async ({ page }, name:string,email:string) => {
    await pageObjectManager.getDealerShipPage().validateTeamMemberDetails(name,email)
  });

  When('user navigates to customers page', async ({ page }) => {
    await pageObjectManager.getDealerShipPage().navigateToCustomersPage()
  });

  When('user deletes the added {string} teammember', async ({ page }, name:string) => {
    await pageObjectManager.getDealerShipPage().deleteTeamMemberDetails(name)
  });

  When('user navigates to snapcell application and selects {string}', async ({page},dealer:string) =>{
    await pageObjectManager.getSnapLandingPage().navigateToLandingPage();
    await pageObjectManager.getSnapLandingPage().selectAndFilterDealer(dealer);
  });

  When('user searches for customer created using {string} and validate the customer is present for Enable OpenID Connect set as {string}', async ({page},telephone:string,OIDC:string) =>{
    await pageObjectManager.getSnapLandingPage().navigateToCustomerDetails();
    await pageObjectManager.getSnapLandingPage().searchForCustomer(telephone);
    await pageObjectManager.getSnapLandingPage().validateCustomerDetails(context.customerDetailsNewConsole.FirstName,context.customerDetailsNewConsole.LastName,context.customerDetailsNewConsole.email,OIDC);
  });

  When('user searches for customer created using {string}', async ({page},telephone:string) =>{
    await pageObjectManager.getSnapLandingPage().navigateToCustomerDetails();
    await pageObjectManager.getSnapLandingPage().searchForCustomer(telephone);
  });

  When('user edits the customer name as {string} details in new console for {string}', async ({page}, editedName:string,dealer:string) => {
    await pageObjectManager.getDealerShipPage().NavigateToURL();
    await pageObjectManager.getDealerShipPage().filterForCustomerNewConsole(dealer,context.customerDetailsNewConsole.telephone,"Yes");
    await pageObjectManager.getDealerShipPage().editCustomerName(editedName)
  });

  When('user searches for customer created using {string} and validate the {string} customer is present for {string} for Enable OpenID Connect set as {string}', async ({page}, telephone:string, editedName:string,dealer:string,OIDC:string) => {
    await pageObjectManager.getSnapLandingPage().navigateToLandingPage();
    await pageObjectManager.getSnapLandingPage().selectAndFilterDealer(dealer);
    await pageObjectManager.getSnapLandingPage().navigateToCustomerDetails();
    await pageObjectManager.getSnapLandingPage().searchForCustomer(telephone);
    await pageObjectManager.getSnapLandingPage().validateCustomerDetails(editedName,context.customerDetailsNewConsole.LastName,context.customerDetailsNewConsole.email,OIDC);
  });
  
  When('user navigates to inventory page',async({page})=>{
    await pageObjectManager.getDealerShipPage().navigateToInventory();
  })

   When('user searches for vehicle inventory using {string}',async({page},vehicleName:string)=>{
    await pageObjectManager.getDealerShipPage().searchForVehicleInInventory(vehicleName);
   }
  );

   When('user is able to validate the vehicle displayed with expected vehicle as {string}',async({page},vehicleName:string)=>{
    await pageObjectManager.getDealerShipPage().compareVehicleInventory(vehicleName);
  }
);
  When('selects vehicle as {string} and selects autobio link',async({page},vehicle:string)=>{
      await pageObjectManager.getDealerShipPage().filterVehicleInInventory(vehicle);
      await pageObjectManager.getDealerShipPage().selectAutoBio();
  });

  // When('user stores highlights details',async({page})=>{
  //     sharedContext.highlights = await pageObjectManager.getDealerShipPage().extractHighlights();
  //     console.log(sharedContext.highlights)
      When('user stores highlights details', async function({ page }) {

        sharedContext.highlights = await pageObjectManager.getDealerShipPage().extractHighlights();
        console.log(sharedContext.highlights)
  
        // Create a formatted string for Allure report
    const higlightsDetails = Object.entries(sharedContext.highlights)
    .map(([key, value]) => `${key}: "${value}"`)
    .join(', ');
      await allure.step(`Highlights details obtained from autobio in new portal: ${higlightsDetails}`, async () => {

  })
});

When('user stores badges details', async function({ page }) {

  sharedContext1.badges = await pageObjectManager.getDealerShipPage().extractBadges();
  console.log(sharedContext1.badges)

  // Create a formatted string for Allure report
const higlightsDetails = Object.entries(sharedContext1.badges)
.map(([key, value]) => `${key}: "${value}"`)
.join(', ');
await allure.step(`Badges details obtained from autobio in new portal: ${higlightsDetails}`, async () => {

})
});

Then('user stores fuel and safety details', async function({ page }) {
  sharedContext.fuelEconomyData = await pageObjectManager.getDealerShipPage().extractFuelAndSafety();
  console.log(sharedContext.fuelEconomyData)

  // Create a formatted string for Allure report
const fuelEconomyDataDetails = Object.entries(sharedContext.fuelEconomyData)
.map(([key, value]) => `${key}: "${value}"`)
.join(', ');
await allure.step(`Fuel and safety details obtained from autobio in new portal: ${fuelEconomyDataDetails}`, async () => {

})
});

Then('user stores warranty details', async function({ page }) {
  sharedContext1.warranties = await pageObjectManager.getDealerShipPage().extractWarrantyDetails();
  console.log(sharedContext1.warranties)

  // Create a formatted string for Allure report
const warrantyDetails = Object.entries(sharedContext1.warranties)
.map(([key, value]) => `${key}: "${value}"`)
.join(', ');
await allure.step(`Fuel and safety details obtained from autobio in new portal: ${warrantyDetails}`, async () => {

})
});

Then('user stores awards details', async function({ page }) {
  sharedContext.awards = await pageObjectManager.getDealerShipPage().extractAwards();
  console.log(sharedContext.awards)

  // Create a formatted string for Allure report
const awardDetails = Object.entries(sharedContext.awards)
.map(([key, value]) => `${key}: "${value}"`)
.join(', ');
await allure.step(`Award details obtained from autobio in new portal: ${awardDetails}`, async () => {

})
});

Then('user selects calculate payments option from view autobio section',async({page})=>{
  await pageObjectManager.getDealerShipPage().calculatePaymentsFromDetailedRecords();
});

Then('user selects value trade button from view autobio section',async({page})=>{
  await pageObjectManager.getDealerShipPage().valueTradeFromDetailedRecords();
});

Then('user selects calculate payments option from schedule test drive window',async({page})=>{
  await pageObjectManager.getDealerShipPage().calculatePaymentsInTestDrive();
});

Then('user selects get prequalified option from schedule test drive window',async({page})=>{
  await pageObjectManager.getDealerShipPage().getPrequalifiedInTestDrive();
});

When('user navigates to customers section',async({page})=>{
  await pageObjectManager.getDealerShipPage().navigateToCustomersPage();
});

Then('user searches for customer using {string} in new console',async({page},phoneNo:string)=>{
  await pageObjectManager.getDealerShipPage().searchForCustomerInNewConsole(phoneNo);
});

Then('user navigates to customer details page in new console',async({page})=>{
  await pageObjectManager.getDealerShipPage().navigateToCustomerDetailWindow();
});

Then('user deletes the customer in new console',async({page})=>{
  await pageObjectManager.getDealerShipPage().deleteCustomerDetails();
});

Then('user validates want vehicle details for {string} for {string} in new console', async ({ page },vehicleString:string,email:string) => {
  await pageObjectManager.getDealerShipPage().validateWantVehicleDetailsInNewConsole(vehicleString);
 });

Then('user selects get prequalified option from view autobio section',async({page})=>{
  await pageObjectManager.getDealerShipPage().getPrequalifiedFromDetailedRecords();
});

Then('user enters all the details for reveal till credit score option in view autobio section',async({page})=>{
  await pageObjectManager.getDealerShipPage().navigateTillCreditScoreRevealInsideDetailRecords();
});

Then('user enters all the details for reveal till credit score option in test drive section',async({page})=>{
  await pageObjectManager.getDealerShipPage().navigateTillCreditScoreRevealInsideTestDrive();
});

Then('user is able to see {string} as setup in calculate payments reveal screen in view autobio section', async ({page}, arg: string) => {
  await pageObjectManager.getDealerShipPage().validateContactMethodAsSetupInRevealInsideDetailRecords(arg);
})

Then('user is able to see {string} as setup in calculate payments reveal screen in test drive section', async ({page}, arg: string) => {
  await pageObjectManager.getDealerShipPage().validateContactMethodAsSetupInRevealInsideTestDrive(arg);
})

When('user is able to enter the details in calculate payments reveal screen in view autobio section', async ({ page }, dataTable) => {
  const userDetails = dataTable.hashes()[0];
  console.log("UserDetails", userDetails);
  if(!userDetails|| !userDetails.Phone){
    throw new Error("User details are missing or incomplete")
  }
  // await pageObjectManager.getValueYourTradePage().enterDetails(userDetails);
  const detailsString = Object.entries(userDetails)
  .map(([key, value]) => `${key}: "${value}"`)
  .join(', ');
    await allure.step(`User enters details: ${detailsString}`, async () => {
    console.log('User Details:', JSON.stringify(userDetails, null, 2), 'application/json');
      await pageObjectManager.getDealerShipPage().enterDetailsInRevealFrameInViewAutobioSection(userDetails);
    });
});

When('user is able to enter the details in calculate payments reveal screen in test drive section', async ({ page }, dataTable) => {
  const userDetails = dataTable.hashes()[0];
  console.log("UserDetails", userDetails);
  if(!userDetails|| !userDetails.Phone){
    throw new Error("User details are missing or incomplete")
  }
  // await pageObjectManager.getValueYourTradePage().enterDetails(userDetails);
  const detailsString = Object.entries(userDetails)
  .map(([key, value]) => `${key}: "${value}"`)
  .join(', ');
    await allure.step(`User enters details: ${detailsString}`, async () => {
    console.log('User Details:', JSON.stringify(userDetails, null, 2), 'application/json');
      await pageObjectManager.getDealerShipPage().enterDetailsInRevealFrameInTestDrive(userDetails);
    });
});

Then('validates the calculate payments verification screen based on contact method set as {string} and CodeVerification set to {string} in view autobio section',async ({page}, arg1: string,arg2:string) => {
  await pageObjectManager.getDealerShipPage().validateContactMethodCodeVerificationInRevealFrameInViewAutobioSection(arg1,arg2);
});

Then('validates the calculate payments verification screen based on contact method set as {string} and CodeVerification set to {string} in test drive section',async ({page}, arg1: string,arg2:string) => {
  await pageObjectManager.getDealerShipPage().validateContactMethodCodeVerificationInRevealFrameInTestDrive(arg1,arg2);
});

Then('user retrieves the verification code from Gmail for contact method as {string} in view autobio section', async ({page, context},arg1:string) => {
  await allure.step(`Handling verification for contact method: ${arg1}`, async () => {
    if (arg1.toLowerCase()=="email") {
      await allure.step('Retrieving verification code from Gmail', async () => {
        const code = await pageObjectManager.getGmailPage().retrieveVerificationCode(context);
        await pageObjectManager.getDealerShipPage().enterVerificationCodeViewAutobio(code);
        console.log("For email retrievred verification code");
      });
    } else {
      console.log("Since no email skipping code verification");
    }
  });
});

Then('user retrieves the verification code from Gmail for contact method as {string} in test drive section', async ({page, context},arg1:string) => {
  await allure.step(`Handling verification for contact method: ${arg1}`, async () => {
    if (arg1.toLowerCase()=="email") {
      await allure.step('Retrieving verification code from Gmail', async () => {
        const code = await pageObjectManager.getGmailPage().retrieveVerificationCode(context);
        await pageObjectManager.getDealerShipPage().enterVerificationCodeTestDrive(code);
        console.log("For email retrievred verification code");
      });
    } else {
      console.log("Since no email skipping code verification");
    }
  });
});

Then('user validates the payment certificate for contact method as {string} and firstname as {string} in view autobio section', async ({page, context},arg1:string,arg2:string) => {
  await pageObjectManager.getDealerShipPage().validatePaymentCertificateDetailsInViewAutobio(arg1,arg2);
});

Then('user validates the payment certificate for contact method as {string} and firstname as {string} in test drive section', async ({page, context},arg1:string,arg2:string) => {
  await pageObjectManager.getDealerShipPage().validatePaymentCertificateDetailsInViewAutobio(arg1,arg2);
});


  Then('user is able to validate highlights details',async function({page}){
    const records = await pageObjectManager.getDealerShipPage().extractHighlights();
    // If you want to log the comparison
    console.log('Stored highlights:', sharedContext.highlights);
    console.log('Current highlights:', records);
    const detailedRecords = Object.entries(records)
    .map(([key, value]) => `${key}: "${value}"`)
    .join(', ');
    await allure.step(`Highlights details displayed in vehicle detailed records section in tradepending portal: ${detailedRecords}`, async () => {
      expect(records).toEqual(sharedContext.highlights);
    })  
  })

  Then('user is able to validate badges details',async function({page}){
    const records = await pageObjectManager.getDealerShipPage().extractBadges();
    // If you want to log the comparison
    console.log('Stored badges:', sharedContext1.badges);
    console.log('Current badges:', records);
    const detailedRecords = Object.entries(records)
    .map(([key, value]) => `${key}: "${value}"`)
    .join(', ');
    await allure.step(`Badges details displayed in vehicle detailed records section in tradepending portal: ${detailedRecords}`, async () => {
      expect(records).toEqual(sharedContext1.badges);
    })  
  })

  Then('user is able to validate warranty details',async function({page}){
    const records = await pageObjectManager.getDealerShipPage().extractWarrantyDetails();
    // If you want to log the comparison
    console.log('Stored warranties:', sharedContext1.warranties);
    console.log('Current warranties:', records);
    const detailedRecords = Object.entries(records)
    .map(([key, value]) => `${key}: "${value}"`)
    .join(', ');
    await allure.step(`Warranty details displayed in vehicle detailed records section in tradepending portal: ${detailedRecords}`, async () => {
      expect(records).toEqual(sharedContext1.warranties);
    })  
  })

  Then('user is able to validate award details',async function({page}){
    const records = await pageObjectManager.getDealerShipPage().extractAwards();
    // If you want to log the comparison
    console.log('Stored awards:', sharedContext.awards);
    console.log('Current awards:', records);
    const detailedRecords = Object.entries(records)
    .map(([key, value]) => `${key}: "${value}"`)
    .join(', ');
    await allure.step(`Award details displayed in vehicle detailed records section in tradepending portal: ${detailedRecords}`, async () => {
      expect(records).toEqual(sharedContext.awards);
    })  
  })


  Then('user is able to validate fuel and safety details',async function({page}){
    const records = await pageObjectManager.getDealerShipPage().extractFuelAndSafety();
    // If you want to log the comparison
    console.log('Stored awards:', sharedContext.fuelEconomyData);
    console.log('Current awards:', records);
    const detailedRecords = Object.entries(records)
    .map(([key, value]) => `${key}: "${value}"`)
    .join(', ');
    await allure.step(`Fuel and safety details displayed in vehicle detailed records section in tradepending portal: ${detailedRecords}`, async () => {
      expect(records).toEqual(sharedContext.fuelEconomyData);
    })  
  })


  When('user selects filter and clears the existing filters', async ({page}) => {
    await pageObjectManager.getDealerShipPage().clearFilters();
  });

  When('user selects filter as {string}', async ({page},status:string) => {
    await pageObjectManager.getDealerShipPage().applyStatusFilters(status);
  });

  Then('user navigates to artifacts section',async({page})=>{
    await pageObjectManager.getDealerShipPage().clickOnArtifactsSection();
  })

  Then('user validates reports for value watch section for vehicle {string} with mileage {string} and subscription status {string}',async({page},vehicle:string,mileage:string,substatus:string)=>{
    await pageObjectManager.getDealerShipPage().validateValueWatchReport(vehicle,mileage,substatus);
  })


  Then('user filters the customer list with customer type as {string}', async ({page},status:string) => {
    await pageObjectManager.getDealerShipPage().selectFilterFromCustomersPage();
    await pageObjectManager.getDealerShipPage().selectCustomerTypeFilter(status);
  });

  Then('user is able to validate all the records matching the status {string} filter criteria', async ({page, context},arg1:string) => {
    await pageObjectManager.getDealerShipPage().checkAllPagesAwaitingVideo(arg1);
  });



   Then('user selects columns as {string}',async({page},arg1:string)=>{
    await pageObjectManager.getDealerShipPage().selectColumnFilter(arg1);
   });

   Then('user is able to validate the selected column {string} is applied successfully',async({page},arg1:string)=>{
    await pageObjectManager.getDealerShipPage().validateColumnFilterApplied(arg1);
    await pageObjectManager.getDealerShipPage().uncheckColumnFilter(arg1);
   });

   Then('user selects sorting as {string} for {string} field',async({page},arg1:string,arg2:string)=>{
    await pageObjectManager.getDealerShipPage().selectNoOfRecordsForDisplay();
    const records = await pageObjectManager.getDealerShipPage().getRecordsSortedFromTheCustomersNameList();
    const sortedRecords = await pageObjectManager.getDealerShipPage().sortTheRecords(arg1, records);
    console.log(JSON.stringify(sortedRecords));
    await pageObjectManager.getDealerShipPage().sortFieldsInOrder(arg1,arg2);
    const recordsSorted = await pageObjectManager.getDealerShipPage().getRecordsSortedFromTheCustomersNameList();
    console.log(JSON.stringify(recordsSorted));
    console.log(JSON.stringify(sortedRecords) === JSON.stringify(recordsSorted));
   });
  
   Given('user selects autobio option from left panel',async({page})=>{
    await pageObjectManager.getDealerShipPage().clickOnAutoBioLeftPanel();
   })

   When('user adds the new customer using below details', async ({ page }, dataTable) => {
    const userDetails = dataTable.hashes()[0];
    console.log("UserDetails", userDetails);
    const detailsString = Object.entries(userDetails)
    .map(([key, value]) => `${key}: "${value}"`)
    .join(', ');
      await allure.step(`User enters details: ${detailsString}`, async () => {
      console.log('User Details:', JSON.stringify(userDetails, null, 2), 'application/json');
      await pageObjectManager.getDealerShipPage().addNewCustomerInAutoBioDialog();
        await pageObjectManager.getDealerShipPage().enterDetailsInAutoBioNewCustomer(userDetails);
      });
  });

  When('searches for {string} in vehicle inventory field',async({page},vehicleName:string)=>{
    await pageObjectManager.getDealerShipPage().searchVehicleInAutoBioInventory(vehicleName);
  })

  When('user selects sharing option as {string}',async({page},sharingOption:string)=>{
    await pageObjectManager.getDealerShipPage().selectSharingOptionInAutoBio(sharingOption);
  })

  When('user enters {string} and clicks share for {string}',async({page},customMesg:string,sharingOption:string)=>{
    if(sharingOption.toLowerCase()=='email customer'){
      await pageObjectManager.getDealerShipPage().enterCustomMesgInAutoBio(customMesg);
    }

    await pageObjectManager.getDealerShipPage().shareAutoBio();
  })

  Then('user is able to login to gmail and search for email {string} using {string} for mileage {string} and unsubscribes from email',async({page, context},email:string,subject:string,mileage:string)=>{
    const gmailPage = await pageObjectManager.getGmailPage().loginToGmail(context);
    await pageObjectManager.getGmailPage().searchForEmail(context,gmailPage,email,subject);
    await pageObjectManager.getGmailPage().validateDetailsInValueTrackerEmail(context,gmailPage,email,mileage);
  })


  When('user is able to validate the details in email section for {string} and for customer {string}',async({page, context},vehicleName:string,email:string)=>{
    const gmailPage = await pageObjectManager.getGmailPage().loginToGmail(context);
    await pageObjectManager.getGmailPage().validateSharedAutobio(context,vehicleName,email,gmailPage);
  })

  When('user is able to validate the activity details tab for the autobio sent to {string} customer with {string} for {string} for {string}',async({page},customerType:string,phone:string,sharingOption:string,dealer:string)=>{
      await pageObjectManager.getDealerShipPage().validateActivityPageDetailsForNewCustomerAutobio(customerType,phone,sharingOption,dealer);
  })

  When('user searches for the customer in share autobio using {string} and {string}',async({page},firstName:string,lastName:string)=>{
    await pageObjectManager.getDealerShipPage().searchForExistingCustomerInAutobio(firstName,lastName);
});

When('user shares autobio from top right corner in customer detail page',async({page})=>{
  await pageObjectManager.getDealerShipPage().selectAutobioFromTopRightCorner();
});

When('user shares autobio from bottom right corner in customer detail page',async({page})=>{
  await pageObjectManager.getDealerShipPage().selectAutobioFromTopRightCorner();
});

When('user navigates to team members section',async({page})=>{
  await pageObjectManager.getDealerShipPage().navigateToTeamMemberSection();
});

When('searches and selects team member as {string}',async({page},teammemberName:string)=>{
  await pageObjectManager.getDealerShipPage().searchAndSelectTeamMember(teammemberName);
});

When('searches for team member with parameter as {string}',async({page},parameterForSearch:string)=>{
  await pageObjectManager.getDealerShipPage().searchTeamMember(parameterForSearch);
});


When('searches for team member with parameter as {string} for no name user',async({page},parameterForSearch:string)=>{
  await pageObjectManager.getDealerShipPage().searchTeamMemberNoName(parameterForSearch);
});

When('user clicks on edit info button for team member',async({page})=>{
  await pageObjectManager.getDealerShipPage().clickOnEditInfoForTeamMember();
});

Then('user edits name as {string} and saves the information',async({page},name:string)=>{
  await pageObjectManager.getDealerShipPage().enterTeamMemberName(name);
  await pageObjectManager.getDealerShipPage().saveTeamMemberDetails();
});

When('user searches and selects new dealer as {string}',async({page},dealer:string)=>{
  await pageObjectManager.getDealerShipPage().selectDealerShipCheckbox(dealer);
});

When('user searches and deselects new dealer as {string}',async({page},dealer:string)=>{
  await pageObjectManager.getDealerShipPage().deselectDealerShipCheckbox(dealer);
});

Given('user navigates to analytics section',async({page})=>{
  await pageObjectManager.getDealerShipPage().navigateToAnalyticsSection();
});

When('user extracts the details from Conversion funnel',async({page})=>{
  await pageObjectManager.getDealerShipPage().extractConversioNFunnelData();
});

Then('user validates badges functionality displayed',async({page})=>{
  await pageObjectManager.getDealerShipPage().validateBadgesInTeamMemberSection();
});

When('user submits the prequalify form with {string}',async({page},shareType:string)=>{
  await pageObjectManager.getDealerShipPage().submitprequalifyCustomerDetail(shareType);
});

Then('user should be able to see success message for prequalify shared',async({page})=>{
  await pageObjectManager.getDealerShipPage().validateSuccessMessagePreQualify();
});

Then('user should be able to validate activity tab updates for prequalify shared for customertype {string} and sharing as {string}',async({page},customerType:string,sharingOption:string)=>{
  await pageObjectManager.getDealerShipPage().compareInActivtyTabForPreQualify(customerType,sharingOption);
});




  

