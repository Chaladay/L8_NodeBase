const syncFS = require('../fs/sync');
const asyncFS = require('../fs/async');

const fileSystem = {
    writeFileSync: syncFS.writeFileSync,
    readFileSync: syncFS.readFileSync,
    rewriteFileSync: syncFS.rewriteFileSync,
    clearFileSync: syncFS.clearFileSync,
    cleanFileNoiseSync: syncFS.cleanFileNoiseSync,
    copyFileSync: syncFS.copyFileSync,
    createDirSync: syncFS.createDirSync,
    removeDirSync: syncFS.removeDirSync,
    getAllFilesSync: syncFS.getAllFilesSync,
    cleanProjectSync: syncFS.cleanProjectSync,
    
    writeFileAsync: asyncFS.writeFileAsync,
    readFileAsync: asyncFS.readFileAsync,
    rewriteFileAsync: asyncFS.rewriteFileAsync,
    clearFileAsync: asyncFS.clearFileAsync,
    cleanFileNoiseAsync: asyncFS.cleanFileNoiseAsync,
    copyFileAsync: asyncFS.copyFileAsync,
    createDirAsync: asyncFS.createDirAsync,
    removeDirAsync: asyncFS.removeDirAsync,
    getAllFilesAsync: asyncFS.getAllFilesAsync,
    cleanProjectAsync: asyncFS.cleanProjectAsync
};

module.exports = fileSystem;