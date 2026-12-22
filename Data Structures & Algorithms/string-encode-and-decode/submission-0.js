class Solution {
    /**
     * @param {string[]} strs
     * @return {string}
     */
    encode(strs) {
        let encStr = "";
        for (const str of strs) {
            encStr += `${str.length}#${str}`;
        }
        return encStr;
    }

    /**
     * @param {string} str
     * @returns {string[]}
     * console.log(decode('11#Hello World3#a#b3#   '));
     */
    decode(str) {
        if (!str) return [];
        let i = 0;
        const res = [];
        while (i < str.length) {
            let j = i;
            while (str[j] !== "#") {
                j++;
            }
            const len = Number(str.slice(i, j));
            const subStr = str.slice(j + 1, j + 1 + len);
            res.push(subStr);
            i = j + 1 + len;
        }
        return res;
    }
}
