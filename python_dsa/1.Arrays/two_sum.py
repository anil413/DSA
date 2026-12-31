class Solution:
    def twoSum(self, nums: list[int], target: int) -> list[int]:
        num_map = {}
        for i, num in enumerate(nums):
            complement = target - num
            if complement in num_map:
                return [num_map[complement], i]
            num_map[num] = i
        return []
    def twoSumTwoPointer(self, nums: list[int], target:int) ->list[int]:
        left, right = 0, len(nums) -1
        while left < right:
            current_sum = nums[left]+nums[right]
            if current_sum == target:
                return [left, right]
            elif current_sum <target:
                left +=1
            else:
                right -=1
        return []

solution = Solution()
solution1 = solution.twoSum([2,7,11,15], 9)
solution2 = solution.twoSumTwoPointer([2,7,11,15], 9)
print(solution1)  # Output: [0, 1]
print(solution2)  # Output: [0, 1]