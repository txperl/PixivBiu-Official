// Messages whose inputs are markup (a number that pops, a word that swaps) are rendered with
// marked placeholders and split back apart: even entries are text, odd entries are input names.
const MARK = "⁣";

export function split<K extends string>(render: (inputs: Record<K, string>) => string, keys: readonly K[]): string[] {
    const inputs = Object.fromEntries(keys.map((k) => [k, `${MARK}${k}${MARK}`])) as Record<K, string>;
    return render(inputs).split(MARK);
}

// The text around the first occurrence of `value`, for a message whose input also picks its
// plural form (so the input has to be the real number).
export function around(text: string, value: string): [string, string] {
    const i = text.indexOf(value);
    return i < 0 ? [text, ""] : [text.slice(0, i), text.slice(i + value.length)];
}
