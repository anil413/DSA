class Solution:
    def productExceptSelf(self, nums: list[int]) -> list[int]:
        n = len(nums)
        answer = [1] * n
        prefix = 1
        for i in range(n):
            answer[i] = prefix
            prefix *= nums[i]
        suffix = 1
        for i in range(n - 1, -1, -1):
            answer[i] *= suffix
            suffix *= nums[i]
        return answer

sol= Solution()
nums = [1, 2, 3, 4]
solution = sol.productExceptSelf(nums)
print(solution)  # Output: [24, 12, 8, 6]
