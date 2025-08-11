import { createBdd } from 'playwright-bdd';
import { PageObjectManager } from '../page-objects/PageObjectManager'
import allure, { Page } from '@playwright/test';
import { emitWarning } from 'process';


const { Given, When, Then,Before} = createBdd();

let pageObjectManager: PageObjectManager;
const context1 = {
  certCode:'',
  certPage: null as Page | null,
  timeZoneValue:''
};

Before(async ({ page }) => {
  if (!pageObjectManager) {
    pageObjectManager = new PageObjectManager(page);
  } else {
    pageObjectManager.updatePage(page);
  }
});

Given('user is on payments backend Product and selects {string}', async ({page},dealer:string) => {
  //pageObjectManager = new PageObjectManager(page);
  await pageObjectManager.getPaymentsPage().NavigateToAdminURL();
  await pageObjectManager.getPaymentsPage().loginToApplication();
  await pageObjectManager.getPaymentsPage().selectDealership(dealer);
  });

  Given('user is on payments backend Admin Product and selects {string}',async({page},dealer:string)=>{
    await pageObjectManager.getPaymentsPage().NavigateToAdminURL();
    await pageObjectManager.getPaymentsPage().loginToAdminApplication();
    await pageObjectManager.getPaymentsPage().selectAdminDealership(dealer);
  })

  Then('user navigates to leads tab in payment admin portal',async({page})=>{
    await pageObjectManager.getPaymentsPage().navigateToLeadTab()
  })

  Then('user searches for lead visibility with {string} and {string}',async({page},lastName:string,firstName:string)=>{
    await pageObjectManager.getPaymentsPage().searchForLeadInLeadTab(lastName,firstName)
  })

  Then('user searches for lead visibility with certificate code with {string} and {string}',async({page},lastName:string,firstName:string)=>{
    await pageObjectManager.getPaymentsPage().searchForLeadInLeadTabWithCertCode(context1.certCode,lastName,firstName)
  })

  Then('user searches for lead visibility with {string} as {string} with {string} and {string}',async({page},option:string,VIN:string,lastName:string,firstName:string)=>{
    if(option.toLowerCase()=='vin'){
      await pageObjectManager.getPaymentsPage().searchForLeadWithGivenOption(option,VIN,context1.certCode)
    }
    else if(option.toLowerCase()=='name'){
      await pageObjectManager.getPaymentsPage().searchForLeadWithGivenOption(option,lastName,firstName)
    }
    else if(option.toLowerCase()=='email'){
      await pageObjectManager.getPaymentsPage().searchForLeadWithGivenOption(option,VIN,context1.certCode)
    }
    await pageObjectManager.getPaymentsPage().validateLeadDetailsWithCertCode(context1.certCode)
  })
  
  
  Then('user searches credit score is masked',async({page})=>{
    await pageObjectManager.getPaymentsPage().searchForCreditScoreMasked()
  })
  
  When('user navigates to products and edits it', async ({page}) => {
    await pageObjectManager.getPaymentsPage().navigateToAdminProducts();
    await pageObjectManager.getPaymentsPage().clickOnEditButtonInAdmin();
  });

  When('user navigates to general and retrieves the timezone details', async ({page}) => {
    await pageObjectManager.getPaymentsPage().navigateToAdminGeneral();
    //await pageObjectManager.getPaymentsPage().getTimeZoneDetails();
    context1.timeZoneValue = await pageObjectManager.getPaymentsPage().selectTimeZone();
  });

  Given('user cancels general settings screen', async ({page}) => {
    await pageObjectManager.getPaymentsPage().cancelGeneralSettings();
  });

  When('user navigates to products in admin and edits it', async ({page}) => {
    await pageObjectManager.getPaymentsPage().navigateToAdminProducts();
    await pageObjectManager.getPaymentsPage().clickOnEditButtonInAdmin();
  });
  
  When('user navigates to reveal settings', async ({page}) => {
    await pageObjectManager.getPaymentsPage().navigateToRevealSettings();
  });

  Then('user validates the date and time displayed in schedule test drive window for flag set as {string} and hours {string}',async ({page},sameDayDisabled:string,hours:string)=>{
    await pageObjectManager.getPaymentsPage().getMountainStandardTime(sameDayDisabled,hours,context1.timeZoneValue);
    await pageObjectManager.getPaymentsPage().validateScheduleTestDriveDateAndTime(sameDayDisabled,hours,context1.timeZoneValue)
  })

  Then('user selects date and time in schedule test drive window', async ({page}) => {
    await pageObjectManager.getPaymentsPage().selectScheduleTestDriveDateAndTime();
    });


  When('user navigates to explorer settings', async ({page}) => {
    await pageObjectManager.getPaymentsPage().navigateToExplorerSettings();
  });

  When('user navigates to approve settings', async ({page}) => {
    await pageObjectManager.getPaymentsPage().navigateToApproveSettings();
  });
  
  
  When('user changes code verification to {string} and Payment Certificate to {string}', async ({page}, codeVerification:string,paymentCertification:string) => {
    await pageObjectManager.getPaymentsPage().handleCodeVerificationSettings(codeVerification,paymentCertification);
  });

  When('user changes code verification to {string} for explorer and Payment Certificate to {string}', async ({page}, codeVerification:string,paymentCertification:string) => {
    await pageObjectManager.getPaymentsPage().handleCodeVerificationSettingsExplore(codeVerification,paymentCertification);
  });

  When('user changes Enable Lead Routing as {string}',async({page},leadRouting:string)=>{
    await pageObjectManager.getPaymentsPage().handleLeadRoutinExplore(leadRouting);
  })

  When('user changes selection mechanism as {string}',async({page},selection:string)=>{
    await pageObjectManager.getPaymentsPage().handleLeadRoutinSelectionMechanism(selection);
  })
  
  When('user changes contact method to {string}', async ({page}, contactMethod:string) => {
    await pageObjectManager.getPaymentsPage().handleContactMethodReveal(contactMethod)
  });

  When('user changes lead routing to no for explorer settings',async ({page})=>{
    await pageObjectManager.getPaymentsPage().disableExplorerRoutingDealers();
  })

  When('user selects Lead Routing Dealers having {string} and {string}',async ({page},dealer1:string,dealer2:string)=>{

    const dealers = [dealer1, dealer2];
    await pageObjectManager.getPaymentsPage().selectSpecificOptions(dealers)
  }
)

