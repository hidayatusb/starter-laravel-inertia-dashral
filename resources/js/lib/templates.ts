// The dashboard templates in this repository. Each has its own pages under its own address, its own menu
// (lib/nav.ts) and its own customizer settings (lib/theme-settings.ts). Classic is the default here and lives at
// /dashboard (the Inertia dashboard root).

import type { ThemeSettings } from './theme-settings';

type TemplateInfo = {
    /** Its name, the same in every language. */
    name: string;
    /** Where it starts: "/dashboard" for the Classic template. */
    home: string;
    /** Its starting look, over defaultThemeSettings; the reader's customizer changes are saved per template. */
    theme?: Partial<ThemeSettings>;
};

const templateList = {
    classic: {
        name: 'Classic',
        home: '/dashboard',
        theme: { primary: 'blue' },
    },
} satisfies Record<string, TemplateInfo>;

export type Template = keyof typeof templateList;

export const templateInfo: Record<Template, TemplateInfo> = templateList;

export const templates = Object.keys(templateInfo) as Template[];

/** Where each template starts. */
export const templateHome = Object.fromEntries(
    templates.map((template) => [template, templateInfo[template].home]),
) as Record<Template, string>;

/** The base template: the shared pages (sign-in, error pages) are in it. */
export const baseTemplate =
    templates.find((template) => templateHome[template] === '/') ??
    (templates[0] as Template);

/** The templates that live under an address of their own, e.g. not the base one. */
const prefixed = templates.filter((template) => templateHome[template] !== '/');

/** The template a page belongs to, from its path. */
export function templateOf(pathname: string): Template {
    return (
        prefixed.find(
            (template) =>
                pathname === templateHome[template] ||
                pathname.startsWith(`${templateHome[template]}/`),
        ) ?? baseTemplate
    );
}

// Pages a prefixed template has its own copy of. In this starter there is a single template and the
// settings/pricing pages live at their own top-level routes, so none are copied under the template prefix.
const templateCopies: string[] = [];

/** A link to a base template page, as it's written inside a template. */
export function templateHref(template: Template, href: string): string {
    const home = templateHome[template];
    if (home === '/') {
        return href;
    }
    if (href === '/') {
        return home;
    }
    return templateCopies.some(
        (path) =>
            href === path ||
            href.startsWith(`${path}/`) ||
            href.startsWith(`${path}?`),
    )
        ? `${home}${href}`
        : href;
}
