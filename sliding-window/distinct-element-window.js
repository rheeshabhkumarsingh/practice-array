let nums= [1,2,1,3,4,2,3]
let k = 4

let length = []
let count = {}

for(let i=0; i<k; i++) {
    count[nums[i]] = count[nums[i]] + 1 || 1;
}
length.push(Object.keys(count).length)

for(let i=k; i< nums.length; i++) {
    count[nums[i]] = count[nums[i]]+1 || 1;
    count[nums[i-k]] = count[nums[i-k]] - 1;
    if(count[nums[i-k]]<1) {
        delete count[nums[i-k]];
    }
    length.push(Object.keys(count).length);
}

console.log(length)