import { useMutation } from '@apollo/client';
import { ADD_STAR } from '../graphql/mutations';

type Props = {
  repoId: string;
};

export const StarButton = ({ repoId }: Props) => {
  const [addStar, { loading, error }] = useMutation(ADD_STAR);

  const handleClick = () => {
    addStar({ variables: { repoId } });
  };

  return (
    <div style={{ marginTop: '0.5rem' }}>
      <button onClick={handleClick} disabled={loading}>
        いいね！⭐
      </button>
      {error && <p style={{ color: 'red' }}>エラー: {error.message}</p>}
    </div>
  );
};