// Unicode whitespace characters, ordered by group and visual width.
// `glyph` is a visible stand-in — the preview would otherwise be blank.
// `emWidth` is the nominal advance width in em (0 for zero-width / line breaks).

export type WhitespaceGroup = "lineBreaks" | "spaces" | "zeroWidth";

export type WhitespaceChar = {
	char: string;
	/** Uppercase hex code point, e.g. "2003" */
	code: string;
	glyph: string;
	name: string;
	group: WhitespaceGroup;
	emWidth: number;
	widthLabel: string;
	/** Space-separated UTF-8 bytes, e.g. "E2 80 83" */
	utf8: string;
};

type Entry = Omit<WhitespaceChar, "utf8">;

const ENTRIES: Entry[] = [
	// ── Tabs & line breaks ────────────────────────────────────────────────
	{ char: "\u0009", code: "0009", glyph: "→", name: "Character Tabulation", group: "lineBreaks", emWidth: 4, widthLabel: "4 EM · VARIABLE" },
	{ char: "\u000A", code: "000A", glyph: "↵", name: "Line Feed", group: "lineBreaks", emWidth: 0, widthLabel: "LINE BREAK" },
	{ char: "\u000B", code: "000B", glyph: "␋", name: "Line Tabulation", group: "lineBreaks", emWidth: 0, widthLabel: "LINE BREAK" },
	{ char: "\u000C", code: "000C", glyph: "␌", name: "Form Feed", group: "lineBreaks", emWidth: 0, widthLabel: "PAGE BREAK" },
	{ char: "\u000D", code: "000D", glyph: "␍", name: "Carriage Return", group: "lineBreaks", emWidth: 0, widthLabel: "LINE BREAK" },
	{ char: "\u0085", code: "0085", glyph: "␤", name: "Next Line", group: "lineBreaks", emWidth: 0, widthLabel: "LINE BREAK" },
	{ char: "\u2028", code: "2028", glyph: "⏎", name: "Line Separator", group: "lineBreaks", emWidth: 0, widthLabel: "LINE BREAK" },
	{ char: "\u2029", code: "2029", glyph: "¶", name: "Paragraph Separator", group: "lineBreaks", emWidth: 0, widthLabel: "PARAGRAPH BREAK" },

	// ── Space characters, narrowest first ─────────────────────────────────
	{ char: "\u200A", code: "200A", glyph: "␣", name: "Hair Space", group: "spaces", emWidth: 0.1, widthLabel: "1/10 EM" },
	{ char: "\u2006", code: "2006", glyph: "␣", name: "Six-Per-Em Space", group: "spaces", emWidth: 1 / 6, widthLabel: "1/6 EM" },
	{ char: "\u2009", code: "2009", glyph: "␣", name: "Thin Space", group: "spaces", emWidth: 0.2, widthLabel: "1/5 EM" },
	{ char: "\u202F", code: "202F", glyph: "␣", name: "Narrow No-Break Space", group: "spaces", emWidth: 0.2, widthLabel: "1/5 EM" },
	{ char: "\u205F", code: "205F", glyph: "␣", name: "Medium Mathematical Space", group: "spaces", emWidth: 2 / 9, widthLabel: "2/9 EM" },
	{ char: "\u0020", code: "0020", glyph: "␣", name: "Space", group: "spaces", emWidth: 0.25, widthLabel: "1/4 EM" },
	{ char: "\u00A0", code: "00A0", glyph: "␣", name: "No-Break Space", group: "spaces", emWidth: 0.25, widthLabel: "1/4 EM" },
	{ char: "\u1680", code: "1680", glyph: "␣", name: "Ogham Space Mark", group: "spaces", emWidth: 0.25, widthLabel: "1/4 EM" },
	{ char: "\u2005", code: "2005", glyph: "␣", name: "Four-Per-Em Space", group: "spaces", emWidth: 0.25, widthLabel: "1/4 EM" },
	{ char: "\u2004", code: "2004", glyph: "␣", name: "Three-Per-Em Space", group: "spaces", emWidth: 1 / 3, widthLabel: "1/3 EM" },
	{ char: "\u2000", code: "2000", glyph: "␣", name: "En Quad", group: "spaces", emWidth: 0.5, widthLabel: "1/2 EM" },
	{ char: "\u2002", code: "2002", glyph: "␣", name: "En Space", group: "spaces", emWidth: 0.5, widthLabel: "1/2 EM" },
	{ char: "\u2007", code: "2007", glyph: "␣", name: "Figure Space", group: "spaces", emWidth: 0.5, widthLabel: "1/2 EM" },
	{ char: "\u2008", code: "2008", glyph: "␣", name: "Punctuation Space", group: "spaces", emWidth: 0.5, widthLabel: "1/2 EM" },
	{ char: "\u2001", code: "2001", glyph: "␣", name: "Em Quad", group: "spaces", emWidth: 1, widthLabel: "1 EM" },
	{ char: "\u2003", code: "2003", glyph: "␣", name: "Em Space", group: "spaces", emWidth: 1, widthLabel: "1 EM" },
	{ char: "\u3000", code: "3000", glyph: "␣", name: "Ideographic Space", group: "spaces", emWidth: 1, widthLabel: "1 EM" },

	// ── Zero-width characters ─────────────────────────────────────────────
	{ char: "\u180E", code: "180E", glyph: "∅", name: "Mongolian Vowel Separator", group: "zeroWidth", emWidth: 0, widthLabel: "ZERO" },
	{ char: "\u200B", code: "200B", glyph: "∅", name: "Zero Width Space", group: "zeroWidth", emWidth: 0, widthLabel: "ZERO" },
	{ char: "\u2060", code: "2060", glyph: "∅", name: "Word Joiner", group: "zeroWidth", emWidth: 0, widthLabel: "ZERO" },
	{ char: "\uFEFF", code: "FEFF", glyph: "∅", name: "Zero Width No-Break Space", group: "zeroWidth", emWidth: 0, widthLabel: "ZERO" },
];

export const WHITESPACE_CHARS: WhitespaceChar[] = ENTRIES.map((entry) => ({
	...entry,
	utf8: Array.from(new TextEncoder().encode(entry.char), (byte) =>
		byte.toString(16).toUpperCase().padStart(2, "0"),
	).join(" "),
}));
