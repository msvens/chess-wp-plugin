import { Fragment } from '@wordpress/element';

/**
 * Free-text info fields (a tournament's registration and invitation) are
 * plain text where editors may paste a URL, write a note, or both
 * ("Anmäl dig via https://forms.example/km"). Render the text with every
 * http(s) address turned into a link. A value that is nothing but one address
 * shows `linkLabel` instead of the raw URL, which is usually long and ugly.
 *
 * Built from React elements only, never dangerouslySetInnerHTML, so there is
 * no HTML to sanitise.
 */

const URL_PATTERN = /https?:\/\/[^\s<>"]+/gi;

// Punctuation that ends a sentence rather than the address:
// "Anmälan på https://example.com." must not link the dot.
const TRAILING_PUNCTUATION = /[.,;:!?)\]]+$/;

/**
 * Whether the whole value is a single web address.
 *
 * @param value The authored text.
 */
export function isUrl( value: string ): boolean {
	return /^https?:\/\/\S+$/i.test( value.trim() );
}

interface Props {
	text: string;
	linkLabel: string;
	className?: string;
}

function ExternalLink( {
	href,
	children,
	className,
}: {
	href: string;
	children: string;
	className?: string;
} ) {
	return (
		<a
			href={ href }
			target="_blank"
			rel="noopener noreferrer"
			className={ className }
		>
			{ children }
		</a>
	);
}

export default function LinkedText( { text, linkLabel, className }: Props ) {
	const value = text.trim();

	if ( isUrl( value ) ) {
		return (
			<ExternalLink href={ value } className={ className }>
				{ `${ linkLabel } ↗` }
			</ExternalLink>
		);
	}

	const parts: ( string | JSX.Element )[] = [];
	let last = 0;
	for ( const match of value.matchAll( URL_PATTERN ) ) {
		const start = match.index ?? 0;
		const url = match[ 0 ].replace( TRAILING_PUNCTUATION, '' );
		parts.push( value.slice( last, start ) );
		parts.push(
			<ExternalLink key={ start } href={ url } className={ className }>
				{ url }
			</ExternalLink>
		);
		last = start + url.length;
	}
	parts.push( value.slice( last ) );

	return (
		<>
			{ parts.map( ( part, idx ) => (
				<Fragment key={ idx }>{ part }</Fragment>
			) ) }
		</>
	);
}
