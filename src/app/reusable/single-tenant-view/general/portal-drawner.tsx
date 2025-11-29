import { createPortal } from 'react-dom';
import { useEffect, useState } from 'react';

interface PortalDrawerProps {
  children: React.ReactNode;
}

const PortalDrawer = ({ children }: PortalDrawerProps) => {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    return () => setMounted(false);
  }, []);

  if (!mounted) return null;

  const portalRoot = document.getElementById('drawer-portal-root');
  if (!portalRoot) return null;

  return createPortal(children, portalRoot);
};

export default PortalDrawer;
