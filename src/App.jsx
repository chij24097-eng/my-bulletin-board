import { BrowserRouter, Routes, Route } from 'react-router-dom';
import ThreadList from './pages/ThreadList';
import ThreadCreate from './pages/ThreadCreate';
import PostList from './pages/PostList';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* トップページは一覧画面 */}
        <Route path="/" element={<ThreadList />} />
        {/* 新規作成画面 */}
        <Route path="/threads/new" element={<ThreadCreate />} />
        {/* URLパラメータ（:thread_id）を受け取るルート */}
        <Route path="/threads/:thread_id" element={<PostList />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;