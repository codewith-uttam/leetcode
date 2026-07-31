/**
 * @param {string} word
 * @return {number}
 */
var minimumPushes = function (word) {
    const freq = new Array(26).fill(0);
    
    // Count frequencies of each character
    for (let i = 0; i < word.length; i++) {
        freq[word.charCodeAt(i) - 97]++;
    }
    
    // Sort frequencies in descending order to assign the most frequent chars to the cheapest positions
    freq.sort((a, b) => b - a);
    
    let totalPushes = 0;
    
    for (let i = 0; i < 26; i++) {
        if (freq[i] === 0) break; // No more characters
        // First 8 characters cost 1 push, next 8 cost 2 pushes, etc.
        totalPushes += freq[i] * (Math.floor(i / 8) + 1);
    }
    
    return totalPushes;
};

console.log(minimumPushes("abcdaecb"));