/*
Q17. Longest Subarray With At Most K Negative Numbers
Example
nums = [1,-1,2,-2,3,-3]
k = 2

Output:
5
*/

function negativeNum(nums, k) {
    let pleft =0, negativeCount = 0, max = 0;
    for(let i =0;i<nums.length; i++) {
        if(nums[i]<0) negativeCount ++;
        while(negativeCount > k) {
            if(nums[pleft] < 0) negativeCount --;
            pleft++;
        }
        max = Math.max(max, i-pleft+1)
    }
    console.log(max)
}
negativeNum([1,-1,2,-2,3,-3], 2)