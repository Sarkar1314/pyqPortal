import React, { useState } from 'react';

const SearchBar = ({ onSearch, onClear }) => {
  const [filters, setFilters] = useState({
    exam: '',
    subject: '',
    year: ''
  });

  const examOptions = ['', 'JEE', 'CET', 'NEET', 'GATE', 'CAT', 'Other'];
  const subjectOptions = ['', 'Physics', 'Chemistry', 'Mathematics', 'Biology', 'English', 'Other'];

  const handleFilterChange = (e) => {
    const { name, value } = e.target;
    setFilters(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSearch = (e) => {
    e.preventDefault();
    const activeFilters = Object.fromEntries(
      Object.entries(filters).filter(([_, value]) => value !== '')
    );
    onSearch(activeFilters);
  };

  const handleClear = () => {
    setFilters({
      exam: '',
      subject: '',
      year: ''
    });
    onClear();
  };

  const hasActiveFilters = Object.values(filters).some(value => value !== '');

  return (
    <div className="bg-white rounded-lg shadow-md p-6 mb-6">
      <h3 className="text-lg font-semibold text-gray-800 mb-4">Search & Filter</h3>
      
      <form onSubmit={handleSearch} className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label htmlFor="search-exam" className="block text-sm font-medium text-gray-700 mb-2">
              Exam
            </label>
            <select
              id="search-exam"
              name="exam"
              value={filters.exam}
              onChange={handleFilterChange}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            >
              {examOptions.map(exam => (
                <option key={exam} value={exam}>
                  {exam || 'All Exams'}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="search-subject" className="block text-sm font-medium text-gray-700 mb-2">
              Subject
            </label>
            <select
              id="search-subject"
              name="subject"
              value={filters.subject}
              onChange={handleFilterChange}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            >
              {subjectOptions.map(subject => (
                <option key={subject} value={subject}>
                  {subject || 'All Subjects'}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="search-year" className="block text-sm font-medium text-gray-700 mb-2">
              Year
            </label>
            <input
              type="number"
              id="search-year"
              name="year"
              value={filters.year}
              onChange={handleFilterChange}
              placeholder="Enter year"
              min="1990"
              max={new Date().getFullYear()}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            />
          </div>
        </div>

        <div className="flex gap-3">
          <button
            type="submit"
            className="bg-primary-600 text-white py-2 px-6 rounded-md hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 transition-colors"
          >
            Search
          </button>
          
          {hasActiveFilters && (
            <button
              type="button"
              onClick={handleClear}
              className="bg-gray-500 text-white py-2 px-6 rounded-md hover:bg-gray-600 focus:outline-none focus:ring-2 focus:ring-gray-500 focus:ring-offset-2 transition-colors"
            >
              Clear Filters
            </button>
          )}
        </div>
      </form>
    </div>
  );
};

export default SearchBar;
