/**
 * Level 6: Frequency Map Window
These are still easy-medium bridge questions.
Q22. Longest Substring With At Most 2 Distinct Characters
Example
s = "eceba"

Output:
3

Substring:
ece
 */

function longestSubstring(s, k) {
    let charCount = {}
    let max = 0;
    pLeft = 0;
    for(let i =0; i<s.length; i++) {
        charCount[s[i]] = charCount[s[i]] + 1 || 1;
        
        while(Object.keys(charCount).length > k) {
            charCount[s[pLeft]] -= 1;
            if(charCount[s[pLeft]] === 0) {
                delete charCount[s[pLeft]]
            }
            pLeft++;
        }

        max = Math.max(max, i-pLeft+1)
    }
    console.log(max)
}
longestSubstring("eceba", 2)