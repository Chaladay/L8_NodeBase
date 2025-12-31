const { fetchData } = require('./modules/fetchData');
const { sortStringsIgnoreSpaces } = require('./modules/sortStrings');
const fsModule = require('./modules/fileSystem');
async function main() {
    const result = await fetchData('users');
    if (result.error) {
        console.error('Ошибка:', result.error.message);
        return;
    }
    const userNames = result.data.map(user => user.name);
    const sortedNames = sortStringsIgnoreSpaces(userNames);
    const usersDir = './users';
    fsModule.createDirSync(usersDir);
    const namesContent = sortedNames.join('\n');
    const emailsContent = result.data
        .map(user => user.email)
        .join('\n');
    fsModule.writeFileSync(`${usersDir}/names.txt`, namesContent);
    fsModule.writeFileSync(`${usersDir}/emails.txt`, emailsContent);
    console.log('Готово');
}
main().catch(console.error);