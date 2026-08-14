#You are given a palindromic string s and an integer k.

#Return the k-th lexicographically smallest palindromic permutation of s. If there are fewer than k distinct palindromic permutations, return an empty string.

#Note: Different rearrangements that yield the same palindromic string are considered identical and are counted once.

import collections

class Solution(object):
    def __init__(self):
        self.MAX = 10 ** 6 + 1

    def smallestPalindrome(self, s, k):
        count = collections.Counter(s)

        half = [0] * 26
        mid = ""

        for ch, freq in count.items():
            half[ord(ch) - ord("a")] = freq // 2
            if freq % 2:
                mid = ch

        if self._count(half) < k:
            return ""

        left = []
        m = sum(half)

        for _ in range(m):
            for i in range(26):
                if half[i] == 0:
                    continue

                half[i] -= 1
                ways = self._count(half)

                if ways >= k:
                    left.append(chr(i + ord("a")))
                    break
                else:
                    k -= ways
                    half[i] += 1

        left = "".join(left)
        return left + mid + left[::-1]

    def _count(self, cnt):
        total = sum(cnt)
        ans = 1

        for x in cnt:
            if x:
                ans *= self._nCk(total, x)
                if ans >= self.MAX:
                    return self.MAX
                total -= x

        return ans

    def _nCk(self, n, k):
        k = min(k, n - k)
        res = 1
        for i in range(1, k + 1):
            res = res * (n - i + 1) // i
            if res >= self.MAX:
                return self.MAX
        return res