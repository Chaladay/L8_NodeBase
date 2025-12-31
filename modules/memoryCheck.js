const os = require('os');
function checkFreeMemoryOver4GB() {
    const freeMemGB = os.freemem() / (1024 * 1024 * 1024);
    return freeMemGB > 4;
}
function getMemoryInfo() {
    const totalMemGB = (os.totalmem() / (1024 * 1024 * 1024)).toFixed(2);
    const freeMemGB = (os.freemem() / (1024 * 1024 * 1024)).toFixed(2);
    const usedMemGB = ((os.totalmem() - os.freemem()) / (1024 * 1024 * 1024)).toFixed(2);
    
    return {
        total: totalMemGB + ' GB',
        free: freeMemGB + ' GB',
        used: usedMemGB + ' GB'
    };
}
module.exports = {
    checkFreeMemoryOver4GB,
    getMemoryInfo
};