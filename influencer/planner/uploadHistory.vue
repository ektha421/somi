<template>
	<div class="upload-history-page">
		<!-- s: 타이틀 영역 -->
		<PageTitle
			title="업로드 내역"
			sub-title="라운드클럽에서 업로드 한 콘텐츠 내역을 한번에 확인하고 관리해보세요"
		/>
		<div class="content-wrapper">
			<div class="content-title-wrapper">
				<div class="title">콘텐츠 업로드 내역</div>
				<BaseButton
					type="cta"
					size="xs"
					label="콘텐츠 업로드하기"
					class="upload-btn pc"
					@click="navigateTo('/home')"
				/>
				<BaseButton type="icon" size="md" class="upload-btn mobile" @click="navigateTo('/home')">
					<template #icon>
						<img src="/images/svg/plus-outlined.svg" alt="콘텐츠 업로드" class="arrow" />
					</template>
				</BaseButton>
			</div>
			<div class="content-list-wrapper">
				<DataviewTable
					:columns="UPLOAD_HISTORY_COLUMNS"
					:list="list"
					:total-pages="totalPages"
					v-model:page-num="pagingOptions.pageNum"
					@change-page="getList"
				>
					<template #cell-postType="{ item }">
						<div class="badge-wrapper">
							<KeywordBadge type="text" :keywords="item.postType" />
						</div>
					</template>

					<template #cell-accountList="{ item }">
						<div class="cell-wrapper">
							<div class="account-item">
								<img
									v-if="item.accountList[0].type === 'instagram'"
									src="/images/svg/insta-logo.svg"
									class="sns-type-icon"
								/>
								<img
									v-else-if="item.accountList[0].type === 'youtube'"
									src="/images/svg/ytb-logo.svg"
									class="sns-type-icon"
								/>
								<div class="account-id">
									{{ item.accountList[0].snsUserNm }}
								</div>
							</div>
							<BaseButton
								v-if="item.accountList.length === 1"
								type="outlined"
								size="xs"
								label="콘텐츠 보기"
								class="content-view-btn"
								:disabled="item.status !== '완료'"
								@click="onClickContent(item)"
							/>
							<BaseDropdown align="right" v-else>
								<template #trigger="{ isOpen }">
									<BaseButton type="icon" size="md">
										<template #icon>
											<img
												src="/images/svg/arrow-down.svg"
												alt="arrow-down"
												class="arrow"
												:style="{ transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)' }"
											/>
										</template>
									</BaseButton>
								</template>
								<template #content="{ close }">
									<div
										v-for="account in item.accountList"
										:key="account.snsUserNm"
										class="dropdown-account-item"
									>
										<div class="account-item">
											<img
												v-if="account.type === 'instagram'"
												src="/images/svg/insta-logo.svg"
												class="sns-type-icon"
											/>
											<img
												v-else-if="account.type === 'youtube'"
												src="/images/svg/ytb-logo.svg"
												class="sns-type-icon"
											/>
											<div class="account-id">{{ account.snsUserNm }}</div>
										</div>
										<BaseButton
											type="outlined"
											size="xs"
											label="콘텐츠 보기"
											class="content-view-btn"
											:disabled="item.status !== '완료'"
											@click="onClickContent(item)"
										/>
									</div>
								</template>
							</BaseDropdown>
						</div>
					</template>
					<template #cell-status="{ item }">
						<div class="cell-wrapper">
							<BaseBadge
								:label="item.status"
								:type="
									item.status === '완료' ? 'success' : item.status === '실패' ? 'fail' : 'progress'
								"
							/>
							<BaseDropdown align="right" v-if="item.status === '실패'">
								<template #trigger="{ isOpen }">
									<BaseButton type="icon" size="md">
										<template #icon>
											<img
												src="/images/svg/arrow-down.svg"
												alt="arrow-down"
												class="arrow"
												:style="{ transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)' }"
											/>
										</template>
									</BaseButton>
								</template>
								<template #content="{ close }">
									<BaseDropdownItem label="실패사유 보기" @click="onClickFail(item, close)" />
									<BaseDropdownItem label="재시도 하기" @click="onClickRetry(item, close)" />
								</template>
							</BaseDropdown>
						</div>
					</template>

					<template #mobile-top="{ item }">
						<div class="mobile-top-wrapper">
							<div class="mobile-row">
								<div class="label">게시물 유형</div>
								<div class="value">{{ item.postType.join(', ') }}</div>
							</div>
							<div class="mobile-row">
								<div class="label">업로드 현황</div>
								<div class="value">
									<BaseBadge
										:label="item.status"
										:type="
											item.status === '완료'
												? 'success'
												: item.status === '실패'
													? 'fail'
													: 'progress'
										"
									/>
								</div>
							</div>
							<div class="mobile-row">
								<div class="label">업로드 일시</div>
								<div class="value">{{ item.postDate }}</div>
							</div>
							<div class="mobile-row button-wrapper" v-if="item.status === '실패'">
								<BaseButton
									type="outlined"
									size="xs"
									label="실패사유 보기"
									@click="onClickFail(item)"
								/>
								<BaseButton
									type="outlined"
									size="xs"
									label="재시도 하기"
									@click="onClickRetry(item)"
								/>
							</div>
						</div>
					</template>
					<template #mobile-bottom="{ item }">
						<div class="mobile-bottom-wrapper">
							<div
								v-for="account in item.accountList"
								:key="account.snsUserNm"
								class="dropdown-account-item"
							>
								<div class="account-item">
									<img
										v-if="account.type === 'instagram'"
										src="/images/svg/insta-logo.svg"
										class="sns-type-icon"
									/>
									<img
										v-else-if="account.type === 'youtube'"
										src="/images/svg/ytb-logo.svg"
										class="sns-type-icon"
									/>
									<div class="account-id">
										{{ account.snsUserNm }}
									</div>
								</div>
								<BaseButton
									type="outlined"
									size="xs"
									label="콘텐츠 보기"
									class="content-view-btn"
									:disabled="item.status !== '완료'"
									@click="onClickContent(item)"
								/>
							</div>
						</div>
					</template>
				</DataviewTable>
			</div>
			<div class="pagination-wrapper"></div>
		</div>
		<BaseAlertDialog
			ref="confirmDialog"
			:message="`기존에 업로드 요청했던<br/>내용과 설정을 그대로 불러옵니다.<br/><br/>
	업로드 파일이 기존파일과 다르면<br/>내용과 설정이 바뀔 수도 있으니 <br class='br-mo'/>유의해주세요`"
			:buttons="[
				{
					label: '재시도 하기',
					type: 'cta',
					onClick: handleConfirm,
				},
			]"
		/>
		<UploadFailModal ref="uploadFailModal" @retry="onClickRetry" />
		<StarterPopup button-text="업로드 하기" @button-click="navigateTo('/home')">
			<template #text>
				라운드 클럽에서는<br />
				인스타그램과 유튜브<br />
				콘텐츠를 한번에<br />
				업로드할 수 있어요.
			</template>
		</StarterPopup>
	</div>
</template>

<script setup lang="ts">
import BaseButton from '~/components/common/BaseButton.vue';
import BaseBadge from '~/components/common/BaseBadge.vue';
import KeywordBadge from '~/components/KeywordBadge.vue';
import DataviewTable from '~/components/DataviewTable.vue';
import BaseDropdown from '~/components/common/BaseDropdown.vue';
import BaseDropdownItem from '~/components/common/BaseDropdownItem.vue';
import BaseAlertDialog from '~/components/common/BaseAlertDialog.vue';
import UploadFailModal from './components/UploadFailModal.vue';
import StarterPopup from '~/components/StarterPopup.vue';

import { UPLOAD_HISTORY_COLUMNS, SAMPLE_LIST } from '~/constants/uploadHistory';
const toastStore = useToastStore();

const uploadFailModal = ref<InstanceType<typeof UploadFailModal> | null>(null);
const pagingOptions = ref({
	pageNum: 1,
	pageSize: 10,
});
const totalPages = ref(1);
const confirmDialog = ref<InstanceType<typeof BaseAlertDialog> | null>(null);

const retryItem = ref<any>(null);

const list = ref(SAMPLE_LIST); // 업로드 내역 데이터
const isSample = ref(true); // 샘플 데이터 여부

const getList = () => {
	totalPages.value = 3; // 예시로 전체 페이지 수를 3으로 설정
	// list.value = list; // 실제 API에서 받은 데이터를 설정
};

const onClickFail = (item: any, close?: () => void) => {
	if (isSample.value) {
		toastStore.addToast('샘플 데이터는 실패 사유를 확인할 수 없습니다.', 'error');
		return;
	}
	uploadFailModal.value?.openModal(item);
	if (close) close();
};

const onClickRetry = (item: any, close?: () => void) => {
	if (isSample.value) {
		toastStore.addToast('샘플 데이터는 재시도할 수 없습니다.', 'error');
		return;
	}
	retryItem.value = item;
	confirmDialog.value?.open();

	if (close) close();
};

const handleConfirm = () => {
	confirmDialog.value?.close();
	console.log('재시도 요청	:', retryItem.value);
};

const onClickContent = (item: any) => {
	if (isSample.value) {
		toastStore.addToast('샘플 데이터는 콘텐츠를 확인할 수 없습니다.', 'error');
		return;
	}

	toastStore.addToast('아직!.', 'error');
	// navigateTo(`/planner/uploadHistory/${item.id}`);
};
</script>

<style scoped lang="scss">
@mixin short-text {
	overflow: hidden;
	text-overflow: ellipsis;
	display: -webkit-box;
	-webkit-line-clamp: 1;
	-webkit-box-orient: vertical;
}
.upload-history-page {
	@media (max-width: 1280px) {
		width: 100%;
		box-sizing: border-box;
		padding: 0 var(--spacing-16);
	}
	.content-wrapper {
		.content-title-wrapper {
			margin-top: 40px;
			margin-bottom: 16px;
			display: flex;
			justify-content: space-between;
			align-items: center;
			margin-bottom: 20px;

			.title {
				color: var(--color-text-default, #111);
				font: var(--typo-title-lg-bold);
			}

			.upload-btn {
				&.pc {
					@media (max-width: 1280px) {
						display: none;
					}
				}
				&.mobile {
					display: none;
					@media (max-width: 1280px) {
						display: block;
					}
				}
			}
		}

		.content-list-wrapper {
			.cell-wrapper {
				display: flex;
				align-items: center;
				justify-content: space-between;
				gap: var(--spacing-8, 8px);
				.account-item {
					display: flex;
					align-items: center;
					gap: var(--spacing-4);
					.sns-type-icon {
						width: 20px;
						height: 20px;
					}
				}
			}
			.mobile-top-wrapper {
				width: 100%;
				display: flex;
				padding: var(--spacing-16, 16px);
				flex-direction: column;
				align-items: flex-start;
				gap: var(--spacing-8, 8px);
				align-self: stretch;

				.mobile-row {
					display: flex;
					align-items: center;
					justify-content: space-between;
					gap: var(--spacing-8, 8px);
					align-self: stretch;
					color: var(--color-text-default, #111);
					font: var(--typo-body-md);

					&.button-wrapper {
						gap: var(--spacing-8, 8px);
						button {
							flex: 1;
						}
					}

					.label {
						flex-shrink: 0;
					}
					.value {
						@include short-text;
					}
				}
			}
			.mobile-bottom-wrapper {
				display: flex;
				padding: var(--spacing-12, 12px) var(--spacing-16, 16px);
				flex-direction: column;
				align-items: center;
				gap: var(--spacing-4, 4px);
				align-self: stretch;
				background: var(--color-layer-neutral-02, #fafafa);
				.dropdown-account-item {
					width: 100%;
					padding: 0;
				}
			}
		}
	}
}
.dropdown-account-item {
	width: 304px;
	height: 36px;
	display: flex;
	justify-content: space-between;
	align-items: center;
	padding: 0 12px;
	box-sizing: border-box;
	.account-item {
		display: flex;
		align-items: center;
		gap: var(--spacing-4);
		font: var(--typo-body-md);
		flex: 1;
		min-width: 0;
		.account-id {
			@include short-text;
		}
		.sns-type-icon {
			width: 20px;
			height: 20px;
		}
		.content-view-btn {
			flex-shrink: 0;
		}
	}
}
</style>
