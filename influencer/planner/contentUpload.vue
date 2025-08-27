<template>
	<div class="content-upload-page" :class="{ mobile: isMobile }">
		<!-- s: 타이틀 영역 -->
		<PageTitle
			v-if="!isMobile"
			title="콘텐츠 업로드"
			sub-title="한 번의 업로드로, 인스타그램과 유튜브에 동시에 콘텐츠를 업로드하세요"
		/>
		<PcContentSection v-if="!isMobile" />
		<MobileContentSection v-if="isMobile" />
	</div>
</template>

<script setup lang="ts">
import PageTitle from '~/components/PageTitle.vue';
import PcContentSection from './components/PcContentSection.vue';
import MobileContentSection from './components/MobileContentSection.vue';

const mypageStore = useMypageStore();
const { isMobile } = storeToRefs(useGlobalStore());

onMounted(async () => {
	await mypageStore.getSnsConnectList();
});
</script>

<style lang="scss" scoped>
.content-upload-page {
	display: flex;
	flex-direction: column;
	align-items: flex-start;
	gap: var(--spacing-40, 40px);
	flex: 1 0 0;

	&.mobile {
		padding: 0 var(--spacing-16, 16px) var(--spacing-24, 24px) var(--spacing-16, 16px);
		align-self: stretch;
	}
}
</style>
