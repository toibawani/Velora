import React from 'react';
import PropTypes from 'prop-types';
import { ArrowLeft } from 'lucide-react';
import '../../styles/ui/PageHeader.css';

export function BackButton({ onClick, label = 'Back to Atlas', className = '' }) {
  return (
    <button
      type="button"
      className={`vl-back-btn ${className}`.trim()}
      onClick={onClick}
    >
      <ArrowLeft size={16} aria-hidden="true" />
      <span>{label}</span>
    </button>
  );
}

BackButton.propTypes = {
  onClick: PropTypes.func.isRequired,
  label: PropTypes.string,
  className: PropTypes.string,
};

function PageHeader({
  title,
  kicker,
  subtitle,
  onBack,
  backLabel = 'Back to Atlas',
  actions,
  sticky = true,
}) {
  return (
    <header className={`vl-page-header ${sticky ? 'vl-page-header--sticky' : ''}`}>
      <div className="vl-page-header-inner">
        <div className="vl-page-header-left">
          {onBack && <BackButton onClick={onBack} label={backLabel} />}
          <div className="vl-page-header-titles">
            {kicker && <p className="vl-kicker">{kicker}</p>}
            {title && <h1 className="vl-page-header-title">{title}</h1>}
            {subtitle && <p className="vl-page-header-sub">{subtitle}</p>}
          </div>
        </div>
        {actions && <div className="vl-page-header-actions">{actions}</div>}
      </div>
    </header>
  );
}

PageHeader.propTypes = {
  title: PropTypes.node,
  kicker: PropTypes.node,
  subtitle: PropTypes.node,
  onBack: PropTypes.func,
  backLabel: PropTypes.string,
  actions: PropTypes.node,
  sticky: PropTypes.bool,
};

export default PageHeader;
