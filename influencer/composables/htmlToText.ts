/**
 * html 태그 제거
 * @param html
 * @returns
 */

export const useHtmlToText = (html: string): string => {
	return html.replace(/<[^>]*>/g, '');
};
