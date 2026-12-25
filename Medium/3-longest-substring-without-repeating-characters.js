/**
 * LeetCode #3: Longest Substring Without Repeating Characters
 * Difficulty: Medium
 * Language: Javascript
 * Date: 2026-12-25T03:46:24.064Z
 */

/**
 * @param {string} s
 * @return {number}
 */
var lengthOfLongestSubstring = function(s) {
    let izquierda = 0;
    let maxLongitud = 0;
    const caracteres = new Set();

    for (let derecha = 0; derecha < s.length; derecha++) {
        while (caracteres.has(s[derecha])) {
            caracteres.delete(s[izquierda]);
            izquierda++;
        }

        caracteres.add(s[derecha]);
        maxLongitud = Math.max(maxLongitud, derecha - izquierda + 1);
    }

    return maxLongitud;
};