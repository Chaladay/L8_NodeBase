function sortStringsIgnoreSpaces(arr) {
    const result = arr.map(str => ({
        original: str,
        cleaned: str.replace(/\s/g, '')
    }));
    result.sort((a, b) => a.cleaned.localeCompare(b.cleaned));
    return result.map(item => item.original);
}
module.exports = { sortStringsIgnoreSpaces };