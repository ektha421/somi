<template>
	<div class="link-page"></div>
</template>

<script setup lang="ts">
await navigateTo('/link/settings', { replace: true });

definePageMeta({
	middleware: 'auth',
});
</script>

<style scoped></style>
