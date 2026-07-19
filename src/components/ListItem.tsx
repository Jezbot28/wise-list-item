import type { ReactNode } from 'react';
import './ListItem.css';

type ListItemProps = {
  leading?: ReactNode;
  title: ReactNode;
  description?: ReactNode;
  descriptionPosition?: 'above' | 'below';
  trailing?: ReactNode;
  footer?: ReactNode;
  inactive?: boolean;
  disabled?: boolean;
  onClick?: () => void;
};

export function ListItem({
  leading,
  title,
  description,
  descriptionPosition = 'below',
  trailing,
  footer,
  inactive,
  disabled,
  onClick,
}: ListItemProps) {
  const Root = onClick ? 'button' : 'div';

  return (
    <div className={cx('list-item', inactive && 'list-item--inactive', disabled && 'list-item--disabled')}>
      <Root className="list-item__row" onClick={onClick} disabled={disabled}>
        {leading && <div className="list-item__leading">{leading}</div>}
        <div className="list-item__content">
          {descriptionPosition === 'above' && description && (
            <span className="list-item__description">{description}</span>
          )}
          <span className="list-item__title">{title}</span>
          {descriptionPosition === 'below' && description && (
            <span className="list-item__description">{description}</span>
          )}
        </div>
        {trailing && <div className="list-item__trailing">{trailing}</div>}
      </Root>
      {footer && <div className="list-item__footer">{footer}</div>}
    </div>
  );
}

function cx(...classes: Array<string | false | undefined>) {
  return classes.filter(Boolean).join(' ');
}
