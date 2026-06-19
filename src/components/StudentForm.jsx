function StudentForm({
  formData,
  majorOptions,
  editingId,
  onInputChange,
  onSubmit,
  onCancel,
}) {
  return (
    <section className="student-form card">
      <form onSubmit={onSubmit} className="student-form-layout">
        <div className="form-top-row">
          <div className="form-field">
            <label htmlFor="name">Name</label>
            <input
              id="name"
              name="name"
              value={formData.name}
              onChange={onInputChange}
              placeholder="Name"
            />
          </div>
          <div className="form-field">
            <label htmlFor="age">Age</label>
            <input
              id="age"
              name="age"
              type="number"
              min="1"
              value={formData.age}
              onChange={onInputChange}
              placeholder="Age"
            />
          </div>
          <div className="form-field">
            <label htmlFor="major">Major</label>
            <select
              id="major"
              name="major"
              value={formData.major}
              onChange={onInputChange}
            >
              {majorOptions.slice(1).map((major) => (
                <option key={major} value={major}>
                  {major}
                </option>
              ))}
            </select>
          </div>
          <div className="form-submit">
            <button type="submit" className="primary-button">
              {editingId ? 'Save Student' : 'Add Student'}
            </button>
            {editingId && (
              <button
                type="button"
                className="secondary-button"
                onClick={onCancel}
              >
                Cancel
              </button>
            )}
          </div>
        </div>
      </form>
    </section>
  )
}

export default StudentForm
