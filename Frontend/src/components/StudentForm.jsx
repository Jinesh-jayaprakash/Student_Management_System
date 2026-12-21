import { useState } from 'react';
import Button from './Button.jsx';
import FormField from './FormField.jsx';
import { EMPTY_FORM, FIELD_ORDER, STATUSES, YEARS } from '../utils/constants.js';
import { formatYear } from '../utils/format.js';
import { parseApiError } from '../utils/apiError.js';
import { validateStudent } from '../utils/validation.js';

// Turns a student from the API into the text values the inputs need.
const toFormValues = (student) =>
  student
    ? {
        name: student.name,
        email: student.email,
        phone: student.phone ?? '',
        department: student.department,
        year_of_study: String(student.year_of_study),
        status: student.status,
      }
    : EMPTY_FORM;

// The add / edit form.
//  - student:     the student being edited, or null to add a new one
//  - departments: the choices for the department dropdown
//  - onSubmit:    async function that saves the data. It throws if saving fails.
//  - onCancel:    closes the form
const StudentForm = ({ student, departments, onSubmit, onCancel }) => {
  const [values, setValues] = useState(() => toFormValues(student));
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  // Errors are first shown on submit. After that they update while the user types.
  const [submitted, setSubmitted] = useState(false);

  const isEditing = Boolean(student);

  // If the student being edited has a department that is not in the list, keep it selectable.
  const departmentChoices =
    student && !departments.includes(student.department) ? [...departments, student.department] : departments;

  const handleChange = (event) => {
    const { name } = event.target;
    // Phone numbers only keep digits.
    const value = name === 'phone' ? event.target.value.replace(/\D/g, '') : event.target.value;
    const nextValues = { ...values, [name]: value };

    setValues(nextValues);
    if (submitted) {
      setErrors((current) => ({ ...current, [name]: validateStudent(nextValues)[name] }));
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setSubmitted(true);
    setServerError('');

    const validationErrors = validateStudent(values);
    setErrors(validationErrors);

    const firstInvalid = FIELD_ORDER.find((field) => validationErrors[field]);
    if (firstInvalid) {
      document.getElementById(`student-${firstInvalid}`)?.focus();
      return;
    }

    setSubmitting(true);
    try {
      await onSubmit({
        name: values.name.trim(),
        email: values.email.trim(),
        phone: values.phone.trim(),
        department: values.department.trim(),
        year_of_study: Number(values.year_of_study),
        status: values.status,
      });
    } catch (error) {
      const { message, fieldErrors, status } = parseApiError(error);
      if (Object.keys(fieldErrors).length > 0) {
        setErrors(fieldErrors);
      } else if (status === 409) {
        // The backend says this email is already used.
        setErrors({ email: message });
      } else {
        setServerError(message);
      }
      setSubmitting(false);
    }
  };

  // Props that tell screen readers which fields are invalid and where the message is.
  const a11y = (name) => ({
    'aria-invalid': errors[name] ? 'true' : undefined,
    'aria-describedby': errors[name] ? `student-${name}-error` : undefined,
  });

  return (
    <form className="student-form" onSubmit={handleSubmit} noValidate>
      <div className="form-grid">
        <FormField id="student-name" label="Full name" error={errors.name} full>
          <input
            id="student-name"
            name="name"
            type="text"
            value={values.name}
            onChange={handleChange}
            autoComplete="off"
            {...a11y('name')}
          />
        </FormField>

        <FormField id="student-email" label="Email" error={errors.email} full>
          <input
            id="student-email"
            name="email"
            type="email"
            value={values.email}
            onChange={handleChange}
            autoComplete="off"
            {...a11y('email')}
          />
        </FormField>

        <FormField id="student-phone" label="Phone" error={errors.phone} optional>
          <input
            id="student-phone"
            name="phone"
            type="tel"
            inputMode="numeric"
            value={values.phone}
            onChange={handleChange}
            autoComplete="off"
            {...a11y('phone')}
          />
        </FormField>

        <FormField id="student-department" label="Department" error={errors.department}>
          <select
            id="student-department"
            name="department"
            value={values.department}
            onChange={handleChange}
            {...a11y('department')}
          >
            <option value="">Select department</option>
            {departmentChoices.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </FormField>

        <FormField id="student-year_of_study" label="Year of study" error={errors.year_of_study}>
          <select
            id="student-year_of_study"
            name="year_of_study"
            value={values.year_of_study}
            onChange={handleChange}
            {...a11y('year_of_study')}
          >
            <option value="">Select year</option>
            {YEARS.map((year) => (
              <option key={year} value={year}>
                {formatYear(year)}
              </option>
            ))}
          </select>
        </FormField>

        <FormField id="student-status" label="Status" error={errors.status}>
          <select id="student-status" name="status" value={values.status} onChange={handleChange} {...a11y('status')}>
            {STATUSES.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </FormField>
      </div>

      {serverError && (
        <p className="form-alert" role="alert">
          {serverError}
        </p>
      )}

      <div className="modal__actions">
        <Button variant="secondary" onClick={onCancel} disabled={submitting}>
          Cancel
        </Button>
        <Button type="submit" disabled={submitting}>
          {submitting ? 'Saving…' : isEditing ? 'Save changes' : 'Add student'}
        </Button>
      </div>
    </form>
  );
};

export default StudentForm;
