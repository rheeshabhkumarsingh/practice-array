/*Q10. Maximum Frequency Element In Every Window
nums = [1,2,2,3,2]
k = 3

Output:
[2,2,2]
*/

function maxFrequencyWindow(nums, k) {
    let frequencyCount = {}
    let output = []
    let max = -Infinity;
    let maxElement;
    for(let i = 0; i<k ; i++) {
         frequencyCount[nums[i]] =  frequencyCount[nums[i]] + 1 || 1;
        if( frequencyCount[nums[i]]> max) {
            max =  frequencyCount[nums[i]];
            maxElement = nums[i];
        }
    }
    output.push(maxElement)

    for(let i = k; i<nums.length; i++) {
         frequencyCount[nums[i]] =  frequencyCount[nums[i]] + 1 || 1;
        frequencyCount[nums[i-k]] = frequencyCount[nums[i-k]] - 1;
        if( frequencyCount[nums[i]]> max) {
            max =  frequencyCount[nums[i]];
            maxElement = nums[i];
            output.push(maxElement)
        }
    }

    console.log(output)
}

maxFrequencyWindow([1,2,2,3,2], 3)

//wrong implementatin ... need to revisit

/*
gemini code:

function maxFrequencyInWindows(nums, k) {
  if (k <= 0 || k > nums.length) return [];

  const freq = new Map(); // element -> current frequency in window
  const countOfFreq = new Array(k + 1).fill(0); // frequency -> how many distinct elements have it
  const result = [];
  let maxFreq = 0;

  for (let i = 0; i < nums.length; i++) {
    // 1. Add incoming element
    const val = nums[i];
    const oldF = freq.get(val) || 0;
    const newF = oldF + 1;

    freq.set(val, newF);
    if (oldF > 0) countOfFreq[oldF]--;
    countOfFreq[newF]++;
    if (newF > maxFreq) maxFreq = newF;

    // 2. Remove outgoing element once window exceeds size k
    if (i >= k) {
      const outVal = nums[i - k];
      const outOldF = freq.get(outVal);
      const outNewF = outOldF - 1;

      countOfFreq[outOldF]--;
      if (outNewF === 0) {
        freq.delete(outVal);
      } else {
        freq.set(outVal, outNewF);
        countOfFreq[outNewF]++;
      }

      if (countOfFreq[maxFreq] === 0) {
        maxFreq--;
      }
    }

    // 3. Record answer once the first full window is formed
    if (i >= k - 1) {
      result.push(maxFreq);
    }
  }

  return result;
}

// Example
console.log(maxFrequencyInWindows([1, 2, 2, 3, 2], 3)); // [2, 2, 2]
*/