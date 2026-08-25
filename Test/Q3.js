function MaximumSumSubarraySize(nums, k) {
    let windowSum = 0
    for (let i = 0; i < k; i++) windowSum += nums[i];
    let maxSum = windowSum;

    for (let right = k; right < nums.length; right++) {
        windowSum += nums[right] - nums[right - k];
        maxSum = Math.max(windowSum, maxSum)
    }

    return maxSum;

}
// const nums = [2,3,4,1,5];
// const k = 2;
// console.log(MaximumSumSubarraySize(nums, k));


function longestUnique(string) {
    let left = 0;
    let maxLength = 0;
    let seen = new Map();


    for (let right = 0; right < string.length; right++) {
        const ch = string[right];

        if (seen.has(ch)) {
            left = seen.get(ch) + 1
        }

        seen.set(ch, right);
        maxLength = Math.max(maxLength, right - left + 1)
    }

    return maxLength;
}

// const s = "abcabcbb";
// console.log(longestUnique(s))

function MinimumSizeSubarraySum(nums, k) {
    let left = 0;
    let minLength = Infinity;
    let sum = 0;

    for (let right = 0; right < nums.length; right++) {
        sum += nums[right];
        while (sum >= k) {
            minLength = Math.min(minLength, right - left + 1);
            sum -= nums[left];
            left++;
        }
    }
    return minLength
}

// const nums = [2, 3, 1, 2, 4, 3];
// const k = 7;
// console.log(MinimumSizeSubarraySum(nums, k));


