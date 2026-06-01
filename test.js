const electron = require('electron');
console.log('ELECTRON TEST START');
console.log('ELECTRON_RUN_AS_NODE:', process.env.ELECTRON_RUN_AS_NODE);
console.log('Type of electron export:', typeof electron);
if (typeof electron === 'string') {
    console.log('Electron content:', electron);
} else {
    console.log('App defined?', !!electron.app);
}
console.log('ELECTRON TEST END');
if (electron.app) electron.app.quit();
