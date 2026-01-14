// import { useEffect, useState } from "react";
// import { fetchRecords } from "../api/recordsApi";
// import { fetchAnalytics } from "../api/analyticsApi";

// const Dashboard = () => {
//   const [records, setRecords] = useState([]);
//   const [analytics, setAnalytics] = useState(null);

//   useEffect(() => {
//     const loadData = async () => {
//       const data = await fetchRecords();
//       const summary = await fetchAnalytics();

//       setRecords(data);
//       setAnalytics(summary);
//     };

//     loadData();
//   }, []);

//   return (
//     <div>
//       <h1>Dashboard</h1>

//       {analytics && (
//         <div>
//           <p>Total Records: {analytics.totalRecords}</p>
//           <p>Valid Records: {analytics.validRecords}</p>
//           <p>Inconsistency Rate: {analytics.inconsistencyRate}</p>
//         </div>
//       )}

//       <table border="1">
//         <thead>
//           <tr>
//             <th>Task</th>
//             <th>Category</th>
//             <th>Date</th>
//             <th>Status</th>
//             <th>Valid</th>
//           </tr>
//         </thead>
//         <tbody>
//           {records.map((r) => (
//             <tr key={r._id}>
//               <td>{r.taskName}</td>
//               <td>{r.category}</td>
//               <td>{r.date ? new Date(r.date).toLocaleDateString() : "NA"}</td>
//               <td>{r.status}</td>
//               <td>{r.isValid ? "Yes" : "No"}</td>
//             </tr>
//           ))}
//         </tbody>
//       </table>
//     </div>
//   );
// };

// export default Dashboard;


import { useEffect, useState } from "react";
import { fetchRecords } from "../api/recordsApi";
import { fetchAnalytics } from "../api/analyticsApi";

const Dashboard = () => {
  const [records, setRecords] = useState([]);
  const [analytics, setAnalytics] = useState(null);
  const [showFilters, setShowFilters] = useState(false);
  const [filters, setFilters] = useState({
    search: "",
    category: "",
    status: ""
  });
  const [isLoading, setIsLoading] = useState(false);

  const loadData = async (filterParams = {}) => {
    try {
      setIsLoading(true);
      const [data, summary] = await Promise.all([
        fetchRecords(filterParams),
        fetchAnalytics(filterParams)
      ]);
      setRecords(data);
      setAnalytics(summary);
    } catch (error) {
      console.error("Error loading data:", error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleFilterChange = (e) => {
    const { name, value } = e.target;
    setFilters(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleFilterSubmit = (e) => {
    e.preventDefault();
    const activeFilters = Object.fromEntries(
      Object.entries(filters).filter(([_, v]) => v !== '')
    );
    loadData(activeFilters);
  };

  const resetFilters = () => {
    const resetValues = {
      search: "",
      category: "",
      status: ""
    };
    setFilters(resetValues);
    loadData(resetValues);
  };

  return (
    <div className="p-4">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Task Dashboard</h1>
        <button
          onClick={() => setShowFilters(!showFilters)}
          className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"
        >
          {showFilters ? 'Hide Filters' : 'Show Filters'}
        </button>
      </div>

      {showFilters && (
        <div className="bg-gray-100 p-4 rounded-lg mb-6">
          <form onSubmit={handleFilterSubmit} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700">Search Tasks</label>
                <input
                  type="text"
                  name="search"
                  value={filters.search}
                  onChange={handleFilterChange}
                  className="mt-1 block w-full rounded-md border-gray-300 shadow-sm"
                  placeholder="Search by task name"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700">Category</label>
                <input
                  type="text"
                  name="category"
                  value={filters.category}
                  onChange={handleFilterChange}
                  className="mt-1 block w-full rounded-md border-gray-300 shadow-sm"
                  placeholder="Filter by category"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700">Status</label>
                <select
                  name="status"
                  value={filters.status}
                  onChange={handleFilterChange}
                  className="mt-1 block w-full rounded-md border-gray-300 shadow-sm"
                >
                  <option value="">All Status</option>
                  <option value="pending">Pending</option>
                  <option value="in-progress">In Progress</option>
                  <option value="completed">Completed</option>
                </select>
              </div>
            </div>

            <div className="flex space-x-2">
              <button
                type="submit"
                className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
                disabled={isLoading}
              >
                {isLoading ? 'Applying...' : 'Apply Filters'}
              </button>
              <button
                type="button"
                onClick={resetFilters}
                className="px-4 py-2 bg-gray-200 text-gray-800 rounded hover:bg-gray-300"
                disabled={isLoading}
              >
                Reset Filters
              </button>
            </div>
          </form>
        </div>
      )}

      {isLoading ? (
        <div className="text-center py-8">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500 mx-auto"></div>
          <p className="mt-2">Loading data...</p>
        </div>
      ) : (
        <>
          {analytics && (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
              <div className="bg-white p-4 rounded-lg shadow">
                <h3 className="text-lg font-semibold">Total Tasks</h3>
                <p className="text-2xl">{analytics.totalRecords || 0}</p>
              </div>
              <div className="bg-white p-4 rounded-lg shadow">
                <h3 className="text-lg font-semibold">Valid Records</h3>
                <p className="text-2xl">{analytics.validRecords || 0} </p>
              </div>
              <div className="bg-white p-4 rounded-lg shadow">
                <h3 className="text-lg font-semibold">Inconsistency Rate</h3>
                <p className="text-2xl">{analytics.inconsistencyRate || 0} </p>
              </div>
              <div className="bg-white p-4 rounded-lg shadow">
                <h3 className="text-lg font-semibold">Completion Efficiency</h3>
                <p className="text-2xl">{analytics.completionEfficiency || 0} </p>
              </div>
            </div>
          )}

          <div className="overflow-x-auto bg-white rounded-lg shadow">
            <table className="min-w-full">
              <thead>
                <tr className="bg-gray-50">
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Task Name</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Category</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Duration (Days)</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Date</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {records.length > 0 ? (
                  records.map((record, index) => (
                    <tr key={index} className="hover:bg-gray-50">
                      <td className="px-6 py-4 whitespace-nowrap">{record.taskName || 'N/A'}</td>
                      <td className="px-6 py-4 whitespace-nowrap">{record.category || 'N/A'}</td>
                      <td className="px-6 py-4 whitespace-nowrap">{record.duration || '0'}</td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        {record.date ? new Date(record.date).toLocaleDateString() : 'N/A'}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
                          record.status === 'completed' 
                            ? 'bg-green-100 text-green-800' 
                            : record.status === 'in-progress'
                              ? 'bg-yellow-100 text-yellow-800'
                              : 'bg-gray-100 text-gray-800'
                        }`}>
                          {record.status || 'pending'}
                        </span>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="5" className="px-6 py-4 text-center text-gray-500">
                      No records found
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </>
      )}
    </div>
  );
};

export default Dashboard;