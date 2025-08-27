// useInfiniteScroll.ts
import { ref, onMounted, onUnmounted, watch } from 'vue';

/**
 * IntersectionObserver를 사용하여 무한 스크롤을 처리하는 커스텀 컴포저블 함수입니다.
 *
 * @param callback - 관찰된 요소가 교차할 때 호출되는 함수입니다.
 * @param isLoading - 데이터가 현재 로드 중인지 나타내는 ref입니다.
 * @param isLastPage - 마지막 페이지의 데이터가 로드되었는지 나타내는 ref입니다.
 * @returns 관찰할 요소에 첨부할 ref를 반환합니다.
 *
 * @example
 * ```typescript
 * const isLoading = ref(false);
 * const isLastPage = ref(false);
 * const loadMore = () => {
 *   // 더 많은 데이터를 로드합니다.
 * };
 * const observerRef = useInfiniteScroll(loadMore, isLoading, isLastPage);
 * ```
 */
export function useInfiniteScroll(
	callback: () => void,
	isLoading: Ref<boolean>,
	isLastPage: Ref<boolean>,
) {
	const observerRef = ref<HTMLElement | null>(null);

	let observer: IntersectionObserver | null = null;

	const setupObserver = () => {
		if (isLoading.value || isLastPage.value) return;

		observer = new IntersectionObserver(
			entries => {
				if (entries[0].isIntersecting) {
					callback();
				}
			},
			{ threshold: 1.0 },
		);

		if (observerRef.value) {
			observer.observe(observerRef.value);
		}
	};

	const cleanupObserver = () => {
		if (observer && observerRef.value) {
			observer.unobserve(observerRef.value);
			observer.disconnect();
		}
	};

	onMounted(setupObserver);
	onUnmounted(cleanupObserver);

	watch([isLoading, isLastPage], () => {
		cleanupObserver();
		setupObserver();
	});

	return observerRef;
}
