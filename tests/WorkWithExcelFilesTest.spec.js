import ExcelJs from 'exceljs'
import { test } from '@playwright/test';

async function writeExcelTest(searchText, replaceText, change, filePath) {
  const workbook = new ExcelJs.Workbook();
  await workbook.xlsx.readFile(filePath);
  const worksheet = workbook.getWorksheet('Sheet1');
  const output = readExcel(worksheet, searchText); // not async
 
  const cell = worksheet.getCell(output.row, output.column + change.colChange);
  cell.value = replaceText;
  await workbook.xlsx.writeFile(filePath);
}
 
// This does no async work, so don't mark it async.
function readExcel(worksheet, searchText) {
  let output = { row: -1, column: -1 };
  worksheet.eachRow((row, rowNumber) => {
    row.eachCell((cell, colNumber) => {
      if (cell.value === searchText) {
        output = { row: rowNumber, column: colNumber };
      }
    });
  });
  return output;
}

test("Work with Excel file validation" ,async ({page}) => {

    const textSearch = 'Mango';
    const updateValue = 350;

    await page.goto("https://rahulshettyacademy.com/upload-download-test/index.html");
    const downloadPromise = page.waitForEvent('download');
    await page.getByRole("button", {name: "Download"}).click()
    await downloadPromise;
    
    writeExcelTest(textSearch, updateValue, {rowChange: 0, colCHange: 2}, "C:\Users\borde\Downloads\download.xlsx");

    await page.locator('#fileinput').click();
    await page.locator('#fileinput').setInputFiles("C:\Users\borde\Downloads\download");
    const textLocator = page.getByText(textSearch);

    const desiredRow = await page.getByRole('row').filter({has: textLocator});
    await expect(desiredRow.locator("#cell-4-undefined")).toContainText(updateValue);

})