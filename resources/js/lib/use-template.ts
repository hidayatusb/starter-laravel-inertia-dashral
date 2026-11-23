import { usePage } from '@inertiajs/react';

import { templateHref, templateOf, type Template } from './templates';

function pathnameOf(url: string): string {
    const queryIndex = url.indexOf('?');
    return queryIndex === -1 ? url : url.slice(0, queryIndex);
}

/** The template of the page you're on. */
export function useTemplate(): Template {
    const { url } = usePage();
    return templateOf(pathnameOf(url));
}

/** Writes Classic links for the template you're in. */
export function useTemplateHref(): (href: string) => string {
    const template = useTemplate();
    return (href: string) => templateHref(template, href);
}
