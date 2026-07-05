import { useState } from "react";
import axios from "axios";

const API_URL = "http://127.0.0.1:8000";

function App() {
  const [file, setFile] = useState<File | null>(null);
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");
  const [sources, setSources] = useState<string[]>([]);
  const [uploaded, setUploaded] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleUpload = async () => {
    if (!file) return;
    const formData = new FormData();
    formData.append("file", file);
    setLoading(true);
    await axios.post(`${API_URL}/upload`, formData);
    setUploaded(true);
    setLoading(false);
  };

  const handleAsk = async () => {
    if (!question) return;
    setLoading(true);
    const res = await axios.post(`${API_URL}/ask`, { question });
    setAnswer(res.data.answer);
    setSources(res.data.sources);
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-gray-950 text-white p-8">
      <h1 className="text-3xl font-bold text-center mb-8 text-blue-400">
        AskMyDocs 🤖
      </h1>

      {/* Upload Section */}
      <div className="max-w-2xl mx-auto bg-gray-900 rounded-xl p-6 mb-6">
        <h2 className="text-xl font-semibold mb-4">Upload PDF</h2>
        <input
          type="file"
          accept=".pdf"
          onChange={(e) => setFile(e.target.files?.[0] || null)}
          className="mb-4 text-gray-300"
        />
        <button
          onClick={handleUpload}
          disabled={!file || loading}
          className="bg-blue-600 hover:bg-blue-700 px-6 py-2 rounded-lg font-medium disabled:opacity-50"
        >
          {loading ? "Uploading..." : "Upload"}
        </button>
        {uploaded && (
          <p className="mt-3 text-green-400">✅ PDF uploaded successfully!</p>
        )}
      </div>

      {/* Ask Section */}
      {uploaded && (
        <div className="max-w-2xl mx-auto bg-gray-900 rounded-xl p-6 mb-6">
          <h2 className="text-xl font-semibold mb-4">Ask a Question</h2>
          <input
            type="text"
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
            placeholder="Ask anything about your PDF..."
            className="w-full bg-gray-800 rounded-lg px-4 py-3 mb-4 outline-none focus:ring-2 focus:ring-blue-500"
          />
          <button
            onClick={handleAsk}
            disabled={!question || loading}
            className="bg-blue-600 hover:bg-blue-700 px-6 py-2 rounded-lg font-medium disabled:opacity-50"
          >
            {loading ? "Thinking..." : "Ask"}
          </button>
        </div>
      )}

      {/* Answer Section */}
      {answer && (
        <div className="max-w-2xl mx-auto bg-gray-900 rounded-xl p-6 mb-6">
          <h2 className="text-xl font-semibold mb-3 text-green-400">Answer</h2>
          <p className="text-gray-200 leading-relaxed">{answer}</p>
        </div>
      )}

      {/* Sources Section */}
      {sources.length > 0 && (
        <div className="max-w-2xl mx-auto bg-gray-900 rounded-xl p-6">
          <h2 className="text-xl font-semibold mb-3 text-yellow-400">
            Sources
          </h2>
          {sources.map((source, i) => (
            <div
              key={i}
              className="bg-gray-800 rounded-lg p-4 mb-3 text-sm text-gray-300"
            >
              {source.slice(0, 200)}...
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default App;
