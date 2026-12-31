namespace Arrays
{
    public partial class Solution
    {
        public int[] TwoSum(int[] nums, int target)
        {
            Dictionary<int, int> numdict = [];
            for (int i = 0; i < nums.Length; i++)
            {
                int complement = target - nums[i];
                if (numdict.ContainsKey(complement))
                {
                    return [numdict[complement], i];
                }
                numdict[nums[i]] = i;
            }

            return [];
        }
        public int[] TwoSumTwoPointer(int[] nums, int target)
        {
            int left =0;
            int right = nums.Length -1;
            while (left< right)
            {
               int  sum = nums[left] +nums[right];
               if (sum == target){
                return [left, right];
                }
                else if (sum < target)
                {
                    left +=1;
                }
                else
                {
                    right -=1;
                }
             }
            return [];
        }
    }
}