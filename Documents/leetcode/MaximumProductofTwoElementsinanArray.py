#1464Maximum Product of Two Elements in an Array
#Given the array of integers nums, you will choose two different indices i and j of that array. Return the maximum value of (nums[i]-1)*(nums[j]-1)
class Solution(object):
    def maxProduct(self, nums):
        first = second = 0

        for num in nums:
            if num > first:
                second = first
                first = num
            elif num > second:
                second = num

        return (first - 1) * (second - 1)