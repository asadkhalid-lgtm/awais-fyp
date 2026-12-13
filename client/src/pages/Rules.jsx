import { Link } from 'react-router-dom';

const RulesRegulationsPage = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100 p-4 font-sans">
      <div className="bg-white p-8 rounded-lg shadow-xl max-w-4xl w-full text-left">
        <h1 className="text-4xl font-bold text-[#800000] mb-6 text-center">Rules and Regulations</h1>
        <p className="text-gray-700 mb-4">
          Welcome to our institution! To ensure a conducive and harmonious environment for all students,
          faculty, and staff, we have established the following rules and regulations. Adherence to these
          guidelines is mandatory for all members of our community.
        </p>

        <h2 className="text-2xl font-bold text-gray-800 mt-8 mb-3">1. Academic Integrity</h2>
        <ul className="list-disc list-inside text-gray-700 mb-4 space-y-2">
          <li>All academic work submitted must be original and adhere to the highest standards of integrity.</li>
          <li>Plagiarism, cheating, and any form of academic dishonesty are strictly prohibited and will result in severe penalties, including suspension or expulsion.</li>
          <li>Proper citation and referencing of all sources are required.</li>
        </ul>

        <h2 className="text-2xl font-bold text-gray-800 mt-8 mb-3">2. Code of Conduct</h2>
        <ul className="list-disc list-inside text-gray-700 mb-4 space-y-2">
          <li>Students are expected to conduct themselves in a respectful and responsible manner at all times.</li>
          <li>Harassment, discrimination, bullying, and any form of violence (physical or verbal) are not tolerated.</li>
          <li>Respect for diversity, individual differences, and personal space is paramount.</li>
          <li>Disruptive behavior in classrooms, labs, or common areas is prohibited.</li>
        </ul>

        <h2 className="text-2xl font-bold text-gray-800 mt-8 mb-3">3. Campus Facilities and Property</h2>
        <ul className="list-disc list-inside text-gray-700 mb-4 space-y-2">
          <li>All campus facilities, equipment, and property must be treated with care and respect.</li>
          <li>Vandalism, theft, or unauthorized use of property will lead to disciplinary action.</li>
          <li>Students are responsible for keeping common areas clean and tidy.</li>
        </ul>

        <h2 className="text-2xl font-bold text-gray-800 mt-8 mb-3">4. Attendance and Punctuality</h2>
        <ul className="list-disc list-inside text-gray-700 mb-4 space-y-2">
          <li>Regular attendance in all classes, labs, and scheduled activities is expected.</li>
          <li>Punctuality is essential. Students are required to arrive on time for all academic commitments.</li>
          <li>Absences due to illness or other unavoidable circumstances must be reported and, where necessary, supported by documentation.</li>
        </ul>

        <h2 className="text-2xl font-bold text-gray-800 mt-8 mb-3">5. Use of Technology</h2>
        <ul className="list-disc list-inside text-gray-700 mb-4 space-y-2">
          <li>Use of personal electronic devices during class hours should be limited to academic purposes or as permitted by the instructor.</li>
          <li>Unauthorized recording, sharing, or distribution of lectures or course materials is prohibited.</li>
          <li>Adherence to all cybersecurity policies and responsible online behavior is required.</li>
        </ul>

        <h2 className="text-2xl font-bold text-gray-800 mt-8 mb-3">6. Health and Safety</h2>
        <ul className="list-disc list-inside text-gray-700 mb-4 space-y-2">
          <li>Students must comply with all health and safety regulations and procedures.</li>
          <li>Emergency procedures and evacuation plans must be understood and followed.</li>
          <li>Reporting of accidents, hazards, or suspicious activities is mandatory.</li>
        </ul>

        <h2 className="text-2xl font-bold text-gray-800 mt-8 mb-3">7. Disciplinary Action</h2>
        <ul className="list-disc list-inside text-gray-700 mb-4 space-y-2">
          <li>Violation of any rule or regulation may result in disciplinary action, ranging from warnings to suspension or expulsion.</li>
          <li>The disciplinary process will be fair and transparent, providing students with an opportunity to present their case.</li>
        </ul>

        <p className="text-gray-700 mt-8">
          These rules and regulations are subject to review and revision by the institution's administration.
          Any updates will be communicated promptly. Your cooperation in upholding these standards is greatly appreciated.
        </p>

        <div className="mt-8 text-center">
          <Link to="/" className="px-6 py-3 bg-[#800000] text-white font-semibold rounded-xl shadow-md hover:bg-[#F6EDF6] transition duration-300 ease-in-out">
            Back to Home
          </Link>
        </div>
      </div>
    </div>
  );
};

export default RulesRegulationsPage;
