<template>
	<div class="setting-block-comp">
		<!-- s: 설정된 링크 블록이 없는 경우 -->
		<BlocksType v-if="blockList.length === 0" v-model:selected-block="selectedBlock" />
		<!-- e: 설정된 링크 블록이 없는 경우 -->

		<!-- s: 링크 블록이 있는 경우 -->
		<div v-else class="block-wrapper">
			<div v-if="!isMobile" class="block-title">
				<div class="title">블록 목록</div>
				<BaseButton
					v-if="blockList.length !== 0"
					type="cta"
					size="xs"
					label="+ 추가"
					@click="openAddBlockModal"
				/>
			</div>
			<div v-if="blockList.length > 0">
				<!-- s: 고정 블록 (검색) -->
				<BaseBlock
					v-if="searchBlock"
					:key="ensureUid(searchBlock)"
					:is-arrow="false"
					:class="['block-item', 'non-draggable', 'search']"
					:fold="searchBlock.blockSeq !== null && !opened[ensureUid(searchBlock)]"
					:data-sord="searchBlock.sortOrd"
				>
					<template #header>
						<div class="header-wrapper" @click="onHeaderClick(searchBlock)">
							<div class="header-box">
								<img
									:src="blockTypeMeta[searchBlock.blockType]?.icon"
									:alt="blockTypeMeta[searchBlock.blockType]?.label"
								/>
								<span>{{ blockTypeMeta[searchBlock.blockType]?.label }}</span>
							</div>
							<div class="utils-box">
								<BaseDropdown align="right">
									<template #trigger>
										<BaseButton type="icon" size="md">
											<template #icon>
												<img src="/images/svg/link/icon-more.svg" alt="더보기" />
											</template>
										</BaseButton>
									</template>
									<template #content>
										<BaseDropdownItem label="블록 삭제" @click="deleteBlock(0)" />
									</template>
								</BaseDropdown>
								<BaseToggleSwitch
									:model-value="searchBlock.visibleYn === 'Y'"
									@update:model-value="searchBlock.visibleYn = $event ? 'Y' : 'N'"
								/>
							</div>
						</div>
					</template>
				</BaseBlock>
				<!-- e: 고정 블록 (검색) -->

				<!-- s: 드래그 가능 블록 -->
				<div ref="dragEl">
					<BaseBlock
						v-for="(item, index) in draggableList"
						:key="ensureUid(item)"
						draggable
						is-arrow
						:class="['block-item', 'draggable-item']"
						:fold="item.blockSeq !== null && !opened[ensureUid(item)]"
						:data-sord="item.sortOrd"
					>
						<template #header>
							<div class="header-wrapper" @click="onHeaderClick(item)">
								<div class="header-box">
									<img
										:src="blockTypeMeta[item.blockType]?.icon"
										:alt="blockTypeMeta[item.blockType]?.label"
									/>
									<span>{{ blockTypeMeta[item.blockType]?.label }}</span>
									<span v-if="item.blockType === 'LINK'" class="link-title">{{ item?.titl }}</span>
								</div>

								<div class="utils-box">
									<BaseDropdown align="right">
										<template #trigger>
											<BaseButton type="icon" size="md">
												<template #icon>
													<img src="/images/svg/link/icon-more.svg" alt="더보기" />
												</template>
											</BaseButton>
										</template>
										<template #content>
											<BaseDropdownItem label="블록 복사" @click="copyBlock(index)" />
											<BaseDropdownItem
												label="블록 삭제"
												@click="deleteBlock(index + (searchBlock ? 1 : 0))"
											/>
										</template>
									</BaseDropdown>

									<BaseToggleSwitch
										:model-value="item.visibleYn === 'Y'"
										@update:model-value="item.visibleYn = $event ? 'Y' : 'N'"
									/>
								</div>
							</div>
						</template>
						<template #body>
							<LinkBlock v-if="item.blockType === 'LINK'" :block="item" />
							<ImageBlock v-if="item.blockType === 'IMAGE'" :block="item" />
							<VideoBlock v-if="item.blockType === 'VIDEO'" :block="item" />
							<TextBlock v-if="item.blockType === 'TEXT'" :block="item" />
							<LineBlock v-if="item.blockType === 'LINE'" :block="item" />
							<InquiryBlock v-if="item.blockType === 'INQUIRY'" :block="item" />
							<FaqBlock v-if="item.blockType === 'FAQ'" :block="item" />
							<MapBlock v-if="item.blockType === 'MAP'" :block="item" />
						</template>
					</BaseBlock>
				</div>
				<!-- e: 드래그 가능 블록 -->
			</div>
		</div>
		<!-- e: 링크 블록이 있는 경우 -->

		<!-- s: 모바일 플로팅 버튼 -->
		<BaseButton
			v-if="isMobile"
			type="floating"
			size="lg"
			class="floating-button add"
			@click="openPopup"
		>
			<template #icon> <img src="/images/svg/link/icon-plus.svg" alt="블록추가" /></template
		></BaseButton>
		<!-- e: 모바일 플로팅 버튼 -->

		<!-- s: 블록 추가 팝업 -->
		<BaseModal ref="addBlockRef" size="md" :disabled="!selectedBlock" @close="closeAddBlockModal">
			<template #body>
				<BlocksType v-model:selected-block="selectedBlock" />
			</template>
		</BaseModal>
		<!-- s: 블록 추가 팝업 -->

		<!-- s: 모바일 블록 타입 선택 팝업 -->
		<Transition name="popup-from-bottom">
			<BaseBottomPopup v-if="isMobile && isAddBlockModal" v-on-click-outside="closePopup">
				<template #content>
					<div class="blocks-type-wrapper">
						<div class="scroll-box">
							<BlocksType v-model:selected-block="selectedBlock" />
						</div>
					</div>
					<div class="bottom-container">
						<BaseButton
							label="블록 추가하기"
							type="cta"
							size="md"
							width="100%"
							:disabled="!selectedBlock"
							@click="addBlock(selectedBlock)"
						/>
					</div>
				</template>
			</BaseBottomPopup>
		</Transition>
		<!-- e: 모바일 블록 타입 선택 팝업 -->
	</div>
