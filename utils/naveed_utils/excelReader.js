import xlsx from 'xlsx';
import path from 'path';
import fs from 'fs';


export default class ExcelReader {
    static getSheetData(filePath, sheetName) {
        const workbook = xlsx.readFile(path.resolve(filePath));
        const sheet = workbook.Sheets[sheetName];
        return xlsx.utils.sheet_to_json(sheet);
    }

    static writeData(filePath, sheetName, columnName, rowIndex, value) {
        const absolutePath = path.resolve(process.cwd(), filePath);
        
        if (!fs.existsSync(absolutePath)) {
            throw new Error(`File not found: ${absolutePath}`);
        }

        const workbook = xlsx.readFile(absolutePath);
        const worksheet = workbook.Sheets[sheetName];

        if (!worksheet) {
            throw new Error(`Sheet "${sheetName}" not found.`);
        }

        const sheetData = xlsx.utils.sheet_to_json(worksheet, { header: 1 });
        const headers = sheetData[0] || [];

        const columnIndex = headers.indexOf(columnName);
        if (columnIndex === -1) {
            throw new Error(`Verification Failed: Column Title "${columnName}" not found in sheet "${sheetName}". Available columns: ${headers.join(', ')}`);
        }

        const cellAddress = xlsx.utils.encode_cell({ c: columnIndex, r: rowIndex });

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