When('user is able to see selection mechanism {string} on the screen for {string} and {string}',async({page},selectionMechanism:string,dealer1:string,dealer2:string)=>{
  await pageObjectManager.getPaymentsPage().multiDealerOptionVerify(selectionMechanism,dealer1,dealer2);
})


  When('user changes lead routing to {string}', async ({page}, leadRouting:string) => {
    await pageObjectManager.getPaymentsPage().handleLeadRoutingToggle(leadRouting);
  });

  When('user changes {string} for {string}', async ({page}, selectionMechanism:string,leadRouting:string) => {
    await pageObjectManager.getPaymentsPage().handleLeadRouting(selectionMechanism,leadRouting)
  });

  When('user changes contact method to {string} for approve', async ({page}, contactMethod:string) => {
    await pageObjectManager.getPaymentsPage().handleContactMethodApprove(contactMethod)
  });

  When('user changes contact method to {string} for explorer', async ({page}, contactMethod:string) => {
    await pageObjectManager.getPaymentsPage().handleContactMethodExplore(contactMethod)
  });

  When('user saves the changes', async ({page}) => {
    await pageObjectManager.getPaymentsPage().saveSettingsOnPaymentsChanges();
  });
  

  When('user navigates to reveal page with {string} and {string}', async ({page},dealerCode:string, vin:string) => {
    await pageObjectManager.getRevealPage().navigateToURLReveal(dealerCode,vin);
  });

  When('user navigates to explore page with {string}', async ({page},dealerCode:string) => {
    await pageObjectManager.getExplorePage().navigateToURLExplore(dealerCode);
  });
  
  When('user navigates to approve page with {string}', async ({page},dealerCode:string) => {
    await pageObjectManager.getApprovePage().navigateToURLApprove(dealerCode);
    await pageObjectManager.getApprovePage().waitForFields();
  });
  
  
  When('user enters the details as required', async ({page}) =>{
    await pageObjectManager.getRevealPage().navigateTillCreditScore();
    await pageObjectManager.getRevealPage().clickonCreditScore();
  });
    When('user enters the details as required for credit slider with credit score of {string}', async ({page},score:string) =>{
    await pageObjectManager.getRevealPage().navigateTillCreditScore();
    await pageObjectManager.getRevealPage().slideCreditScoreButton(score);
  });

  When('user enters the details as required for explore', async ({page}) =>{
    await pageObjectManager.getExplorePage().navigateTillCreditScoreForExplore();
    await pageObjectManager.getExplorePage().clickOnCreditScoreExplore();
  });

  When('user enters the details as required for explore for credit slider with credit score of {string}', async ({page},score:string) =>{
    await pageObjectManager.getExplorePage().navigateTillCreditScoreForExplore();
    await pageObjectManager.getExplorePage().slideCreditScoreButton(score);
  });

  Given('user sets trade in as {string} in general settings', async ({page},tradeInFlag:string) =>{
    await pageObjectManager.getPaymentsPage().changeGeneralSettingsForTradeIn(tradeInFlag);
  });

  Given('user sets manual trade in as {string} in general settings', async ({page},tradeInFlag:string) =>{
    await pageObjectManager.getPaymentsPage().changeGeneralSettingsForManualTradeIn(tradeInFlag);
  });


  Given('user sets intro step as {string} in general settings', async ({page},introStep:string) =>{
    await pageObjectManager.getPaymentsPage().changeGeneralSettingsForIntro(introStep);
  });

  Given('user validates error message displayed based on opt in set to {string}', async ({page},optIn:string) =>{
    await pageObjectManager.getRevealPage().validateErrorMessageForOptIn(optIn);
  });


  Given('user sets opt in as {string} in general settings', async ({page},introStep:string) =>{
    await pageObjectManager.getPaymentsPage().changeGeneralSettingsForOptIn(introStep);
  });

  // Given('user sets require opt in as {string} in general settings', async ({page},optin:string) =>{
  //   await pageObjectManager.getPaymentsPage().changeGeneralSettingsForOptIn(optin);
  // });


  // Given('user sets intro step as {string} in general settings', async ({page},tradeInFlag:string) =>{
  //   await pageObjectManager.getPaymentsPage().changeGeneralSettingsForIntroStep(tradeInFlag);
  // });

  When('user sets same day disabled as {string} and hours as {string}', async ({page},sameDayDisabled:string,hours:string) =>{
    //await pageObjectManager.getPaymentsPage().getMountainStandardTime(sameDayDisabled,hours);
    await pageObjectManager.getPaymentsPage().changeDisableSameDayAppointment(sameDayDisabled);
  });

  When('user enters hours {string} based on same day set as {string}', async ({page},hours:string,sameDayEnabled:string) =>{
    await pageObjectManager.getPaymentsPage().enterHoursUntilAppointment(hours,sameDayEnabled);
  });


  When('user enters the details as required for explore payments for tradein flag as {string} and tradein as {string} and intro step as {string} and manual trade in as {string}', async ({page},tradeInFlag:string,tradein:string,introStepFlag:string,manualTradeIn:string) =>{
    await pageObjectManager.getExplorePage().navigateToExplorePayments();
    await pageObjectManager.getExplorePage().completeExplorePaymentsFlow(tradeInFlag,tradein,introStepFlag,manualTradeIn);
  });

  When('clicks on explore payments floater',async({page})=>{
    await pageObjectManager.getExplorePage().navigateToExplorePayments();
  })

  When('user enters the details as required for buying power', async ({page}) =>{
    await pageObjectManager.getExplorePage().navigateTillCreditScoreForBuyingPower();
  });

  When('user enters the details as required for approve', async ({page}) =>{
    await pageObjectManager.getApprovePage().waitForFields();
  });

  When('user disables reveal lead verification', async ({page}) =>{
    await pageObjectManager.getPaymentsPage().disableRevealLeadRouting();
  });

  
  When('user disables explore lead verification', async ({page}) =>{
    await pageObjectManager.getPaymentsPage().disableExploreLeadRouting();
  });



  Then('user is able to see {string} as setup', async ({page}, arg: string) => {
    await pageObjectManager.getRevealPage().validateContactMethodAsSetup(arg);
})
Then('user is able to see {string} as setup in calculate payments reveal screen', async ({page}, arg: string) => {
  await pageObjectManager.getRevealPage().validateContactMethodAsSetupInRevealFrame(arg);
})

