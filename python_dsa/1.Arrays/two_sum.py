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