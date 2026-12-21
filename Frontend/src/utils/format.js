// Small helpers that turn raw values into text for the screen.

// 1 -> "1st year", 2 -> "2nd year", 3 -> "3rd year", 4 -> "4th year"
export const formatYear = (year) => {
  const suffix = { 1: 'st', 2: 'nd', 3: 'rd' }[year] || 'th';
  return `${year}${suffix} year`;
};

// plural(1, 'student') -> "1 student", plural(3, 'student') -> "3 students"
export const plural = (count, word) => `${count} ${word}${count === 1 ? '' : 's'}`;
