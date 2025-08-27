export function useCookieService<T>(key: string, defaultValue: T, maxAge: number = 60 * 60 * 24) {
	const cookie = useCookie<T>(key, {
		maxAge,
		default: () => defaultValue,
	});

	const setCookie = (value: T) => {
		cookie.value = value;
	};

	const getCookie = (): T => {
		return cookie.value;
	};

	return {
		cookie,
		setCookie,
		getCookie,
	};
}
