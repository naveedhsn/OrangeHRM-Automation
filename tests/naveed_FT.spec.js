import { test } from './fixtures/naveed_Fixture.js';
import ExcelReader from '../utils/naveed_utils/excelReader.js';


const loginData = ExcelReader.getSheetData('./utils/naveed_utils/testData.xlsx', 'LoginData');
const employeeData = ExcelReader.getSheetData('./utils/naveed_utils/testData.xlsx', 'EmployeeData');
const employeeLoginData = ExcelReader.getSheetData('./utils/naveed_utils/testData.xlsx', 'EmployeeLoginData');
const personalData = ExcelReader.getSheetData('./utils/naveed_utils/testData.xlsx', 'PersonalDetails');

test.describe('OrangeHRM Automation', () => {

    test('Scenario 1: Multi-Step Employee Onboarding with Dynamic Navigation', async ({loginPage, pimPage, personalDetail }) => {
        test.setTimeout(120000);

        await test.step('Login to Application', async () => {
            // 1. Login
            const { Username, Password } = loginData[0];
            await loginPage.navigateToLoginPage();
            await loginPage.doLogin(Username, Password);
        });


        await test.step('Add Employee - PIM', async () => {
            
            const IMG_Path = "./test-data/naveed_testIMG.jpg"; 

            // 2. Add Employee (PIM)
            const { FirstName, MiddleName, LastName } = employeeData[0];
            const { User, Pass } = employeeLoginData[0];
            const success_Message = "Successfully Saved";

            
            await pimPage.goToPIM();
            await pimPage.openAddEmployee();
            
            await pimPage.FillUpEmployeeInfo(FirstName, MiddleName, LastName, IMG_Path);

            // Write in excel - Employee ID
            const EmployeeID = await pimPage.getEmployeeID();
            //ExcelReader.writeData('./utils/naveed_utils/testData.xlsx', 'EmployeeData', 'D2', EmployeeID);
            const dataRowIndex = 1; 
            ExcelReader.writeData('./utils/naveed_utils/testData.xlsx', 'EmployeeData', 'EmployeeID', dataRowIndex, EmployeeID);

            const timestamp = new Date().getTime().toString(); 
            const uniqueUsername = `${User}_${timestamp}`;
            await pimPage.createLoginDetails(uniqueUsername, Pass);
            
            // Save
            await pimPage.clickSaveBtn(success_Message);

        });

        await test.step('Adding Personal Details', async () => {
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

            const updateSuccessText = "Successfully Updated";
            await personalDetail.fillPersonalDetails(details, updateSuccessText);
        });

    });
});