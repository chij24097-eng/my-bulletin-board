import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import '../App.css'; 

export default function ThreadList() {
  const [threads, setThreads] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchThreads = async () => {
      try {
        const response = await fetch('https://railway.bulletinboard.techtrain.dev/threads');
        if (!response.ok) throw new Error('データの取得に失敗しました');
        const data = await response.json();
        setThreads(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setIsLoading(false);
      }
    };
    fetchThreads();
  }, []);

  if (isLoading) return <div className="container"><p>読み込み中...</p></div>;
  if (error) return <div className="container"><p style={{ color: 'red' }}>エラー: {error}</p></div>;

  return (
    <div className="container">
      <h1>掲示板アプリ</h1>
      
      {/* 新規作成画面へのリンクボタン */}
      <div style={{ textAlign: 'right', marginBottom: '20px' }}>
        <Link to="/threads/new" className="create-button">＋ 新規スレッド作成</Link>
      </div>

      <h2>スレッド一覧</h2>
      <ul className="thread-list">
        {threads.map((thread) => (
          <li key={thread.id} className="thread-item">
            {/* Linkコンポーネントを使って、各スレッドのIDへのURLを作成 */}
            <Link to={`/threads/${thread.id}`} className="thread-link">
              {thread.title}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}