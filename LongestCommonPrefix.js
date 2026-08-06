/**
 * @param {string[]} strs
 * @return {string}
 */
var longestCommonPrefix = function (strs) {

    // If array is empty, return empty string
    if (strs.length === 0) {
        return "";
    }

    // Start with the first string as the prefix
    let prefix = strs[0];

    // Iterate through the rest of the strings
    for (let i = 1; i < strs.length; i++) {
        // While the current string doesn't start with the prefix
        while (strs[i].indexOf(prefix) !== 0) {
            // Remove the last character from the prefix
            prefix = prefix.substring(0, prefix.length - 1);
            // If prefix becomes empty, there's no common prefix
            if (prefix === "") {
                return "";
            }
        }
    }

    return prefix;
};