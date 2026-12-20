import Link from 'next/link';

/**
 * A text link: ink-coloured text with a red underline, so it is recognisable
 * as a link without relying on colour alone.
 *
 * In-site links go through next/link (client-side navigation and prefetch).
 * `external` links open in a new tab, which screen-reader users are told about.
 */
export default function TextLink({
    href,
    children,
    className = '',
    external = false,
}: {
    href: string;
    children: React.ReactNode;
    className?: string;
    external?: boolean;
}) {
    const classes = `font-semibold underline decoration-primary decoration-2 underline-offset-[5px] transition-colors hover:text-primary ${className}`;

    if (external) {
        return (
            <a href={href} target='_blank' rel='noopener noreferrer' className={classes}>
                {children}
                <span className='sr-only'> (opens in a new tab)</span>
            </a>
        );
    }

    return (
        <Link href={href} className={classes}>
            {children}
        </Link>
    );
}
