/**
 * 컨텐츠 내 a 태그에 nofollow 속성 추가
 * @param html
 * @returns
 */

export const useSetAttribute = (html: string): string => {
	if (import.meta.client) {
		const parser = new DOMParser();
		const doc = parser.parseFromString(html, 'text/html');

		doc.querySelectorAll('a').forEach(a => {
			// rel 속성 추가
			a.setAttribute('rel', 'nofollow noopener noreferrer');

			// target="_blank" 설정
			a.setAttribute('target', '_blank');
		});

		return doc.body.innerHTML;
	}

	return html;
};
