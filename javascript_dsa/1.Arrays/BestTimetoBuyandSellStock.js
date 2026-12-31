/**
 * @param {number[]} prices
 * @return {number}
 */
var maxProfit = function (prices) {
    let max_profit = 0
    let min_price = prices[0]
    for (let i = 0; i < prices.length; i++) {
        if (min_price > prices[i]) {
            min_price = prices[i]
        } else if (prices[i] - min_price > max_profit) {
            max_profit = prices[i] - min_price
        }


    }
    return max_profit;

};

console.log(maxProfit([7, 1, 5, 3, 6, 4])); // Output: 5