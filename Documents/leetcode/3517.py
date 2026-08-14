#3517. Smallest Palindromic Rearrangement I
#You are given a palindromic string s.
#Return the lexicographically smallest palindromic permutation of s
from collections import Counter
class Solution(object):
    def smallestPalindrome(self, s):
        """
        :type s: str
        :rtype: str
        """
        freq = Counter(s)
        left = []
        middle = ""
        for ch in sorted(freq.keys()):
            left.append(ch * (freq[ch] // 2))
            if freq[ch] % 2 == 1:
                middle = ch
        left = "".join(left)
        return left + middle + left[::-1]