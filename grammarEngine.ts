import { GrammarCorrection } from '@/types';

interface GrammarRule {
  pattern: RegExp;
  replacement: string;
  explanation: string;
  type: 'grammar' | 'spelling' | 'punctuation' | 'style';
}

const grammarRules: GrammarRule[] = [
  // Subject-verb agreement
  { pattern: /\b(i|you|we|they)\s+(is|was|has)\b/gi, replacement: '$1 $2_fix', explanation: 'Subject-verb agreement: use "are/were/have" with I/you/we/they', type: 'grammar' },
  { pattern: /\b(he|she|it)\s+(are|were|have)\s+(\w+ing)\b/gi, replacement: '$1 $2_fix $3', explanation: 'Subject-verb agreement: use "is/was/has" with he/she/it', type: 'grammar' },

  // Common confusions
  { pattern: /\b(your)\s+(welcome|right|wrong|correct)\b/gi, replacement: "you're $2", explanation: '"Your" is possessive. Use "you\'re" (you are) here.', type: 'grammar' },
  { pattern: /\b(your)\s+(going|coming|doing|making|taking)\b/gi, replacement: "you're $2", explanation: '"Your" is possessive. Use "you\'re" (you are) here.', type: 'grammar' },
  { pattern: /\b(their)\s+(is|are|was|were|has|have)\b/gi, replacement: "they're $2", explanation: '"Their" is possessive. Use "they\'re" (they are) here.', type: 'grammar' },
  { pattern: /\b(its)\s+(a|an|the|very|not|been)\b/gi, replacement: "it's $2", explanation: '"Its" is possessive. Use "it\'s" (it is) here.', type: 'grammar' },

  // Double words
  { pattern: /\b(the)\s+(the)\b/gi, replacement: '$1', explanation: 'Duplicate word detected.', type: 'grammar' },
  { pattern: /\b(a)\s+(a)\b/gi, replacement: '$1', explanation: 'Duplicate word detected.', type: 'grammar' },
  { pattern: /\b(is)\s+(is)\b/gi, replacement: '$1', explanation: 'Duplicate word detected.', type: 'grammar' },
  { pattern: /\b(to)\s+(to)\b/gi, replacement: '$1', explanation: 'Duplicate word detected.', type: 'grammar' },

  // Common misspellings
  { pattern: /\b(recieve)\b/gi, replacement: 'receive', explanation: 'Spelling: "i before e except after c"', type: 'spelling' },
  { pattern: /\b(occured)\b/gi, replacement: 'occurred', explanation: 'Spelling: double the "r" in "occurred"', type: 'spelling' },
  { pattern: /\b(seperate)\b/gi, replacement: 'separate', explanation: 'Spelling: "separate" has an "a" in the middle', type: 'spelling' },
  { pattern: /\b(definately)\b/gi, replacement: 'definitely', explanation: 'Spelling: "definitely" not "definately"', type: 'spelling' },
  { pattern: /\b(accomodate)\b/gi, replacement: 'accommodate', explanation: 'Spelling: double "c" and double "m"', type: 'spelling' },
  { pattern: /\b(occassion)\b/gi, replacement: 'occasion', explanation: 'Spelling: only one "s" in the middle', type: 'spelling' },
  { pattern: /\b(untill)\b/gi, replacement: 'until', explanation: 'Spelling: "until" has only one "l" at the end', type: 'spelling' },
  { pattern: /\b(beggining)\b/gi, replacement: 'beginning', explanation: 'Spelling: "beginning" has double "n"', type: 'spelling' },
  { pattern: /\b(beleive)\b/gi, replacement: 'believe', explanation: 'Spelling: "i before e" in "believe"', type: 'spelling' },
  { pattern: /\b(calender)\b/gi, replacement: 'calendar', explanation: 'Spelling: "calendar" ends with "ar"', type: 'spelling' },
  { pattern: /\b(collegue)\b/gi, replacement: 'colleague', explanation: 'Spelling: "colleague" has "ea"', type: 'spelling' },
  { pattern: /\b(enviroment)\b/gi, replacement: 'environment', explanation: 'Spelling: don\'t forget the "n" in "environment"', type: 'spelling' },
  { pattern: /\b(goverment)\b/gi, replacement: 'government', explanation: 'Spelling: "government" has an "n" before "m"', type: 'spelling' },
  { pattern: /\b(independant)\b/gi, replacement: 'independent', explanation: 'Spelling: ends with "-ent" not "-ant"', type: 'spelling' },
  { pattern: /\b(knowledgable)\b/gi, replacement: 'knowledgeable', explanation: 'Spelling: keep the "e" from "knowledge"', type: 'spelling' },
  { pattern: /\b(mispell)\b/gi, replacement: 'misspell', explanation: 'Spelling: double "s" in "misspell"', type: 'spelling' },
  { pattern: /\b(neccessary)\b/gi, replacement: 'necessary', explanation: 'Spelling: one "c", double "s"', type: 'spelling' },
  { pattern: /\b(publically)\b/gi, replacement: 'publicly', explanation: 'Spelling: "publicly" not "publically"', type: 'spelling' },
  { pattern: /\b(recomend)\b/gi, replacement: 'recommend', explanation: 'Spelling: double "m" in "recommend"', type: 'spelling' },
  { pattern: /\b(tommorow)\b/gi, replacement: 'tomorrow', explanation: 'Spelling: one "m", double "r"', type: 'spelling' },
  { pattern: /\b(tomorow)\b/gi, replacement: 'tomorrow', explanation: 'Spelling: double "r" in "tomorrow"', type: 'spelling' },
  { pattern: /\b(wierd)\b/gi, replacement: 'weird', explanation: 'Spelling: "weird" is an exception to "i before e"', type: 'spelling' },
  { pattern: /\b(writting)\b/gi, replacement: 'writing', explanation: 'Spelling: single "t" in "writing"', type: 'spelling' },
  { pattern: /\b(alot)\b/gi, replacement: 'a lot', explanation: '"A lot" is always two words', type: 'spelling' },
  { pattern: /\b(wanna)\b/gi, replacement: 'want to', explanation: 'Use "want to" in formal writing', type: 'style' },
  { pattern: /\b(gonna)\b/gi, replacement: 'going to', explanation: 'Use "going to" in formal writing', type: 'style' },
  { pattern: /\b(gotta)\b/gi, replacement: 'got to', explanation: 'Use "got to" in formal writing', type: 'style' },
  { pattern: /\b(dunno)\b/gi, replacement: "don't know", explanation: 'Use "don\'t know" in formal writing', type: 'style' },
  { pattern: /\b(kinda)\b/gi, replacement: 'kind of', explanation: 'Use "kind of" in formal writing', type: 'style' },
  { pattern: /\b(sorta)\b/gi, replacement: 'sort of', explanation: 'Use "sort of" in formal writing', type: 'style' },

  // Articles
  { pattern: /\b(a)\s+([aeiouAEIOU][a-zA-Z])/g, replacement: 'an $2', explanation: 'Use "an" before vowel sounds', type: 'grammar' },
  { pattern: /\b(an)\s+([bcdfghjklmnpqrstvwxyzBCDFGHJKLMNPQRSTVWXYZ][a-zA-Z])/g, replacement: 'a $2', explanation: 'Use "a" before consonant sounds', type: 'grammar' },

  // Punctuation
  { pattern: /([a-z])\s{2,}([A-Z])/g, replacement: '$1. $2', explanation: 'Consider adding a period between sentences', type: 'punctuation' },
];

