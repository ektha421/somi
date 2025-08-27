<template>
	<div class="sns-list-item-comp" :class="{ mobile: isMobile }">
		<!-- NOTE: reconnect: 재연동 필요한 경우 -->
		<div
			v-for="(item, i) in snsData"
			:key="i"
			class="sns-list-item"
			:class="{ reconnect: item?.validYn !== 'Y' && item.snsType !== 'NAVERBLOG' }"
		>
			<div class="img-box">
				<img
					v-if="item?.profileImgUrl"
					:src="item?.profileImgUrl"
					alt="profile image"
					@error="e => (e.target.src = '/images/svg/profile-image.svg')"
				/>
				<svgo-profile-image v-else filled class="profile-icon" />
			</div>
			<div class="info-box">
				<div class="id"><span v-if="item.snsType !== 'YTB'">@</span>{{ item.snsAcntId }}</div>
				<div class="date">{{ formatDate(item.regDate) }} 연결</div>
			</div>

			<BaseButton
				v-if="item?.validYn !== 'Y' && item.snsType !== 'NAVERBLOG'"
				type="outlined"
				size="xs"
				label="재연동"
				@click="emit('reconnect', item.snsType)"
			/>
			<BaseButton v-else type="close" size="lg" @click="emit('disconnect', item)" />
		</div>
		<div v-if="!isMobile" class="add-connect-box" @click="connectSns">
			<div class="img-box">
				<svgo-plus-outlined filled class="icon" />
			</div>
			<div class="text">추가 연결</div>
		</div>
	</div>
</template>

<script setup lang="ts">
import BaseButton from '~/components/common/BaseButton.vue';

import { useGlobalStore } from '~/stores/globalStore';
const { isMobile } = storeToRefs(useGlobalStore());

defineProps<{
	snsData: MySnsListData[];
}>();

const emit = defineEmits(['disconnect', 'reconnect']);

/** 날짜 형식 변환(YYYY년 MM월 DD일) */
const formatDate = (date: string) => {
	const dateObj = new Date(date);
	const year = dateObj.getFullYear();
	const month = dateObj.getMonth() + 1;
	const day = dateObj.getDate();
	return `${year}년 ${month}월 ${day}일`;
};

const connectSns = () => {
	sessionStorage.setItem('preConnectPage', window.location.pathname);
	navigateTo('/sns/connect-sns');
};

definePageMeta({
	middleware: 'auth',
});
</script>

<style scoped lang="scss">
.sns-list-item-comp {
	display: flex;
	gap: var(--spacing-8, 8px);
	flex-wrap: wrap;
	.sns-list-item {
		display: flex;
		min-width: 300px;
		padding: var(--spacing-16, 16px);
		align-items: center;
		border-radius: var(--borderRadius-md, 12px);
		border: 1px solid var(--color-border-default, #d6d6d6);
		background: var(--color-layer-neutral-01, #fff);
		.img-box {
			width: 30px;
			height: 30px;
			border-radius: 50%;
			margin-right: 8px;
			.profile-icon {
				width: 100%;
				height: 100%;
				border-radius: 50%;
			}
			img {
				width: 100%;
				height: 100%;
				border-radius: 50%;
				object-fit: cover;
			}
		}
		.info-box {
			display: flex;
			flex-direction: column;
			align-items: flex-start;
			gap: var(--spacing-4, 4px);
			flex: 1 0 0;
			.id {
				color: var(--text-color-default);
				font: var(--typo-body-lg-bold);
			}
			.date {
				color: var(--color-text-subtler, #6d6d6d);
				font: var(--typo-caption-md-default);
			}
		}
		&.reconnect {
			border-radius: var(--borderRadius-md, 12px);
			border: 1px solid var(--color-border-default, #d6d6d6);
			background: var(--color-layer-neutral-02, #fafafa);
			.id {
				color: var(--color-text-disabled, #b8b8b8);
			}
		}
	}
	.add-connect-box {
		display: flex;
		width: 72px;
		height: 72px;
		padding: var(--spacing-8, 8px);
		flex-direction: column;
		justify-content: center;
		align-items: center;
		gap: var(--spacing-2, 2px);
		border-radius: var(--borderRadius-md, 12px);
		border: 1px solid var(--color-border-default, #d6d6d6);
		background: var(--color-layer-neutral-02, #fafafa);
		cursor: pointer;
		&:hover {
			border-radius: var(--borderRadius-md, 12px);
			border: 1px solid var(--color-border-default, #d6d6d6);
			background: var(--color-interaction-hover, rgba(0, 0, 0, 0.06));
		}
		&:active {
			border-radius: var(--borderRadius-md, 12px);
			border: 1px solid var(--color-border-default, #d6d6d6);
			background: var(--color-interaction-press, rgba(0, 0, 0, 0.1));
		}
		.img-box {
			.icon {
				width: 20px;
				height: 20px;
			}
		}
		.text {
			font: var(--typo-caption-md-default);
			color: var(--color-text-subtle, #454545);
		}
	}
	&.mobile {
		flex-direction: column;
		width: 100%;
		.sns-list-item {
			min-width: 100%;
			box-sizing: border-box;
			.info-box {
				.id {
					max-width: 87%;
					overflow: hidden;
					text-overflow: ellipsis;
					display: -webkit-box;
					-webkit-line-clamp: 2;
					-webkit-box-orient: vertical;
				}
			}
		}
	}
}
</style>
