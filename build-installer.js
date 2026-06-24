const electronInstaller = require('electron-winstaller');
const path = require('path');

async function buildInstaller() {
  console.log('Building installer...');
  try {
    await electronInstaller.createWindowsInstaller({
      appDirectory: path.join(__dirname, 'dist/ProERP-win32-x64'),
      outputDirectory: path.join(__dirname, 'dist/setup'),
      authors: 'Antigravity',
      exe: 'ProERP.exe',
      setupIcon: path.join(__dirname, 'build/icon.ico'),
      setupExe: 'ProERP-Setup.exe',
      noMsi: true
    });
    console.log('Installer successfully created at dist/setup/ProERP-Setup.exe !');
  } catch (e) {
    console.log(`Error: ${e.message}`);
  }
}

buildInstaller();
