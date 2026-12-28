import { createContext, useEffect, useState } from 'react';
import PropTypes from 'prop-types';
import studentData from '../data/students.js';

export const StudentContext = createContext(null);

const STUDENTS_STORAGE_KEY = 'student-dashboard-students';
const FAVORITES_STORAGE_KEY = 'student-dashboard-favorites';

function readFromStorage(key) {
  try {
    const savedText = localStorage.getItem(key);
    return savedText === null ? null : JSON.parse(savedText);
  } catch {
    return null;
  }
}

export function StudentProvider({ children }) {
  const [students, setStudents] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('default');
  const [favoriteIds, setFavoriteIds] = useState([]);

  useEffect(() => {
    const timerId = setTimeout(() => {
      const savedStudents = readFromStorage(STUDENTS_STORAGE_KEY);
      const savedFavorites = readFromStorage(FAVORITES_STORAGE_KEY);

      setStudents(Array.isArray(savedStudents) ? savedStudents : studentData);
      setFavoriteIds(Array.isArray(savedFavorites) ? savedFavorites : []);
      setIsLoading(false);
    }, 1500);

    return () => clearTimeout(timerId);
  }, []);

  useEffect(() => {
    if (!isLoading) {
      localStorage.setItem(STUDENTS_STORAGE_KEY, JSON.stringify(students));
    }
  }, [students, isLoading]);

  useEffect(() => {
    if (!isLoading) {
      localStorage.setItem(FAVORITES_STORAGE_KEY, JSON.stringify(favoriteIds));
    }
  }, [favoriteIds, isLoading]);

  const normalizedQuery = searchQuery.trim().toLowerCase();
  const filteredStudents = students.filter(
    (student) =>
      student.name.toLowerCase().includes(normalizedQuery) ||
      student.major.toLowerCase().includes(normalizedQuery),
  );

  const displayedStudents = [...filteredStudents].sort((a, b) => {
    if (sortBy === 'name') return a.name.localeCompare(b.name);
    if (sortBy === 'gpa') return b.gpa - a.gpa;
    return 0;
  });

  const toggleFavorite = (studentId) => {
    setFavoriteIds((previousIds) =>
      previousIds.includes(studentId)
        ? previousIds.filter((id) => id !== studentId)
        : [...previousIds, studentId],
    );
  };

  const addStudent = (newStudent) => {
    setStudents((previousStudents) => [...previousStudents, newStudent]);
  };

  const removeStudent = (studentId) => {
    setStudents((previousStudents) =>
      previousStudents.filter((student) => student.id !== studentId),
    );
    setFavoriteIds((previousIds) =>
      previousIds.filter((id) => id !== studentId),
    );
  };

  const value = {
    students,
    displayedStudents,
    isLoading,
    searchQuery,
    setSearchQuery,
    sortBy,
    setSortBy,
    favoriteIds,
    toggleFavorite,
    addStudent,
    removeStudent,
  };

  return (
    <StudentContext.Provider value={value}>{children}</StudentContext.Provider>
  );
}

StudentProvider.propTypes = {
  children: PropTypes.node.isRequired,
};