</template>

<script setup lang="ts">
import BlocksType from './blocks/BlocksType.vue';
import BaseBottomPopup from '~/components/common/BaseBottomPopup.vue';
import BaseButton from '~/components/common/BaseButton.vue';
import BaseModal from '~/components/common/BaseModal.vue';
import BaseToggleSwitch from '~/components/common/BaseToggleSwitch.vue';
import BaseBlock from '~/components/common/BaseBlock.vue';
import BaseDropdown from '~/components/common/BaseDropdown.vue';
import BaseDropdownItem from '~/components/common/BaseDropdownItem.vue';
import LinkBlock from './blocks/LinkBlock.vue';
import ImageBlock from './blocks/ImageBlock.vue';
import VideoBlock from './blocks/VideoBlock.vue';
import TextBlock from './blocks/TextBlock.vue';
import LineBlock from './blocks/LineBlock.vue';
import InquiryBlock from './blocks/InquiryBlock.vue';
import FaqBlock from './blocks/FaqBlock.vue';
import MapBlock from './blocks/MapBlock.vue';

import { vOnClickOutside } from '@vueuse/components';
import { storeToRefs } from 'pinia';
import { useDraggable } from 'vue-draggable-plus';
import { blockTypeMeta } from '~/constants/link';
import { useLinkStore } from '~/stores/linkStore';
import { computed, nextTick, reactive, ref, watch, watchEffect } from 'vue';

const { isMobile, isDimmed } = storeToRefs(useGlobalStore());
const { blockList, deleteList, selectedSortOrd, selectionOrigin, selectionTS, openedSortOrd } =
	storeToRefs(useLinkStore());
const linkStore = useLinkStore();

watch(
	() => openedSortOrd.value,
	async sord => {
		if (!sord) return;

		// 블록 열기
		const blockToOpen = blockList.value.find(b => b.sortOrd === sord);
		if (blockToOpen) {
			const uid = ensureUid(blockToOpen);
			opened[uid] = true;
		}

		// DOM 업데이트 기다린 후 스크롤
		await nextTick();
		const root = dragEl.value;
		if (!root) return;

		const el = root.querySelector<HTMLElement>(`.block-item[data-sord="${sord}"]`);
		if (!el) return;

		el.scrollIntoView({ behavior: 'smooth', block: 'center' });

		// 포커스 시각적 효과
		el.classList.add('just-focused');
		setTimeout(() => {
			el.classList.remove('just-focused');
		}, 1200);

		// 처리 후 스토어 상태 초기화
		linkStore.clearOpenedBlock();
	},
);

const dragEl = ref(); // 드래그 영역
const selectedBlock = ref<string>(''); // 추가할 블럭 타입
const addBlockRef = ref<InstanceType<typeof BaseModal> | null>(null); // 블럭 추가 팝업
const isAddBlockModal = ref<boolean>(false); // 팝업 여부

