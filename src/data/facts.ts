// The page's copy that is also said outside it (JSON-LD, llms.txt): one list each, so they can't drift.
import type { Locale } from "../i18n/locales";
import { m } from "../paraglide/messages.js";

// The feature cells, in the order Features.astro shows them.
export const features = (locale: Locale): [title: string, desc: string][] => {
    const L = { locale };
    return [
        [m.sort_title({}, L), m.sort_desc({}, L)],
        [m.filter_title({}, L), m.filter_desc({}, L)],
        [m.schedule_title({}, L), m.schedule_desc({}, L)],
        [m.batch_title({}, L), m.batch_desc({}, L)],
        [m.tags_title({}, L), m.tags_desc({}, L)],
        [m.ugoira_title({}, L), m.ugoira_desc({}, L)],
        [m.account_title({}, L), m.account_desc({}, L)],
    ];
};

export const faq = (locale: Locale): [question: string, answer: string][] => {
    const L = { locale };
    return [
        [m.faq_q1({}, L), m.faq_a1({}, L)],
        [m.faq_q2({}, L), m.faq_a2({}, L)],
        [m.faq_q3({}, L), m.faq_a3({}, L)],
        [m.faq_q4({}, L), m.faq_a4({}, L)],
    ];
};
