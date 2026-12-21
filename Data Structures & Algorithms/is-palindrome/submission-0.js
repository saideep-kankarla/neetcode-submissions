class Solution {
    /**
     * @param {string} s
     * @return {boolean}
     */
    isPalindrome(s) {
        const strictAlphaNumeric = (str) => {
            let result = "";

            for (const ch of str) {
                const code = ch.charCodeAt(0);
                const isDigit = code >= 48 && code <= 57;
                // 0-9
                const isUpper = code >= 65 && code <= 90;
                // A-Z
                const isLower = code >= 97 && code <= 122;
                // a-z

                if (isDigit || isUpper || isLower) {
                    result += ch;
                }
            }

            return result;
        };

        s = strictAlphaNumeric(s).replaceAll(" ", "").toLowerCase();

        const revStr = (s) => {
            let rev = [...s];
            let left = 0;
            let right = rev.length - 1;
            while (left < right) {
                let temp = rev[left];
                rev[left] = rev[right];
                rev[right] = temp;

                left++;
                right--;
            }

            return rev.join("");
        };

        if (s === revStr(s)) return true;

        return false;
    }
}