// 'SEARCH' 블록과 드래그 가능한 블록을 분리
const searchBlock = computed(() => blockList.value.find(b => b.blockType === 'SEARCH') || null);
const draggableList = computed({
	get: () => blockList.value.filter(b => b.blockType !== 'SEARCH'),
	set: val => {
		const newBlockList = [];
		if (searchBlock.value) {
			newBlockList.push(searchBlock.value);
		}
		newBlockList.push(...val);
		blockList.value = newBlockList;
	},
});

/** 드래그 종료 후 순서 업데이트 */
const onDragEnd = () => {
	// 전체 리스트의 sortOrd 재정렬
	blockList.value.forEach((item, index) => {
		item.sortOrd = index + 1;
	});
};

/** 드래그 컨트롤 */
watchEffect(() => {
	if (dragEl.value) {
		useDraggable(dragEl, draggableList, {
			animation: 150,
			draggable: '.draggable-item',
			onEnd: onDragEnd,
		});
	}
});

/** 블록 추가 타입 선택 */
watch(
	() => selectedBlock.value,
	newVal => {
		if (newVal && !isAddBlockModal.value) {
			linkStore.addBlock(newVal);
			// SEARCH는 맨 위, 그 외는 맨 아래 → 각각 위치 맞춰 스크롤
			if (newVal === 'SEARCH') {
				scrollToBlockByIndex(0);
			} else {
				scrollToLastBlock();
			}
		}
	},
);

/** 셋팅 화면 스크롤 반영 */
watch(
	() => [selectedSortOrd.value, selectionOrigin.value, selectionTS.value],
	async ([sord, origin]) => {
		if (!sord || origin !== 'preview') return;
		await nextTick();

		const root = dragEl.value;
		if (!root) return;

		// sortOrd 기반으로 n번째 찾기 (key를 sortOrd로 쓰는 편이 좋음)
		const el =
			root.querySelector<HTMLElement>(`.block-item:nth-child(${sord})`) ||
			// ↑ sortOrd==렌더 순서가 1:1이면 가능, 더 안전하려면 data-sord 달아도 됨
			root.querySelector<HTMLElement>(`.block-item[data-sord="${sord}"]`);
		if (!el) return;

		el.scrollIntoView({ behavior: 'smooth', block: 'center' });
		// linkStore.openBlock(sord); // 펼치기
		el.classList.add('just-focused');
		setTimeout(() => el.classList.remove('just-focused'), 1200);
	},
);

/** ====== PC: 링크 블록 추가 ====== */
const openAddBlockModal = async () => {
	selectedBlock.value = '';
	isAddBlockModal.value = true;
	const result = await addBlockRef.value?.openModal({
		title: '라운드클럽 링크 블록 추가',
		confirmText: '블록 추가하기',
		hasIcon: true,
	});
	if (result) {
		const type = selectedBlock.value;
		linkStore.addBlock(type);
		if (type === 'SEARCH') {
			scrollToBlockByIndex(0);
		} else {
			scrollToLastBlock();
		}
	}
};

/** 링크 블록 추가 팝업 닫기 및 초기화 */
const closeAddBlockModal = () => {
	isAddBlockModal.value = false;
};

/** 블록 삭제 */
const deleteBlock = (index: number) => {
	const block = blockList.value[index];
	// 기존에 등록된 블록이면 deleteList에 추가
	if (block.blockSeq && block.blockSeq !== null) {
		deleteList.value.push({
			type: block.blockType,
			seq: block.blockSeq,
		});
	}

	// 이미지가 있는 경우 스토어에서도 제거
	if ('sortOrd' in block && block.sortOrd) {
		linkStore.removeBlockImage(block.sortOrd);
	}

	// blockList에서 제거
	blockList.value.splice(index, 1);

	// sortOrd 재정렬
	blockList.value.forEach((b, i) => {
		b.sortOrd = i + 1;
	});
};

/** 블록 복사 */
const copyBlock = (index: number) => {
	// draggableList 기준의 index이므로, searchBlock 존재 여부에 따라 실제 blockList index 조정
	const actualIndex = index + (searchBlock.value ? 1 : 0);
	const original = blockList.value[actualIndex];

	const lastSortOrd =
		blockList.value.length > 0 ? Math.max(...blockList.value.map(b => b.sortOrd)) : 0;
	const copied = JSON.parse(JSON.stringify(original));
	copied.blockSeq = null;
	copied.sortOrd = lastSortOrd + 1;
	if ('fileKey' in copied && copied.fileKey) copied.fileKey = copied.sortOrd;
	blockList.value.push(copied);
	scrollToLastBlock();
};

/**
 * 블록 추가시 스크롤
 */
