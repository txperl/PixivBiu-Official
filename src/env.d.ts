declare namespace App {
    interface Locals {
        // The page's language, set by the page and read by every component it renders.
        locale: import("./i18n/locales").Locale;
    }
}
