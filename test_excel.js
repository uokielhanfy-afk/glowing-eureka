const db = require('./backend/config/db');
const { exportToExcel } = require('./backend/excel_export');

async function test() {
    try {
        const workbook = await exportToExcel(db);
        console.log('Success! Workbook created with', workbook.worksheets.length, 'sheets');
        process.exit(0);
    } catch (e) {
        console.error('EXPORT FAILED WITH ERROR:');
        console.error(e);
        process.exit(1);
    }
}
test();
