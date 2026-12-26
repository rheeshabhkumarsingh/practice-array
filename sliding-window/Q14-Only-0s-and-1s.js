/*
Q14. Longest Subarray Containing Only 0s and 1s
Example
nums = [1,1,0,0,1,1]

Output:
6
*/

function longestSubarray(num) {
    let count = 0;
    let max = 0;
    for(let i =0; i<num.length; i++) {
        if(num[i] === 0 || num[i] === 1) {
            count++;
            max = Math.max(max, count);
        }
        else {
            count = 0;
        }
    }
    console.log(max)
}
longestSubarray([1,1,0,0,1,1])