const scrollToBlockByIndex = (idx: number) => {
	nextTick(() => {
		const root = dragEl.value as HTMLElement | undefined;
		const items = root?.querySelectorAll<HTMLElement>('.block-item');
		const el = items?.[idx];
		if (!el) return;
		el.scrollIntoView({ behavior: 'smooth', block: 'center' });
		// 포커스 하이라이트
		el.classList.add('just-added');
		setTimeout(() => el.classList.remove('just-added'), 1200);
	});
};

const scrollToLastBlock = () => {
	scrollToBlockByIndex(draggableList.value.length - 1);
};

/**
 * 블록 다중 오픈
 */
const opened = reactive<Record<string, boolean>>({});

const genUid = () => 'b_' + Math.random().toString(36).slice(2, 10) + Date.now().toString(36);

const ensureUid = (b: any) => {
	if (!b._uid) {
		Object.defineProperty(b, '_uid', {
			value: genUid(),
			enumerable: false, // 이 속성은 watch가 감지하지 않도록 설정
			configurable: true,
			writable: true,
		});
	}
	return b._uid;
};

// blockList 변화 시: 모든 블록에 _uid 부여 + opened 클린업
watchEffect(() => {
	const keysNow = new Set<string>();
	blockList.value.forEach(b => keysNow.add(ensureUid(b)));
	Object.keys(opened).forEach(k => {
		if (!keysNow.has(k)) delete opened[k];
	});
});

/**
 * 블록 클릭시 미리보기에서 스크롤 포커싱
 */
const onHeaderClick = (item: any) => {
	const s = item.sortOrd;
	opened[s] = !opened[s];

	// 미리보기 스크롤 요청은 유지(원하면 제거 가능)
	linkStore.requestSelect(s, 'settings');
};

/** ====== 모바일 ====== */
const addBlock = (type: string) => {
	linkStore.addBlock(type);
	closePopup();
	if (type === 'SEARCH') {
		scrollToBlockByIndex(0);
	} else {
		scrollToLastBlock();
	}
};

/** 팝업 열기 */
const openPopup = () => {
	isDimmed.value = true;
	isAddBlockModal.value = true;
};

/** 팝업 닫기 */
const closePopup = () => {
	isAddBlockModal.value = false;
	isDimmed.value = false;
};
</script>

<style lang="scss">
.setting-block-comp {
	.block-wrapper {
		.block-title {
			display: flex;
			align-items: center;
			gap: var(--spacing-12, 12px);
			align-self: stretch;
			font: var(--typo-title-lg-bold);
			margin-bottom: 12px;
			.title {
				display: flex;
				height: 36px;
				padding: var(--spacing-4, 4px);
				align-items: center;
				gap: 2px;
				flex: 1 0 0;
			}
		}
		.block-item {
			margin-bottom: 12px;
			transition: background-color 0.4s ease;

			&.just-focused,
			&.just-added {
				border-radius: var(--spacing-12, 12px);
				@media (max-width: 1280px) {
					border-radius: var(--spacing-8, 8px);
				}
			}

			&.search {
				.block-header {
					padding: 0 41px;
				}
			}
		}
		.header-wrapper {
			width: 100%;
			display: flex;
			align-items: center;
			justify-content: space-between;
			.header-box {
				display: flex;
				align-items: center;
				justify-content: space-between;
				gap: 10px;
				.link-title {
					max-width: 390px;
					overflow: hidden;
					text-overflow: ellipsis;
					display: -webkit-box;
					-webkit-line-clamp: 1;
					-webkit-box-orient: vertical;
					font: var(--typo-body-md);
					color: var(--color-text-subtler, #6d6d6d);
				}
				img {
					width: 26px;
					height: 26px;
				}
				span {
					font: var(--typo-title-md-bold);
				}
			}
			.utils-box {
				display: flex;
				align-items: center;
			}
		}
	}
	.floating-button {
		position: fixed;
		bottom: calc(82px + var(--app-padding-bottom, 0px));
		right: 16px;
		&.add {
			bottom: calc(140px + var(--app-padding-bottom, 0px));
		}
	}
	.blocks-type-wrapper {
		max-height: 600px;
		padding: 20px 16px 0 16px;
		.scroll-box {
			overflow-y: auto;
			height: 600px;
			&::-webkit-scrollbar {
				display: none;
			}
		}
	}
	.bottom-container {
		display: flex;
		padding: var(--spacing-16, 16px) var(--spacing-16, 16px) var(--spacing-24, 24px)
			var(--spacing-16, 16px);
		flex-direction: column;
		align-items: flex-start;
		align-self: stretch;
		background: var(--color-layer-neutral-01, #fff);
	}
}
</style>
