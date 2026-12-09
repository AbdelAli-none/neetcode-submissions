class Solution {
    /**
     * @param {number[][]} matrix
     * @param {number} target
     * @return {boolean}
     */
    searchMatrix(matrix, target) {
        const rows = matrix.length,
            cols = matrix[0].length;
        let l = 0;
        let r = rows * cols - 1;
        while (l <= r) {
            let mid = l + Math.floor((r - l) / 2);
            let currentRow = Math.floor(mid / cols);
            let currentCol = mid % cols;
            let val = matrix[currentRow][currentCol];
            if (val === target) {
                return true;
            } else if (val > target) {
                r = mid - 1;
            } else {
                l = mid + 1;
            }
        }
        return false;
    }
}