export function analyzeGrammar(text: string): GrammarCorrection[] {
  const corrections: GrammarCorrection[] = [];

  for (const rule of grammarRules) {
    const matches = text.matchAll(new RegExp(rule.pattern.source, rule.pattern.flags));
    for (const match of matches) {
      if (match[0].includes('_fix')) continue; // Skip placeholder matches

      const original = match[0];
      let corrected = rule.replacement;

      // Handle replacement groups
      for (let i = 1; i < match.length; i++) {
        if (match[i] && !match[i].includes('_fix')) {
          corrected = corrected.replace(`$${i}`, match[i]);
        }
      }

      // Skip if the replacement still has _fix (means it's a complex rule that didn't match properly)
      if (corrected.includes('_fix')) continue;

      // Skip if original equals corrected
      if (original.toLowerCase() === corrected.toLowerCase()) continue;

      corrections.push({
        original,
        corrected,
        explanation: rule.explanation,
        type: rule.type,
        startIndex: match.index || 0,
        endIndex: (match.index || 0) + original.length,
      });
    }
  }

  // Check for missing capitalization at start of sentences
  const sentences = text.split(/(?<=[.!?])\s+/);
  let offset = 0;
  for (const sentence of sentences) {
    if (sentence.length > 0 && sentence[0] !== sentence[0].toUpperCase() && /[a-z]/.test(sentence[0])) {
      corrections.push({
        original: sentence[0],
        corrected: sentence[0].toUpperCase(),
        explanation: 'Sentences should start with a capital letter.',
        type: 'grammar',
        startIndex: offset,
        endIndex: offset + 1,
      });
    }
    offset += sentence.length + 1;
  }

  // Check for missing period at end
  if (text.length > 10 && !/[.!?]$/.test(text.trim())) {
    corrections.push({
      original: text.trim().slice(-1),
      corrected: text.trim().slice(-1) + '.',
      explanation: 'Consider ending your sentence with a period.',
      type: 'punctuation',
      startIndex: text.trim().length - 1,
      endIndex: text.trim().length,
    });
  }

  return corrections;
}

