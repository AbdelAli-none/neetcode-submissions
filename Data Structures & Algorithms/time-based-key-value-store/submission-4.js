class TimeMap {
    constructor() {
        this.keyStore = new Map();
    }

    /**
     * @param {string} key
     * @param {string} value
     * @param {number} timestamp
     * @return {void}
     */
    set(key, value, timestamp) {
        if (!this.keyStore.get(key)) {
            this.keyStore.set(key, []);
        }
        this.keyStore.get(key).push([value, timestamp]);
    }

    /**
     * @param {string} key
     * @param {number} timestamp
     * @return {string}
     */
    get(key, timestamp) {
        const entries = this.keyStore.get(key);
        if (!entries) {
            return "";
        }
        let l = 0,
            r = entries.length - 1,
            res = "";

        while (l <= r) {
            let mid = l + Math.floor((r - l) / 2);
            const [valMid, timeMid] = entries[mid];
            if (timeMid <= timestamp) {
                res = valMid;
                l = mid + 1;
            } else {
                r = mid - 1;
            }
        }
        return res;
    }
}
