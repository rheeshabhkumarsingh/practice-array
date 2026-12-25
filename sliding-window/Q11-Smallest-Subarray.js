/*
Q11. Smallest Subarray With Sum ≥ Target
Example
nums = [2,3,1,2,4,3]
target = 7

Output:
2

Subarray:
[4,3]
*/

function smallestSubarray(nums, target) {
    let sum = 0;
    let pLeft = 0;
    let outputArray;
    for(let i = 0; i< nums.length; i++) {
        sum = sum + nums[i];
        while(sum>= target) {
            outputArray = i-pLeft +1;
            sum = sum - nums[pLeft];
            pLeft++;
        }
    }
    console.log(outputArray)
}
smallestSubarray([2,3,1,2,4,3], 7)