Then('user is able to see {string} as setup in prequalified screen', async ({page}, arg: string) => {
  await pageObjectManager.getRevealPage().validateContactMethodAsSetupInPreQualified(arg);
})

Then('user is able to see {string} as setup in prequalified screen inside autobio section', async ({page}, arg: string) => {
  await pageObjectManager.getRevealPage().validateContactMethodAsSetupInPreQualifiedInAutobio(arg);
})

Then('user is able to see {string} as setup in prequalified screen inside testdrive section', async ({page}, arg: string) => {
  await pageObjectManager.getRevealPage().validateContactMethodAsSetupInPreQualifiedInTestDrive(arg);
})

Then('user is able to see {string} as setup for buying power', async ({page}, arg: string) => {
  await pageObjectManager.getRevealPage().validateContactMethodAsSetupForBuyingPower(arg);
})

When('user is able to enter the details in reveal payment screen', async ({ page }, dataTable) => {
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
      await pageObjectManager.getRevealPage().enterDetails(userDetails);
    });
});

When('user is able to enter the details in calculate payments reveal screen', async ({ page }, dataTable) => {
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
      await pageObjectManager.getRevealPage().enterDetailsInRevealFrame(userDetails);
    });
});



When('user is able to enter the details in buying power payment screen', async ({ page }, dataTable) => {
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
      await pageObjectManager.getRevealPage().enterDetailsInBuyingPower(userDetails);
    });
});

