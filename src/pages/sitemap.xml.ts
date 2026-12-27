import type { APIRoute } from 'astro';
import { pageIds, pagePath } from '../data/site';

export const GET: APIRoute = ({ site }) => {
  const entries = pageIds.map(page => {
    const en = new URL(pagePath(page, 'en'), site).href;
    const pl = new URL(pagePath(page, 'pl'), site).href;
    const alternates = '<xhtml:link rel="alternate" hreflang="en" href="' + en + '"/>' +
      '<xhtml:link rel="alternate" hreflang="pl" href="' + pl + '"/>' +
      '<xhtml:link rel="alternate" hreflang="x-default" href="' + en + '"/>';
    return [en, pl].map(url => '<url><loc>' + url + '</loc>' + alternates + '</url>').join('');
  }).join('');
  return new Response('<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">' + entries + '</urlset>', {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
};
