function validPalindrome(string) {
    string = string.replace(/[^a-zA-Z]/g, "").toLowerCase();

    let left = 0;
    let right = string.length - 1;

    while (left < right) {
        if (string[left] !== string[right]) {
            return false
        }

        left++;
        right--;
    }
    return true

}

console.log(validPalindrome("A man, a plan, a canal: Panama"))



