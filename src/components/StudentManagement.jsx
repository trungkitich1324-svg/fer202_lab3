import StudentForm from './StudentForm'
import StudentTable from './StudentTable'

function StudentManagement({
  students,
  formData,
  majorOptions,
  editingId,
  search,
  filterMajor,
  onInputChange,
  onSubmit,
  onCancel,
  onSearchChange,
  onFilterChange,
  onEdit,
  onDelete,
  filteredStudents,
}) {
  return (
    <main className="student-management">
      <StudentForm
        formData={formData}
        majorOptions={majorOptions}
        editingId={editingId}
        onInputChange={onInputChange}
        onSubmit={onSubmit}
        onCancel={onCancel}
      />
      <StudentTable
        filteredStudents={filteredStudents}
        search={search}
        filterMajor={filterMajor}
        onSearchChange={onSearchChange}
        onFilterChange={onFilterChange}
        onEdit={onEdit}
        onDelete={onDelete}
        majorOptions={majorOptions}
      />
    </main>
  )
}

export default StudentManagement
