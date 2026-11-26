export type Locale = "es" | "en";

export type L10n<T = string> = Record<Locale, T>;

export type Block =
  | { type: "p"; text: L10n }
  | { type: "h2"; text: L10n }
  | { type: "ul"; items: L10n<string[]> }
  | { type: "callout"; title: L10n; text: L10n }
  | { type: "metrics"; items: { value: string; label: L10n }[] }
  | { type: "code"; lang: string; code: string; caption?: L10n }
  | { type: "diagram"; nodes: { label: L10n; detail: L10n }[]; caption: L10n }
  | { type: "quote"; text: L10n };

export type ProjectStatus = "live" | "building" | "case-study" | "open-source";

export type Project = {
  slug: string;
  index: string;
  title: string;
  subtitle: L10n;
  year: string;
  role: L10n;
  status: ProjectStatus;
  stack: string[];
  featured: boolean;
  glyph: "calendar" | "chart" | "doc" | "grid";
  accent: string;
  summary: L10n;
  demo?: string;
  repo?: string;
  metrics: { value: string; label: L10n }[];
  study: {
    intro: L10n;
    blocks: Block[];
    learnings: L10n<string[]>;
  };
};
