import { useCallback, useEffect, useMemo, useReducer, useState } from 'react'
import './App.css'
import { ThemeProvider, useTheme } from './contexts/ThemeContext'
import ThemeToggle from './components/ThemeToggle'
import StudentManagement from './components/StudentManagement'
import { useStudentStorage } from './hooks/useStudentStorage'

const STORAGE_KEY = 'lab3-student-data'
const majorOptions = [
  'All Majors',
  'Information Technology',
  'Business Administration',
  'Marketing',
  'Software Engineering',
]

const initialStudents = [
  {
    id: 'sv001',
    name: 'Lan Nguyen',
    age: 19,
    major: 'Information Technology',
  },
  {
    id: 'sv002',
    name: 'Hai Tran',
    age: 20,
    major: 'Business Administration',
  },
]

function initStudents() {
  if (typeof window === 'undefined') {
    return initialStudents
  }

  const saved = localStorage.getItem(STORAGE_KEY)
  if (!saved) {
    return initialStudents
  }

  try {
    const parsed = JSON.parse(saved)
    return Array.isArray(parsed) ? parsed : initialStudents
  } catch (error) {
    return initialStudents
  }
}

function reducer(state, action) {
  switch (action.type) {
    case 'ADD_STUDENT':
      return [...state, action.payload]
    case 'DELETE_STUDENT':
      return state.filter((student) => student.id !== action.payload)
    case 'UPDATE_STUDENT':
      return state.map((student) =>
        student.id === action.payload.id ? action.payload : student,
      )
    default:
      return state
  }
}

function AppContent() {
  const { theme } = useTheme()
  const [students, dispatch] = useReducer(reducer, [], initStudents)
  const [formData, setFormData] = useState({
    name: '',
    age: '',
    major: 'Information Technology',
  })
  const [editingId, setEditingId] = useState(null)
  const [search, setSearch] = useState('')
  const [filterMajor, setFilterMajor] = useState('All Majors')

  useStudentStorage(students, STORAGE_KEY)

  const handleInputChange = useCallback((event) => {
    const { name, value } = event.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }, [])

  const handleSearchChange = useCallback((event) => {
    setSearch(event.target.value)
  }, [])

  const handleFilterChange = useCallback((event) => {
    setFilterMajor(event.target.value)
  }, [])

  const filteredStudents = useMemo(() => {
    const normalizedSearch = search.trim().toLowerCase()
    return students.filter((student) => {
      const matchesName = student.name.toLowerCase().includes(normalizedSearch)
      const matchesMajor =
        filterMajor === 'All Majors' || student.major === filterMajor
      return matchesName && matchesMajor
    })
  }, [students, search, filterMajor])

  const handleSubmit = useCallback(
    (event) => {
      event.preventDefault()
      const name = formData.name.trim()
      const age = formData.age.trim()
      const major = formData.major

      if (!name || !age || !major) {
        return
      }

      const normalizedAge = Number(age)
      if (Number.isNaN(normalizedAge) || normalizedAge <= 0) {
        return
      }

      if (editingId) {
        dispatch({
          type: 'UPDATE_STUDENT',
          payload: { id: editingId, name, age: normalizedAge, major },
        })
        setEditingId(null)
      } else {
        const id = Date.now().toString()
        dispatch({
          type: 'ADD_STUDENT',
          payload: { id, name, age: normalizedAge, major },
        })
      }

      setFormData({
        name: '',
        age: '',
        major: 'Information Technology',
      })
    },
    [editingId, formData],
  )

  const handleEdit = useCallback((student) => {
    setFormData({
      name: student.name,
      age: student.age.toString(),
      major: student.major,
    })
    setEditingId(student.id)
  }, [])

  const handleDelete = useCallback(
    (id) => {
      dispatch({ type: 'DELETE_STUDENT', payload: id })
      if (editingId === id) {
        setEditingId(null)
        setFormData({
          name: '',
          age: '',
          major: 'Information Technology',
        })
      }
    },
    [editingId],
  )

  const handleCancelEdit = useCallback(() => {
    setEditingId(null)
    setFormData({
      name: '',
      age: '',
      major: 'Information Technology',
    })
  }, [])

  return (
    <div className={`app ${theme}`}>
      <div className="page-header">
        <div>
          <p className="subheading">Lab 3</p>
          <h1>Student Management System</h1>
          <p className="description">
            Add, edit, delete, search, and filter student records. The theme
            and student data are saved in local storage.
          </p>
        </div>
        <ThemeToggle />
      </div>
      <StudentManagement
        students={students}
        formData={formData}
        majorOptions={majorOptions}
        editingId={editingId}
        search={search}
        filterMajor={filterMajor}
        onInputChange={handleInputChange}
        onSubmit={handleSubmit}
        onCancel={handleCancelEdit}
        onSearchChange={handleSearchChange}
        onFilterChange={handleFilterChange}
        onEdit={handleEdit}
        onDelete={handleDelete}
        filteredStudents={filteredStudents}
      />
    </div>
  )
}

function App() {
  return (
    <ThemeProvider>
      <AppContent />
    </ThemeProvider>
  )
}

export default App
