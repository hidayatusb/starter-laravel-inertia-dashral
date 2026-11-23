// English-only translation shim. Mirrors the `useTranslations(namespace).t(key, values)`
// shape of next-intl, so components ported from the Dashral starter keep working.

import messages from '@/messages/en';

type Messages = typeof messages;
type Namespace = keyof Messages;
type Primitive = string | number | boolean | null | undefined;
type Values = Record<string, Primitive>;

function walk(source: unknown, path: string): unknown {
    const segments = path.split('.');
    let current: unknown = source;
    for (const segment of segments) {
        if (current == null || typeof current !== 'object') {
            return undefined;
        }
        current = (current as Record<string, unknown>)[segment];
    }
    return current;
}

function format(template: string, values?: Values): string {
    if (!values) {
        return template;
    }
    return template.replace(/\{(\w+)\}/g, (match, name: string) => {
        const value = values[name];
        return value == null ? match : String(value);
    });
}

export type Translator = (key: string, values?: Values) => string;

/**
 * A namespace name, or a dotted path into a nested namespace (e.g. `"settings.profile"`),
 * mirroring next-intl's calling style.
 */
export type TranslationNamespace = Namespace | (string & {});

export function useTranslations(namespace: TranslationNamespace): Translator {
    const namespaceMessages = walk(messages, String(namespace));
    return (key: string, values?: Values) => {
        const resolved = walk(namespaceMessages, key);
        if (typeof resolved === 'string') {
            return format(resolved, values);
        }
        if (typeof resolved === 'number' || typeof resolved === 'boolean') {
            return String(resolved);
        }
        // Fall back to the key itself so a missing message is visible but harmless.
        return `${String(namespace)}.${key}`;
    };
}

export function useLocale(): 'en' {
    return 'en';
}
