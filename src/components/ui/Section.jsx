/**
 * Applies the site's horizontal page rhythm (see the `px-page` utility in
 * styles/global.css). Vertical spacing is passed in via `className`.
 */
export default function Section({ as: Tag = 'section', className = '', children, ...rest }) {
  return (
    <Tag className={`px-page ${className}`} {...rest}>
      {children}
    </Tag>
  );
}
