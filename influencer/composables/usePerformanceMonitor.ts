/**
 * 성능 모니터링을 위한 컴포저블
 */
export const usePerformanceMonitor = () => {
	const metrics = ref({
		imageLoadTime: 0,
		totalImages: 0,
		loadedImages: 0,
		failedImages: 0,
		averageLoadTime: 0,
	});

	const imageLoadTimes = ref<number[]>([]);

	/**
	 * 이미지 로딩 시작 시간 기록
	 */
	const startImageLoad = (imageUrl: string) => {
		const startTime = performance.now();
		return {
			url: imageUrl,
			startTime,
		};
	};

	/**
	 * 이미지 로딩 완료 시간 기록
	 */
	const endImageLoad = (loadInfo: { url: string; startTime: number }, success: boolean = true) => {
		const endTime = performance.now();
		const loadTime = endTime - loadInfo.startTime;

		imageLoadTimes.value.push(loadTime);
		metrics.value.totalImages++;

		if (success) {
			metrics.value.loadedImages++;
		} else {
			metrics.value.failedImages++;
		}

		// 평균 로딩 시간 계산
		metrics.value.averageLoadTime =
			imageLoadTimes.value.reduce((a, b) => a + b, 0) / imageLoadTimes.value.length;

		// 개발 환경에서만 로그 출력
		if (import.meta.dev) {
			console.log(`이미지 로딩 완료: ${loadInfo.url} (${loadTime.toFixed(2)}ms)`);
		}
	};

	/**
	 * Core Web Vitals 측정
	 */
	const measureWebVitals = () => {
		if (typeof window === 'undefined') return;

		// LCP (Largest Contentful Paint) 측정
		const observer = new PerformanceObserver(list => {
			const entries = list.getEntries();
			const lastEntry = entries[entries.length - 1];

			if (import.meta.dev) {
				console.log('LCP:', lastEntry.startTime);
			}
		});

		try {
			observer.observe({ entryTypes: ['largest-contentful-paint'] });
		} catch (e) {
			// 브라우저가 지원하지 않는 경우 무시
		}

		// CLS (Cumulative Layout Shift) 측정
		let clsValue = 0;
		const clsObserver = new PerformanceObserver(list => {
			for (const entry of list.getEntries()) {
				if (!(entry as any).hadRecentInput) {
					clsValue += (entry as any).value;
				}
			}

			if (import.meta.dev) {
				console.log('CLS:', clsValue);
			}
		});

		try {
			clsObserver.observe({ entryTypes: ['layout-shift'] });
		} catch (e) {
			// 브라우저가 지원하지 않는 경우 무시
		}
	};

	/**
	 * 성능 리포트 생성
	 */
	const generatePerformanceReport = () => {
		return {
			...metrics.value,
			successRate:
				metrics.value.totalImages > 0
					? ((metrics.value.loadedImages / metrics.value.totalImages) * 100).toFixed(2) + '%'
					: '0%',
			timestamp: new Date().toISOString(),
		};
	};

	/**
	 * 메트릭 초기화
	 */
	const resetMetrics = () => {
		metrics.value = {
			imageLoadTime: 0,
			totalImages: 0,
			loadedImages: 0,
			failedImages: 0,
			averageLoadTime: 0,
		};
		imageLoadTimes.value = [];
	};

	onMounted(() => {
		measureWebVitals();
	});

	return {
		metrics: readonly(metrics),
		startImageLoad,
		endImageLoad,
		generatePerformanceReport,
		resetMetrics,
	};
};