When('user navigates to enter details screen by clicking continue button', async ({ page })=>{
  await pageObjectManager.getRevealPage().clickOnContinueInPreQualified();
});

When('user is able to enter the details in get prequalified screen', async ({ page }, dataTable) => {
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
      await pageObjectManager.getRevealPage().enterDetailsInPreQualified(userDetails);
    });
});

When('user is able to enter the details in schedule test drive screen', async ({ page }, dataTable) => {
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
      await pageObjectManager.getRevealPage().enterDetailsInTestDrive(userDetails);
    });
});


When('user selects schedule test drive CTA', async ({ page })=>{
  await pageObjectManager.getRevealPage().clickOnScheduleTestDriveCTA();
});


When('user clicks on schedule test drive form button in autobio section', async ({ page })=>{
  await pageObjectManager.getRevealPage().clickOnScheduleTestDriveCTAInViewAutobio();
});

When('user clicks on get eprice form button in autobio section', async ({ page })=>{
  await pageObjectManager.getRevealPage().clickOnGetInternetPriceCTAInViewAutobio();
});

When('user clicks on confirm availability button in autobio section', async ({ page })=>{
  await pageObjectManager.getRevealPage().clickOnConfirmAvailabilityCTAInViewAutobio();
});

When('user is able to enter the details in get prequalified screen inside autobio section', async ({ page }, dataTable) => {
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
      await pageObjectManager.getRevealPage().enterDetailsInPreQualifiedInsideAutobio(userDetails);
    });
});

When('user is able to enter the details in get prequalified screen inside testdrive section', async ({ page }, dataTable) => {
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
      await pageObjectManager.getRevealPage().enterDetailsInPreQualifiedInsideTestDrive(userDetails);
    });
});

When('user selects date and time for schedule test drive in autobio section',async({page})=>{
  await pageObjectManager.getRevealPage().submitTestDriveInsideAutobio()
})

When('user selects date and time for schedule test drive',async({page})=>{
  await pageObjectManager.getRevealPage().submitTestDrive()
})


When('user is able to enter the details in explorer payment screen with SelectionMechanism as {string} and dealer {string} as {string}', async ({ page }, selectionMechanism:string,dealer:string,defaultDealer:string,dataTable) => {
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
    if(selectionMechanism.toLowerCase().includes("button")){
      await pageObjectManager.getExplorePage().selectDealerInForm(dealer,defaultDealer);
    }
    else if(selectionMechanism.toLowerCase().includes("dropdown")){
      await pageObjectManager.getExplorePage().selectDealerInDroPDown(dealer,defaultDealer);
    }
    await pageObjectManager.getRevealPage().enterDetails(userDetails);
    });
});

Then('user clicks on submit without entering details and validate error message based on {string}', async ({ page },selectionMechanism:string) => {
  await pageObjectManager.getRevealPage().clickOnContinueButtonInForm();
  await pageObjectManager.getExplorePage().validateErrorMessagesOnForm(selectionMechanism);
});


