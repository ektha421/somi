<template>
	<div class="planner-page"></div>
</template>

<script setup lang="ts">
await navigateTo('/planner/sns', { replace: true });

definePageMeta({
	middleware: 'auth',
});
</script>

<style scoped></style>
