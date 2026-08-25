function twoSum(numbers, target) {
    let left = 0;
    let right = numbers.length - 1;

    while (left < right) {
        const sum = numbers[left] + numbers[right];

        if (sum === target) return [left + 1, right + 1];
        if (sum < target) left++;
        else right--;
    }

    return [];
}

function validPalindrome(string) {
    const cleanedString = string.replace(/[^a-zA-Z]/g, '').toLowerCase();

    let left = 0;
    let right = cleanedString.length - 1;

    while (left < right) {
        if (cleanedString[left] !== cleanedString[right]) return false;
        left++;
        right--;
    }

    return true
}

function containerWithMostWater(height) {
    let left = 0;
    let right = height.length - 1;
    let maxArea = 0;

    while (left < right) {

        let area = Math.min(height[left], height[right]) * (right - left);
        maxArea = Math.max(area, maxArea);

        if (height[left] <= height[right]) {
            left++;
        } else {
            right--;
        }
    }

    return maxArea

}

function removeDuplicates(array) {
    
}

const array = [0,0,1,1,1,2,2,3,3,4];
console.log(removeDuplicates(array))
