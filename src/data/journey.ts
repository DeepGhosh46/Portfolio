export interface LeetCodeStats {
  username: string;
  profileUrl: string;
  // Editable snapshot values provided by the owner. Update here as stats grow.
  byLanguage: {
    language: string;
    solved: number;
    color: string;
  }[];
  badges: {
    name: string;
    detail: string;
    year: string;
  }[];
  topicFocus: string[];
}

export const leetcodeStats: LeetCodeStats = {
  username: 'Deep_Ghosh',
  profileUrl: 'https://leetcode.com/u/Deep_Ghosh/',
  byLanguage: [
    { language: 'C++', solved: 124, color: '#6C9EFF' },
    { language: 'MySQL', solved: 20, color: '#7EE787' },
    { language: 'Python', solved: 19, color: '#A78BFA' },
  ],
  badges: [
    { name: '50 Days Badge', detail: '50 days of problem solving', year: '2026' },
    { name: '100 Days Badge', detail: '100 days of problem solving', year: '2026' },
  ],
  topicFocus: [
    'Arrays & Strings',
    'Two Pointers',
    'Linked Lists',
    'Stacks & Queues',
    'Trees & Graphs',
    'Recursion & Backtracking',
    'Dynamic Programming',
    'SQL Queries',
  ],
};

export const githubConfig = {
  username: 'DeepGhosh46',
  profileUrl: 'https://github.com/DeepGhosh46',
};
