import React, { useState } from 'react';
import RequestBuilder from './components/RequestBuilder';
import ResponseViewer from './components/ResponseViewer';
import HistoryPanel from './components/HistoryPanel';
import { sendRequest } from './api/api';

function App() {
  const [response, setResponse] = useState(null);

  const handleSend = async (requestData) => {
    const res = await sendRequest(requestData);
    setResponse(res);
  };

  const handleSelectHistory = (item) => {
    alert(`Selected: ${item.method} ${item.url}`);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 py-8 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-2">REST Client</h1>
          <p className="text-gray-600">Test and debug your API requests</p>
        </div>
        <RequestBuilder onSend={handleSend} />
        <ResponseViewer response={response} />
        <HistoryPanel onSelect={handleSelectHistory} />
      </div>
    </div>
  );
}

export default App;