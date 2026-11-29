import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import '../App.css';

export default function PostList() {
  const { thread_id } = useParams();
  
  const [posts, setPosts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  const [postContent, setPostContent] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const fetchPosts = async () => {
    try {
      const response = await fetch(`https://railway.bulletinboard.techtrain.dev/threads/${thread_id}/posts`);
      if (!response.ok) throw new Error('投稿の取得に失敗しました');
      
      const data = await response.json();
      setPosts(data.posts);
    } catch (err) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchPosts();
  }, [thread_id]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!postContent.trim()) return;

    setIsSubmitting(true);
    setError(null);

    try {
      const response = await fetch(`https://railway.bulletinboard.techtrain.dev/threads/${thread_id}/posts`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ post: postContent }),
      });

      if (!response.ok) throw new Error('投稿に失敗しました');

      await fetchPosts();
      
      setPostContent('');

    } catch (err) {
      setError(err.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isLoading) return <div className="container"><p>読み込み中...</p></div>;
  if (error && posts.length === 0) return <div className="container"><p style={{ color: 'red' }}>エラー: {error}</p></div>;

  return (
    <div className="container">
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

      {/* 投稿フォーム */}
      <div className="post-form-container">
        {error && <p style={{ color: 'red', fontSize: '0.9rem' }}>{error}</p>}
        <form onSubmit={handleSubmit}>
          <textarea
            value={postContent}
            onChange={(e) => setPostContent(e.target.value)}
            placeholder="新しい投稿を入力してください..."
            rows="3"
            disabled={isSubmitting}
          />
          <button type="submit" disabled={isSubmitting || !postContent.trim()}>
            {isSubmitting ? '送信中...' : '投稿する'}
          </button>
        </form>
      </div>
    </div>
  );
}