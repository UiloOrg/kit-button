import { createApp, defineComponent, h } from 'vue';

import BasicDemo from '../../examples/BasicDemo.vue';
import FeaturesDemo from '../../examples/FeaturesDemo.vue';
import ShapesDemo from '../../examples/ShapesDemo.vue';
import SizesDemo from '../../examples/SizesDemo.vue';

import CoverageDemo from './CoverageDemo.vue';

const App = defineComponent({
  setup() {
    const showCoverage = new URLSearchParams(window.location.search).has('coverage');
    return () =>
      h('main', { class: 'e2e-page' }, [
        h('section', { id: 'basic' }, [h(BasicDemo)]),
        h('section', { id: 'sizes' }, [h(SizesDemo)]),
        h('section', { id: 'features' }, [h(FeaturesDemo)]),
        h('section', { id: 'shapes' }, [h(ShapesDemo)]),
        ...(showCoverage ? [h('section', { id: 'coverage' }, [h(CoverageDemo)])] : []),
      ]);
  },
});

createApp(App).mount('#app');