When('user is able to enter the details in confirm availability screen', async ({ page }, dataTable) => {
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

      await pageObjectManager.getRevealPage().enterDetailsInAvailabilityWindow(userDetails);
    });
});

When('user is able to enter the details in confirm availability screen in autobio section', async ({ page }, dataTable) => {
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

      await pageObjectManager.getRevealPage().enterDetailsInAvailabilityWindowAutobio(userDetails);
    });
});

When('user is able to enter the details in eprice screen', async ({ page }, dataTable) => {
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

      await pageObjectManager.getRevealPage().enterDetailsInEPrice(userDetails);
    });
});

When('user is able to enter the details in eprice screen in autobio section', async ({ page }, dataTable) => {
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

      await pageObjectManager.getRevealPage().enterDetailsInEPriceAutobio(userDetails);
    });
});


When('user enters all the details for reveal till credit score option',async ({page}) => {
  await pageObjectManager.getRevealPage().navigateTillCreditScoreReveal();
});


When('user enters all the details for reveal for {string} and tradein as {string} and intro step as {string}',async ({page},tradeInFlag:string,tradein:string,introStep:string) => {
  await pageObjectManager.getRevealPage().navigateTillCreditScoreRevealWithTradeIn(tradeInFlag,tradein,introStep);
});




Then('validates the payment verification screen based on contact method set as {string} and CodeVerification set to {string}',async ({page}, arg1: string,arg2:string) => {
  await pageObjectManager.getRevealPage().validateContactMethodCodeVerification(arg1,arg2);
});

Then('user clicks on back button on payment verification screen',async ({page}) => {
  await pageObjectManager.getRevealPage().clickOnBackButtonInCodeVerification();
});

Then('user validates error object is not present on the screen',async ({page}) => {
  await pageObjectManager.getRevealPage().errorObjectNotPresentOnCreditScoreEntry();
});


Then('validates the calculate payments verification screen based on contact method set as {string} and CodeVerification set to {string}',async ({page}, arg1: string,arg2:string) => {
  await pageObjectManager.getRevealPage().validateContactMethodCodeVerificationInRevealFrame(arg1,arg2);
});

Then('validates the payment verification screen based on contact method set as {string} and CodeVerification set to {string} for buying power',async ({page}, arg1: string,arg2:string) => {
  await pageObjectManager.getRevealPage().validateContactMethodCodeVerificationForBuyingPower(arg1,arg2);
});

Then('validates the payment verification screen based on contact method set as {string} and CodeVerification set to {string} for get prequalified',async ({page}, arg1: string,arg2:string) => {
  await pageObjectManager.getRevealPage().validateContactMethodCodeVerificationForPreQualified(arg1,arg2);
});

Then('validates the payment verification screen based on contact method set as {string} and CodeVerification set to {string} for get prequalified inside autobio section',async ({page}, arg1: string,arg2:string) => {
  await pageObjectManager.getRevealPage().validateContactMethodCodeVerificationForPreQualifiedInsideAutobio(arg1,arg2);
});

Then('validates the payment verification screen based on contact method set as {string} and CodeVerification set to {string} for get prequalified inside testdrive section',async ({page}, arg1: string,arg2:string) => {
  await pageObjectManager.getRevealPage().validateContactMethodCodeVerificationForPreQualifiedInsideTestDrive(arg1,arg2);
});

Then('user retrieves the verification code from Gmail for contact method as {string}', async ({page, context},arg1:string) => {
  await allure.step(`Handling verification for contact method: ${arg1}`, async () => {
    if (arg1.toLowerCase()=="email") {
      await allure.step('Retrieving verification code from Gmail', async () => {
        const code = await pageObjectManager.getGmailPage().retrieveVerificationCode(context);
        await pageObjectManager.getRevealPage().enterVerificationCode(code);
        console.log("For email retrievred verification code");
      });
    } else {
      console.log("Since no email skipping code verification");
    }
  });
})

// Then('user retrieves the verification code from Gmail for contact method as {string}', async ({page, context},arg1:string) => {
//   await allure.step(`Handling verification for contact method: ${arg1}`, async () => {
//     if (arg1.toLowerCase()=="email") {
//       await allure.step('Retrieving verification code from Gmail', async () => {
//         const code = await pageObjectManager.getGmailPage().retrieveVerificationCode(context);
//         await pageObjectManager.getRevealPage().enterVerificationCode(code);
//         console.log("For email retrievred verification code");
//       });
//     } else {
//       console.log("Since no email skipping code verification");
//     }
//   });
// })

