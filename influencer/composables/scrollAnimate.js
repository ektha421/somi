import { ref, onMounted, onUnmounted } from 'vue';

// 스크롤 애니메이션 훅
export function useScrollAnimate(options = { threshold: [0.1], root: null }) {
	const target = ref(null); // 애니메이션을 적용할 타겟 요소
	const floatingObserver = ref(null); // IntersectionObserver 인스턴스를 저장할 변수

	// IntersectionObserver 콜백 함수: 요소가 뷰포트에 들어올 때 실행
	const floatingCallback = entries => {
		entries.forEach(entry => {
			if (entry.isIntersecting) {
				setTimeout(
					() => {
						entry.target.classList.add('fade-in');
					},
					entry.target.getAttribute('data-animate-delay') || 0,
				);
				floatingObserver.value.unobserve(entry.target);
			}
		});
	};

	onMounted(() => {
		floatingObserver.value = new IntersectionObserver(floatingCallback, {
			...options,
		});

		const elList = document.querySelectorAll('.appear');
		elList.forEach(el => {
			floatingObserver.value.observe(el);
		});
	});

	onUnmounted(() => {
		if (floatingObserver.value) {
			floatingObserver.value.disconnect();
		}
	});
	return { target };
}

/**
  사용 방법
  사용할 컴포넌트에서 setup 함수를 사용하여 useScrollAnimate 훅을 호출하고 target을 반환받아 사용합니다.
  <template>
    <div ref="page" data-animate-delay="300">
      <div class="appear" data-animate-delay="300">
      </div>
        <div class="appear" data-animate-delay="400">
      </div>
    </div>
  </template>
  <script setup>
    import { useScrollAnimate } from '@/composables/scrollAnimate';
    const { target : page } = useScrollAnimate();
  </script>
 */
