import { FluencyScore, GrammarCorrection } from '@/types';

// Common English words for vocabulary analysis
const commonWords = new Set([
  'the', 'be', 'to', 'of', 'and', 'a', 'in', 'that', 'have', 'i',
  'it', 'for', 'not', 'on', 'with', 'he', 'as', 'you', 'do', 'at',
  'this', 'but', 'his', 'by', 'from', 'they', 'we', 'say', 'her', 'she',
  'or', 'an', 'will', 'my', 'one', 'all', 'would', 'there', 'their', 'what',
  'so', 'up', 'out', 'if', 'about', 'who', 'get', 'which', 'go', 'me',
  'when', 'make', 'can', 'like', 'time', 'no', 'just', 'him', 'know', 'take',
  'people', 'into', 'year', 'your', 'good', 'some', 'could', 'them', 'see', 'other',
  'than', 'then', 'now', 'look', 'only', 'come', 'its', 'over', 'think', 'also',
  'back', 'after', 'use', 'two', 'how', 'our', 'work', 'first', 'well', 'way',
  'even', 'new', 'want', 'because', 'any', 'these', 'give', 'day', 'most', 'us',
  'is', 'are', 'was', 'were', 'been', 'being', 'has', 'had', 'did', 'does',
  'am', 'very', 'really', 'much', 'more', 'many', 'big', 'small', 'old', 'young',
  'great', 'little', 'long', 'right', 'thing', 'things', 'got', 'going', 'goes',
  'said', 'tell', 'told', 'ask', 'asked', 'need', 'needed', 'help', 'want',
]);

const advancedWords = new Set([
  'moreover', 'furthermore', 'nevertheless', 'notwithstanding', 'consequently',
  'subsequently', 'simultaneously', 'predominantly', 'significantly', 'substantially',
  'comprehensive', 'sophisticated', 'elaborate', 'meticulous', 'phenomenon',
  'unprecedented', 'extraordinary', 'fundamental', 'perspective', 'implication',
  'articulate', 'demonstrate', 'facilitate', 'implement', 'accommodate',
  'contemporary', 'controversial', 'deteriorate', 'distinguish', 'emphasize',
  'hypothesis', 'inevitable', 'legitimate', 'magnificent', 'negotiate',
  'paradigm', 'preliminary', 'profound', 'relevant', 'scrutiny',
  'ambiguous', 'benevolent', 'candid', 'diligent', 'eloquent',
  'flourish', 'gratitude', 'harmonious', 'illuminate', 'juxtapose',
]);

export function calculateFluencyScore(text: string, corrections: GrammarCorrection[]): FluencyScore {
  const words = text.toLowerCase().split(/\s+/).filter(w => w.length > 0);
  const sentences = text.split(/[.!?]+/).filter(s => s.trim().length > 0);
  const uniqueWords = new Set(words.map(w => w.replace(/[^a-z]/g, '')));

  // Vocabulary score (0-100)
  const commonRatio = words.filter(w => commonWords.has(w.replace(/[^a-z]/g, ''))).length / Math.max(words.length, 1);
  const advancedCount = words.filter(w => advancedWords.has(w.replace(/[^a-z]/g, ''))).length;
  const uniqueRatio = uniqueWords.size / Math.max(words.length, 1);
  const vocabularyScore = Math.min(100, Math.round(
    (uniqueRatio * 60) + ((1 - commonRatio) * 30) + (advancedCount * 10)
  ));

  // Grammar score (0-100)
  const errorDensity = corrections.filter(c => c.type === 'grammar').length / Math.max(words.length, 1);
  const spellingDensity = corrections.filter(c => c.type === 'spelling').length / Math.max(words.length, 1);
  const grammarScore = Math.max(0, Math.min(100, Math.round(
    100 - (errorDensity * 500) - (spellingDensity * 300)
  )));

  // Coherence score (0-100)
  const avgSentenceLength = words.length / Math.max(sentences.length, 1);
  const hasConnectors = /\b(however|therefore|moreover|furthermore|consequently|although|because|since|while|whereas|despite|nevertheless|additionally|meanwhile|otherwise|similarly|specifically|particularly|especially)\b/i.test(text);
  const coherenceScore = Math.min(100, Math.round(
    Math.min(avgSentenceLength / 20 * 50, 50) + (hasConnectors ? 30 : 10) + (sentences.length > 1 ? 20 : 5)
  ));

  // Complexity score (0-100)
  const avgWordLength = words.reduce((sum, w) => sum + w.length, 0) / Math.max(words.length, 1);
  const hasSubordinate = /\b(if|when|while|although|because|since|unless|until|whereas|wherever|whenever)\b/i.test(text);
  const hasRelative = /\b(who|which|that|whom|whose|where|when)\b/i.test(text);
  const complexityScore = Math.min(100, Math.round(
    Math.min((avgWordLength - 3) * 15, 40) + (hasSubordinate ? 25 : 0) + (hasRelative ? 20 : 0) + (advancedCount * 5)
  ));

  // Overall score
  const overall = Math.round(
    vocabularyScore * 0.3 + grammarScore * 0.35 + coherenceScore * 0.2 + complexityScore * 0.15
  );

  // Generate feedback
  let feedback = '';
  if (overall >= 85) {
    feedback = '🌟 Outstanding! Your English is at an advanced level. Excellent vocabulary range and sentence structure.';
  } else if (overall >= 70) {
    feedback = '👏 Very good! You demonstrate strong English skills. Try using more varied vocabulary and complex sentences.';
  } else if (overall >= 55) {
    feedback = '👍 Good progress! Your English is developing well. Focus on expanding your vocabulary and sentence variety.';
  } else if (overall >= 40) {
    feedback = '💪 Keep going! You\'re making progress. Practice using longer sentences and more diverse words.';
  } else {
    feedback = '📚 Keep practicing! Try reading more English content and writing daily. Every word counts!';
  }

  return {
    overall,
    vocabulary: vocabularyScore,
    grammar: grammarScore,
    coherence: coherenceScore,
    complexity: complexityScore,
    feedback,
  };
}
