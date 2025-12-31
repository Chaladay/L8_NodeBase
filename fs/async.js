const fs = require('fs/promises');
const path = require('path');

async function writeFileAsync(filePath, data) {
    try {
        await fs.writeFile(filePath, data);
        console.log(`Файл ${filePath} успешно записан`);
        return true;
    } catch (error) {
        console.error(`Ошибка записи в файл ${filePath}:`, error.message);
        return false;
    }
}

async function readFileAsync(filePath) {
    try {
        const data = await fs.readFile(filePath, 'utf8');
        console.log(`Файл ${filePath} успешно прочитан`);
        return data;
    } catch (error) {
        console.error(`Ошибка чтения файла ${filePath}:`, error.message);
        return null;
    }
}

async function rewriteFileAsync(filePath, newData) {
    return writeFileAsync(filePath, newData);
}

async function clearFileAsync(filePath) {
    return writeFileAsync(filePath, '');
}

async function cleanFileNoiseAsync(filePath) {
    try {
        let content = await fs.readFile(filePath, 'utf8');
        content = content.replace(/\d/g, '');
        content = content.toLowerCase();
        await fs.writeFile(filePath, content);
        console.log(`Файл ${filePath} очищен от шума`);
        return content;
    } catch (error) {
        console.error(`Ошибка очистки файла ${filePath}:`, error.message);
        return null;
    }
}

async function copyFileAsync(sourcePath, destPath) {
    try {
        await fs.copyFile(sourcePath, destPath);
        console.log(`Файл скопирован из ${sourcePath} в ${destPath}`);
        return true;
    } catch (error) {
        console.error(`Ошибка копирования файла:`, error.message);
        return false;
    }
}

async function createDirAsync(dirPath) {
    try {
        await fs.mkdir(dirPath, { recursive: true });
        console.log(`Папка ${dirPath} создана`);
        return true;
    } catch (error) {
        console.error(`Ошибка создания папки ${dirPath}:`, error.message);
        return false;
    }
}

async function removeDirAsync(dirPath) {
    try {
        await fs.rm(dirPath, { recursive: true, force: true });
        console.log(`Папка ${dirPath} удалена`);
        return true;
    } catch (error) {
        console.error(`Ошибка удаления папки ${dirPath}:`, error.message);
        return false;
    }
}

async function getAllFilesAsync(rootDir = __dirname) {
    const ignoreDirs = ['node_modules', '.git', '.vscode', 'dist', 'build'];
    const result = [];
    async function scanDir(currentPath) {
        try {
            const items = await fs.readdir(currentPath);
            
            for (const item of items) {
                const fullPath = path.join(currentPath, item);
                const stat = await fs.stat(fullPath);
                
                if (stat.isDirectory() && ignoreDirs.includes(item)) {
                    continue;
                }
                
                if (stat.isDirectory()) {
                    await scanDir(fullPath);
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
    await scanDir(rootDir);
    console.log(`Найдено ${result.length} файлов`);
    return result;
}
async function cleanProjectAsync(rootDir = __dirname) {
    const ignoreDirs = ['node_modules', '.git', '.vscode'];
    const ignoreFiles = ['.gitignore', '.env', 'package.json', 'package-lock.json'];
    async function cleanDir(currentPath) {
        try {
            const items = await fs.readdir(currentPath);
            
            for (const item of items) {
                const fullPath = path.join(currentPath, item);
                const stat = await fs.stat(fullPath);
                
                if (ignoreDirs.includes(item) || ignoreFiles.includes(item)) {
                    continue;
                }
                
                if (stat.isDirectory()) {
                    await cleanDir(fullPath);
                    const remaining = await fs.readdir(fullPath);
                    if (remaining.length === 0) {
                        await fs.rmdir(fullPath);
                    }
                } else {
                    await fs.unlink(fullPath);
                }
            }
        } catch (error) {
            console.error(`Ошибка очистки директории ${currentPath}:`, error.message);
        }
    }
    console.log('Начинаю очистку проекта...');
    await cleanDir(rootDir);
    console.log('Очистка проекта завершена');
}

module.exports = {
    writeFileAsync,
    readFileAsync,
    rewriteFileAsync,
    clearFileAsync,
    cleanFileNoiseAsync,
    copyFileAsync,
    createDirAsync,
    removeDirAsync,
    getAllFilesAsync,
    cleanProjectAsync
};