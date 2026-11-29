import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import '../App.css';

export default function ThreadCreate() {
  const [title, setTitle] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState(null);
  
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault(); 
    if (!title.trim()) return; 

    setIsSubmitting(true);
    setError(null);

    try {
      const response = await fetch('https://railway.bulletinboard.techtrain.dev/threads', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ title: title }),
      });

      if (!response.ok) {
        throw new Error('スレッドの作成に失敗しました');
      }

      navigate('/');
    } catch (err) {
      setError(err.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="container">
      <h1>新規スレッド作成</h1>
      
      {error && <p style={{ color: 'red' }}>{error}</p>}
      
      <form onSubmit={handleSubmit} className="create-form">
        <div className="form-group">
          <label>スレッドタイトル</label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="例：おすすめの技術書は？"
            disabled={isSubmitting}
          />
        </div>
        
        <div className="form-actions">
          <Link to="/" className="cancel-button">キャンセル</Link>
          <button type="submit" disabled={isSubmitting || !title.trim()}>
            {isSubmitting ? '作成中...' : '作成する'}
          </button>
        </div>
      </form>
    </div>
  );
}