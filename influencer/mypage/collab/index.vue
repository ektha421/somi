<template>
	<div class="collab-page">
		<PageTitle
			title="협업 프로필 관리"
			sub-title="광고주가 보게되는 나의 프로필이에요. 자신을 표현해주세요."
		>
			<div class="collab-page-header">
				<SelectAccount></SelectAccount>
				<BaseButton size="md" type="outlined" label="프로필 편집" @click="editProfile" />
			</div>
		</PageTitle>
		<CollabProfile />
		<section>
			<div class="title-wrapper">대표 콘텐츠</div>
			<div class="content-card-wrapper">
				<ContentCard
					v-for="(content, idx) in contentList"
					:mode="idx === 0 ? 'view' : 'edit'"
					:key="content.id"
					:content="content"
				/>
			</div>
		</section>
		<section>
			<div class="title-wrapper">최근 업로드 콘텐츠</div>
			<div class="recent-content-wrapper">
				<ImageCard
					v-for="(content, i) in tempContents"
					:key="i"
					:info-data="content"
					class="img-card"
					card-type="content"
				/>
			</div>
		</section>
		<CollabGuideModal ref="collabGuideModal" />
	</div>
</template>

<script setup lang="ts">
import PageTitle from '~/components/PageTitle.vue';
import SelectAccount from '~/components/SelectAccountBox.vue';
import CollabProfile from '../components/CollabProfile.vue';
import BaseButton from '~/components/common/BaseButton.vue';
import CollabGuideModal from '../components/CollabGuideModal.vue';
import ContentCard from '../components/ContentCard.vue';
import ImageCard from '~/components/ImageCard.vue';

import { COLLAB_SAMPLE, COLLAB_SAMPLE_CONTENT } from '~/constants/collab';

const collabGuideModal = ref<InstanceType<typeof CollabGuideModal> | null>(null);
// const selectLocModal = ref<InstanceType<typeof SelectLocModal> | null>(null);

const editProfile = () => {
	navigateTo('/mypage/collab/edit');
};

onMounted(() => {
	// collabGuideModal.value?.openModal();
});

const tempContents = ref(COLLAB_SAMPLE);
const contentList = ref(COLLAB_SAMPLE_CONTENT);
</script>

<style lang="scss" scoped>
.collab-page {
	width: 100%;
	&-header {
		display: flex;
		justify-content: space-between;
		align-items: center;
		gap: var(--spacing-12);
		@media (max-width: 1280px) {
			width: 100%;
		}
	}

	display: flex;
	flex-direction: column;
	gap: var(--spacing-40, 40px);
	flex: 1 0 0;
	@media (max-width: 1280px) {
		gap: var(--spacing-20);
	}
	section {
		width: 100%;

		.title-wrapper {
			margin-bottom: 12px;
			color: var(--color-text-default, #111);
			font: var(--typo-title-lg-bold);
			@media (max-width: 1280px) {
				padding-left: 16px;
				font: var(--typo-title-md-bold);
			}
		}
		.content-card-wrapper {
			display: grid;
			grid-template-columns: repeat(2, 1fr);
			gap: var(--spacing-16);
			@media (max-width: 1280px) {
				grid-template-columns: repeat(1, 1fr);
				padding: 0px var(--spacing-16, 16px);
				box-sizing: border-box;
			}
		}
		.recent-content-wrapper {
			width: 100%;
			display: grid;
			grid-template-columns: repeat(5, 1fr);
			gap: var(--spacing-16);
			@media (max-width: 1280px) {
				display: flex;
				overflow-x: auto;
				scroll-snap-type: x mandatory;
				scrollbar-width: none;
				-ms-overflow-style: none;
				&::-webkit-scrollbar {
					display: none;
				}
			}
			.img-card {
				@media (max-width: 1280px) {
					flex-shrink: 0;
					min-width: 135px;
					scroll-snap-align: start;
					&:first-child {
						padding-left: 16px;
					}
					&:last-child {
						padding-right: 16px;
					}
				}
			}
		}
	}
}
</style>
