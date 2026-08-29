import React from 'react';
import { useLocation, Link } from 'react-router-dom';
import { ChevronRight, Shield } from 'lucide-react';

export default function Breadcrumbs() {
  const location = useLocation();
  const pathnames = location.pathname.split('/').filter(x => x);

  // Capitalize path strings helper
  const formatLabel = (str) => {
    return str
      .replace(/-/g, ' ')
      .replace(/(^\w|\s\w)/g, m => m.toUpperCase());
  };

  return (
    <nav className="flex items-center gap-1.5 text-xs text-textSecondary font-semibold">
      <Link to="/" className="flex items-center gap-1 text-textSecondary hover:text-textPrimary transition-colors">
        <Shield size={14} className="text-accentColor" />
        <span>CipherScope</span>
      </Link>

      {pathnames.map((value, index) => {
        const last = index === pathnames.length - 1;
        const to = `/${pathnames.slice(0, index + 1).join('/')}`;

        return (
          <React.Fragment key={to}>
            <ChevronRight size={12} className="text-textSecondary/40 mt-0.5" />
            {last ? (
              <span className="text-textPrimary font-bold">{formatLabel(value)}</span>
            ) : (
              <Link to={to} className="text-textSecondary hover:text-textPrimary transition-colors">
                {formatLabel(value)}
              </Link>
            )}
          </React.Fragment>
        );
      })}
    </nav>
  );
}
