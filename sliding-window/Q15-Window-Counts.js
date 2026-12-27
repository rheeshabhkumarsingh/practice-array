/*
Level 4: Variable Window + Counts
Goal:
Learn shrinking based on count.
Q15. Longest Subarray With At Most K Even Numbers
Example
nums = [1,2,4,5,6,7]
k = 2

Output:
4
*/

function windowCount(nums, k) {
    let evenCount = 0;
    let pLeft = 0;
    let max = 0;
    for(let i =0; i<nums.length; i++) {
        if(nums[i]%2 == 0) {
            evenCount++;
        }
        while(evenCount>k){
            if(nums[pLeft] % 2 === 0) evenCount--;
            pLeft++
        }
        max = Math.max(max, i-pLeft+1)
    }
    console.log(max)
}
windowCount([1,2,4,5,6,7], 2)
windowCount([2,1,1,6,1,8,7,1,1,1,2], 2)

