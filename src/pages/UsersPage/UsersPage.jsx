import { Fragment, useState } from 'react';
import { ChevronDown, Upload } from 'lucide-react';
import Filters from '../../components/Filters/Filters';
import Pagination from '../../components/Pagination/Pagination';
import { useGetUsersQuery } from '../../api/usersApi';
import './UsersPage.css';

const initialFilters = {
  search: '',
  filter: '',
  department: '',
};

function UsersPage() {
  const { data, isLoading, isError, isFetching, refetch } = useGetUsersQuery();

  const users = data?.users ?? [];

  const positions = [...new Set(users.map((user) => user.company.title))];

  const departments = [...new Set(users.map((user) => user.company.department))];
  const [filters, setFilters] = useState(initialFilters);
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(50);
  const [expandedIds, setExpandedIds] = useState([]);

  const search = filters.search.toLowerCase().replace(/,/g, ' ').replace(/\s+/g, ' ').trim();

  const filteredUsers = users.filter((user) => {
    const fullName = `${user.firstName} ${user.lastName}`.toLowerCase();
    const reverseName = `${user.lastName} ${user.firstName}`.toLowerCase();

    const matchesSearch = fullName.includes(search) || reverseName.includes(search);

    const matchesPosition = !filters.filter || user.company.title === filters.filter;

    const matchesDepartment = !filters.department || user.company.department === filters.department;

    return matchesSearch && matchesPosition && matchesDepartment;
  });

  const visibleUsers = filteredUsers.slice((page - 1) * limit, page * limit);

  function handleApply(values) {
    setFilters(values);
    setPage(1);
    setExpandedIds([]);
  }

  function handleReset() {
    setFilters(initialFilters);
    setPage(1);
    setExpandedIds([]);
  }

  function handlePageChange(value) {
    setPage(value);
    setExpandedIds([]);
  }

  function handleLimitChange(value) {
    setLimit(value);
    setPage(1);
    setExpandedIds([]);
  }

  function toggleUser(id) {
    setExpandedIds((currentIds) =>
      currentIds.includes(id)
        ? currentIds.filter((currentId) => currentId !== id)
        : [...currentIds, id],
    );
  }

  function handleExport() {
    const rows = [
      ['Name', 'Job title', 'Department', 'Age', 'Phone', 'Email'],
      ...filteredUsers.map((user) => [
        `${user.firstName} ${user.lastName}`,
        user.company.title,
        user.company.department,
        user.age,
        user.phone,
        user.email,
      ]),
    ];

    const csv = rows
      .map((row) =>
        row
          .map((value) => {
            const text = String(value);
            const safeText = /^[=+\-@\t\r\n]/.test(text) ? `'${text}` : text;

            return `"${safeText.replace(/"/g, '""')}"`;
          })
          .join(';'),
      )
      .join('\r\n');

    const blob = new Blob(['\uFEFF', csv], {
      type: 'text/csv;charset=utf-8;',
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');

    link.href = url;
    link.download = 'employees.csv';
    link.click();

    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  if (isLoading) {
    return (
      <section className="users-page">
        <div className="users-page__toolbar" role="status">
          Loading employees...
        </div>
      </section>
    );
  }

  if (isError && !data) {
    return (
      <section className="users-page">
        <div className="users-page__toolbar" role="alert">
          <p>Failed to load employees.</p>

          <button
            type="button"
            className="users-page__export"
            onClick={refetch}
            disabled={isFetching}
          >
            Try again
          </button>
        </div>
      </section>
    );
  }

  return (
    <section className="users-page" aria-label="Employees" aria-busy={isFetching}>
      <div className="users-page__toolbar">
        <div className="users-page__filters">
          <Filters
            placeholder="Surname, First Name"
            filterLabel="Position"
            options={positions}
            departments={departments}
            onApply={handleApply}
            onReset={handleReset}
          />

          <button
            type="button"
            className="users-page__export"
            onClick={handleExport}
            disabled={filteredUsers.length === 0}
          >
            <Upload size={20} strokeWidth={1.75} />
            Export
          </button>
        </div>

        <p className="users-page__count">{filteredUsers.length} employees found</p>
      </div>

      <div className="users-page__table-wrapper">
        <table className="users-page__table" aria-label="Employees">
          <thead>
            <tr>
              <th scope="col">User</th>
              <th scope="col">Job title</th>
              <th scope="col">Department</th>
              <th scope="col">Age</th>
              <th scope="col">Phone</th>
              <th scope="col">Email</th>
              <th scope="col" aria-label="Details"></th>
            </tr>
          </thead>

          <tbody>
            {visibleUsers.map((user) => {
              const isExpanded = expandedIds.includes(user.id);

              return (
                <Fragment key={user.id}>
                  <tr
                    className={`users-page__row ${isExpanded ? 'users-page__row--expanded' : ''}`}
                  >
                    <td className="users-page__name-cell">
                      <div className="users-page__user">
                        {user.image ? (
                          <img src={user.image} alt="" className="users-page__avatar" />
                        ) : (
                          <div className="users-page__avatar" aria-hidden="true">
                            {user.firstName[0]}
                            {user.lastName[0]}
                          </div>
                        )}

                        <span>
                          {user.firstName} {user.lastName}
                        </span>
                      </div>
                    </td>

                    <td data-label="Job title">{user.company.title}</td>

                    <td data-label="Department">{user.company.department}</td>

                    <td data-label="Age">{user.age}</td>

                    <td data-label="Phone">{user.phone}</td>

                    <td data-label="Email">{user.email}</td>

                    <td className="users-page__actions">
                      <button
                        type="button"
                        className="users-page__expand"
                        onClick={() => toggleUser(user.id)}
                        aria-expanded={isExpanded}
                        aria-label={`Details for ${user.firstName} ${user.lastName}`}
                      >
                        <ChevronDown size={18} />
                      </button>
                    </td>
                  </tr>

                  {isExpanded && (
                    <tr className="users-page__details-row">
                      <td colSpan={7}>
                        <div className="users-page__details">
                          <div>
                            <span>Company</span>
                            <strong>{user.company.name}</strong>
                          </div>

                          <div>
                            <span>Department</span>
                            <strong>{user.company.department}</strong>
                          </div>

                          <div>
                            <span>Position</span>
                            <strong>{user.company.title}</strong>
                          </div>

                          <div>
                            <span>Email</span>
                            <strong>{user.email}</strong>
                          </div>
                        </div>
                      </td>
                    </tr>
                  )}
                </Fragment>
              );
            })}

            {visibleUsers.length === 0 && (
              <tr className="users-page__empty-row">
                <td colSpan={7} className="users-page__empty">
                  No employees found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <Pagination
        page={page}
        total={filteredUsers.length}
        limit={limit}
        onPageChange={handlePageChange}
        onLimitChange={handleLimitChange}
      />
    </section>
  );
}

export default UsersPage;
