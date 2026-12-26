/**
 Q13. Longest Consecutive Positive Segment
Example
nums = [1,2,-1,3,4,5,-2]

Output:
3

Segment:
[3,4,5]
 */

function positiveSegment(nums) {
    let count = 0;
    let pLeft = 0;
    while(nums[pLeft] < 1) {
        pLeft++;
    }
    for(let i=pLeft; i<nums.length; i++) {
        if(nums[i] > 0) {
            count = Math.max(count, i-pLeft+1)
        }
        else {
            pLeft = i+1;
        }
    }
    console.log(count)
}

positiveSegment([1,2,-1,3,4,5,-2])
positiveSegment([0,0,0,0,-2])
positiveSegment([0,0,0,0,1])
