import {Link, type LinkProps} from '@chakra-ui/react';
import {getArchiveOpenUrl} from '../utils/archiveLinks';

type ArchiveLinkProps = LinkProps & {
    href?: string;
};

export const ArchiveLink = ({href, children, ...props}: ArchiveLinkProps) => {
    return (
        <Link
            href={getArchiveOpenUrl(href)}
            isExternal
            target="_blank"
            rel="noopener noreferrer"
            {...props}
        >
            {children}
        </Link>
    );
};
