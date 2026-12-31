// See https://aka.ms/new-console-template for more information
using Arrays;

Solution solution = new Solution();
int[] result1 = solution.TwoSum(new int[] { 2, 7, 11, 15 }, 9);
int[] result2 = solution.TwoSumTwoPointer(new int[] { 2, 7, 11, 15 }, 9);
Console.WriteLine($"TwoSum result: [{result1[0]}, {result1[1]}]");  // Output: [0, 1]
Console.WriteLine($"TwoSumTwoPointer result: [{result2[0]}, {result2[1]}]");  // Output: [0, 1]

int maxProfit = solution.MaxProfit(new int[] { 7, 1, 5, 3, 6, 4 });
Console.WriteLine($"MaxProfit result: {maxProfit}");  // Output: 5
Console.WriteLine("Hello, World!");

int[] productExceptSelf = solution.ProductExceptSelf(new int[] { 1, 2, 3, 4 });
Console.WriteLine($"ProductExceptSelf result: [{string.Join(", ", productExceptSelf)}]");  // Output: [24, 12, 8, 6]
