import { useState, useEffect } from 'react';
import BlitzedoLanding from './components/blitzedo-landing';
import { Policies } from './components/policies';
import { SandboxConfig } from './types';

type RouteState = 'home' | 'privacy' | 'terms' | 'use';

export default function App() {
  const [sandboxConfig, setSandboxConfig] = useState<SandboxConfig>({
    particleColor: 'rgba(220, 38, 38, 0.75)',
    lineColor: '220, 38, 38',
    mouseRadius: 200,
    densityFactor: 12000,
    speedFactor: 1,
    themeName: 'red',
  });

  const getRouteFromUrl = (): RouteState => {
    const path = window.location.pathname.toLowerCase();
    const hash = window.location.hash.toLowerCase();

    if (path === '/privacy-policy' || hash === '#/privacy-policy' || hash === '#privacy-policy') {
      return 'privacy';
    }
    if (path === '/terms' || hash === '#/terms' || path === '/terms-and-conditions' || hash === '#/terms-and-conditions' || hash === '#terms') {
      return 'terms';
    }
    if (path === '/terms-of-use' || hash === '#/terms-of-use' || hash === '#terms-of-use') {
      return 'use';
    }
    return 'home';
  };

  const [currentRoute, setCurrentRoute] = useState<RouteState>(getRouteFromUrl);

  useEffect(() => {
    const handleLocationChange = () => {
      setCurrentRoute(getRouteFromUrl());
    };

    window.addEventListener('popstate', handleLocationChange);
    window.addEventListener('hashchange', handleLocationChange);

    return () => {
      window.removeEventListener('popstate', handleLocationChange);
      window.removeEventListener('hashchange', handleLocationChange);
    };
  }, []);

  const navigateTo = (route: RouteState) => {
    setCurrentRoute(route);
    let path = '/';
    if (route === 'privacy') path = '/privacy-policy';
    else if (route === 'terms') path = '/terms';
    else if (route === 'use') path = '/terms-of-use';

    window.history.pushState(null, '', path);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="relative min-h-screen bg-void w-full overflow-hidden">
      {currentRoute === 'home' ? (
        <BlitzedoLanding 
          sandboxConfig={sandboxConfig} 
          setSandboxConfig={setSandboxConfig}
          onNavigate={navigateTo}
        />
      ) : (
        <Policies 
          initialTab={currentRoute} 
          onBackToHome={() => navigateTo('home')} 
        />
      )}
    </div>
  );
}
