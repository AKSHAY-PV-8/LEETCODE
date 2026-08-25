function countSmallNumbers(nums) {

    const result = [];

    for (let i = 0; i < nums.length; i++) {
        let count = 0;
        for (let j = 0; j < i; j++) {
            if (nums[i] > nums[j]) count++
        }
        result[i] = count
    }
    return result

}

function goodPairs(nums) {
    let count = 0;

    for (let i = 0; i < nums.length - 1; i++) {

        for (let j = i + 1; j < nums.length; j++) {
            if (nums[i] === nums[j] && i < j) count++;
        }
    }
    return count;
}

function subArraySumEqualsK(nums, range) {
    const prefix = [0];

    for (let i = 0; i < nums.length; i++) {
        prefix.push(prefix[i] + nums[i]);
    }

    const [i, j] = range;
    return prefix[j + 1] - prefix[i];
}

// const nums = [-2, 0, 3, -5, 2, -1]
// const range = [0, 5]


// console.log(subArraySumEqualsK(nums, range))

function subArraySumEqualsK(nums, k) {
    let seen = new Map();
    seen.set(0, 1); // empty prefix (sum 0) seen once, before we start

    let count = 0;
    let prefixSum = 0;

    for (let num of nums) {
        prefixSum += num;

        const needed = prefixSum - k;
        if (seen.has(needed)) {
            count += seen.get(needed);
        }

        seen.set(prefixSum, (seen.get(prefixSum) || 0) + 1);
    }

    return count;
}

// const nums = [1, 3, 4, 2, 5];
// const k = 7;
// console.log(subArraySumEqualsK(nums, k)); // 1

function pivotIndex(nums) {
    const totalSum = nums.reduce((a, b) => a + b, 0);

    let leftSum = 0;

    for (let i = 0; i < nums.length; i++) {
        const rightSum = totalSum - nums[i] - leftSum;
        if (rightSum === leftSum) {
            return i;
        }
        leftSum += nums[i];
    }

    return - 1;
}

// const nums = [1, 7, 3, 6, 5, 6]
// console.log(pivotIndex(nums))

function productExceptSelf(nums) {
    const n = nums.length;
    const result = new Array(n).fill(1);

    let prefix = 1;

    for(let i = 0; i < nums.length; i++){
        result[i] = prefix;
        prefix *= nums[i];
    }

    let suffix = 1;

    for(let i = n - 1; i >= 0; i--){
        result[i] *= suffix;
        suffix *= nums[i]
    }
    return result

}

// const nums = [1, 2, 3, 4];
// console.log(productExceptSelf(nums))

function findMaxLength(nums) {
    const seen = new Map();

    seen.set(0, -1);

    let prefixSum = 0;
    let maxLen = 0;

    for(let i = 0; i < nums.length; i++){
        prefixSum += nums[i] === 1 ? 1 : -1;

        if(seen.has(prefixSum)){
            maxLen = Math.max(maxLen, i - seen.get(prefixSum));
        }else{
            seen.set(prefixSum, i)
        }
    }

    return maxLen;
}

const nums = [0,1,0];
console.log(findMaxLength(nums))

function checkSubarraySum(nums, k) {
  const seen = new Map();
  seen.set(0, -1); 
  let runningSum = 0;

  for (let i = 0; i < nums.length; i++) {
    runningSum += nums[i];
    const remainder = ((runningSum % k) + k) % k; 
  

    if (seen.has(remainder)) {
      const firstIndex = seen.get(remainder);
      if (i - firstIndex >= 2) {
        return true;
      }

    } else {
      seen.set(remainder, i);
    }
  }

  return false;
}


console.log(checkSubarraySum([23,2,4,6,7], 6));  
console.log(checkSubarraySum([23,2,6,4,7], 6));  
console.log(checkSubarraySum([23,2,6,4,7], 13)); 