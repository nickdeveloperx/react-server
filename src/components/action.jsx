import { forwardRef } from 'react';
import Button from './ui/button';

const Action = forwardRef(function Action(
    {
        as = 'button',
        href,
        type = 'button',
        disabled = false,
        loading = false,
        className = '',
        children,
        ...props
    },
    ref,
) {
    const isDisabled = disabled || loading;

    if (as === 'a' || href) {
        const isExternal = typeof href === 'string' && /^https?:\/\//i.test(href);

        return (
            <a
                {...props}
                ref={ref}
                href={isDisabled ? undefined : href}
                aria-disabled={isDisabled || undefined}
                aria-busy={loading || undefined}
                className={`${className}${isDisabled ? ' pointer-events-none opacity-70' : ''} neo-action`}
                rel={props.rel || (isExternal ? 'noopener noreferrer' : undefined)}
                onClick={isDisabled ? (event) => event.preventDefault() : props.onClick}
            >
                {children}
            </a>
        );
    }

    return (
        <Button
            {...props}
            ref={ref}
            type={type}
            variant='unstyled'
            size='unstyled'
            disabled={isDisabled}
            aria-busy={loading || undefined}
            className={`${className} neo-action`}
        >
            {children}
        </Button>
    );
});

export default Action;
