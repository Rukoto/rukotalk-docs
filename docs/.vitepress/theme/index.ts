import { h } from 'vue'
import DefaultTheme from 'vitepress/theme'
import ImageLightbox from './ImageLightbox.vue'
import DocBreadcrumbs from './DocBreadcrumbs.vue'
import DocFlowFooter from './DocFlowFooter.vue'
import ChangelogTimeline from './ChangelogTimeline.vue'
import FaqAccordion from './FaqAccordion.vue'
import HomeShowcase from './HomeShowcase.vue'
import './custom.css'
import './home.css'

export default {
  extends: DefaultTheme,
  Layout() {
    return h(DefaultTheme.Layout, null, {
      'doc-before': () => h(DocBreadcrumbs),
      'doc-footer-before': () => h(DocFlowFooter),
      'layout-bottom': () => h(ImageLightbox)
    })
  },
  enhanceApp({ app }: { app: { component: (name: string, comp: unknown) => void } }) {
    app.component('ChangelogTimeline', ChangelogTimeline)
    app.component('FaqAccordion', FaqAccordion)
    app.component('HomeShowcase', HomeShowcase)
  }
}
