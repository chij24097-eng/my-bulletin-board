import { BrowserRouter, Routes, Route } from 'react-router-dom';
import ThreadList from './pages/ThreadList';
import ThreadCreate from './pages/ThreadCreate';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* トップページは一覧画面 */}
        <Route path="/" element={<ThreadList />} />
        {/* 新規作成画面 */}
        <Route path="/threads/new" element={<ThreadCreate />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;