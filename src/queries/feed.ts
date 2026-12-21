import { gql } from '@apollo/client';

export const ACTIVITY_FEED = gql`
  query GetActivityFeed {
    activityFeed {
      date
      text
      resourceId
      action {
        name
        link
      }
      users {
        name
        email
      }
    }
  }
`;
