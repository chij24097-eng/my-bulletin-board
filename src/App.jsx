import { useState, useEffect } from 'react';
import './App.css';

function App() {
  const [threads, setThreads] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchThreads = async () => {
      try {
        const response = await fetch('https://railway.bulletinboard.techtrain.dev/threads');
        
        if (!response.ok) {
          throw new Error('データの取得に失敗しました');
        }
        
        const data = await response.json();
        console.log('取得したデータ:', data); 
        
        setThreads(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setIsLoading(false);
      }
    };

    fetchThreads();
  }, []);

  if (isLoading) {
    return <div className="container"><p>読み込み中...</p></div>;
  }

  if (error) {
    return <div className="container"><p style={{ color: 'red' }}>エラー: {error}</p></div>;
  }

  return (
    <div className="container">
      <h1>掲示板アプリ</h1>
      <h2>スレッド一覧</h2>
      <ul className="thread-list">
        {threads.map((thread) => (
          <li key={thread.id} className="thread-item">
            {thread.title}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;