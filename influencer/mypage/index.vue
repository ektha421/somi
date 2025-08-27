<template>
	<div class="mypage-page"></div>
</template>

<script setup lang="ts">
await navigateTo('/mypage/profile', { replace: true });

definePageMeta({
	middleware: 'auth',
});
</script>

<style scoped></style>
