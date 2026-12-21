class Solution {
    /**
     * @param {string[]} strs
     * @return {string[][]}
     */
    groupAnagrams(strs) {
        const map = new Map();

        for (const str of strs) {
            const arr = new Array(26).fill(0);
            for (const char of str) {
                const charCode = char.charCodeAt(0) - 97;
                arr[charCode] += 1;
            }
            const strKey = arr.join("#");
            let group = map.get(strKey);
            //  map.set(strKey, Array.isArray(group) ? [...group, str] : [str]);

            if (!group) {
                group = [];
                map.set(strKey, group);
            }
            group.push(str);
        }

        return Array.from(map.values());
    }
}
