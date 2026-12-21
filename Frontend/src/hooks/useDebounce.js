import { useEffect, useState } from 'react';

// Returns `value` only after it has stopped changing for `delay` milliseconds.
// Used for the search box, so the API is called once the user pauses typing
// instead of on every key press.
const useDebounce = (value, delay = 350) => {
  const [debounced, setDebounced] = useState(value);

  useEffect(() => {
    const timer = setTimeout(() => setDebounced(value), delay);
    return () => clearTimeout(timer);
  }, [value, delay]);

  return debounced;
};

export default useDebounce;
