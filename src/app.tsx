import { Route, Routes } from 'react-router-dom';

import { CreateQuiz } from './CreateQuiz';
import EnterQuizResults from './EnterQuizResults';
import Footer from './Footer';
import NavigationBar from './NavigationBar';
import QuizDetails from './QuizDetails';
import QuizQuestion from './QuizQuestion';
import { useQuizlord } from './QuizlordProvider';
import Button from './components/Button';
import Loader from './components/Loader';
import ActivityFeed from './pages/feed/ActivityFeed';
import QuizList from './pages/list/QuizList';
import QuizStatistics from './pages/statistics/QuizStatistics';
import PendingUsers from './pages/users/PendingUsers';
import { userCanPerformAction } from './services/authorization';

export function App() {
  const { isAuthenticated, user, logout, loginWithRedirect, isLoading } = useQuizlord();
  const canUseApp = userCanPerformAction(user, 'USE_APP');

  function handleLogout() {
    logout({ returnTo: window.location.origin });
  }

  if (isLoading) {
    return <Loader message='Quizlord is getting ready for you...' className='mt-10' />;
  }

  return (
    <div className='min-h-screen flex flex-col'>
      <NavigationBar
        isAuthenticated={isAuthenticated}
        onLogout={handleLogout}
        onLogin={loginWithRedirect}
        userImage={user?.pictureUrl}
        userName={user?.name}
        canUseApp={canUseApp}
        canUploadQuiz={userCanPerformAction(user, 'UPLOAD_QUIZ')}
        canViewActivity={userCanPerformAction(user, 'VIEW_ACTIVITY')}
        canViewStats={userCanPerformAction(user, 'VIEW_STATISTICS')}
        canManageUsers={userCanPerformAction(user, 'MANAGE_USERS')}
      />
      <div className='container mx-auto px-0 mt-0 lg:px-8 lg:my-12 grow'>
        {!isAuthenticated && (
          <div className='p-4 lg:p-0'>
            <p className='mb-4'>Thanks for visiting Quizlord, you&apos;ll need to sign in to get started.</p>
            <Button onClick={() => loginWithRedirect()}>Log In</Button>
          </div>
        )}
        {isAuthenticated && !canUseApp && (
          <div className='container p-4 lg:p-0'>
            <p>
              Thanks for signing up for Quizlord, your application to join is being reviewed. Please get in touch with
              Daniel to speed things along!
            </p>
          </div>
        )}
        {isAuthenticated && canUseApp && (
          <Routes>
            <Route path='/' element={<QuizList />} />
            <Route path='/quiz/create' element={<CreateQuiz />} />
            <Route path='/quiz/:id' element={<QuizDetails />} />
            <Route path='/quiz/:id/enter' element={<EnterQuizResults />} />
            <Route path='/quiz/:id/question/:questionNumber' element={<QuizQuestion />} />
            <Route path='/stats' element={<QuizStatistics />} />
            <Route path='/feed' element={<ActivityFeed />} />
            {userCanPerformAction(user, 'MANAGE_USERS') && <Route path='/users' element={<PendingUsers />} />}
          </Routes>
        )}
      </div>
      <Footer />
    </div>
  );
}
