/** 
 * Q18. Longest Subarray With At Most K Zeros
Example
nums = [1,1,0,0,1,1,1]
k = 1

Output:
4

Very important.

This leads directly to:
Max Consecutive Ones III

on LeetCode.
*/

function kZeros(nums, k){
    let zeroCount = 0, pleft = 0, max = 0;
    for(let i = 0; i< nums.length; i++) {
        if(nums[i] === 0) zeroCount++;

        while(zeroCount>k) {
            if(nums[pleft] === 0) zeroCount--;
            pleft++;
        }
        max = Math.max(max, i-pleft+1)
    }
    console.log(max)
}

kZeros([1,1,0,0,1,1,1], 1)