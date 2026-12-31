class Solution:
    def maxProfit(self, prices: list[int]) -> int:
        max_profit = 0
        min_price = prices[0]
        for price in prices:
            if min_price > price:
                min_price = price 
            elif price - min_price > max_profit:
                max_profit = price - min_price
        return max_profit
        
solution = Solution()
prices = [7,1,5,3,6,4]
print(solution.maxProfit(prices))