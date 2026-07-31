function LongestPalindromicSubstring(string) {

    function isPalindrom(left, right, array) {
        while(left <= right){
            if(array[left] !== array[right]){
                return false
            }
            left ++
            right --
        }
        return true
    };

    let longestString;
    let left = 0;


    for (let right = 1; right < string.length; right++) {
        if(isPalindrom(left,right,string)){
            longestString = longestString.length < right - left + 1 ? longestString = string.slice(left,right) : longestString;
        }else{
            left ++;
        }
    }

    return longestString

}

const string = "baba"

console.log(LongestPalindromicSubstring(string))