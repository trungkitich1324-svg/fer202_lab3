function StudentTable({
  filteredStudents,
  search,
  filterMajor,
  onSearchChange,
  onFilterChange,
  onEdit,
  onDelete,
  majorOptions,
}) {
  return (
    <section className="student-table card">
      <div className="table-controls">
        <input
          type="search"
          placeholder="Search student..."
          value={search}
          onChange={onSearchChange}
        />
        <select value={filterMajor} onChange={onFilterChange}>
          {majorOptions.map((major) => (
            <option key={major} value={major}>
              {major}
            </option>
          ))}
        </select>
      </div>
      <div className="table-wrapper">
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Age</th>
              <th>Major</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredStudents.length > 0 ? (
              filteredStudents.map((student) => (
                <tr key={student.id}>
                  <td>{student.id}</td>
                  <td>{student.name}</td>
                  <td>{student.age}</td>
                  <td>{student.major}</td>
                  <td className="action-cell">
                    <button
                      type="button"
                      className="action-button"
                      onClick={() => onEdit(student)}
                    >
                      Edit
                    </button>
                    <button
                      type="button"
                      className="delete-button"
                      onClick={() => onDelete(student.id)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="5" className="empty-row">
                  No students match the search or filter.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
      <div className="table-footer">Total Students: {filteredStudents.length}</div>
    </section>
  )
}

export default StudentTable
