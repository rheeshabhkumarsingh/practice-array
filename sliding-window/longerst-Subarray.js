/*
Q12. Longest Subarray With Sum ≤ K
Example
nums = [1,2,1,0,1,1,0]
k = 4

Output:
5
*/

function longestSubarray(nums, k) {
    let sum =0;
    let pLeft = 0;
    let max = -Infinity;

    for(let i=0; i<nums.length; i++) {
        sum = sum + nums[i];
        while(sum>k){
            sum = sum - nums[pLeft];
            pLeft++;
        }
        if(sum <= k) {
            max = Math.max(max, i-pLeft +1);
        }
    }
    console.log(max)
}

longestSubarray([1,2,1,0,1,1,0], 4)