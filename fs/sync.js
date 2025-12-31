const fs = require('fs');
const path = require('path');

function writeFileSync(filePath, data) {
    try {
        fs.writeFileSync(filePath, data);
        console.log(`Файл ${filePath} успешно записан`);
        return true;
    } catch (error) {
        console.error(`Ошибка записи в файл ${filePath}:`, error.message);
        return false;
    }
}

function readFileSync(filePath) {
    try {
        const data = fs.readFileSync(filePath, 'utf8');
        console.log(`Файл ${filePath} успешно прочитан`);
        return data;
    } catch (error) {
        console.error(`Ошибка чтения файла ${filePath}:`, error.message);
        return null;
    }
}

function rewriteFileSync(filePath, newData) {
    return writeFileSync(filePath, newData);
}

function clearFileSync(filePath) {
    return writeFileSync(filePath, '');
}

function cleanFileNoiseSync(filePath) {
    try {
        let content = fs.readFileSync(filePath, 'utf8');
        content = content.replace(/\d/g, '');
        content = content.toLowerCase();
        fs.writeFileSync(filePath, content);
        console.log(`Файл ${filePath} очищен от шума`);
        return content;
    } catch (error) {
        console.error(`Ошибка очистки файла ${filePath}:`, error.message);
        return null;
    }
}

function copyFileSync(sourcePath, destPath) {
    try {
        fs.copyFileSync(sourcePath, destPath);
        console.log(`Файл скопирован из ${sourcePath} в ${destPath}`);
        return true;
    } catch (error) {
        console.error(`Ошибка копирования файла:`, error.message);
        return false;
    }
}

function createDirSync(dirPath) {
    try {
        fs.mkdirSync(dirPath, { recursive: true });
        console.log(`Папка ${dirPath} создана`);
        return true;
    } catch (error) {
        console.error(`Ошибка создания папки ${dirPath}:`, error.message);
        return false;
    }
}

function removeDirSync(dirPath) {
    try {
        fs.rmSync(dirPath, { recursive: true, force: true });
        console.log(`Папка ${dirPath} удалена`);
        return true;
    } catch (error) {
        console.error(`Ошибка удаления папки ${dirPath}:`, error.message);
        return false;
    }
}

function getAllFilesSync(rootDir = __dirname) {
    const ignoreDirs = ['node_modules', '.git', '.vscode', 'dist', 'build'];
    const result = [];
    function scanDir(currentPath) {
        try {
            const items = fs.readdirSync(currentPath);
            for (const item of items) {
                const fullPath = path.join(currentPath, item);
                const stat = fs.statSync(fullPath);
                
                if (stat.isDirectory() && ignoreDirs.includes(item)) {
                    continue;
                }
                
                if (stat.isDirectory()) {
                    scanDir(fullPath);
                } else {
                    if (item.endsWith('.txt') || item.endsWith('.json') || item.endsWith('.rtf')) {
                        result.push(fullPath);
                    }
                }
            }
        } catch (error) {
            console.error(`Ошибка сканирования директории ${currentPath}:`, error.message);
        }
    }
    scanDir(rootDir);
    console.log(`Найдено ${result.length} файлов`);
    return result;
}

function cleanProjectSync(rootDir = __dirname) {
    const ignoreDirs = ['node_modules', '.git', '.vscode'];
    const ignoreFiles = ['.gitignore', '.env', 'package.json', 'package-lock.json'];
    function cleanDir(currentPath) {
        try {
            const items = fs.readdirSync(currentPath);
            
            for (const item of items) {
                const fullPath = path.join(currentPath, item);
                const stat = fs.statSync(fullPath);
                
                if (ignoreDirs.includes(item) || ignoreFiles.includes(item)) {
                    continue;
                }
                
                if (stat.isDirectory()) {
                    cleanDir(fullPath);
                    const remaining = fs.readdirSync(fullPath);
                    if (remaining.length === 0) {
                        fs.rmdirSync(fullPath);
                    }
                } else {
                    fs.unlinkSync(fullPath);
                }
            }
        } catch (error) {
            console.error(`Ошибка очистки директории ${currentPath}:`, error.message);
        }
    }
    console.log('Начинаю очистку проекта...');
    cleanDir(rootDir);
    console.log('Очистка проекта завершена');
}

module.exports = {
    writeFileSync,
    readFileSync,
    rewriteFileSync,
    clearFileSync,
    cleanFileNoiseSync,
    copyFileSync,
    createDirSync,
    removeDirSync,
    getAllFilesSync,
    cleanProjectSync
};