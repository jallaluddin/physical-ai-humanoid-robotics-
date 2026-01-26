// ./src/utils/content-meta.js - Content metadata extraction utilities

/**
 * Extract metadata from content for discovery purposes
 * @param {string} content - The content to extract metadata from
 * @returns {Object} Extracted metadata including keywords, tags, and concepts
 */
export function extractContentMetadata(content) {
  if (!content || typeof content !== 'string') {
    return {
      keywords: [],
      tags: [],
      concepts: [],
      wordCount: 0,
      readingTime: 0,
      relatedTopics: []
    };
  }

  const wordCount = countWords(content);
  const readingTime = calculateReadingTime(wordCount);
  const keywords = extractKeywords(content);
  const tags = extractTags(content);
  const concepts = extractKeyConcepts(content);
  const relatedTopics = extractRelatedTopics(content);

  return {
    keywords,
    tags,
    concepts,
    wordCount,
    readingTime,
    relatedTopics
  };
}

/**
 * Count words in content
 * @param {string} content
 * @returns {number} Word count
 */
function countWords(content) {
  return content.trim()
    .split(/\s+/)
    .filter(word => word.length > 0).length;
}

/**
 * Calculate reading time based on word count
 * @param {number} wordCount
 * @returns {number} Reading time in minutes
 */
function calculateReadingTime(wordCount) {
  const wordsPerMinute = 200; // Average reading speed
  return Math.ceil(wordCount / wordsPerMinute);
}

/**
 * Extract keywords from content
 * @param {string} content
 * @returns {Array<string>} Keywords
 */
function extractKeywords(content) {
  const lowerContent = content.toLowerCase();

  // Common technical terms in robotics and AI
  const technicalTerms = [
    'robotics', 'ai', 'artificial intelligence', 'machine learning', 'deep learning',
    'neural networks', 'computer vision', 'natural language processing', 'ros',
    'ros2', 'robot operating system', 'gazebo', 'simulation', 'control theory',
    'kinematics', 'dynamics', 'path planning', 'motion planning', 'sensor fusion',
    'humanoid', 'embodied intelligence', 'locomotion', 'manipulation',
    'reinforcement learning', 'slam', 'localization', 'mapping', 'navigation',
    'perception', 'actuation', 'feedback control', 'pid controller',
    'inverse kinematics', 'forward kinematics', 'trajectory', 'waypoints',
    'digital twin', 'unity', 'isaac sim', 'isaac ros', 'nvidia', 'cuda',
    'tensorflow', 'pytorch', 'python', 'cpp', 'c++', 'embedded systems',
    'real-time', 'distributed systems', 'multi-agent', 'cooperative robotics'
  ];

  const foundKeywords = [];

  technicalTerms.forEach(term => {
    if (lowerContent.includes(term)) {
      if (!foundKeywords.includes(term)) {
        foundKeywords.push(term);
      }
    }
  });

  return foundKeywords.slice(0, 10); // Limit to top 10 keywords
}

/**
 * Extract tags from content
 * @param {string} content
 * @returns {Array<string>} Tags
 */
function extractTags(content) {
  const tagPattern = /#(\w+)/gi;
  const matches = [...content.matchAll(tagPattern)];
  const tags = [...new Set(matches.map(match => match[1]))]; // Remove duplicates

  return tags.slice(0, 8); // Limit to top 8 tags
}

/**
 * Extract key concepts from content
 * @param {string} content
 * @returns {Array<string>} Key concepts
 */
function extractKeyConcepts(content) {
  const conceptPatterns = [
    /(?:concept|topic|subject):\s*([^\n.,;]+)/gi,
    /(?:introduce|cover|explore)\s+(?:the\s+)?([^\n.,;]*?(?:algorithm|method|technique|approach|strategy))/gi,
    /(?:learn|understand)\s+(?:about\s+)?([^\n.,;]*?(?:system|framework|architecture|model|protocol))/gi,
    /([^\n.,;]*?(?:algorithm|equation|formula|law|principle|theorem|rule))\s*(?:is|was)/gi
  ];

  const concepts = [];

  conceptPatterns.forEach(pattern => {
    const matches = [...content.matchAll(pattern)];
    matches.forEach(match => {
      if (match[1]) {
        const concept = match[1].trim().toLowerCase();
        if (concept.length > 3 && !concepts.includes(concept)) {
          concepts.push(concept);
        }
      }
    });
  });

  return concepts.slice(0, 6); // Limit to top 6 concepts
}

/**
 * Extract related topics from content
 * @param {string} content
 * @returns {Array<string>} Related topics
 */
function extractRelatedTopics(content) {
  const relatedPattern = /(see also|related to|connected with|associated with|linked to)\s+([^\n.,;]+)/gi;
  const matches = [...content.matchAll(relatedPattern)];

  const topics = [];

  matches.forEach(match => {
    if (match[2]) {
      const topic = match[2].trim();
      if (topic.length > 3 && !topics.includes(topic)) {
        topics.push(topic);
      }
    }
  });

  return topics.slice(0, 5); // Limit to top 5 related topics
}

/**
 * Get content summary
 * @param {string} content
 * @param {number} maxLength
 * @returns {string} Content summary
 */
export function getContentSummary(content, maxLength = 150) {
  if (!content) return '';

  const cleanContent = content.replace(/(<([^>]+)>)|(&nbsp;)/gi, ' ').trim();
  const sentences = cleanContent.split(/[.!?]+/);

  let summary = '';
  for (const sentence of sentences) {
    const trimmedSentence = sentence.trim();
    if ((summary + trimmedSentence).length <= maxLength) {
      summary += trimmedSentence + '. ';
    } else {
      break;
    }
  }

  return summary.trim().substring(0, maxLength) + (summary.length > maxLength ? '...' : '');
}

/**
 * Normalize content for search
 * @param {string} content
 * @returns {string} Normalized content
 */
export function normalizeForSearch(content) {
  if (!content) return '';

  return content
    .toLowerCase()
    .replace(/[^\w\s]/g, ' ') // Remove punctuation
    .replace(/\s+/g, ' ') // Replace multiple spaces with single
    .trim();
}

/**
 * Get content hierarchy
 * @param {string} content
 * @returns {Object} Content hierarchy information
 */
export function getContentHierarchy(content) {
  const lines = content.split('\n');

  let hierarchy = {
    h1: 0,
    h2: 0,
    h3: 0,
    h4: 0,
    paragraphs: 0,
    lists: 0,
    codeBlocks: 0,
    tables: 0
  };

  lines.forEach(line => {
    if (line.trim().startsWith('# ')) hierarchy.h1++;
    else if (line.trim().startsWith('## ')) hierarchy.h2++;
    else if (line.trim().startsWith('### ')) hierarchy.h3++;
    else if (line.trim().startsWith('#### ')) hierarchy.h4++;
    else if (line.trim().startsWith('- ') || line.trim().startsWith('* ')) hierarchy.lists++;
    else if (line.trim().startsWith('```')) hierarchy.codeBlocks++;
    else if (line.trim().includes('|')) hierarchy.tables++;
    else if (line.trim().length > 10) hierarchy.paragraphs++; // Rough estimate
  });

  return hierarchy;
}