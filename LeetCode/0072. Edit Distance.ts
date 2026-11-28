function minDistance(word1: string, word2: string): number {
  const [M, N] = [word1.length, word2.length];
  const dp = Array.from({ length: M + 1 }, () => Array(N + 1).fill(0));
  for (let i = 1; i <= M; i++) {
    dp[i][0] = i;
  }
  for (let j = 1; j <= N; j++) {
    dp[0][j] = j;
  }
  for (let i = 1; i <= M; i++) {
    for (let j = 1; j <= N; j++) {
      if (word1[i - 1] === word2[j - 1]) {
        dp[i][j] = dp[i - 1][j - 1];
      } else {
        dp[i][j] = 1 + Math.min(dp[i - 1][j - 1], dp[i - 1][j], dp[i][j - 1]);
      }
    }
  }
  return dp[M][N];
} // minDistance()

console.log(minDistance("horse", "ros"));
console.log(minDistance("intention", "execution"));
