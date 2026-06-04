import { useState, useEffect} from 'react';
import { Landing } from '../pages/Landing';
import { About } from '../pages/About';

export const Router = () => {
  const [currentPage, setCurrentPage] = useState('home');

  const handleNavigation = (page) => {
    setCurrentPage(page);
    window.scrollTo(0, 0);
  };

  useEffect(() => {
    const handlePopState = () => {
      const path = window.location.pathname;
      if (path === '/about') {
        setCurrentPage('about');
      } else {
        setCurrentPage('home');
      }
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const navigate = (page, path) => {
    handleNavigation(page);
    window.history.pushState({}, '', path);
  };

  useEffect(() => {
    const handleLinkClick = (e) => {
      const link = e.target.closest('a[href^="/"]');
      if (link) {
        const href = link.getAttribute('href');
        if (href === '/') {
          e.preventDefault();
          navigate('home', '/');
        } else if (href === '/about') {
          e.preventDefault();
          navigate('about', '/about');
        }
      }
    };

    document.addEventListener('click', handleLinkClick);
    return () => document.removeEventListener('click', handleLinkClick);
  }, []);

  useEffect(() => {
    const path = window.location.pathname;
    if (path === '/about') {
      setCurrentPage('about');
    }
  }, []);

  if (currentPage === 'about') {
    return <About />;
  }

  return <Landing />;
};