Then('user retrieves the verification code from Gmail for contact method as {string} and code verification as {string} for value your trade', async ({page, context},arg1:string,codeVerification:string) => {
  await allure.step(`Handling verification for contact method: ${arg1}`, async () => {
    console.log(arg1.toLowerCase())
    console.log(codeVerification.toLowerCase())
    if (arg1.toLowerCase()==="email" && codeVerification.toLowerCase().includes("yes")) {
      await allure.step('Retrieving verification code from Gmail', async () => {
        const code = await pageObjectManager.getGmailPage().retrieveVerificationCodeValueTrade(context);
        await pageObjectManager.getRevealPage().enterVerificationCode(code);
        console.log("For email retrievred verification code");
      });
    } else {
      console.log("Since no email skipping code verification");
    }
  });
})

Then('user validates in email value watch fields with {string} and Mileage as {string}', async ({page, context},email:string,mileage:string) => {
        await pageObjectManager.getGmailPage().validateValueWatchFieldsInEmail(context,email,mileage);
});

Then('user retrieves the verification code from Gmail for contact method as {string} and code verification as {string} for value your trade in VT frame', async ({page, context},arg1:string,codeVerification:string) => {
  await allure.step(`Handling verification for contact method: ${arg1}`, async () => {
    console.log(arg1.toLowerCase())
    console.log(codeVerification.toLowerCase())
    if (arg1.toLowerCase()==="email" && codeVerification.toLowerCase().includes("yes")) {
      await allure.step('Retrieving verification code from Gmail', async () => {
        const code = await pageObjectManager.getGmailPage().retrieveVerificationCodeValueTrade(context);
        await pageObjectManager.getRevealPage().enterVerificationCode(code);
        console.log("For email retrievred verification code");
      });
    } else {
      console.log("Since no email skipping code verification");
    }
  });
})

Then('user retrieves the verification code from Gmail for contact method as {string} and code verification as {string} for value your trade in VT frame inside autobio section', async ({page, context},arg1:string,codeVerification:string) => {
  await allure.step(`Handling verification for contact method: ${arg1}`, async () => {
    console.log(arg1.toLowerCase())
    console.log(codeVerification.toLowerCase())
    if (arg1.toLowerCase()==="email" && codeVerification.toLowerCase().includes("yes")) {
      await allure.step('Retrieving verification code from Gmail', async () => {
        const code = await pageObjectManager.getGmailPage().retrieveVerificationCodeValueTrade(context);
        await pageObjectManager.getRevealPage().enterVerificationCode(code);
        console.log("For email retrievred verification code");
      });
    } else {
      console.log("Since no email skipping code verification");
    }
  });
})

Then('user retrieves the verification code from Gmail for contact method as {string} inside autobio section', async ({page, context},arg1:string) => {
  await allure.step(`Handling verification for contact method: ${arg1}`, async () => {
    if (arg1.toLowerCase()=="email") {
      await allure.step('Retrieving verification code from Gmail', async () => {
        const code = await pageObjectManager.getGmailPage().retrieveVerificationCode(context);
        await pageObjectManager.getRevealPage().enterVerificationCode(code);
        console.log("For email retrievred verification code");
      });
    } else {
      console.log("Since no email skipping code verification");
    }
  });
});

Then('user retrieves the verification code from Gmail for contact method as {string} inside testdrive section', async ({page, context},arg1:string) => {
  await allure.step(`Handling verification for contact method: ${arg1}`, async () => {
    if (arg1.toLowerCase()=="email") {
      await allure.step('Retrieving verification code from Gmail', async () => {
        const code = await pageObjectManager.getGmailPage().retrieveVerificationCode(context);
        await pageObjectManager.getRevealPage().enterVerificationCode(code);
        console.log("For email retrievred verification code");
      });
    } else {
      console.log("Since no email skipping code verification");
    }
  });
});

