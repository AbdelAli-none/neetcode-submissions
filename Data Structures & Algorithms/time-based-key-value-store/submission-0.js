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
        if (!this.keyStore.has(key)) {
            this.keyStore.set(key, []);
        }
        this.keyStore.get(key).push([timestamp, value]);
    }

    /**
     * @param {string} key
     * @param {number} timestamp
     * @return {string}
     */
    get(key, timestamp) {
        let entries = this.keyStore.get(key)
        if(!entries) {
            return ""
        }

        let l = 0, r = entries.length - 1, res = "";
        while(l <= r) {
            let mid = l + Math.floor((r - l) / 2);
            const [midTime, midVal] = entries[mid];
            if(midTime <= timestamp) {
                res = midVal;
                l = mid + 1;
            } else{ 
                r = mid - 1;
            }
        }
        return res;
    }
}

