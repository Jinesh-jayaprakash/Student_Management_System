const NAME_PATTERN = /^[\p{L}][\p{L} .'-]{1,99}$/u;
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_PATTERN = /^\d{10}$/;

const validateStudent = (req, res, next) => {
  const body = req.body || {};
  const errors = {};

  const name = String(body.name ?? '').trim();
  const email = String(body.email ?? '').trim().toLowerCase();
  const phone = String(body.phone ?? '').trim();
  const department = String(body.department ?? '').trim();
  const year = Number(body.year_of_study);
  const status = body.status === undefined || body.status === '' ? 'Active' : body.status;

  if (!name) errors.name = 'Name is required';
  else if (!NAME_PATTERN.test(name)) errors.name = 'Name must be 2-100 letters (spaces, . - \' allowed)';

  if (!email) errors.email = 'Email is required';
  else if (email.length > 150 || !EMAIL_PATTERN.test(email)) errors.email = 'Enter a valid email address';

  if (phone && !PHONE_PATTERN.test(phone)) errors.phone = 'Phone must be exactly 10 digits';

  if (!department) errors.department = 'Department is required';
  else if (department.length > 50) errors.department = 'Department must be 50 characters or less';

  if (body.year_of_study === undefined || body.year_of_study === '') errors.year_of_study = 'Year of study is required';
  else if (!Number.isInteger(year) || year < 1 || year > 4) errors.year_of_study = 'Year of study must be 1, 2, 3 or 4';

  if (!['Active', 'Inactive'].includes(status)) errors.status = "Status must be 'Active' or 'Inactive'";

  if (Object.keys(errors).length > 0) {
    return res.status(400).json({ success: false, message: 'Validation failed', errors });
  }

  req.student = { name, email, phone: phone || null, department, year_of_study: year, status };
  next();
};

module.exports = validateStudent;