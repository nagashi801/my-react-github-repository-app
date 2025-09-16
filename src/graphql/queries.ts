import { gql } from '@apollo/client';

export const GET_REPOS = gql`
  query GetRepos($login: String!) {
    user(login: $login) {
      repositories(first: 10, orderBy: { field: UPDATED_AT, direction: DESC }) {
        nodes {
          id
          name
          url
        }
      }
    }
  }
`;
