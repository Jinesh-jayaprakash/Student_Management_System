// Form validation. These rules match the backend (validateStudent middleware),
// so the user sees the problem before the request is even sent.

const NAME_PATTERN = /^[\p{L}][\p{L} .'-]{1,99}$/u;
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_PATTERN = /^\d{10}$/;

// Returns an object with one message per invalid field.
// An empty object means the form is valid.
export const validateStudent = (values) => {
  const errors = {};

  const name = values.name.trim();
  const email = values.email.trim();
  const phone = values.phone.trim();
  const department = values.department.trim();
  const year = Number(values.year_of_study);

  if (!name) {
    errors.name = 'Enter the student’s name.';
  } else if (!NAME_PATTERN.test(name)) {
    errors.name = 'Use 2 to 100 letters. Spaces, dots, hyphens and apostrophes are allowed.';
  }

  if (!email) {
    errors.email = 'Enter an email address.';
  } else if (email.length > 150 || !EMAIL_PATTERN.test(email)) {
    errors.email = 'Enter a valid email address, like name@example.com.';
  }

  // Phone is optional, but when it is filled in it must be 10 digits.
  if (phone && !PHONE_PATTERN.test(phone)) {
    errors.phone = 'Phone number must be exactly 10 digits.';
  }

  if (!department) {
    errors.department = 'Choose a department.';
  } else if (department.length > 50) {
    errors.department = 'Department must be 50 characters or less.';
  }

  if (values.year_of_study === '') {
    errors.year_of_study = 'Choose the year of study.';
  } else if (!Number.isInteger(year) || year < 1 || year > 4) {
    errors.year_of_study = 'Year of study must be 1, 2, 3 or 4.';
  }

  if (!['Active', 'Inactive'].includes(values.status)) {
    errors.status = 'Choose Active or Inactive.';
  }

  return errors;
};