Then('user retrieves the verification code from Gmail for contact method as {string} for invalid certificate', async ({page, context},arg1:string) => {
 
    if (arg1.toLowerCase()=="email") {
        const code = await pageObjectManager.getGmailPage().retrieveVerificationCode(context);
        if(context1.certPage){
          await pageObjectManager.getRevealPage().reenterVerificationCode(code,context1.certPage);
        }
       
        console.log("For email retrievred verification code");
    } else {
      console.log("Since no email skipping code verification");
    }
});


Then('user navigates and login to gmail and searches for payment certificate for {string} using {string} and validates link expiry for validation code', async ({page, context},linkPage:string,email:string) => {
  const gmailPage = await pageObjectManager.getGmailPage().loginToGmailApp(context);
  await pageObjectManager.getGmailPage().retrievePaymentCertificate(gmailPage,email);
 const certPage =  await pageObjectManager.getGmailPage().clickOnCertificateLinkInEmail(context,gmailPage);
 context1.certPage = certPage;
  await pageObjectManager.getGmailPage().validateCertificatePageOpened(certPage,linkPage);
  await pageObjectManager.getGmailPage().modifyURLParamsAndValidateCodeConfirmation(certPage);
});

Then('user retrieves the confirmation code from Gmail for contact method as {string}', async ({page, context},arg1:string) => {
  await allure.step(`Handling confirmation for contact method: ${arg1}`, async () => {
    if (arg1.toLowerCase().includes("email")) {
      await allure.step('Retrieving confirmation code from Gmail', async () => {
        const code = await pageObjectManager.getGmailPage().retrieveConfirmationCode(context);
        await pageObjectManager.getRevealPage().enterConfirmationCodeOnTestReveal(code);
        console.log("For email retrievred confirmation code");
      });
    } else {
      console.log("Since no email skipping code confirmation");
    }
  });
});

Then('user validates the payment certificate for contact method as {string} and firstname as {string}', async ({page, context},arg1:string,arg2:string) => {
  await pageObjectManager.getRevealPage().validatePaymentCertificateDetails(arg1,arg2);
});

Then('user validates the payment certificate for contact method in app as {string} and firstname as {string}', async ({page, context},arg1:string,arg2:string) => {
   const certiCode = await pageObjectManager.getRevealPage().validatePaymentCertificateDetailsInApp(arg1,arg2);
   context1.certCode = certiCode;
});

Then('user validates the payment certificate for contact method in app as {string} and firstname as {string} in approve', async ({page, context},arg1:string,arg2:string) => {
  const certiCode = await pageObjectManager.getApprovePage().validatePaymentCertificateDetailsInApprove(arg1,arg2);
  context1.certCode = certiCode;
});


Then('user validates credit score {string} as entered on reveal screen for contact method {string}', async ({page},arg1:string,arg2:string) => {
  await pageObjectManager.getRevealPage().validateCreditScoreInPaymentCertificate(arg1,arg2);
});

Then('user validates the prequalification certificate for contact method as {string} and firstname as {string}', async ({page, context},arg1:string,arg2:string) => {
  await pageObjectManager.getRevealPage().validatePreQualificationCertificateDetails(arg1,arg2);
});

Then('user validates the prequalification certificate for contact method as {string} and firstname as {string} inside autobio section', async ({page, context},arg1:string,arg2:string) => {
  await pageObjectManager.getRevealPage().validatePreQualificationCertificateDetailsInsideAutobio(arg1,arg2);
});

Then('user validates the prequalification certificate for contact method as {string} and firstname as {string} inside testdrive section', async ({page, context},arg1:string,arg2:string) => {
  await pageObjectManager.getRevealPage().validatePreQualificationCertificateDetailsInsideTestDrive(arg1,arg2);
});
  
  

When('user is able to enter the details in test drive screen', async ({ page }, dataTable) => {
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
      await pageObjectManager.getPaymentsPage().submitScheduledTestDrive(userDetails);
    });
});

When('user is able to enter the details in test drive screen inside autobio section', async ({ page }, dataTable) => {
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
      await pageObjectManager.getPaymentsPage().submitScheduledTestDriveInsideAutobio(userDetails);
    });
});

Then('user is able to validate test drive is booked successfully', async ({page}) => {
  await pageObjectManager.getPaymentsPage().validateTestDriveCertificate();
});


Then('user is able to validate test drive is booked successfully inside autobio section', async ({page}) => {
  await pageObjectManager.getPaymentsPage().validateTestDriveCertificateAutobio();
});
