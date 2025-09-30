import React, { useEffect, useState } from 'react';
import { Clock, ChevronLeft, ChevronRight } from 'lucide-react';
import { getHistory } from '../api/api';

const HistoryPanel = ({ onSelect }) => {
  const [history, setHistory] = useState([]);
  const [page, setPage] = useState(1);

  const [hasNext, setHasNext] = useState(false); // track if next page exists

  const fetchHistory = async () => {
    const data = await getHistory(page, 11); // fetch one extra item
    if (data.length > 10) {
      setHasNext(true);  // there is a next page
      setHistory(data.slice(0, 10)); // only show 10 items
    } else {
      setHasNext(false);
      setHistory(data);
    }
  };


  useEffect(() => {
    fetchHistory();
  }, [page]);

  const methodColors = {
    GET: 'bg-green-100 text-green-800',
    POST: 'bg-blue-100 text-blue-800',
    PUT: 'bg-yellow-100 text-yellow-800',
    DELETE: 'bg-red-100 text-red-800'
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <div className="flex items-center gap-2 mb-4">
        <Clock size={20} className="text-gray-600" />
        <h3 className="text-lg font-semibold text-gray-800">Request History</h3>
      </div>
      {history.length === 0 ? (
        <div className="text-center py-8 text-gray-400">
          <Clock size={40} className="mx-auto mb-2 opacity-30" />
          <p>No history yet</p>
        </div>
      ) : (
        <>
          <ul className="space-y-2 mb-4">
            {history.map((item) => (
              <li key={item._id}>
                <button
                  onClick={() => onSelect(item)}
                  className="w-full text-left px-4 py-3 bg-gray-50 hover:bg-gray-100 rounded-md transition-colors border border-gray-200 hover:border-gray-300"
                >
                  <div className="flex items-center gap-3">
                    <span className={`${methodColors[item.method]} px-2 py-1 rounded text-xs font-semibold`}>
                      {item.method}
                    </span>
                    <span className="flex-1 text-sm text-gray-700 truncate">{item.url}</span>
                    <span className="text-xs text-gray-500">Status: {item.status}</span>
                  </div>
                </button>
              </li>
            ))}
          </ul>
          {history.length > 0 && (
            <div className="flex items-center justify-center gap-4 pt-4 border-t border-gray-200">
              <button
                onClick={() => setPage(page - 1)}
                disabled={page === 1}
                className="flex items-center gap-1 px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-md transition-colors disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:bg-gray-100"
              >
                <ChevronLeft size={16} />
                Previous
              </button>
              <span className="text-sm text-gray-600 font-medium">Page {page}</span>
              {hasNext && (
                <button
                  onClick={() => setPage(page + 1)}
                  className="flex items-center gap-1 px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-md transition-colors"
                >
                  Next
                  <ChevronRight size={16} />
                </button>
              )}
            </div>
          )}


        </>
      )}
    </div>
  );
};

export default HistoryPanel;