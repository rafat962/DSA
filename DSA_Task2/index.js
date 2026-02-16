/**
 * @param {number[]} nums
 * @return {void}
 */
var sortColors = function (nums) {
    const sort = (low, high) => {
        if (low >= high) return;

        let pivot = nums[high];
        let i = low;

        for (let j = low; j < high; j++) {
            if (nums[j] <= pivot) {
                [nums[i], nums[j]] = [nums[j], nums[i]];
                i++;
            }
        }

        [nums[i], nums[high]] = [nums[high], nums[i]];

        sort(low, i - 1);
        sort(i + 1, high);
    };

    sort(0, nums.length - 1);
};
// ==================== Test Cases ================

const test1 = [2, 0, 2, 1, 1, 0];
sortColors(test1);
console.log("Test 1:", test1); // Expected: [0, 0, 1, 1, 2, 2]

const test2 = [2, 0, 1];
sortColors(test2);
console.log("Test 2:", test2); // Expected: [0, 1, 2]
