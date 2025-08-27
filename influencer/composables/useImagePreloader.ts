import { preloadImages } from '~/utils/imageOptimization';

/**
 * 이미지 프리로딩을 위한 컴포저블
 */
export const useImagePreloader = () => {
	const preloadedImages = ref<Set<string>>(new Set());
	const isPreloading = ref(false);

	/**
	 * 중요한 이미지들을 미리 로드
	 */
	const preloadCriticalImages = async (imageUrls: string[]) => {
		if (isPreloading.value) return;

		isPreloading.value = true;

		try {
			const newImages = imageUrls.filter(url => !preloadedImages.value.has(url));

			if (newImages.length > 0) {
				await preloadImages(newImages);
				newImages.forEach(url => preloadedImages.value.add(url));
			}
		} catch (error) {
			console.warn('이미지 프리로딩 중 오류 발생:', error);
		} finally {
			isPreloading.value = false;
		}
	};

	/**
	 * 페이지별 중요 이미지 프리로딩
	 */
	const preloadPageImages = async (pageName: string) => {
		const imageMap: Record<string, string[]> = {
			planner: [
				'/images/png/polygon.png',
				'/images/png/no-data.png',
				'/images/svg/view-outlined.svg',
				'/images/svg/like-outlined.svg',
				'/images/svg/comment-outlined.svg',
				'/images/svg/share-outlined.svg',
				'/images/svg/bookmark-outlined.svg',
			],
			monetize: [
				'/images/png/no-data.png',
				'/images/svg/campaign-illust.svg',
				'/images/svg/delivery-illust.svg',
			],
			community: ['/images/png/no-data.png', '/images/svg/communication-illust.svg'],
		};

		const images = imageMap[pageName] || [];
		if (images.length > 0) {
			await preloadCriticalImages(images);
		}
	};

	/**
	 * 뷰포트에 곧 들어올 이미지들 프리로딩
	 */
	const preloadUpcomingImages = async (imageUrls: string[], delay = 1000) => {
		setTimeout(async () => {
			await preloadCriticalImages(imageUrls);
		}, delay);
	};

	return {
		preloadedImages: readonly(preloadedImages),
		isPreloading: readonly(isPreloading),
		preloadCriticalImages,
		preloadPageImages,
		preloadUpcomingImages,
	};
};
