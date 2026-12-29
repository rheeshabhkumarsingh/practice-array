/**
 * Q20. Longest Substring With At Most K Vowels
Example
s = "aeioubcdf"
k = 2

Output:
6
 */

function kVowels(s, k){
    let pleft = 0, max = 0, vowelcount = 0;
    const vowels = new Set(['a','e','i','o','u'])

    for(let i = 0; i< s.length; i++) {
        if(vowels.has(s[i].toLowerCase())) vowelcount++;
        
        while(vowelcount>k) {
            if(vowels.has(s[pleft])) vowelcount--;
            pleft ++;
        }
        max = Math.max(max, i-pleft+1)
    }
    console.log(max)
}
kVowels("aeioubcdf", 2)