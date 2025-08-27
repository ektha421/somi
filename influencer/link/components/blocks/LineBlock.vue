<template>
	<div class="link-block-comp">
		<div class="link-block-wrapper">
			<!-- s: 구분선 스타일 -->
			<div class="block-style-box">
				<div class="title require">스타일</div>
				<ul class="style-box">
					<li
						v-for="profile in lineStyleList"
						:key="profile.value"
						:class="{ active: profile.value === editableBlock.lineStyle }"
						class="style-item"
						@click="editableBlock.lineStyle = profile.value"
					>
						<img
							v-if="profile.imgUrl"
							:src="isMobile ? profile.imgUrlMo : profile.imgUrl"
							alt="구분선 스타일"
						/>
						<div v-if="!profile.imgUrl" class="text">빈 칸</div>
					</li>
				</ul>
			</div>
			<!-- e: 구분선 스타일 -->
		</div>
	</div>
</template>

<script setup lang="ts">
const { isMobile } = useGlobalStore();

const props = defineProps({
	block: {
		type: Object,
		required: true,
	},
});
const editableBlock = props.block;

/** 라인 스타일 */
const lineStyleList = ref([
	{
		imgUrl: '',
		value: '01',
	},
	{
		imgUrl: '/images/svg/link/line-img-1.svg',
		imgUrlMo: '/images/svg/link/line-img-1-1.svg',
		value: '02',
	},
	{
		imgUrl: '/images/svg/link/line-img-2.svg',
		imgUrlMo: '/images/svg/link/line-img-2-1.svg',
		value: '03',
	},
	{
		imgUrl: '/images/svg/link/line-img-3.svg',
		imgUrlMo: '/images/svg/link/line-img-3-1.svg',
		value: '04',
	},
	{
		imgUrl: '/images/svg/link/line-img-4.svg',
		imgUrlMo: '/images/svg/link/line-img-4-1.svg',
		value: '05',
	},
]);

onMounted(() => {});
</script>

<style lang="scss" scoped>
.link-block-comp {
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
				gap: 8px;
				@media (max-width: 1280px) {
					flex-direction: column;
					gap: 8px;
				}
				.style-item {
					position: relative;
					display: flex;
					align-items: center;
					width: 100%;
					padding: 12px 16px;
					border-radius: var(--borderRadius-md, 12px);
					border: 1px solid var(--color-border-subtle, #ebebeb);
					background: var(--color-layer-neutral-01, #fff);
					cursor: pointer;
					box-sizing: border-box;
					transition: 0.3s;

					img {
						width: 100%;
					}
					.text {
						width: 100%;
						text-align: center;
						font: var(--typo-body-md);
						color: var(--color-text-default, #111);
					}
					&:hover,
					&.active {
						border-radius: 12px;
						border: 1px solid var(--color-border-bolder, #262626);
						background: var(--color-layer-neutral-01, #fff);
						box-shadow:
							0px 6px 10px 0px rgba(0, 0, 0, 0.08),
							0px 10px 24px 0px rgba(0, 0, 0, 0.1);
						@media (max-width: 1280px) {
							box-shadow:
								0 4px 8px 0 rgba(0, 0, 0, 0.04),
								0 4px 6px 0 rgba(0, 0, 0, 0.08);
						}
					}
				}
			}
		}
	}
}
</style>
