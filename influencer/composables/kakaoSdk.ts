// composables/useKakaoSdk.ts
export function useKakaoSdk() {
	const {
		public: { kakaoJsKey },
	} = useRuntimeConfig();

	let mapsLoading: Promise<void> | null = null;
	let postcodeLoading: Promise<void> | null = null;

	const loadMaps = () => {
		if (typeof window === 'undefined') return Promise.resolve();
		if ((window as any).kakao?.maps) return Promise.resolve();

		if (!mapsLoading) {
			mapsLoading = new Promise<void>((resolve, reject) => {
				if (!kakaoJsKey) {
					console.error('NUXT_PUBLIC_KAKAO_JAVASCRIPT_KEY 가 비어있습니다.');
					return reject(new Error('Missing Kakao JS key'));
				}
				const s = document.createElement('script');
				s.src = `https://dapi.kakao.com/v2/maps/sdk.js?appkey=${kakaoJsKey}&autoload=false&libraries=services`;
				s.async = true;
				s.onload = () => (window as any).kakao.maps.load(() => resolve());
				s.onerror = evt => {
					console.error('Kakao Maps SDK load error', evt, s.src);
					reject(new Error('Kakao Maps SDK failed to load'));
				};
				document.head.appendChild(s);
			});
		}
		return mapsLoading;
	};

	const loadPostcode = () => {
		if (typeof window === 'undefined') return Promise.resolve();
		if ((window as any).daum?.Postcode) return Promise.resolve();
		if (!postcodeLoading) {
			postcodeLoading = new Promise<void>((resolve, reject) => {
				const s = document.createElement('script');
				s.src = 'https://t1.daumcdn.net/mapjsapi/bundle/postcode/prod/postcode.v2.js';
				s.async = true;
				s.onload = () => resolve();
				s.onerror = evt => {
					console.error('Daum Postcode load error', evt, s.src);
					reject(new Error('Daum Postcode failed to load'));
				};
				document.head.appendChild(s);
			});
		}
		return postcodeLoading;
	};

	return { loadMaps, loadPostcode };
}
