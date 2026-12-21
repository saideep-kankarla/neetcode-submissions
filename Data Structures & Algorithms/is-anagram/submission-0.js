class Solution {
    /**
     * @param {string} s
     * @param {string} t
     * @return {boolean}
     * Input: s = "racecar", t = "carrace" // true
        Input: s = "jar", t = "jam" // false
     */
    isAnagram(s, t) {
        if (s.length !== t.length) return false;

        const fCounter1 = new Map();
        const fCounter2 = new Map();

        const genericFrq = (str, counter) => {
            for (const s of str) {
                counter.set(s, (counter.get(s) || 0) + 1);
            }
        };

        genericFrq(s, fCounter1);
        genericFrq(t, fCounter2);

        // compare two maps
        let i = 0;
        while (i < s.length) {
            if (fCounter1.get(s[i]) !== fCounter2.get(s[i])) {
                return false;
            }
            i++;
        }

        return true;
    }
}
