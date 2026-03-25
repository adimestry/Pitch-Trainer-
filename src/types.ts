export interface PitchScores {
  clarity: number;
  problem: number;
  market: number;
  excitement: number;
  credibility: number;
}

export interface PitchFeedback {
  clarity: string;
  problem: string;
  market: string;
  excitement: string;
  credibility: string;
}

export interface EvaluationResult {
  scores: PitchScores;
  feedback: PitchFeedback;
  overall_grade: string;
  verdict: string;
  top_improvement: string;
  timestamp: number;
  pitch_text: string;
}

export interface PitchHistoryItem {
  before?: EvaluationResult;
  after: EvaluationResult;
}
