<template>
	<div class="link-block-comp">
		<div class="link-block-wrapper">
			<!-- s: 안내 문구 -->
			<div class="block-style-box">
				<div class="title require">안내 문구</div>
				<BaseInput
					v-model:input-data="editableBlock.dscr"
					placeholder="주소를 소개하는 문구를 입력하세요"
					show-length
					:max-length="100"
					:error-message="linkStore.getError(`MAP-${props.block.sortOrd}-dscr`)"
					is-delete
					@input="editableBlock.dscr = $event"
				/>
			</div>
			<!-- e: 안내 문구 -->

			<!-- s: 주소 -->
			<div class="block-style-box">
				<div class="title require">주소</div>
				<PostCode
					v-model:addr="editableBlock.addr"
					:error-message="linkStore.getError(`MAP-${props.block.sortOrd}-addr`)"
					@selected="handlePostcodeSelected"
				/>
			</div>
			<!-- e: 주소 -->

			<!-- s: 상세 주소 -->
			<div class="block-style-box">
				<div class="title">상세 주소</div>
				<BaseInput
					v-model:input-data="editableBlock.dtlAddr"
					placeholder="상세 주소를 입력하세요"
					show-length
					:max-length="100"
					@input="editableBlock.dtlAddr = $event"
				/>
			</div>
			<!-- e: 상세 주소 -->
		</div>
	</div>
</template>

<script setup lang="ts">
import BaseInput from '~/components/common/BaseInput.vue';
import PostCode from '~/components/PostCode.vue';
const linkStore = useLinkStore();

const props = defineProps({
	block: {
		type: Object,
		required: true,
	},
});
const editableBlock = props.block;

const { loadMaps } = useKakaoSdk();

// 콜백 기반 API를 Promise로 래핑
const geocode = (address: string) => {
	return new Promise<{ lat: number; lng: number }>(async (resolve, reject) => {
		await loadMaps();
		const kakao = (window as any).kakao;
		const geocoder = new kakao.maps.services.Geocoder();
		geocoder.addressSearch(address, (results: any[], status: string) => {
			if (status === kakao.maps.services.Status.OK && results[0]) {
				resolve({ lat: +results[0].y, lng: +results[0].x });
			} else reject(new Error('지오코딩 실패'));
		});
	});
};

const placesSearch = (keyword: string, center?: { lat: number; lng: number }) => {
	return new Promise<any | null>(async resolve => {
		await loadMaps();
		const kakao = (window as any).kakao;
		const ps = new kakao.maps.services.Places();
		const opt: any = {};
		if (center) (opt.location = new kakao.maps.LatLng(center.lat, center.lng)), (opt.radius = 300);
		ps.keywordSearch(
			keyword,
			(data: any[], status: string) => {
				if (status === kakao.maps.services.Status.OK && data.length) resolve(data[0]);
				else resolve(null);
			},
			opt,
		);
	});
};

const handlePostcodeSelected = async (payload: {
	address: string;
	zonecode: string;
	buildingName?: string;
}) => {
	try {
		// 1) 좌표
		const coords = await geocode(payload.address);
		// 2) 키워드(건물명이 있으면 우선)
		const kw = (payload.buildingName || payload.address).trim();
		const place = await placesSearch(kw, coords);

		// 3) 결과 저장
		editableBlock.addr = payload.address;
		editableBlock.dtlAddr = editableBlock.dtlAddr || ''; // 기존 유지
		// editableBlock.mapLat = coords.lat;
		// editableBlock.mapLng = coords.lng;

		// place_url 있으면 사용, 없으면 지도/검색 링크로 폴백
		editableBlock.mapLinkUrl =
			place?.place_url ?? `https://map.kakao.com/link/search/${encodeURIComponent(kw)}`;
	} catch (e) {
		console.error(e);
		// 최소 폴백
		editableBlock.mapLinkUrl = `https://map.kakao.com/link/search/${encodeURIComponent(payload.address)}`;
	}
};
</script>

<style lang="scss" scoped>
.link-block-comp {
	.error-msg {
		margin-left: 5px;
		margin-top: 6px;
		font: var(--typo-caption-md-default);
		color: var(--color-support-error, #f83b3b);
	}
	.title {
		font: var(--typo-label-md-bold);
		margin-bottom: 8px;
		&.require {
			&::after {
				content: '*';
				color: var(--color-support-error, #f83b3b);
				margin-left: 2px;
			}
		}
	}
	.link-block-wrapper {
		display: flex;
		flex-direction: column;
		gap: 24px;
		.block-style-box {
			.selectore-box {
				border-radius: var(--borderRadius-md, 12px);
				background: var(--color-layer-neutral-03, #f2f2f2);
				padding: 16px;
			}
			.style-box {
				display: flex;
				flex-wrap: nowrap;
				gap: 16px;
				.style-item {
					position: relative;
					width: 100%;
					border-radius: var(--borderRadius-md, 12px);
					border: 1px solid var(--color-border-subtle, #ebebeb);
					background: var(--color-layer-neutral-01, #fff);
					padding: 16px;
					cursor: pointer;
					box-sizing: border-box;
					transition: 0.3s;
					&:hover,
					&.active {
						border-radius: 12px;
						border: 1px solid var(--color-border-bolder, #262626);
						background: var(--color-layer-neutral-01, #fff);
						box-shadow:
							0px 6px 10px 0px rgba(0, 0, 0, 0.08),
							0px 10px 24px 0px rgba(0, 0, 0, 0.1);
						.item-text {
							font: var(--typo-body-md-bold) !important;
						}
					}
					img {
						width: 20px;
					}
					.align-box {
						display: flex;
						align-items: center;
						justify-content: center;
						&.left {
							justify-content: flex-start;
						}
						&.right {
							justify-content: flex-end;
							img {
								margin-left: 4px;
							}
						}
						.item-text {
							text-align: center;
							margin-left: 4px;
							font: var(--typo-body-md);
							color: var(--color-text-default, #111);
						}
					}
				}
			}
		}
	}
}
</style>
