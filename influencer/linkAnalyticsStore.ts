import { defineStore, skipHydrate } from 'pinia';
import { setUrl } from '@/utils/url.config';

export const useLinkAnalyticsStore = defineStore('linkAnalyticsStore', () => {
	// 검색 옵션 상태
	const searchOptions = skipHydrate(
		ref<LinkAnalyticsSearchOptions>({
			searchType: 'DAY',
			date: '2025-07-24',
			sortType: 'BLOCK',
		}),
	);

	// 멀티링크 블록별 지표 조회
	const getSticsBlock = async (): Promise<ApiResponse<MltlnSticsBlockDto[]> | null> => {
		const { $api } = useNuxtApp();
		try {
			const params = {
				searchType: searchOptions.value.searchType,
				date: searchOptions.value.date,
				sortType: searchOptions.value.sortType,
			};
			return await $api(setUrl.GET_MLTLN_STICS_BLOCK, { params });
		} catch (error) {
			console.error('Error fetching block statistics:', error);
			return null;
		}
	};

	// 삭제된 멀티링크 블록별 지표 조회
	const getSticsBlockDeleted = async (): Promise<ApiResponse<MltlnDelBlockDto[]> | null> => {
		const { $api } = useNuxtApp();
		try {
			return await $api(setUrl.GET_MLTLN_STICS_BLOCK_DELETED);
		} catch (error) {
			console.error('Error fetching deleted block statistics:', error);
			return null;
		}
	};

	// 총합, 통계 추이 조회
	const getSticsSummary = async (): Promise<ApiResponse<MltlnSticsSummaryDto> | null> => {
		const { $api } = useNuxtApp();
		try {
			const params = {
				searchType: searchOptions.value.searchType,
				date: searchOptions.value.date,
			};
			return await $api(setUrl.GET_MLTLN_STICS_SUMMARY, { params });
		} catch (error) {
			console.error('Error fetching statistics summary:', error);
			return null;
		}
	};

	return { searchOptions, getSticsBlock, getSticsBlockDeleted, getSticsSummary };
});
