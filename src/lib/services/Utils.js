export class Utils {
  constructor() {}

  /**
   * return an emoji string representing the country flag
   * @param {String} alpha2 - the country's alpha2 code
   *
   */
  static dateFormat(date) {
    // Custom options
    return new Intl.DateTimeFormat('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    }).format(new Date(date));
  }

  static codeToEmoji(alpha2) {
    if (alpha2 === undefined || alpha2 === null) {
      return '';
    }
    return [...alpha2]
      .map((char) => String.fromCodePoint(char.toUpperCase().codePointAt(0) + 0x1f1a5))
      .join('');
  }
}
