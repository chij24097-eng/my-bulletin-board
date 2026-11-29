import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import '../App.css';

export default function PostList() {
  const { thread_id } = useParams();
  
  const [posts, setPosts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        const response = await fetch(`https://railway.bulletinboard.techtrain.dev/threads/${thread_id}/posts`);
        
        if (!response.ok) throw new Error('投稿の取得に失敗しました');
        
        const data = await response.json();
        console.log('取得した投稿データ:', data);
        setPosts(data.posts);
      } catch (err) {
        setError(err.message);
      } finally {
        setIsLoading(false);
      }
    };
    
    fetchPosts();
  }, [thread_id]);

  if (isLoading) return <div className="container"><p>読み込み中...</p></div>;
  if (error) return <div className="container"><p style={{ color: 'red' }}>エラー: {error}</p></div>;

  return (
    <div className="container">
      {/* 一覧画面に戻るリンク */}
      <div style={{ marginBottom: '20px' }}>
        <Link to="/" className="back-link">← スレッド一覧に戻る</Link>
      </div>
      
      <h1>投稿一覧</h1>
      <p style={{ color: '#666', fontSize: '0.9rem' }}>スレッドID: {thread_id}</p>

      {posts.length === 0 ? (
        <p>まだ投稿がありません。</p>
      ) : (
        <ul className="post-list">
          {posts.map((post) => (
            <li key={post.id} className="post-item">
              {post.post}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}