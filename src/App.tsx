import { useState } from 'react';
import { RepoList } from './components/RepoList';

const App = () => {
  const [username, setUsername] = useState('');

  return (
    <div style={{ padding: '2rem' }}>
      <h1>GitHubのリポジトリ一覧</h1>
      <input
        type="text"
        placeholder="nagashi801"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
        style={{ padding: '0.5rem', marginBottom: '1rem' }}
      />
      <RepoList username={username} />
    </div>
  );
};

export default App;