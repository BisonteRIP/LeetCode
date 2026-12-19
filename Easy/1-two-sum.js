/**
 * LeetCode #1: Two Sum
 * Difficulty: Easy
 * Language: Javascript
 * Date: 2026-12-19T22:42:41.862Z
 */

/**
 * @param {number[]} nums
 * @param {number} target
 * @return {number[]}
 */
var twoSum = function(nums, target) {
    let newArrays = [];
  for (let i = 0; i < nums.length; i++) {
        for (let j = i + 1; j < nums.length; j++) {
            if ((nums[i] + nums[j]) === target) {
                newArrays.push(i);
                newArrays.push(j);
                return newArrays;
            }
        }
    }
};