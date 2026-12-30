import { Link, NavLink, type NavLinkRenderProps, useLocation } from 'react-router-dom';

import { faBars } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import classnames from 'classnames';
import { useEffect, useRef, useState } from 'preact/hooks';

const itemClasses = 'block rounded px-3 py-2 text-sm font-medium text-white hover:bg-slate-600';

export default function NavigationBar({
  onLogout,
  onLogin,
  isAuthenticated,
  canUseApp,
  canUploadQuiz,
  canViewActivity,
  canViewStats,
  canManageUsers,
  userImage,
  userName,
}: {
  onLogout: () => void;
  onLogin: () => void;
  isAuthenticated: boolean;
  canUseApp: boolean;
  canUploadQuiz: boolean;
  canViewActivity: boolean;
  canViewStats: boolean;
  canManageUsers: boolean;
  userImage?: string;
  userName?: string;
}) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  const location = useLocation();

  useEffect(() => {
    setIsMenuOpen(false);
  }, [location, isAuthenticated]);

  const links = [
    { to: '/', label: 'Quiz List', allowed: canUseApp },
    { to: '/feed', label: 'Activity', allowed: canViewActivity },
    { to: '/quiz/create', label: 'Upload Quiz', allowed: canUploadQuiz },
    { to: '/stats', label: 'Statistics', allowed: canViewStats },
    { to: '/users', label: 'Users', allowed: canManageUsers },
  ];

  return (
    <nav
      aria-label='Main navigation'
      className='flex flex-wrap items-center gap-2 bg-slate-500 p-4 text-white lg:gap-4'
      onKeyDown={(event) => {
        if (event.key === 'Escape' && isMenuOpen && menuButton.current?.getClientRects().length) {
          setIsMenuOpen(false);
          menuButton.current.focus();
        }
      }}
    >
      <Link to='/' className='mr-auto lg:mr-0' onClick={() => setIsMenuOpen(false)}>
        <h1 className='text-3xl'>Quizlord</h1>
      </Link>
      {isAuthenticated ? (
        <>
          {userImage && (
            <img className='h-12 w-12 rounded-full object-cover lg:order-last' src={userImage} alt={userName ?? ''} />
          )}
          <button
            type='button'
            ref={menuButton}
            className={classnames(itemClasses, 'lg:hidden')}
            aria-expanded={isMenuOpen}
            aria-controls='main-navigation-links'
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            <FontAwesomeIcon icon={faBars} className='mr-1' aria-hidden='true' /> Menu
          </button>
          <div
            id='main-navigation-links'
            className={classnames('w-full lg:flex lg:w-auto lg:grow lg:items-center', { hidden: !isMenuOpen })}
          >
            {links
              .filter(({ allowed }) => allowed)
              .map(({ to, label }) => (
                <NavLink
                  key={to}
                  to={to}
                  end
                  className={({ isActive }: NavLinkRenderProps) =>
                    classnames(itemClasses, { 'bg-slate-700': isActive })
                  }
                  onClick={() => setIsMenuOpen(false)}
                >
                  {label}
                </NavLink>
              ))}
            <button
              type='button'
              className={classnames(itemClasses, 'w-full text-left lg:ml-auto lg:w-auto')}
              onClick={() => {
                setIsMenuOpen(false);
                onLogout();
              }}
            >
              Log Out
            </button>
          </div>
        </>
      ) : (
        <button type='button' className={itemClasses} onClick={onLogin}>
          Log In
        </button>
      )}
    </nav>
  );
}
