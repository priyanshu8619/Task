import React from 'react';
import { Send } from 'lucide-react';

const ResponseViewer = ({ response }) => {
  if (!response) {
    return (
      <div className="bg-white rounded-lg shadow-md p-6 mb-6">
        <div className="text-center py-12 text-gray-400">
          <Send size={48} className="mx-auto mb-3 opacity-30" />
          <p className="text-lg">No response yet</p>
          <p className="text-sm mt-1">Send a request to see the response here</p>
        </div>
      </div>
    );
  }

  const statusColor = response.status >= 200 && response.status < 300 
    ? 'text-green-600 bg-green-50' 
    : 'text-red-600 bg-red-50';

  return (
    <div className="bg-white rounded-lg shadow-md p-6 mb-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-gray-800">Response</h3>
        <span className={`${statusColor} px-3 py-1 rounded-full text-sm font-semibold`}>
          Status: {response.status}
        </span>
      </div>
      <div className="bg-gray-50 rounded-md p-4 overflow-x-auto">
        <pre className="text-sm font-mono text-gray-800">
          {JSON.stringify(response.data, null, 2)}
        </pre>
      </div>
    </div>
  );
};

export default ResponseViewer;