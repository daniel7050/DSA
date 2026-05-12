/**
 * @param {number} n
 * @return {boolean}
 */
var isHappy = function(n) {
    let happy = new Set()
    while(n !== 1) {
        sum = 0;
        while(n>0) {
            sum += (n%10) * (n%10)
            n = Math.floor(n/10)
        }
        if(happy.has(sum)) {
            return false
        } else {
            happy.add(sum)
            n = sum
        }
    }
    return true
};