import { useCallback, useEffect, useMemo, useState } from 'react';
import Button from '../components/Button.jsx';
import ConfirmDialog from '../components/ConfirmDialog.jsx';
import DepartmentBars from '../components/DepartmentBars.jsx';
import EmptyState from '../components/EmptyState.jsx';
import FilterBar from '../components/FilterBar.jsx';
import HeadcountPanel from '../components/HeadcountPanel.jsx';
import Loader from '../components/Loader.jsx';
import Modal from '../components/Modal.jsx';
import StudentForm from '../components/StudentForm.jsx';
import StudentTable from '../components/StudentTable.jsx';
import Toast from '../components/Toast.jsx';
import useDebounce from '../hooks/useDebounce.js';
import { createStudent, deleteStudent, getStats, getStudents, updateStudent } from '../services/api.js';
import { parseApiError } from '../utils/apiError.js';
import { ALL, DEPARTMENTS } from '../utils/constants.js';
import { plural } from '../utils/format.js';

// The only page of the app. It owns all the data and passes it down to the components.
const Dashboard = () => {
  // --- Filters ---------------------------------------------------------------
  const [search, setSearch] = useState('');
  const [department, setDepartment] = useState(ALL);
  const [status, setStatus] = useState(ALL);
  const debouncedSearch = useDebounce(search);

  // --- Data from the API -----------------------------------------------------
  // Add 1 to reloadToken to load the list and the statistics again.
  const [reloadToken, setReloadToken] = useState(0);
  // `key` says which request the students belong to. While it is different from
  // the current request, a new response is still on its way.
  const [listResult, setListResult] = useState({ key: null, students: [], error: '' });
  const [statsResult, setStatsResult] = useState({ stats: null, error: '' });

  // --- Dialogs and messages --------------------------------------------------
  const [formOpen, setFormOpen] = useState(false);
  const [editingStudent, setEditingStudent] = useState(null); // null means "adding"
  const [studentToDelete, setStudentToDelete] = useState(null);
  const [deleting, setDeleting] = useState(false);
  const [toast, setToast] = useState(null);

  const listKey = `${debouncedSearch}|${department}|${status}|${reloadToken}`;

  // Load the student list whenever a filter changes (or after a save / delete).
  useEffect(() => {
    let ignore = false; // true once a newer request has replaced this one

    getStudents({
      search: debouncedSearch.trim() || undefined,
      department: department === ALL ? undefined : department,
      status: status === ALL ? undefined : status,
    })
      .then((response) => {
        if (!ignore) setListResult({ key: listKey, students: response.data.data, error: '' });
      })
      .catch((error) => {
        if (!ignore) setListResult({ key: listKey, students: [], error: parseApiError(error).message });
      });

    return () => {
      ignore = true;
    };
  }, [listKey, debouncedSearch, department, status]);

  // Load the dashboard statistics (on first load and after every change).
  useEffect(() => {
    let ignore = false;

    getStats()
      .then((response) => {
        if (!ignore) setStatsResult({ stats: response.data.data, error: '' });
      })
      .catch((error) => {
        if (!ignore) setStatsResult((current) => ({ ...current, error: parseApiError(error).message }));
      });

    return () => {
      ignore = true;
    };
  }, [reloadToken]);

  const { students, error: listError } = listResult;
  const { stats, error: statsError } = statsResult;
  const isFirstLoad = listResult.key === null;
  const isUpdating = listResult.key !== listKey;
  const hasFilters = search.trim() !== '' || department !== ALL || status !== ALL;

  // Starting departments plus any department that already exists in the database.
  const departmentOptions = useMemo(() => {
    const fromDatabase = stats ? stats.departments.map((item) => item.department) : [];
    return [...new Set([...DEPARTMENTS, ...fromDatabase])];
  }, [stats]);

  // --- Actions ---------------------------------------------------------------
  const reload = () => setReloadToken((token) => token + 1);
  const showToast = (message, type = 'success') => setToast({ message, type });
  const closeToast = useCallback(() => setToast(null), []);

  const clearFilters = () => {
    setSearch('');
    setDepartment(ALL);
    setStatus(ALL);
  };

  const openAddForm = () => {
    setEditingStudent(null);
    setFormOpen(true);
  };

  const openEditForm = (student) => {
    setEditingStudent(student);
    setFormOpen(true);
  };

  const closeForm = () => setFormOpen(false);

  // Called by the form. If the request fails it throws, and the form shows the error.
  const handleSave = async (payload) => {
    if (editingStudent) {
      await updateStudent(editingStudent.id, payload);
      showToast('Changes saved');
    } else {
      await createStudent(payload);
      showToast('Student added');
    }
    closeForm();
    reload();
  };

  const handleConfirmDelete = async () => {
    setDeleting(true);
    try {
      await deleteStudent(studentToDelete.id);
      showToast('Student deleted');
    } catch (error) {
      showToast(parseApiError(error).message, 'error');
    } finally {
      setDeleting(false);
      setStudentToDelete(null);
      reload();
    }
  };

  // --- What to show in the list area -----------------------------------------
  let listContent;
  if (isFirstLoad || (listError && isUpdating)) {
    listContent = <Loader label="Loading students…" />;
  } else if (listError) {
    listContent = (
      <EmptyState tone="error" title="Can’t load students" message={listError}>
        <Button onClick={reload}>Try again</Button>
      </EmptyState>
    );
  } else if (students.length === 0) {
    listContent = hasFilters ? (
      <EmptyState title="No students match these filters" message="Try a different name, or clear the filters.">
        <Button variant="secondary" onClick={clearFilters}>
          Clear filters
        </Button>
      </EmptyState>
    ) : (
      <EmptyState title="No students yet" message="Add the first student to start the register.">
        <Button onClick={openAddForm}>Add student</Button>
      </EmptyState>
    );
  } else {
    listContent = (
      <div className={isUpdating ? 'is-updating' : undefined} aria-busy={isUpdating}>
        <StudentTable
          students={students}
          searchTerm={debouncedSearch}
          onEdit={openEditForm}
          onDelete={setStudentToDelete}
        />
      </div>
    );
  }

  const showCount = !isFirstLoad && !listError;
  const countText =
    hasFilters && stats
      ? `Showing ${students.length} of ${plural(stats.total, 'student')}`
      : plural(students.length, 'student');

  return (
    <div className="app">
      <header className="topbar">
        <div className="topbar__inner">
          <h1 className="topbar__title">Student Management System</h1>
          <Button onClick={openAddForm}>Add student</Button>
        </div>
      </header>

      <main className="content">
        <section className="stats" aria-label="Statistics">
          {stats ? (
            <>
              <HeadcountPanel stats={stats} statusFilter={status} onStatusSelect={setStatus} />
              <DepartmentBars departments={stats.departments} selected={department} onSelect={setDepartment} />
            </>
          ) : statsError ? (
            <p className="stats__message" role="alert">
              Statistics are unavailable. {statsError}
            </p>
          ) : (
            <Loader label="Loading statistics…" />
          )}
        </section>

        <section className="records" aria-labelledby="records-title">
          <div className="records__header">
            <h2 className="records__title" id="records-title">
              Students
            </h2>
            {showCount && <p className="records__count">{countText}</p>}
          </div>

          <FilterBar
            search={search}
            onSearchChange={setSearch}
            department={department}
            onDepartmentChange={setDepartment}
            status={status}
            onStatusChange={setStatus}
            departmentOptions={departmentOptions}
            hasFilters={hasFilters}
            onClear={clearFilters}
          />

          <div className="records__body">{listContent}</div>
        </section>
      </main>

      {formOpen && (
        <Modal title={editingStudent ? 'Edit student' : 'Add student'} onClose={closeForm}>
          <StudentForm
            key={editingStudent ? editingStudent.id : 'new'}
            student={editingStudent}
            departments={departmentOptions}
            onSubmit={handleSave}
            onCancel={closeForm}
          />
        </Modal>
      )}

      {studentToDelete && (
        <ConfirmDialog
          title="Delete student"
          message={`Delete ${studentToDelete.name}? This removes the record for good.`}
          busy={deleting}
          onConfirm={handleConfirmDelete}
          onCancel={() => {
            if (!deleting) setStudentToDelete(null);
          }}
        />
      )}

      <Toast toast={toast} onClose={closeToast} />
    </div>
  );
};

export default Dashboard;
