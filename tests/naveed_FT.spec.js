import { test } from './fixtures/naveed_Fixture.js';
import ExcelReader from '../utils/naveed_utils/excelReader.js';

const loginData = ExcelReader.getSheetData('./utils/naveed_utils/testData.xlsx', 'LoginData');
const employeeData = ExcelReader.getSheetData('./utils/naveed_utils/testData.xlsx', 'EmployeeData');
const employeeLoginData = ExcelReader.getSheetData('./utils/naveed_utils/testData.xlsx', 'EmployeeLoginData');
const personalData = ExcelReader.getSheetData('./utils/naveed_utils/testData.xlsx', 'PersonalDetails');

test.describe('OrangeHRM Automation', () => {

    test('Scenario 1: Multi-Step Employee Onboarding with Dynamic Navigation', async ({ loginPage, pimPage, personalDetail }) => {
        test.setTimeout(120000);
        const IMG_Path = "./test-data/naveed_testIMG.jpg"; 

        // 1. Login
        const { Username, Password } = loginData[0];
        await loginPage.navigateToLoginPage();
        await loginPage.doLogin(Username, Password);
        
        // 2. Add Employee (PIM)
        const { FirstName, MiddleName, LastName } = employeeData[0];
        const { User, Pass } = employeeLoginData[0];
        
        await pimPage.goToPIM();
        await pimPage.openAddEmployee();
        
        await pimPage.FillUpEmployeeInfo(FirstName, MiddleName, LastName, IMG_Path);

        // Write in excel - Employee ID
        const EmployeeID = await pimPage.getEmployeeID();
        ExcelReader.writeData('./utils/naveed_utils/testData.xlsx', 'EmployeeData', 'D2', EmployeeID);

        const timestamp = new Date().getTime().toString().slice(-5); 
        const uniqueUsername = `${User}_${timestamp}`;
        await pimPage.createLoginDetails(uniqueUsername, Pass);
        
        // Save
        await pimPage.clickSaveBtn();


        // 3. Personal Details
        await personalDetail.verifyPageLoaded();

        const details = {
            licenseNumber: personalData[0].License,
            licenseExpiry: personalData[0].LicenseExpiry,
            nationality: personalData[0].Nationality,
            maritalStatus: personalData[0].MaritalStatus,
            dob: personalData[0].DOB,
            gender: personalData[0].Gender
        };

        await personalDetail.fillPersonalDetails(details);
    });
    
});