export function generateAIResponse(userMessage: string, corrections: GrammarCorrection[]): string {
  const lower = userMessage.toLowerCase().trim();

  // Greetings
  if (/^(hi|hello|hey|howdy|greetings|sup|what'?s up|yo)\b/.test(lower)) {
    const responses = [
      "Hello! 👋 I'm your AI English Coach. Send me any sentence and I'll check your grammar, suggest improvements, and give you a fluency score!",
      "Hey there! 🎯 Ready to practice your English? Write anything — a sentence, a paragraph, or ask me a question!",
      "Hi! 🌟 I'm here to help you improve your English. Try writing a few sentences and I'll give you detailed feedback!",
    ];
    return responses[Math.floor(Math.random() * responses.length)];
  }

  // Help
  if (/help|what can you|how do|what do you/.test(lower)) {
    return "I can help you with:\n\n📝 **Grammar Check** — I'll find and fix grammar mistakes\n📊 **Fluency Score** — Rate your vocabulary, grammar, and coherence\n💡 **Writing Tips** — Get suggestions to improve your style\n🎯 **Practice** — Just chat with me and learn!\n\nTry sending me a paragraph to analyze!";
  }

  // Thank you
  if (/thank|thanks|thx/.test(lower)) {
    return "You're welcome! 😊 Keep practicing — every message makes you better. Want to try writing about a specific topic?";
  }

  // If there are corrections
  if (corrections.length > 0) {
    const grammarErrors = corrections.filter(c => c.type === 'grammar');
    const spellingErrors = corrections.filter(c => c.type === 'spelling');
    const styleErrors = corrections.filter(c => c.type === 'style');
    const punctErrors = corrections.filter(c => c.type === 'punctuation');

    let response = "Great effort! Here's my feedback:\n\n";

    if (grammarErrors.length > 0) {
      response += "📝 **Grammar:**\n";
      for (const c of grammarErrors.slice(0, 3)) {
        response += `• "${c.original}" → "${c.corrected}" — ${c.explanation}\n`;
      }
      response += "\n";
    }

    if (spellingErrors.length > 0) {
      response += "✏️ **Spelling:**\n";
      for (const c of spellingErrors.slice(0, 3)) {
        response += `• "${c.original}" → "${c.corrected}" — ${c.explanation}\n`;
      }
      response += "\n";
    }

    if (styleErrors.length > 0) {
      response += "💡 **Style Tips:**\n";
      for (const c of styleErrors.slice(0, 3)) {
        response += `• "${c.original}" → "${c.corrected}" — ${c.explanation}\n`;
      }
      response += "\n";
    }

    if (punctErrors.length > 0) {
      response += "❗ **Punctuation:**\n";
      for (const c of punctErrors.slice(0, 3)) {
        response += `• ${c.explanation}\n`;
      }
      response += "\n";
    }

    response += "Keep writing — practice makes perfect! 💪";
    return response;
  }

  // No errors detected — give encouragement and a challenge
  const encouragements = [
    "Excellent writing! ✨ Your grammar looks solid. Want a challenge? Try writing a paragraph using at least 3 different tenses!",
    "Great job! 🎯 No major errors detected. Try writing about your favorite hobby using descriptive adjectives!",
    "Well done! 🌟 Your English is looking strong. Challenge: write about a recent experience using past tense!",
    "Nice work! 💪 Clean grammar. Can you write a short opinion piece about technology? I'll check your argument structure!",
    "Impressive! ⭐ Your sentence structure is good. Try using more complex sentences with 'although', 'however', or 'despite'!",
  ];

  return encouragements[Math.floor(Math.random() * encouragements.length)];
}
