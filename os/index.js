const os = require('os');
function getOSInfo() {
    console.log('Платформа:', os.platform());
    console.log('Свободная память:', (os.freemem() / (1024 ** 3)).toFixed(2), 'GB');
    console.log('Домашняя директория:', os.homedir());
    console.log('Имя хоста:', os.hostname());
    const network = os.networkInterfaces();
    for (const interfaceName in network) {
        for (const info of network[interfaceName]) {
            if (info.family === 'IPv4' && !info.internal) {
                console.log('IP адрес:', info.address);
                break;
            }
        }
    }
}
function checkFreeMemory() {
    const freeMemGB = os.freemem() / (1024 ** 3);
    return freeMemGB > 4;
}
function getOSInfoWithAccess() {
    const mode = process.env.APP_MODE || process.env.MODE;
    if (mode === 'admin') {
        return getOSInfo();
    } else {
        console.log('Доступ запрещен. Требуется режим "admin"');
        return null;
    }
}
module.exports = {
    getOSInfo,
    checkFreeMemory,
    getOSInfoWithAccess
};