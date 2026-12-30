/**
 * Q21. Count Substrings Of Length K
Example
s = "abcdef"
k = 3

Output:
4

Substrings:
abc
bcd
cde
def
 */

function substringCount(s, k) {
    let count = 0;
    for(let i = k-1; i<s.length;i++) {
        count ++;
    }
    console.log(count)
    //direct solution
    //count value is n-k+1 => s.length - k +1
}
substringCount("abcdef", 3)