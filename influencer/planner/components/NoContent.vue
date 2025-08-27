<template>
	<!-- s: 이 주의 콘텐츠 리포트 데이터 X -->
	<div class="no-data-wrapper">
		<div class="img-card-wrapper">
			<ImageCard
				v-for="content in filteredPostList"
				:key="content.thmbnUrl"
				:info-data="content"
				:sns-type="userInfo.snsType"
				card-type="hotContent"
			/>
		</div>
		<div class="text-wrapper">
			<div class="text-box">
				<div class="title">
					이번 주는 아직 콘텐츠를<span class="mo-br"> 올리지 않으셨네요 🥲</span><br />‘지금 뜨는
					콘텐츠 아이디어’를 참고해
					<span class="mo-br">콘텐츠를 올려보세요!</span>
				</div>
				<div class="sub-title">
					콘텐츠를 올려 플랜을 시작하면 <span class="mo-br">콘텐츠의 성과를 보여드려요!</span>
				</div>
			</div>
		</div>
	</div>
	<!-- e: 이 주의 콘텐츠 리포트 데이터 X -->
</template>

<script setup lang="ts">
import { computed } from 'vue';

import { useGlobalStore } from '~/stores/globalStore';
import { storeToRefs } from 'pinia';
import { mockPostList, mockUserInfo } from '~/assets/fakeData/plannerData';

const { isMobile } = storeToRefs(useGlobalStore());

const postList = ref(mockPostList);
const userInfo = ref(mockUserInfo); // 프로필 정보

/** PC: 8개, Mo: 4개 */
const filteredPostList = computed(() => {
	return isMobile.value ? postList.value.slice(0, 2) : postList.value;
});
</script>

<style lang="scss" scoped>
.no-data-wrapper {
	position: relative;
	width: 100%;
	.text-wrapper {
		position: absolute;
		top: -10px;
		left: -5px;
		width: 102%;
		height: 102%;
		background: var(--color-wh-opacity-68, rgba(255, 255, 255, 0.68));
		backdrop-filter: blur(7px);
		.text-box {
			display: flex;
			width: 100%;
			height: 100%;
			flex-direction: column;
			justify-content: center;
			align-items: center;
			gap: var(--spacing-24, 24px);
			text-align: center;
			.title {
				color: var(--color-text-default, #111);
				font: var(--typo-headline-md);
				@media (max-width: 1280px) {
					font: var(--typo-title-md-bold);
				}
			}
			.sub-title {
				color: var(--color-text-default, #111);
				font: var(--typo-title-lg-bold);
				@media (max-width: 1280px) {
					font: var(--typo-body-md-bold);
				}
			}
		}
	}

	.img-card-wrapper {
		width: 100%;
		display: grid;
		grid-template-columns: repeat(4, 1fr);
		grid-auto-rows: 1fr;
		gap: 16px;
		&::-webkit-scrollbar {
			display: none;
		}
		@media (max-width: 1280px) {
			grid-template-columns: repeat(2, 1fr);
			.hot-content-item {
				min-width: unset !important;
				padding: unset;
			}
		}
	}
}
.mo-br {
	display: inline-block;
}
@media (max-width: 1280px) {
	br {
		display: none;
	}
	.mo-br {
		display: block;
	}
}
</style>
