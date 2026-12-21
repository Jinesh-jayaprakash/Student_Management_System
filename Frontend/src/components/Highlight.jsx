// Marks the part of `text` that matches the search `query`.
// Splitting with a capturing group puts every match at an odd index.

const escapeRegExp = (text) => text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

const Highlight = ({ text, query }) => {
  const term = query.trim();
  if (!term) return text;

  const parts = text.split(new RegExp(`(${escapeRegExp(term)})`, 'gi'));

  return parts.map((part, index) =>
    index % 2 === 1 ? <mark key={index}>{part}</mark> : part
  );
};

export default Highlight;
