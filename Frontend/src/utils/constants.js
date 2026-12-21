// Values shared by the whole app.

// Starting list for the department dropdowns. Departments that already exist
// in the database are added to this list automatically.
export const DEPARTMENTS = ['CSE', 'IT', 'ECE', 'EEE', 'MECH', 'CIVIL', 'AIDS'];

export const YEARS = [1, 2, 3, 4];
export const STATUSES = ['Active', 'Inactive'];

// Value used by the filter dropdowns for "no filter".
export const ALL = 'All';

// Field order in the form. Used to focus the first field that has an error.
export const FIELD_ORDER = ['name', 'email', 'phone', 'department', 'year_of_study', 'status'];

export const EMPTY_FORM = {
  name: '',
  email: '',
  phone: '',
  department: '',
  year_of_study: '',
  status: 'Active',
};
