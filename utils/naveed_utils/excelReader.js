import xlsx from 'xlsx';
import path from 'path';
import fs from 'fs';

export default class ExcelReader{
    static getSheetData(filePath, sheetName) {
        const workbook = xlsx.readFile(path.resolve(filePath));
        const sheet = workbook.Sheets[sheetName];
        return xlsx.utils.sheet_to_json(sheet);
    }

static writeData(filePath, sheetName, cellAddress, value) {
        const absolutePath = path.resolve(process.cwd(), filePath);
        let workbook;

        if (fs.existsSync(absolutePath)) {
            workbook = xlsx.readFile(absolutePath);
        } else {
            workbook = xlsx.utils.book_new();
        }

        let worksheet = workbook.Sheets[sheetName];
        if (!worksheet) {
            worksheet = {};
            xlsx.utils.book_append_sheet(workbook, worksheet, sheetName);
        }

        const safeValue = (typeof value === 'object' && value !== null) 
            ? JSON.stringify(value) 
            : value;

        xlsx.utils.sheet_add_aoa(worksheet, [[safeValue]], { origin: cellAddress });
        try {
            xlsx.writeFile(workbook, absolutePath);
        } catch (error) {
            if (error.code === 'EBUSY') {
                throw new Error(`Permission Denied: Close the file "${filePath}" before running the test.`);
            }
            throw error;
        }
    }
}