import React, { useState } from 'react';
import { Send } from 'lucide-react';

const RequestBuilder = ({ onSend }) => {
  const [method, setMethod] = useState('GET');
  const [url, setUrl] = useState('');
  const [body, setBody] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    let parsedBody;
    try {
      parsedBody = body ? JSON.parse(body) : null;
    } catch {
      alert('Invalid JSON body');
      return;
    }
    setIsLoading(true);
    await onSend({ method, url, body: parsedBody });
    setIsLoading(false);
  };

  const methodColors = {
    GET: 'bg-green-500',
    POST: 'bg-blue-500',
    PUT: 'bg-yellow-500',
    DELETE: 'bg-red-500'
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-6 mb-6">
      <div>
        <div className="flex gap-3 mb-4">
          <select
            value={method}
            onChange={(e) => setMethod(e.target.value)}
            className={`${methodColors[method]} text-white font-semibold px-4 py-2 rounded-md focus:outline-none focus:ring-2 focus:ring-offset-2 transition-all`}
          >
            <option>GET</option>
            <option>POST</option>
            <option>PUT</option>
            <option>DELETE</option>
          </select>
          <input
            type="text"
            placeholder="Enter request URL"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSubmit(e)}
            className="flex-1 px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
          <button
            onClick={handleSubmit}
            disabled={isLoading}
            className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-6 py-2 rounded-md flex items-center gap-2 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <Send size={18} />
            {isLoading ? 'Sending...' : 'Send'}
          </button>
        </div>
        {(method === 'POST' || method === 'PUT') && (
          <div className="mt-4">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Request Body (JSON)
            </label>
            <textarea
              placeholder='{"key": "value"}'
              value={body}
              onChange={(e) => setBody(e.target.value)}
              rows={6}
              className="w-full px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent font-mono text-sm"
            />
          </div>
        )}
      </div>
    </div>
  );
};

export default RequestBuilder;