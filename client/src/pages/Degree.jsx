import React, { useState } from 'react';
import { degreePrograms } from '../data/degreePrograms';

// Main App component
const Degree = () => {
  // State to manage the currently selected program for displaying its scheme of studies
  const [selectedProgram, setSelectedProgram] = useState(null);



  return (
    <div className="min-h-screen bg-gray-100 font-sans text-gray-800 p-4 sm:p-6 lg:p-8">
      {/* Tailwind CSS CDN for styling */}
      
      {/* Inter font for better readability */}
      

      <style>{`
        body {
          font-family: 'Inter', sans-serif;
        }
      `}</style>

      <header className="text-center mb-10">
        <h1 className="text-4xl sm:text-5xl font-bold text-[#6F2870] mb-2 rounded-lg p-2">
          Degree Programs & Scheme of Studies
        </h1>
        <p className="text-lg sm:text-xl text-gray-600">Explore our diverse range of academic programs.</p>
      </header>

      <main className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Program List Section */}
        <section className="lg:col-span-1 bg-white p-6 rounded-xl shadow-lg h-fit">
          <h2 className="text-2xl font-semibold text-[#6F2870] mb-6 border-b pb-3">Our Programs</h2>
          <nav>
            <ul className="space-y-4">
              {degreePrograms.map((program) => (
                <li key={program.id}>
                  <button
                    onClick={() => setSelectedProgram(program)}
                    className={`
                      w-full text-left p-4 rounded-lg transition-all duration-300 ease-in-out
                      ${selectedProgram && selectedProgram.id === program.id
                        ? 'bg-[#6F2870] text-white shadow-md transform scale-105'
                        : 'bg-gray-50 text-[#6F2870] hover:bg-[#F6EDF6] hover:text-[#6F2870]'
                      }
                      focus:outline-none focus:ring-2 focus:ring-[#B07A2E] focus:ring-opacity-75
                      flex flex-col items-start
                    `}
                  >
                    <span className="font-medium text-lg">{program.name}</span>
                    <span className={`text-sm mt-1 ${selectedProgram && selectedProgram.id === program.id ? 'text-[#F3DDB5]' : 'text-gray-500'}`}>
                      {program.description.substring(0, 70)}...
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          </nav>
        </section>

        {/* Scheme of Studies Display Section */}
        <section className="lg:col-span-2 bg-white p-6 rounded-xl shadow-lg">
          {selectedProgram ? (
            <>
              <h2 className="text-3xl font-bold text-[#6F2870] mb-4 border-b pb-3">
                Scheme of Studies: {selectedProgram.name}
              </h2>
              <p className="text-gray-700 mb-6">{selectedProgram.description}</p>

              <div className="overflow-x-auto">
                <table className="min-w-full bg-white border border-gray-200 rounded-lg">
                  <thead className="bg-[#4A1A4D] text-white">
                    <tr>
                      <th className="py-3 px-4 text-left text-sm font-semibold rounded-tl-lg">Semester</th>
                      <th className="py-3 px-4 text-left text-sm font-semibold rounded-tr-lg">Courses</th>
                    </tr>
                  </thead>
                  <tbody>
                    {selectedProgram.schemeOfStudies.map((semesterData) => (
                      <tr key={semesterData.semester} className="border-b border-gray-200 last:border-b-0 hover:bg-gray-50">
                        <td className="py-3 px-4 font-medium text-[#6F2870]">{semesterData.semester}</td>
                        <td className="py-3 px-4">
                          <ul className="list-disc list-inside space-y-1">
                            {semesterData.courses.map((course, index) => (
                              <li key={index} className="text-gray-700 text-sm">{course}</li>
                            ))}
                          </ul>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </>
          ) : (
            <div className="flex flex-col items-center justify-center h-full min-h-[300px] text-gray-500">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={1.5}
                stroke="currentColor"
                className="w-16 h-16 mb-4 text-[#6F2870]"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M19.5 14.25v-2.625a3.375 3.375 0 0 0-3.375-3.375h-1.5A1.125 1.125 0 0 1 13.5 7.125v-1.5a3.375 3.375 0 0 0-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 0 0-9-9Z"
                />
              </svg>
              <p className="text-lg">Select a program from the left to view its scheme of studies.</p>
            </div>
          )}
        </section>
      </main>

      <footer className="text-center mt-10 text-gray-500 text-sm">
        <p>&copy; 2025 Education Website. All rights reserved.</p>
      </footer>
    </div>
  );
};

export default Degree;
