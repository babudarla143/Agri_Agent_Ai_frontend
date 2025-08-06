import { useEffect, useState } from 'react';

export default function AdviceBox({ data }) {
  const [questions, setQuestions] = useState([]);

  useEffect(() => {
    if (
      data?.generated_questions?.length === 1 &&
      typeof data.generated_questions[0] === 'string'
    ) {
      try {
        const fixedString = data.generated_questions[0]
          .replace(/'/g, '"')
          .replace(/,\s*]$/, ']');
        const parsed = JSON.parse(fixedString);
        setQuestions(parsed);
      } catch (error) {
        console.error('Failed to parse questions:', error);
        setQuestions([]);
      }
    } else if (Array.isArray(data?.generated_questions)) {
      setQuestions(data.generated_questions);
    }
  }, [data]);

  const copyAdvice = () => {
    if (data?.advice) {
      navigator.clipboard.writeText(data.advice);
    }
  };

  if (!data) return null;

  return (
    <div className="card" style={{ padding: '20px', border: '1px solid #ddd', borderRadius: '8px' }}>
      <h2>Generated Questions</h2>
      {questions.length > 0 ? (
        <ul>
          {questions.map((q, i) => (
            <li key={i} style={{ marginBottom: '6px' }}>{q}</li>
          ))}
        </ul>
      ) : (
        <p>No questions generated.</p>
      )}

      <h3 style={{ marginTop: '20px' }}>Advice</h3>
      <p style={{ color: '#888', fontSize: '14px' }}>Here is the AI-generated recommendation for you:</p>
      <p>{data.advice}</p>
      <button onClick={copyAdvice} style={{ marginBottom: '20px' }}>📋 Copy Advice</button>

      <hr style={{ margin: '20px 0' }} />

      <h4>Details</h4>
      <ul>
        <li><strong>Crop:</strong> {data.crop}</li>
        <li><strong>Stage:</strong> {data.stage}</li>
        <li><strong>Location:</strong> {data.location}</li>
        <li><strong>Date:</strong> {data.date}</li>
        <li><strong>Latitude:</strong> {data.latitude}</li>
        <li><strong>Longitude:</strong> {data.longitude}</li>
      </ul>

      <h4>Weather Data</h4>
      <pre style={{ whiteSpace: 'pre-wrap', background: '#f5f5f5', padding: '10px', borderRadius: '6px' }}>
        {JSON.stringify(data.weather_data, null, 2)}
      </pre>
    </div>
  );
}
