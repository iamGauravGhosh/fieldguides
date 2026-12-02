# Shared Fieldguides theme

Source package used by every language app. Import `createFieldguideTheme` from `@packages/theme` and styles from `@packages/theme/styles.css`. Shared icons are available at `@packages/theme/Icon.vue`.

Pass an app-specific `Layout` and `components` map to the theme factory when needed. Language catalogs, lessons, homepage copy, and illustrations belong in their app. C's existing artwork remains in `apps/c/docs/.vitepress/theme`.

There is no package build step: VitePress consumes the source exports. Changing shared styles affects every site. C's theme tests also read and compile these shared styles and icons.
