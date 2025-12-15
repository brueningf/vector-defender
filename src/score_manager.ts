export class ScoreManager {
  private key = 'vector-defender-highscore';

  getHighScore(): number {
    const stored = localStorage.getItem(this.key);
    return stored ? parseInt(stored, 10) : 0;
  }

  saveHighScore(score: number) {
    const current = this.getHighScore();
    if (score > current) {
      localStorage.setItem(this.key, score.toString());
    }
  }
}
