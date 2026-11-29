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
        while(l <= r) {
            let mid = Math.floor((l + r) / 2);
            let totalHours = piles.reduce((acc, cur) => acc + Math.ceil(cur / mid), 0);
            if(totalHours <= h) {
                res = mid;
                r = mid - 1;
            } else if(totalHours > h) {
                l = mid + 1;
            } else {
                r = mid - 1;
            }
        }
        return res;
    }
}
