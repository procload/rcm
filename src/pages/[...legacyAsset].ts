import type { APIRoute } from 'astro';

export function getStaticPaths() {
  return ['2012/05/09/html9', 'posts/html9'].map((legacyAsset) => ({
    params: { legacyAsset },
  }));
}

// The previous host served the rendered source as plain text at both paths.
export const GET: APIRoute = () =>
  new Response(
    '<p>You gotta <a href="http://html9responsiveboilerstrapjs.com/">try H9RBS.js</a>, brah. Just “attackclone the grit repo pushmerge, then rubygem the lymphnode js shawarma module – and presto!”</p>\n',
    { headers: { 'Content-Type': 'text/plain; charset=utf-8' } },
  );
