class Solution {
    /**
     * @param {number[]} piles
     * @param {number} h
     * @return {number}
     */
    minEatingSpeed(piles, h) {
        let l = 1;
        let r = Math.max(...piles);
        let res = r;
        while (l <= r) {
            let mid = Math.floor((l + r) / 2);
            let totalHours = calcHours(piles, mid);
            if (totalHours <= h) {
                res = mid;
                r = mid - 1;
            } else if (totalHours > h) {
                l = mid + 1;
            } else {
                r = mid - 1;
            }
        }
        return res;
    }
}

function calcHours(arr, mid) {
    let sum = 0;
    for (let num of arr) {
        sum += Math.ceil(num / mid);
    }
    return sum;
}
