import { en, type MessageKey, type Messages } from './en';

type Catalog = Record<string, Partial<Messages>>;

const catalogs: Catalog = { en };

export function registerCatalog(code: string, messages: Partial<Messages>) {
  catalogs[code] = messages;
}

export function getMessages(code: string): Messages {
  const selected = catalogs[code] ?? {};
  return { ...en, ...selected };
}

export function translate(
  code: string,
  key: MessageKey,
  vars?: Record<string, string | number>,
): string {
  const template = getMessages(code)[key] ?? en[key] ?? key;
  if (!vars) return template;
  return template.replace(/\{(\w+)\}/g, (_, name: string) =>
    vars[name] === undefined ? `{${name}}` : String(vars[name]),
  );
}

export { en };
export type { MessageKey, Messages };
