import { useQuery } from '@apollo/client';
import { GET_REPOS } from '../graphql/queries';
import { StarButton } from './StarButton';

type Props = {
  username: string;
};

export const RepoList = ({ username }: Props) => {
  const { loading, error, data } = useQuery(GET_REPOS, {
    variables: { login: username },
    skip: !username,
  });

  if (!username) return <p>ユーザー名を入力してください</p>;
  if (loading) return <p>読み込み中...</p>;
  if (error) return <p>エラーが発生しました：{error.message}</p>;

  return (
    <ul>
      {data.user.repositories.nodes.map((repo: any) => (
        <li key={repo.id}>
          <a href={repo.url} target="_blank" rel="noreferrer">
            {repo.name}
          </a>
          <StarButton repoId={repo.id} />
        </li>
      ))}
    </ul>
  );
};
