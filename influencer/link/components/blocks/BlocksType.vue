<template>
	<div class="block-type-comp">
		<ul class="block-box">
			<template v-for="block in blockTypeList" :key="block.blockType ?? block.blockNm">
				<li
					v-if="block.blockType !== 'divider'"
					:class="{ active: block.blockType === selectedBlock }"
					class="box-item"
					@click="selectedBlock = block.blockType"
				>
					<div class="top-area">
						<img
							:src="block?.blockImgPath || '/images/svg/profile-image.svg'"
							alt="블록/버튼 스타일"
							@error="e => (e.target.src = '/images/svg/profile-image.svg')"
						/>
						<span class="name">{{ block.blockNm }}</span>
					</div>
					<div class="bottom-area">
						{{ block.blockDscr }}
					</div>
				</li>

				<!-- 구분선 -->
				<li v-else class="divider"></li>
			</template>
		</ul>
	</div>
</template>

<script setup lang="ts">
import { storeToRefs } from 'pinia';
const { blockTypeList: rawBlockTypeList, blockList } = storeToRefs(useLinkStore());
const selectedBlock = defineModel<string>('selectedBlock');

// 구분선 추가하기
const blockTypeList = computed(() => {
	const original = [...rawBlockTypeList.value];

	// SEARCH가 이미 존재하면 제외
	const filtered = original.filter(
		block => block.blockType !== 'SEARCH' || !blockList.value.some(b => b.blockType === 'SEARCH'),
	);

	// divider 삽입
	filtered.splice(5, 0, { blockType: 'divider' });
	filtered.splice(7 + 1, 0, { blockType: 'divider' });

	return filtered;
});
</script>

<style lang="scss" scoped>
.block-type-comp {
	.block-box {
		display: grid;
		grid-template-columns: repeat(3, 1fr);
		gap: 12px;
		list-style: none;
		padding: 0;
		@media (max-width: 1280px) {
			grid-template-columns: repeat(1, 1fr);
		}
		.box-item {
			border: 1px solid #ccc;
			border-radius: 10px;
			padding: 20px 16px;
			border-radius: var(--borderRadius-md, 12px);
			border: 1px solid var(--color-border-subtle, #ebebeb);
			background: var(--color-layer-neutral-02, #fafafa);
			cursor: pointer;
			transition: 0.3s;
			&:hover,
			&.active {
				border-radius: 12px;
				border: 1px solid var(--color-border-bolder, #262626);
				background: var(--color-layer-neutral-01, #fafafa);
				box-shadow:
					0px 6px 10px 0px rgba(0, 0, 0, 0.08),
					0px 10px 24px 0px rgba(0, 0, 0, 0.1);
			}

			.top-area {
				display: flex;
				align-items: center;
				margin-bottom: 12px;

				img {
					width: 30px;
					height: 30px;
					margin-right: 8px;
					vertical-align: middle;
				}

				.name {
					font: var(--typo-title-md-bold);
					color: #111;
				}
			}

			.bottom-area {
				font: var(--typo-body-md);
				color: var(--color-text-subtler, #6d6d6d);
				word-break: keep-all;
			}
		}
	}

	.divider {
		grid-column: 1 / -1;
		height: 1px;
		background-color: #ebebeb;
	}
}
</style>
