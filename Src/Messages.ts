/** UI strings in English (default) and Japanese, selected from the browser language. */

/** English strings; defines the set of keys every locale provides. */
const english = {
  placeholder: "Type the text to display",
  show: "Show",
  back: "Back",
  awake: "The screen will stay on",
  notAwake: "Could not keep the screen on",
};

/** Japanese strings. */
const japanese: typeof english = {
  placeholder: "表示する文章を入力してください",
  show: "表示する",
  back: "戻る",
  awake: "画面は消えません",
  notAwake: "画面の消灯を防げませんでした",
};

/** Language of the UI. */
export const locale = navigator.language.startsWith("ja") ? "ja" : "en";

/** Strings for the current language. */
export const messages = locale === "ja" ? japanese : english;
