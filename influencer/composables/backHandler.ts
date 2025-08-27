/**
 * Back handler for Android.
 * 핸들러 등록 시 가장 최근의 핸들러부터 호출되고
 * true를 반환하면 이후 핸들러는 호출되지 않는다.
 */
const backHandlers = ref<(() => boolean)[]>([]);

export function useBackHandler(handler: () => boolean) {
	onMounted(() => {
		backHandlers.value.push(handler);
	});
	onBeforeUnmount(() => {
		backHandlers.value = backHandlers.value.filter(h => h !== handler);
	});
}

export function handleBackPress() {
	for (let i = backHandlers.value.length - 1; i >= 0; i--) {
		const handled = backHandlers.value[i]();
		if (handled) return true;
	}
	return false;
}
