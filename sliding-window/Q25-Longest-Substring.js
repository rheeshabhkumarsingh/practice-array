/**
 * Q25. Longest Substring With At Most K Distinct Characters
Example
s = "aaabbcc"
k = 2

Output:
5

Substring:
aaabb
 */

function longestSubstring(s, k) {
    let pleft = 0;
    let charCount = {};
    let max = 0;
    for(let i = 0; i<s.length; i++) {
        charCount[s[i]] = charCount[s[i]] + 1 || 1;
        while(Object.keys(charCount).length > k) {
            charCount[s[pleft]] -= 1;
            if(charCount[s[pleft]] === 0) { delete charCount[s[pleft]]}
            pleft ++;
        }
        max = Math.max(max, i-pleft+1)
    }
    return max;
}
console.log(longestSubstring("aaabbcc", 2))