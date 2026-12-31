/**
 * Q23. Count Distinct Characters In Every Window Of Size K
Example
s = "aabcbc"
k = 3

Output:
[2,3,2,2]
 */

function distinctChar(s, k) {
    let distinct = []
    let charCount = new Map()

    for(let i = 0;i<k; i++) {
        charCount.set(s[i], (charCount.get(s[i]) ?? 0)+1)
    }
    distinct.push(charCount.size)

    for(let i = k; i<s.length; i++) {
        charCount.set(s[i], (charCount.get(s[i]) ?? 0)+1)
        charCount.set(s[i-k], charCount.get(s[i-k]) - 1)

        if(charCount.get(s[i-k]) === 0) {
            charCount.delete(s[i-k])
        }

        distinct.push(charCount.size)
    }

    return distinct;
}

console.log(distinctChar("aabcbc", 3))