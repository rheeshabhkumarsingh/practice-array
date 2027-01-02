/**
 * Q24. Find First Window With All Unique Characters
Example
s = "aabbcd"
k = 3

Output:
3

Window:
"bcd"
 */

// function uniqueWindow(s, k) {
//     let pLeft = 0;
//     let charCount = {}
//     let max = 0;
//     for(let i = 0;i<s.length; i++) {
//         while(charCount[s[i]]) {
//             charCount[s[pLeft]] -= 1;
//             if(charCount[s[pLeft]] === 0) delete charCount[s[pLeft]]
//             pLeft++;
//         }
//         charCount[s[i]] = 1
//         max = Math.max(max, i-pLeft+1)
//     }
//     return max;
// }
console.log(uniqueWindow("aabbcd", 3))
function uniqueWindow(s, k) {
    let pLeft = 0;
    let charCount = {};

    for(let i = 0; i<s.length; i++) {
        while(charCount[s[i]]){
            delete charCount[s[pLeft]];
            pLeft++;
        }
        charCount[s[i]] = 1;
        if((i-pLeft +1) === 3){
            return s.slice(pLeft, i+1)
        }
    }
}