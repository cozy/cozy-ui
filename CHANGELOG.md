## [148.1.1](https://github.com/cozy/cozy-ui/compare/v148.1.0...v148.1.1) (2026-12-22)


### Bug Fixes

* **LoadMore:** Remove the intersection-observer polyfill ([605eeca](https://github.com/cozy/cozy-ui/commit/605eeca559b5d2c8c1d40cfb30df2d0203d5d621))

# [148.1.0](https://github.com/cozy/cozy-ui/compare/v148.0.2...v148.1.0) (2026-12-21)


### Bug Fixes

* **MemberList:** Center the texts of the empty state ([f4cad03](https://github.com/cozy/cozy-ui/commit/f4cad03c8e7e0b54f7e441c9371612b7b3fe02e2))


### Features

* **MemberAutocomplete:** Put the send button under the field on mobile ([85c616d](https://github.com/cozy/cozy-ui/commit/85c616dd84b0756301335db12dc108dcb2e36b35))
* **MemberList:** Make the empty state taller on mobile ([9d36c12](https://github.com/cozy/cozy-ui/commit/9d36c122d95730e85c7ad1164d1d15159fb1be37))

## [148.0.2](https://github.com/cozy/cozy-ui/compare/v148.0.1...v148.0.2) (2026-12-15)


### Bug Fixes

* Take mui-bottom-sheet as an archive, not as a Git repository ([18630ee](https://github.com/cozy/cozy-ui/commit/18630ee8bcbbaf87c99631fb5a008b99f4beb85f))

## [148.0.1](https://github.com/cozy/cozy-ui/compare/v148.0.0...v148.0.1) (2026-12-14)


### Bug Fixes

* **MemberAutocomplete:** Keep the send button in place with a long chip ([ce7208b](https://github.com/cozy/cozy-ui/commit/ce7208b867a0446a8209469c9c73c0abdc32d2ab))

# [148.0.0](https://github.com/cozy/cozy-ui/compare/v147.0.0...v148.0.0) (2026-12-02)


### Features

* Adapt components to the contrast theme ([49c4153](https://github.com/cozy/cozy-ui/commit/49c4153af67c12bf23c0b873c25a763e1f1a9126))
* Add a high-contrast theme ([eba06d0](https://github.com/cozy/cozy-ui/commit/eba06d03fadd15304f4bcca1321c33c417ed8939)), closes [hi#contrast](https://github.com/hi/issues/contrast)


### BREAKING CHANGES

* `useCozyTheme().type` can now be `contrast`, and
`isLight` is true for it. Where only light or dark matters, read
`isLight` or map `contrast` to `light`.

Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>

# [147.0.0](https://github.com/cozy/cozy-ui/compare/v146.7.3...v147.0.0) (2026-11-26)


### Features

* Remove drag and drop of virtualized lists ([18ac25d](https://github.com/cozy/cozy-ui/commit/18ac25d68aec004cbd66315e28dc042c46b74374))


### BREAKING CHANGES

* `Table/Virtualized/Dnd`, `GridList/Virtualized/Dnd`
and `utils/Dnd` are removed, and `react-dnd` and
`react-dnd-html5-backend` are no longer peer dependencies. Apps using
them must copy these components into their own code and keep
`react-dnd` and `react-dnd-html5-backend` as direct dependencies.

## [146.7.3](https://github.com/cozy/cozy-ui/compare/v146.7.2...v146.7.3) (2026-11-24)


### Bug Fixes

* Ship the screenshot scripts in the npm package ([3876365](https://github.com/cozy/cozy-ui/commit/3876365e06dc6eb3d5f0a5fc08dea74f84e6ce46))

## [146.7.2](https://github.com/cozy/cozy-ui/compare/v146.7.1...v146.7.2) (2026-11-24)


### Bug Fixes

* Write the repository URL the way npm publishes it ([ca629a5](https://github.com/cozy/cozy-ui/commit/ca629a5ca5e847f49737ea5071add67c8b980b0c))

## [146.7.1](https://github.com/cozy/cozy-ui/compare/v146.7.0...v146.7.1) (2026-11-24)


### Bug Fixes

* **MuiCozyTheme:** Show the chosen segmented tab in the primary colour ([a108a1e](https://github.com/cozy/cozy-ui/commit/a108a1e))

# [146.7.0](https://github.com/cozy/cozy-ui/compare/v146.6.0...v146.7.0) (2026-11-17)


### Bug Fixes

* **MuiCozyTheme:** Center the resting label of small outlined fields ([7011aa8](https://github.com/cozy/cozy-ui/commit/7011aa8))


### Features

* **MuiCozyTheme:** Use 12px text in tooltips on desktop ([ed80df2](https://github.com/cozy/cozy-ui/commit/ed80df2))
* **MuiCozyTheme:** Use 14px text in fields on desktop ([10a2731](https://github.com/cozy/cozy-ui/commit/10a2731))
* **MuiCozyTheme:** Use 14px text in menus on desktop ([0808187](https://github.com/cozy/cozy-ui/commit/0808187))

# [146.6.0](https://github.com/cozy/cozy-ui/compare/v146.5.4...v146.6.0) (2026-11-12)


### Features

* **Table:** Select VirtualizedTable rows with the keyboard ([ca2c390](https://github.com/cozy/cozy-ui/commit/ca2c390))

## [146.5.4](https://github.com/cozy/cozy-ui/compare/v146.5.3...v146.5.4) (2026-11-10)


### Bug Fixes

* **ActionsMenuButton:** Give the menu button its aria-label ([e491b82](https://github.com/cozy/cozy-ui/commit/e491b82))

## [146.5.3](https://github.com/cozy/cozy-ui/compare/v146.5.2...v146.5.3) (2026-11-09)


### Bug Fixes

* **ActionsMenu:** Load pdf-lib on demand ([8a614a8](https://github.com/cozy/cozy-ui/commit/8a614a8))

## [146.5.2](https://github.com/cozy/cozy-ui/compare/v146.5.1...v146.5.2) (2026-11-05)


### Bug Fixes

* **MemberRow:** Declare the propTypes of MemberGroupAvatar ([cb72f84](https://github.com/cozy/cozy-ui/commit/cb72f84))

## [146.5.1](https://github.com/cozy/cozy-ui/compare/v146.5.0...v146.5.1) (2026-11-05)


### Bug Fixes

* **MemberAutocomplete:** Give the chip avatars the chip styles ([1cb1300](https://github.com/cozy/cozy-ui/commit/1cb1300))
* **MemberList:** Use the mockup illustration in the empty state ([ecccbbd](https://github.com/cozy/cozy-ui/commit/ecccbbd))

# [146.5.0](https://github.com/cozy/cozy-ui/compare/v146.4.0...v146.5.0) (2026-11-04)


### Features

* **ColorList:** Name the colors ([886abac](https://github.com/cozy/cozy-ui/commit/886abac))

# [146.4.0](https://github.com/cozy/cozy-ui/compare/v146.3.1...v146.4.0) (2026-11-04)


### Features

* **EditBadge:** Add componentsProps to customize the badge button ([8248bc7](https://github.com/cozy/cozy-ui/commit/8248bc7))

## [146.3.1](https://github.com/cozy/cozy-ui/compare/v146.3.0...v146.3.1) (2026-11-03)


### Bug Fixes

* **MemberAutocomplete:** Enable Send only for a text giving members ([6ffaeb0](https://github.com/cozy/cozy-ui/commit/6ffaeb0))
* **MuiCozyTheme:** Stop the CircularProgress animation in screenshots ([d5025ad](https://github.com/cozy/cozy-ui/commit/d5025ad))

# [146.3.0](https://github.com/cozy/cozy-ui/compare/v146.2.2...v146.3.0) (2026-11-03)


### Bug Fixes

* **DropdownText:** Restore the colors once enabled again ([8d28332](https://github.com/cozy/cozy-ui/commit/8d28332))


### Features

* **MemberAutocomplete:** Add the field to pick the members to invite ([ee0250b](https://github.com/cozy/cozy-ui/commit/ee0250b))
* **MemberRoleMenu:** Add the size, disabled, onOpen and onClose props ([5306f72](https://github.com/cozy/cozy-ui/commit/5306f72))

## [146.2.2](https://github.com/cozy/cozy-ui/compare/v146.2.1...v146.2.2) (2026-11-02)


### Bug Fixes

* **MuiCozyTheme:** Readable label on a primary Fab in dark mode ([804e3d6](https://github.com/cozy/cozy-ui/commit/804e3d6))

## [146.2.1](https://github.com/cozy/cozy-ui/compare/v146.2.0...v146.2.1) (2026-11-02)


### Bug Fixes

* **MemberRoleMenuHeader:** Register its locales ([396d6b4](https://github.com/cozy/cozy-ui/commit/396d6b4))
* **MemberRoleMenu:** Show the mobile header only with a member ([59b5d17](https://github.com/cozy/cozy-ui/commit/59b5d17))

# [146.2.0](https://github.com/cozy/cozy-ui/compare/v146.1.0...v146.2.0) (2026-11-02)


### Features

* **Theme:** Make the Secondary ramp the grey of the design ([6f141b0](https://github.com/cozy/cozy-ui/commit/6f141b0))
* **Theme:** Read the light secondary from Secondary 100 ([ca62795](https://github.com/cozy/cozy-ui/commit/ca62795)), closes [linagora/twake-ui#204](https://github.com/linagora/twake-ui/issues/204)
* **Theme:** Tint selected items with 8% of their colour ([fc621e1](https://github.com/cozy/cozy-ui/commit/fc621e1)), closes [linagora/twake-ui#204](https://github.com/linagora/twake-ui/issues/204)

# [146.1.0](https://github.com/cozy/cozy-ui/compare/v146.0.0...v146.1.0) (2026-10-29)


### Features

* **MemberList:** Add the members list, row, role menu and avatars ([f96cadf](https://github.com/cozy/cozy-ui/commit/f96cadf))

# [146.0.0](https://github.com/cozy/cozy-ui/compare/v145.0.0...v146.0.0) (2026-10-26)


### Features

* **Markdown:** Add getPlainTextFromMarkdown helper ([012ddff](https://github.com/cozy/cozy-ui/commit/012ddff))
* **MuiCozyTheme:** Lighten the Backdrop to 12% black in light theme ([f5945a5](https://github.com/cozy/cozy-ui/commit/f5945a5))
* Remove Tile component ([4641542](https://github.com/cozy/cozy-ui/commit/4641542))


### BREAKING CHANGES

* Tile has been moved to cozy-ui-plus. Replace
`import Tile from 'cozy-ui/transpiled/react/Tile'` with
`import Tile from 'cozy-ui-plus/dist/Tile'`.

# [145.0.0](https://github.com/cozy/cozy-ui/compare/v144.0.0...v145.0.0) (2026-10-22)


* feat(providers)!: Remove EncryptedProvider ([77d3133](https://github.com/cozy/cozy-ui/commit/77d3133))
* feat(ActionsMenu)!: Remove encryptedUrl from download action ([f101a2e](https://github.com/cozy/cozy-ui/commit/f101a2e))


### BREAKING CHANGES

* `cozy-ui/transpiled/react/providers/Encrypted` is
removed. Upgrade cozy-viewer and cozy-ui-plus to versions that no
longer import it.

Assisted-by: LLM
* `download()` no longer accepts `encryptedUrl`. Stop
passing it.

Assisted-by: LLM

# [144.0.0](https://github.com/cozy/cozy-ui/compare/v143.0.0...v144.0.0) (2026-10-19)


### Features

* **CozyDialogs:** Remove AllowLocationDialog ([238bfd6](https://github.com/cozy/cozy-ui/commit/238bfd6))


### BREAKING CHANGES

* **CozyDialogs:** AllowLocationDialog is no longer exported from
CozyDialogs. Apps that still need it must copy it.

# [143.0.0](https://github.com/cozy/cozy-ui/compare/v142.3.1...v143.0.0) (2026-10-15)


### Code Refactoring

* **Table:** Remove secondarySort from VirtualizedTable ([772c5f7](https://github.com/cozy/cozy-ui/commit/772c5f7))


### Features

* **Table:** Add sortingMode to VirtualizedTable ([2413bd5](https://github.com/cozy/cozy-ui/commit/2413bd5))


### BREAKING CHANGES

* **Table:** VirtualizedTable no longer takes secondarySort. Sort
the rows, secondary order included, before passing them (stableSort
and getComparator are in cozy-ui/transpiled/react/Table/Virtualized/helpers),
and set sortingMode="server" so that the table keeps their order.

Assisted-by: LLM

## [142.3.1](https://github.com/cozy/cozy-ui/compare/v142.3.0...v142.3.1) (2026-10-13)


### Bug Fixes

* **Badge:** Draw counts as a pill ([5e0875c](https://github.com/cozy/cozy-ui/commit/5e0875c))

# [142.3.0](https://github.com/cozy/cozy-ui/compare/v142.2.3...v142.3.0) (2026-10-06)


### Features

* Add Spanish, German and Italian locales ([0397ea2](https://github.com/cozy/cozy-ui/commit/0397ea2))

## [142.2.3](https://github.com/cozy/cozy-ui/compare/v142.2.2...v142.2.3) (2026-10-06)


### Bug Fixes

* **ci:** Stop passing Argos token as a CLI flag ([efc5b4d](https://github.com/cozy/cozy-ui/commit/efc5b4d))

## [142.2.2](https://github.com/cozy/cozy-ui/compare/v142.2.1...v142.2.2) (2026-10-05)


### Bug Fixes

* **BottomSheet:** Upgrade mui-bottom-sheet to 1.0.12 ([b2523f3](https://github.com/cozy/cozy-ui/commit/b2523f3))

## [142.2.1](https://github.com/cozy/cozy-ui/compare/v142.2.0...v142.2.1) (2026-10-05)


### Bug Fixes

* **BottomSheet:** Upgrade mui-bottom-sheet to 1.0.11 ([a198aea](https://github.com/cozy/cozy-ui/commit/a198aea))

# [142.2.0](https://github.com/cozy/cozy-ui/compare/v142.1.1...v142.2.0) (2026-10-05)


### Bug Fixes

* **docs:** Transpile rooks in styleguidist build ([2bf37f7](https://github.com/cozy/cozy-ui/commit/2bf37f7))


### Features

* Update rooks to 8.4.0 ([ece5e36](https://github.com/cozy/cozy-ui/commit/ece5e36))

## [142.1.1](https://github.com/cozy/cozy-ui/compare/v142.1.0...v142.1.1) (2026-10-05)


### Bug Fixes

* Freeze spinner animation in screenshots to avoid flaky Argos diffs ([ca9e469](https://github.com/cozy/cozy-ui/commit/ca9e469))

# [142.1.0](https://github.com/cozy/cozy-ui/compare/v142.0.1...v142.1.0) (2026-09-24)


### Bug Fixes

* **Table:** Keep slow clicks on VirtualizedTable cells without a long press handler ([a283f77](https://github.com/cozy/cozy-ui/commit/a283f77))
* **Table:** Show a pointer only on clickable VirtualizedTable cells ([9953f49](https://github.com/cozy/cozy-ui/commit/9953f49))
* **Table:** Sort VirtualizedTable rows only when rows or order change ([b1be981](https://github.com/cozy/cozy-ui/commit/b1be981))
* **Table:** Translate the VirtualizedTable sort direction announcement ([2d67cd8](https://github.com/cozy/cozy-ui/commit/2d67cd8))


### Features

* **Table:** Export VirtuosoMockContext to test VirtualizedTable ([ba3e8bd](https://github.com/cozy/cozy-ui/commit/ba3e8bd))

## [142.0.1](https://github.com/cozy/cozy-ui/compare/v142.0.0...v142.0.1) (2026-09-17)


### Bug Fixes

* Dialog doc ([1d28879](https://github.com/cozy/cozy-ui/commit/1d28879))

# [142.0.0](https://github.com/cozy/cozy-ui/compare/v141.0.0...v142.0.0) (2026-09-03)


### Features

* Build docs with transpiled [@react-spring](https://github.com/react-spring) ([07af455](https://github.com/cozy/cozy-ui/commit/07af455))
* Remove ViewStack and InfosCarrousel ([db3eeef](https://github.com/cozy/cozy-ui/commit/db3eeef))
* Update mui-bottom-sheet ([384f167](https://github.com/cozy/cozy-ui/commit/384f167))
* Update react-markdown ([7eb612c](https://github.com/cozy/cozy-ui/commit/7eb612c))


### BREAKING CHANGES

* ViewStack and InfosCarrousel have been removed without replacement.

# [141.0.0](https://github.com/cozy/cozy-ui/compare/v140.6.0...v141.0.0) (2026-07-30)


* fix(breakpoints)!: target the requesting iframe ([b222ae2](https://github.com/cozy/cozy-ui/commit/b222ae2)), closes [#2949](https://github.com/cozy/cozy-ui/issues/2949)


### BREAKING CHANGES

* replace the old hook usage with:

const { iframeWindow } = useIframeConnection({ parentBasedIframe })
useIframeToSendWidth({ iframeWindow })

# [140.6.0](https://github.com/cozy/cozy-ui/compare/v140.5.2...v140.6.0) (2026-07-29)


### Features

* Add gap utility classes ([d4ff984](https://github.com/cozy/cozy-ui/commit/d4ff984))

## [140.5.2](https://github.com/cozy/cozy-ui/compare/v140.5.1...v140.5.2) (2026-07-21)


### Bug Fixes

* Force white for avatar color ([d840ebe](https://github.com/cozy/cozy-ui/commit/d840ebe))

## [140.5.1](https://github.com/cozy/cozy-ui/compare/v140.5.0...v140.5.1) (2026-07-20)


### Bug Fixes

* **ColorList:** Now propagate onClick ev ([3227ee6](https://github.com/cozy/cozy-ui/commit/3227ee6))

# [140.5.0](https://github.com/cozy/cozy-ui/compare/v140.4.0...v140.5.0) (2026-07-16)


### Features

* **ColorList:** Add customColorProps prop ([4c5a23d](https://github.com/cozy/cozy-ui/commit/4c5a23d))
* **ColorPickerCustom:** Change API and behavior ([99cf242](https://github.com/cozy/cozy-ui/commit/99cf242))

# [140.4.0](https://github.com/cozy/cozy-ui/compare/v140.3.0...v140.4.0) (2026-07-16)


### Features

* **Avatar:** Add colorToGradient func ([1b1c442](https://github.com/cozy/cozy-ui/commit/1b1c442))

# [140.3.0](https://github.com/cozy/cozy-ui/compare/v140.2.0...v140.3.0) (2026-07-16)


### Features

* Add ColorList component ([ade8132](https://github.com/cozy/cozy-ui/commit/ade8132))
* Reexport ImageList, ImageListItem and ImageListItemBar ([7480e4b](https://github.com/cozy/cozy-ui/commit/7480e4b))

# [140.2.0](https://github.com/cozy/cozy-ui/compare/v140.1.2...v140.2.0) (2026-07-09)


### Bug Fixes

* Markdown lint ([184fd6b](https://github.com/cozy/cozy-ui/commit/184fd6b))


### Features

* Add ColorPickerCustom component ([25bb4c3](https://github.com/cozy/cozy-ui/commit/25bb4c3))
* Add react-colorful ([a8e0390](https://github.com/cozy/cozy-ui/commit/a8e0390))

## [140.1.2](https://github.com/cozy/cozy-ui/compare/v140.1.1...v140.1.2) (2026-07-02)


### Bug Fixes

* **Autocomplete:** Small size is now the same as TextField component ([f4b75a5](https://github.com/cozy/cozy-ui/commit/f4b75a5))

## [140.1.1](https://github.com/cozy/cozy-ui/compare/v140.1.0...v140.1.1) (2026-06-25)


### Bug Fixes

* Add missing svg ([aeb17a8](https://github.com/cozy/cozy-ui/commit/aeb17a8))

# [140.1.0](https://github.com/cozy/cozy-ui/compare/v140.0.0...v140.1.0) (2026-06-23)


### Features

* Re-export of [@material-ui](https://github.com/material-ui) Autocomplete ([73c077a](https://github.com/cozy/cozy-ui/commit/73c077a))

# [140.0.0](https://github.com/cozy/cozy-ui/compare/v139.2.0...v140.0.0) (2026-06-23)


### Features

* **Icon:** Remove `iconPropType` export ([aad4a08](https://github.com/cozy/cozy-ui/commit/aad4a08))
* Replace Icons by twake-icons ([f8480ad](https://github.com/cozy/cozy-ui/commit/f8480ad)), closes [linagora/cozy-libs#3039](https://github.com/linagora/cozy-libs/issues/3039)


### BREAKING CHANGES

* You must import Icon, Sprite and Icons from `@linagora/twake-icons`. You can use this codemodes :
```
yarn add @linagora/twake-icons
yarn global add @cozy/codemods
yarn global add jscodeshift@0.13.1
jscodeshift babel --parser tsx --ignore-pattern=src/targets/ --extensions js,jsx,ts,tsx -t $(yarn global dir)/node_modules/@cozy/codemods/src/transforms/transform-ui-bc-140.js src
yarn lint --fix
```
* **Icon:** You must replace `import { iconPropType } from 'cozy-ui/transpiled/react/Icon'` by `PropTypes.oneOfType([PropTypes.string, PropTypes.object, PropTypes.func])`

# [139.2.0](https://github.com/cozy/cozy-ui/compare/v139.1.0...v139.2.0) (2026-06-09)


### Bug Fixes

* Remove override for table that fixed table layout ([a898f1d](https://github.com/cozy/cozy-ui/commit/a898f1d))


### Features

* Remove useless overrides for checkboxes in tables ([5fd8270](https://github.com/cozy/cozy-ui/commit/5fd8270))

# [139.1.0](https://github.com/cozy/cozy-ui/compare/v139.0.2...v139.1.0) (2026-06-03)


### Bug Fixes

* **Table:** No need colSpan + 1 anymore, checkbox has been removed ([4329e35](https://github.com/cozy/cozy-ui/commit/4329e35))


### Features

* **Table:** Add `noWrap` column prop to enable ellipsis on cells content ([5ebd5c0](https://github.com/cozy/cozy-ui/commit/5ebd5c0))
* **Table:** Apply tableLayout fixed for ellipsis support ([00663fa](https://github.com/cozy/cozy-ui/commit/00663fa))

## [139.0.2](https://github.com/cozy/cozy-ui/compare/v139.0.1...v139.0.2) (2026-06-02)


### Bug Fixes

* **useSubmitWithLoader:** Avoid double submit ([c65b431](https://github.com/cozy/cozy-ui/commit/c65b431))

## [139.0.1](https://github.com/cozy/cozy-ui/compare/v139.0.0...v139.0.1) (2026-06-01)


### Bug Fixes

* **Table:** Disable double click when `disableClick` is true in column config ([6da0985](https://github.com/cozy/cozy-ui/commit/6da0985))

# [139.0.0](https://github.com/cozy/cozy-ui/compare/v138.13.1...v139.0.0) (2026-06-01)


### Features

* **Table:** Add `onDoubleClick` prop ([5fb38ec](https://github.com/cozy/cozy-ui/commit/5fb38ec))
* **Table:** Remove checkboxes ([2f9761c](https://github.com/cozy/cozy-ui/commit/2f9761c))


### BREAKING CHANGES

* **Table:** Props `onSelect`, `onSelectAll` and `withCheckbox` have been removed from Virtualized Tables (`import Table from 'cozy-ui/transpiled/react/Table/Virtualized'`. You must put the `onSelectAll` in something else outside of the Table, and `onSelect` func in `componentsProps.rowContent.onClick` prop.

## [138.13.1](https://github.com/cozy/cozy-ui/compare/v138.13.0...v138.13.1) (2026-05-28)


### Bug Fixes

* Allow absence of success or error callback for useSubmitWithLoader ([f8f902c](https://github.com/cozy/cozy-ui/commit/f8f902c))

# [138.13.0](https://github.com/cozy/cozy-ui/compare/v138.12.0...v138.13.0) (2026-05-28)


### Features

* Add hook to submit with a loader ([ff36c73](https://github.com/cozy/cozy-ui/commit/ff36c73))

# [138.12.0](https://github.com/cozy/cozy-ui/compare/v138.11.0...v138.12.0) (2026-05-13)


### Features

* Allow to customize background color of ProgressionBanner component ([91b5cee](https://github.com/cozy/cozy-ui/commit/91b5cee))

# [138.11.0](https://github.com/cozy/cozy-ui/compare/v138.10.0...v138.11.0) (2026-05-07)


### Features

* **makeAction:** Add props `Component` and `componentProps` ([cebb6de](https://github.com/cozy/cozy-ui/commit/cebb6de))

# [138.10.0](https://github.com/cozy/cozy-ui/compare/v138.9.0...v138.10.0) (2026-05-06)


### Features

* Change NavDesktopDropdown label to caption variant ([3567ebf](https://github.com/cozy/cozy-ui/commit/3567ebf))

# [138.9.0](https://github.com/cozy/cozy-ui/compare/v138.8.0...v138.9.0) (2026-05-04)


### Bug Fixes

* Remove NavNext componenent remainings ([61eadba](https://github.com/cozy/cozy-ui/commit/61eadba))


### Features

* Change overline style ([3e3f863](https://github.com/cozy/cozy-ui/commit/3e3f863))
* **Nav:** Reduce nav item horizontal spacing ([78f4172](https://github.com/cozy/cozy-ui/commit/78f4172))
* **Nav:** Set all four rounded corner on selected and over elements ([4e39ddf](https://github.com/cozy/cozy-ui/commit/4e39ddf))
* **Nav:** Use actionColorSelected on selected element ([02025a2](https://github.com/cozy/cozy-ui/commit/02025a2))

# [138.8.0](https://github.com/cozy/cozy-ui/compare/v138.7.0...v138.8.0) (2026-04-28)


### Bug Fixes

* Include NavNext in cozy-ui skill ([aba0a7f](https://github.com/cozy/cozy-ui/commit/aba0a7f))


### Features

* Add cozy-ui skill for coding agents ([804da2e](https://github.com/cozy/cozy-ui/commit/804da2e))

# [138.7.0](https://github.com/cozy/cozy-ui/compare/v138.6.2...v138.7.0) (2026-04-27)


### Features

* Change overline style ([938e1e2](https://github.com/cozy/cozy-ui/commit/938e1e2))

## [138.6.2](https://github.com/cozy/cozy-ui/compare/v138.6.1...v138.6.2) (2026-04-21)


### Bug Fixes

* indicate navnext is not finished ([8ab6bff](https://github.com/cozy/cozy-ui/commit/8ab6bff))


### Reverts

* Restore old sidebar and park redesign in NavNext ([9bbf946](https://github.com/cozy/cozy-ui/commit/9bbf946))

## [138.6.1](https://github.com/cozy/cozy-ui/compare/v138.6.0...v138.6.1) (2026-04-20)


### Bug Fixes

* Remove missing import of Banner ([c6c88d2](https://github.com/cozy/cozy-ui/commit/c6c88d2))

# [138.6.0](https://github.com/cozy/cozy-ui/compare/v138.5.0...v138.6.0) (2026-04-14)


### Features

* **Chip:** Adjust ghost style ([02758c2](https://github.com/cozy/cozy-ui/commit/02758c2))

# [138.5.0](https://github.com/cozy/cozy-ui/compare/v138.4.0...v138.5.0) (2026-04-10)


### Features

* Change the CloudSync icon ([a4ad3a0](https://github.com/cozy/cozy-ui/commit/a4ad3a0))

# [138.4.0](https://github.com/cozy/cozy-ui/compare/v138.3.0...v138.4.0) (2026-04-09)


### Features

* Add new menu icon ([49a2ef6](https://github.com/cozy/cozy-ui/commit/49a2ef6))

# [138.3.0](https://github.com/cozy/cozy-ui/compare/v138.2.0...v138.3.0) (2026-04-08)


### Features

* Update design of the sidebar ([b7eee65](https://github.com/cozy/cozy-ui/commit/b7eee65))
* Update NavDesktopDropdown style ([b4c5f53](https://github.com/cozy/cozy-ui/commit/b4c5f53))

# [138.2.0](https://github.com/cozy/cozy-ui/compare/v138.1.2...v138.2.0) (2026-04-01)


### Features

* Add new ShareExternal icon component ([f9c8604](https://github.com/cozy/cozy-ui/commit/f9c8604))

## [138.1.2](https://github.com/cozy/cozy-ui/compare/v138.1.1...v138.1.2) (2026-03-25)


### Bug Fixes

* Now use correct css to deal with dark theme ([df4bb61](https://github.com/cozy/cozy-ui/commit/df4bb61))

## [138.1.1](https://github.com/cozy/cozy-ui/compare/v138.1.0...v138.1.1) (2026-03-24)


### Bug Fixes

* **AppTitle:** Use direct Svg instead of Icon to avoid DOM error ([02c0e14](https://github.com/cozy/cozy-ui/commit/02c0e14))

# [138.1.0](https://github.com/cozy/cozy-ui/compare/v138.0.0...v138.1.0) (2026-03-24)


### Features

* Replace deprecated button in documentation ([a474191](https://github.com/cozy/cozy-ui/commit/a474191))

# [138.0.0](https://github.com/cozy/cozy-ui/compare/v137.0.1...v138.0.0) (2026-03-24)


### Features

* Add AddPropsToComp react helper ([c570ca6](https://github.com/cozy/cozy-ui/commit/c570ca6))
* **Avatar:** Add `textColor` prop to customize text color ([d2f0fc6](https://github.com/cozy/cozy-ui/commit/d2f0fc6))
* **Avatar:** Prop `color` accept custom colors ([6ebe625](https://github.com/cozy/cozy-ui/commit/6ebe625))
* Remove Banner component ([ec80e70](https://github.com/cozy/cozy-ui/commit/ec80e70))
* Remove BarButton ([597b6f0](https://github.com/cozy/cozy-ui/commit/597b6f0))
* Remove Card component and u-card classes ([a3a1f99](https://github.com/cozy/cozy-ui/commit/a3a1f99))
* Remove chart.js and react-chartjs-2 packages ([31eaa12](https://github.com/cozy/cozy-ui/commit/31eaa12))
* Remove CircleButton component ([47ffede](https://github.com/cozy/cozy-ui/commit/47ffede))
* Remove CircularChart component ([4dd6c3c](https://github.com/cozy/cozy-ui/commit/4dd6c3c))
* Remove Counter component ([5b8373e](https://github.com/cozy/cozy-ui/commit/5b8373e))
* Remove Figure and FigureBlock components ([58b4822](https://github.com/cozy/cozy-ui/commit/58b4822))
* Remove GhostFileBadge component ([9b2d0b3](https://github.com/cozy/cozy-ui/commit/9b2d0b3))
* Remove Hero component ([2ea6b82](https://github.com/cozy/cozy-ui/commit/2ea6b82))
* Remove IconStack component ([05deb5b](https://github.com/cozy/cozy-ui/commit/05deb5b))
* Remove InfosBadge ([b619845](https://github.com/cozy/cozy-ui/commit/b619845))
* Remove IntentWrapper component ([3e920cc](https://github.com/cozy/cozy-ui/commit/3e920cc))
* Remove Label component ([d90f6ac](https://github.com/cozy/cozy-ui/commit/d90f6ac))
* Remove legacy Avatar and Circle comp, remove `--circleSize` css var ([40dca3f](https://github.com/cozy/cozy-ui/commit/40dca3f))
* Remove light inverted and dark inverted theme ([79f403d](https://github.com/cozy/cozy-ui/commit/79f403d))
* Remove PageLayout, PageContent, PageFooter, MobilePageLayout ([931b551](https://github.com/cozy/cozy-ui/commit/931b551))
* Remove Panel component ([b23f8e5](https://github.com/cozy/cozy-ui/commit/b23f8e5))
* Remove PasswordExample component ([0883b92](https://github.com/cozy/cozy-ui/commit/0883b92))
* Remove PieChart component ([f2cc825](https://github.com/cozy/cozy-ui/commit/f2cc825))
* Remove Popup and PopupOpener components ([2456a9b](https://github.com/cozy/cozy-ui/commit/2456a9b))
* Remove Progress component ([9990bda](https://github.com/cozy/cozy-ui/commit/9990bda))
* Remove SelectionBar component ([69dcd5b](https://github.com/cozy/cozy-ui/commit/69dcd5b))
* Remove Textarea component ([7fed852](https://github.com/cozy/cozy-ui/commit/7fed852))
* Remove Thumbnail component ([c1a8304](https://github.com/cozy/cozy-ui/commit/c1a8304))
* Remove Toggle component ([52c3487](https://github.com/cozy/cozy-ui/commit/52c3487))
* Remove Wizard component ([747d2ce](https://github.com/cozy/cozy-ui/commit/747d2ce))
* Rename theme files to remove `normal` keyword ([224ac68](https://github.com/cozy/cozy-ui/commit/224ac68))
* Replace deprecated components ([76bb14e](https://github.com/cozy/cozy-ui/commit/76bb14e))
* Stop exporting deprecated component ([d5b1cd4](https://github.com/cozy/cozy-ui/commit/d5b1cd4))


### BREAKING CHANGES

* You no longer can select inverted variant for CozyTheme
* If you imported deprecated components directly, you need to use deep import now. `import { Button } from cozy-ui` goes `import Button from 'cozy-ui/transpiled/react/deprecated/Button/'`
* IntentWrapper has been removed with no replacement
* SelectionBar has been removed. Use ActionsBar instead
* Thumbnail has been removed. Use TextField multiline instead
* Thumbnail has been removed with no replacement. Use Div instead (see commit and doc)
* Toggle has been removed, use Switch instead
* Wizard has been removed with no replacement
* Progress has been removed. Import CircularProgress or LinearProgress comp as usual instead `import LinearProgress from 'cozy-ui/transpiled/react/LinearProgress'`
* Popup and PopupOpener have been removed with no replacement
* PieChart has been removed with no replacement
* PasswordExample has been removed with no replacement
* Panel has been removed with no replacement
* PageLayout, PageContent, PageFooter, MobilePageLayout have been removed with no replacement
* Label has been removed with no replacement
* InfosBadge has been removed. Use Badge instead (see commit or doc)
* IconStack has been removed with no replacement
* Hero has been removed with no replacement
* GhostFileBadge has been removed. Use Badge instead (see commit or doc)
* Figure and FigureBlock have been removed with no replacement
* Counter has been removed with no replacement
* CircularChart has been removed with no replacement
* CircleButton has been removed with no replacement
* Card and u-card have been removed. Use Box instead (see commit or doc for example)
* BarButton has been removed. Use IconButton instead.
* Banner has been removed. Use Alert instead (see component readme for example).

## [137.0.1](https://github.com/cozy/cozy-ui/compare/v137.0.0...v137.0.1) (2026-03-20)


### Bug Fixes

* Adjust assistant color icon :bug: ([525911b](https://github.com/cozy/cozy-ui/commit/525911b))

# [137.0.0](https://github.com/cozy/cozy-ui/compare/v136.3.0...v137.0.0) (2026-03-19)


### Features

* Pass appIcon and appTextIcon instead of slug to AppTitle ([8b5c6cf](https://github.com/cozy/cozy-ui/commit/8b5c6cf))
* Remove app text icons ([abea61b](https://github.com/cozy/cozy-ui/commit/abea61b))


### BREAKING CHANGES

* All app text icons have been changed. If you imported them, copy the code from cozy-ui to your app.
* Replace <AppTitle slug="drive" /> by <AppTitle appIcon={DriveIcon} appTextIcon={DriveTextIcon} />. tag and children prop are also removed but were unused.

# [136.3.0](https://github.com/cozy/cozy-ui/compare/v136.2.2...v136.3.0) (2026-03-18)


### Features

* Add icon for assistant and add app title for assistant :sparkles: ([d6da355](https://github.com/cozy/cozy-ui/commit/d6da355))
* Add visual indication for new items in virtualized tables ([1e5f638](https://github.com/cozy/cozy-ui/commit/1e5f638))

## [136.2.2](https://github.com/cozy/cozy-ui/compare/v136.2.1...v136.2.2) (2026-03-05)


### Bug Fixes

* Remove old layout tweak that break Android ([784c833](https://github.com/cozy/cozy-ui/commit/784c833))

## [136.2.1](https://github.com/cozy/cozy-ui/compare/v136.2.0...v136.2.1) (2026-03-03)


### Bug Fixes

* Remove old sidebar tweak that break Android ([d8f948c](https://github.com/cozy/cozy-ui/commit/d8f948c))

# [136.2.0](https://github.com/cozy/cozy-ui/compare/v136.1.0...v136.2.0) (2026-03-02)


### Features

* Add upgrade-plan icon ([89939ff](https://github.com/cozy/cozy-ui/commit/89939ff))

# [136.1.0](https://github.com/cozy/cozy-ui/compare/v136.0.0...v136.1.0) (2026-02-18)


### Features

* Add CalendarApp and CalendarText icons ([c4fb339](https://github.com/cozy/cozy-ui/commit/c4fb339))
* Support Calendar in AppTitle component ([b57c6d7](https://github.com/cozy/cozy-ui/commit/b57c6d7))

# [136.0.0](https://github.com/cozy/cozy-ui/compare/v135.8.0...v136.0.0) (2026-02-04)


### Bug Fixes

* **Table:** Remove implicit selection on click when `withCheckbox` false ([f972ce8](https://github.com/cozy/cozy-ui/commit/f972ce8))


### Features

* **Table:** Add `disableCheckbox` prop ([726a235](https://github.com/cozy/cozy-ui/commit/726a235))


### BREAKING CHANGES

* **Table:** You must now use `componentsProps.rowContent.onClick` prop to use selection on click

# [135.8.0](https://github.com/cozy/cozy-ui/compare/v135.7.0...v135.8.0) (2026-02-02)


### Features

* Change selected items opacity ([e4cfe52](https://github.com/cozy/cozy-ui/commit/e4cfe52))

# [135.7.0](https://github.com/cozy/cozy-ui/compare/v135.6.0...v135.7.0) (2026-02-02)


### Features

* Allow to hide checkboxes in VirtualizedTable ([fa375d7](https://github.com/cozy/cozy-ui/commit/fa375d7))

# [135.6.0](https://github.com/cozy/cozy-ui/compare/v135.5.0...v135.6.0) (2026-01-27)


### Features

* Implement new actions ExportToText and new icons :sparkles: ([6714f4a](https://github.com/cozy/cozy-ui/commit/6714f4a))

# [135.5.0](https://github.com/cozy/cozy-ui/compare/v135.4.0...v135.5.0) (2026-01-24)


### Features

* Add assistant icon :sparkles: ([19b4b67](https://github.com/cozy/cozy-ui/commit/19b4b67))

# [135.4.0](https://github.com/cozy/cozy-ui/compare/v135.3.0...v135.4.0) (2026-01-21)


### Features

* Add article icon :sparkles: ([9bd502a](https://github.com/cozy/cozy-ui/commit/9bd502a))

# [135.3.0](https://github.com/cozy/cozy-ui/compare/v135.2.0...v135.3.0) (2026-01-16)


### Bug Fixes

* Remove fill attribute from cross-circle icon ([b949f88](https://github.com/cozy/cozy-ui/commit/b949f88))


### Features

* Allow to customize icon in ActionsBar ([20788b7](https://github.com/cozy/cozy-ui/commit/20788b7))
* Allow to set color in ActionsBar and AppBar ([33721f0](https://github.com/cozy/cozy-ui/commit/33721f0))

# [135.2.0](https://github.com/cozy/cozy-ui/compare/v135.1.0...v135.2.0) (2026-01-14)


### Features

* Add antivirus icons ([9a906d2](https://github.com/cozy/cozy-ui/commit/9a906d2))

# [135.1.0](https://github.com/cozy/cozy-ui/compare/v135.0.0...v135.1.0) (2025-12-15)


### Features

* **Icon:** Add Send ([9dc2177](https://github.com/cozy/cozy-ui/commit/9dc2177))

# [135.0.0](https://github.com/cozy/cozy-ui/compare/v134.2.0...v135.0.0) (2025-12-04)


### Features

* Add twake-i18n package ([7b9ff5f](https://github.com/cozy/cozy-ui/commit/7b9ff5f))
* Remove I18n ([df09711](https://github.com/cozy/cozy-ui/commit/df09711))
* Replace I18n stuff by twake-i18n ([ab99763](https://github.com/cozy/cozy-ui/commit/ab99763))


### BREAKING CHANGES

* No longer expose I18n provider. You must import everything previously based on `providers/I18n` from `twake-i18n`.
You can use this codemods to migrate:

```
yarn add twake-i18n
yarn global add @cozy/codemods
yarn global add jscodeshift@0.13.1
jscodeshift -t $(yarn global dir)/node_modules/@cozy/codemods/src/transforms/transform-ui-bc-135.js src babel --ignore-pattern=src/targets/ --extensions js,jsx,tsx --parser tsx
```

You probably will need to fix linter issue after that with something like `yarn lint --fix`.
* you must have `twake-i18n >= 0.3.0`

# [134.2.0](https://github.com/cozy/cozy-ui/compare/v134.1.0...v134.2.0) (2025-12-04)


### Features

* **Icon:** Add database and expert ([1032391](https://github.com/cozy/cozy-ui/commit/1032391))

# [134.1.0](https://github.com/cozy/cozy-ui/compare/v134.0.0...v134.1.0) (2025-12-04)


### Features

* **Icon:** Add planet ([e3268b0](https://github.com/cozy/cozy-ui/commit/e3268b0))

# [134.0.0](https://github.com/cozy/cozy-ui/compare/v133.0.1...v134.0.0) (2025-11-13)


### Bug Fixes

* **ActionsBar:** Theme type wasn't set correctly ([89f4cc7](https://github.com/cozy/cozy-ui/commit/89f4cc7))
* **BottomSheet:** Theme type wasn't set correctly ([3f5e3e3](https://github.com/cozy/cozy-ui/commit/3f5e3e3))


### Features

* **CozyTheme:** Rename prop `settingsThemeType` in `type` ([f397f65](https://github.com/cozy/cozy-ui/commit/f397f65))


### BREAKING CHANGES

* **CozyTheme:** If you use `import CozyTheme from 'cozy-ui/transpiled/react/providers/CozyTheme'` you must replace `settingsThemeType` prop by `type`. Expl: `<CozyTheme settingsThemeType={}>` becomes `<CozyTheme type={}>`

## [133.0.1](https://github.com/cozy/cozy-ui/compare/v133.0.0...v133.0.1) (2025-11-05)


### Bug Fixes

* Some export of component that doesn't exist anymore ([0667bcc](https://github.com/cozy/cozy-ui/commit/0667bcc))

# [133.0.0](https://github.com/cozy/cozy-ui/compare/v132.1.0...v133.0.0) (2025-10-30)


### Features

* **ActionsMenu/ActionsItems:** No longer pass `client` in actions implicitly ([aeaa262](https://github.com/cozy/cozy-ui/commit/aeaa262))
* **Actions:** Some actions doesn't import `downloadFile` anymore ([df7a36f](https://github.com/cozy/cozy-ui/commit/df7a36f))
* **Actions:** Some actions doesn't import `fetchBlobFileById, isFile` anymore ([98cf97f](https://github.com/cozy/cozy-ui/commit/98cf97f))
* **Actions:** Some actions doesn't import `generateWebLink` anymore ([809011e](https://github.com/cozy/cozy-ui/commit/809011e))
* **Actions:** Some actions doesn't import `splitFilename` anymore ([c13841c](https://github.com/cozy/cozy-ui/commit/c13841c))
* **BarContextProvider:** Removed ([c080cd2](https://github.com/cozy/cozy-ui/commit/c080cd2))
* Remove all components related to cozy-client ([840168a](https://github.com/cozy/cozy-ui/commit/840168a))
* Remove deprecated `modify` and `viewInContacts` actions ([17dc240](https://github.com/cozy/cozy-ui/commit/17dc240))


### BREAKING CHANGES

* If you use a component in that list, you must import it from `cozy-ui-plus` instead: `AppIcon, AppLinker, AppSections, AppTitle, CipherIcon, ContactPicker, Contacts/AddModal, Contacts/GroupsSelect, Contacts/Header, ContactsList, ContactsListModal, AuthenticationDialogs, Field, FileImageLoader, FilePicker, hooks/useClientErrors, IntentDialogOpener, IntentIframe, Labs/CollectionField, ListItem/ListItemByDoc, ListItem/ListItemBase, ListItem/ListItemContact, ListItem/ListItemFile, Paywall, providers/CozyTheme, providers/Intent, QualificationGrid, QualificationIcon, QualificationItem, QualificationModal, ShortcutTile, SquareAppIcon, Storage, UploadQueue, Wizard`.

You can use this codemods to migrate:

```
yarn add cozy-ui-plus
yarn global add @cozy/codemods
yarn global add jscodeshift@0.13.1
jscodeshift -t $(yarn global dir)/node_modules/@cozy/codemods/src/transforms/transform-ui-bc-133.js src babel --ignore-pattern=src/targets/ --extensions js,jsx,tsx --parser tsx
```

You probably will need to fix linter issue after that with something like `yarn lint --fix`.

* Please note that these components have been completely removed: `deprecated/IntentModal, deprecated/IntentOpener, deprecated/QuotaAlert`
* If you used `deprecated/ActionMenu/Actions/modif` and `deprecated/ActionMenu/Actions/viewInContacts` please use those in `/ActionsMenu/Actions` instead
* **BarContextProvider:** If you use `BarContextProvider` you must create it yourself. Take a look to the code to copy/paste
* **Actions:** You must `import { fetchBlobFileById, isFile } from 'cozy-client/dist/models/file'` and pass it as action's option `makeActions([], { fetchBlobFileById, isFile })` when using `print` action.
* **Actions:** You must `import { downloadFile } from 'cozy-client/dist/models/file'` and pass it as action's option `makeActions([], { downloadFile })` when using `download` action.
* **Actions:** You must `import { splitFilename } from 'cozy-client/dist/models/file'` and pass it as action's option `makeActions([], { splitFilename })` when using `addToFavorites`, `removeFromFavorites` actions.
* **Actions:** You must `import { generateWebLink } from 'cozy-client'` and pass it as action's option `makeActions([], { generateWebLink })` when using `modify`, `viewInContacts`, `viewInDrive` actions.
* **ActionsMenu/ActionsItems:** You have to pass `client` yourself as option when creating an action, for actions that used `client` as arg `action: (docs, { client }) => {}` . The simplest way to do that: `const actions = makeActions([ ...someActions ], { client })`

# [132.1.0](https://github.com/cozy/cozy-ui/compare/v132.0.0...v132.1.0) (2025-10-30)


### Features

* Add shared drive icons :sparkles: ([2eaee77](https://github.com/cozy/cozy-ui/commit/2eaee77))

# [132.0.0](https://github.com/cozy/cozy-ui/compare/v131.2.0...v132.0.0) (2025-10-27)


### Features

* **AppSections:** Replace cozy-flags by `config` prop ([6ecdad0](https://github.com/cozy/cozy-ui/commit/6ecdad0))
* **Paywall:** Replace cozy-flags by `isIapEnabled` prop ([953f28a](https://github.com/cozy/cozy-ui/commit/953f28a))
* **QualificationGrid:** Replace cozy-flags by `noHealth` prop ([68f14dc](https://github.com/cozy/cozy-ui/commit/68f14dc))
* Remove cozy-flags from peerDeps ([5131237](https://github.com/cozy/cozy-ui/commit/5131237))


### BREAKING CHANGES

* **AppSections:** You must use `config={flag('store.alternative-source')}` prop
* **QualificationGrid:** You must use `noHealth={flag('hide.healthTheme.enabled')}` prop
* **Paywall:** You must use `isIapEnabled={flag('flagship.iap.enabled')}` prop
* You no longer need to install `cozy-flags` package

# [131.2.0](https://github.com/cozy/cozy-ui/compare/v131.1.0...v131.2.0) (2025-10-27)


### Features

* Change peerDep config for `react` and `react-dom` ([a923bfc](https://github.com/cozy/cozy-ui/commit/a923bfc))

# [131.1.0](https://github.com/cozy/cozy-ui/compare/v131.0.1...v131.1.0) (2025-10-22)


### Features

* **Typography:** Change font weight value for `h5` from 500 to 600 ([0fd15fb](https://github.com/cozy/cozy-ui/commit/0fd15fb))

## [131.0.1](https://github.com/cozy/cozy-ui/compare/v131.0.0...v131.0.1) (2025-10-22)


### Bug Fixes

* **ShortcutDialog:** await save callback to display errors ([60d68c1](https://github.com/cozy/cozy-ui/commit/60d68c1))

# [131.0.0](https://github.com/cozy/cozy-ui/compare/v130.11.1...v131.0.0) (2025-10-22)


### Features

* Add `Input` and `InputLabel` from Mui ([ee37ba9](https://github.com/cozy/cozy-ui/commit/ee37ba9))
* **Input:** Move it in `legacy` folder ([2995365](https://github.com/cozy/cozy-ui/commit/2995365))
* **TextField:** Add multiple select ([8629645](https://github.com/cozy/cozy-ui/commit/8629645))


### BREAKING CHANGES

* **Input:** Input component has been moved. You must replace `cozy-ui/transpiled/react/Input` by `cozy-ui/transpiled/react/legacy/Input`

## [130.11.1](https://github.com/cozy/cozy-ui/compare/v130.11.0...v130.11.1) (2025-10-21)


### Bug Fixes

* **ShortcutDialog:** Change "edit button" wording ([247ef1a](https://github.com/cozy/cozy-ui/commit/247ef1a))

# [130.11.0](https://github.com/cozy/cozy-ui/compare/v130.10.0...v130.11.0) (2025-10-21)


### Bug Fixes

* **Checkbox:** Now `label` type also accept `node` in addition to `string` ([caf3de5](https://github.com/cozy/cozy-ui/commit/caf3de5))
* **Switch:** Adjust spacing to better deal with `start` label's position ([528834b](https://github.com/cozy/cozy-ui/commit/528834b))


### Features

* **Checkbox:** Add `labelPlacement` prop ([24c884d](https://github.com/cozy/cozy-ui/commit/24c884d))

# [130.10.0](https://github.com/cozy/cozy-ui/compare/v130.9.0...v130.10.0) (2025-10-16)


### Features

* Add EditBadge component ([47e98d2](https://github.com/cozy/cozy-ui/commit/47e98d2))
* **EditBadge:** We can now pass props to the main Badge component ([98eb169](https://github.com/cozy/cozy-ui/commit/98eb169))
* **Utils/React:** Add `AddPropsToChildren` function ([1724619](https://github.com/cozy/cozy-ui/commit/1724619))

# [130.9.0](https://github.com/cozy/cozy-ui/compare/v130.8.1...v130.9.0) (2025-10-16)


### Features

* Add AlertProvider to DemoProvider ([1fea901](https://github.com/cozy/cozy-ui/commit/1fea901))
* Add ShortcutDialog ([8c501eb](https://github.com/cozy/cozy-ui/commit/8c501eb))
* Remove useless forwardRef ([7b5cf9b](https://github.com/cozy/cozy-ui/commit/7b5cf9b))

## [130.8.1](https://github.com/cozy/cozy-ui/compare/v130.8.0...v130.8.1) (2025-10-15)


### Bug Fixes

* **Avatar:** Now passing a `number` to `size` prop works correctly ([c8e79f2](https://github.com/cozy/cozy-ui/commit/c8e79f2))

# [130.8.0](https://github.com/cozy/cozy-ui/compare/v130.7.2...v130.8.0) (2025-10-14)


### Bug Fixes

* **AddModal/ContactForm:** Now hide "other fields" button if no secondary field ([bbba734](https://github.com/cozy/cozy-ui/commit/bbba734))


### Features

* **AddModal/ContactForm:** Add `customFieldsProps` prop ([b7d0e60](https://github.com/cozy/cozy-ui/commit/b7d0e60))
* **AddModal/ContactForm:** Add makeFields func ([f1e453b](https://github.com/cozy/cozy-ui/commit/f1e453b))
* **AddModal/ContactForm:** Add possiblity to customize fields component ([f600cdd](https://github.com/cozy/cozy-ui/commit/f600cdd))

## [130.7.2](https://github.com/cozy/cozy-ui/compare/v130.7.1...v130.7.2) (2025-10-10)


### Bug Fixes

* replace cozy mention in uploadqueue component header by app variable 🐛 ([e07a3ba](https://github.com/cozy/cozy-ui/commit/e07a3ba))

## [130.7.1](https://github.com/cozy/cozy-ui/compare/v130.7.0...v130.7.1) (2025-10-09)


### Bug Fixes

* **GridListVirtualized:** Avoid useless redering ([6c75a3e](https://github.com/cozy/cozy-ui/commit/6c75a3e))

# [130.7.0](https://github.com/cozy/cozy-ui/compare/v130.6.1...v130.7.0) (2025-10-07)


### Features

* Change highlighted item color :sparkles: ([14d2a3f](https://github.com/cozy/cozy-ui/commit/14d2a3f))

## [130.6.1](https://github.com/cozy/cozy-ui/compare/v130.6.0...v130.6.1) (2025-10-06)


### Bug Fixes

* **AddModal/ContactForm:** Custom label now display correctly unsupported label ([8f81a8a](https://github.com/cozy/cozy-ui/commit/8f81a8a))

# [130.6.0](https://github.com/cozy/cozy-ui/compare/v130.5.0...v130.6.0) (2025-10-02)


### Features

* **AlertProvider:** Add `noClickAway` and `noTimeOut` prop ([eee29d0](https://github.com/cozy/cozy-ui/commit/eee29d0))

# [130.5.0](https://github.com/cozy/cozy-ui/compare/v130.4.0...v130.5.0) (2025-10-01)


### Features

* **TableRow, VirtualizedTable:** add isNewItem prop to track new items and highlight them ([d60d485](https://github.com/cozy/cozy-ui/commit/d60d485))

# [130.4.0](https://github.com/cozy/cozy-ui/compare/v130.3.1...v130.4.0) (2025-10-01)


### Features

* Disable table row on cut :sparkles: ([41f8c1d](https://github.com/cozy/cozy-ui/commit/41f8c1d))

## [130.3.1](https://github.com/cozy/cozy-ui/compare/v130.3.0...v130.3.1) (2025-09-24)


### Bug Fixes

* **Sidebar:** Show scrollbar every time, not only on hover ([9e480df](https://github.com/cozy/cozy-ui/commit/9e480df))

# [130.3.0](https://github.com/cozy/cozy-ui/compare/v130.2.0...v130.3.0) (2025-09-24)


### Features

* Add ru and vi locales ([43ff09b](https://github.com/cozy/cozy-ui/commit/43ff09b))

# [130.2.0](https://github.com/cozy/cozy-ui/compare/v130.1.0...v130.2.0) (2025-09-24)


### Features

* **Icon:** Replace cozy-upgrade illustration (for Paywall) ([fa86b5e](https://github.com/cozy/cozy-ui/commit/fa86b5e))

# [130.1.0](https://github.com/cozy/cozy-ui/compare/v130.0.0...v130.1.0) (2025-09-23)


### Features

* **Sidebar:** Show scrollbar only on hover, not by default ([a0dd077](https://github.com/cozy/cozy-ui/commit/a0dd077))

# [130.0.0](https://github.com/cozy/cozy-ui/compare/v129.0.0...v130.0.0) (2025-09-18)


### Features

* **VirtualizedTable:** defaultOrder become an object to change the sorted direction ([11edbe7](https://github.com/cozy/cozy-ui/commit/11edbe7))


### BREAKING CHANGES

* **VirtualizedTable:** - VirtualizedTable: When using `cozy-ui/transpiled/react/table/virtualized`, you need to pass `defaultOrder` as an object `{by: 'columnName', direction: 'asc'}` and not a string anymore `defaultOrder='columnName'`

# [129.0.0](https://github.com/cozy/cozy-ui/compare/v128.10.1...v129.0.0) (2025-09-17)


### Bug Fixes

* **SelectionProvider:** Replace `item`by `itemId` and don't rely on `._id` anymore ([f6086d3](https://github.com/cozy/cozy-ui/commit/f6086d3))
* **VirtualizedTable:** Now don't sort anything if no `defaultOrder` set ([707d62d](https://github.com/cozy/cozy-ui/commit/707d62d))
* **VirtualizedTable:** Prop `onSortChange` is now longer required ([31188a6](https://github.com/cozy/cozy-ui/commit/31188a6))


### BREAKING CHANGES

* **SelectionProvider:** If you use `cozy-ui/transpiled/react/providers/Selection` you have to replace prop object by its `id` value. For example replace `isSelectedItem(item)` by `isSelectedItem(item.id)` or `toggleSelectAllItems(items)` by `toggleSelectAllItems(items.map(item => item.id))`

## [128.10.1](https://github.com/cozy/cozy-ui/compare/v128.10.0...v128.10.1) (2025-09-16)


### Bug Fixes

* **AddModal/ContactForm:** Secondary input wasn't hide correctly ([b1fd6b0](https://github.com/cozy/cozy-ui/commit/b1fd6b0))

# [128.10.0](https://github.com/cozy/cozy-ui/compare/v128.9.0...v128.10.0) (2025-09-16)


### Features

* **Contacts/AddModal:** Add matrix ID input ([db8f522](https://github.com/cozy/cozy-ui/commit/db8f522))
* **Icons:** Add matrix ([4838a1f](https://github.com/cozy/cozy-ui/commit/4838a1f))

# [128.9.0](https://github.com/cozy/cozy-ui/compare/v128.8.0...v128.9.0) (2025-09-16)


### Bug Fixes

* **ContactForm:** Remove button position wasn't correct on mobile ([d96647f](https://github.com/cozy/cozy-ui/commit/d96647f))


### Features

* **ContactForm/FieldInput:** Add className prop ([38d48f5](https://github.com/cozy/cozy-ui/commit/38d48f5))
* **ContactForm:** Add `isSecondary` attribute ([ff1bf5f](https://github.com/cozy/cozy-ui/commit/ff1bf5f))
* **ContactForm:** Add FieldInputAccordion component ([f285990](https://github.com/cozy/cozy-ui/commit/f285990))

# [128.8.0](https://github.com/cozy/cozy-ui/compare/v128.7.0...v128.8.0) (2025-09-09)


### Features

* **NavDesktopDropdown:** introduce NavDesktopDropdown component for enhanced navigation item management ([3cb8a44](https://github.com/cozy/cozy-ui/commit/3cb8a44))

# [128.7.0](https://github.com/cozy/cozy-ui/compare/v128.6.0...v128.7.0) (2025-09-09)


### Features

* Add Storage component ([76c74ed](https://github.com/cozy/cozy-ui/commit/76c74ed))

# [128.6.0](https://github.com/cozy/cozy-ui/compare/v128.5.0...v128.6.0) (2025-09-08)


### Features

* **DropdownText:** add color prop for Typography and update README example ([f5006b0](https://github.com/cozy/cozy-ui/commit/f5006b0))

# [128.5.0](https://github.com/cozy/cozy-ui/compare/v128.4.0...v128.5.0) (2025-09-08)


### Features

* **ConfirmDialogProviders:** Expose method to close the dialog ([7d3d841](https://github.com/cozy/cozy-ui/commit/7d3d841))

# [128.4.0](https://github.com/cozy/cozy-ui/compare/v128.3.5...v128.4.0) (2025-09-04)


### Features

* **Providers:** Add ConfirmDialog providers ([464286c](https://github.com/cozy/cozy-ui/commit/464286c))

## [128.3.5](https://github.com/cozy/cozy-ui/compare/v128.3.4...v128.3.5) (2025-09-04)


### Bug Fixes

* Postinstall hook not working using Yarn 4 ([ce9711f](https://github.com/cozy/cozy-ui/commit/ce9711f))

## [128.3.4](https://github.com/cozy/cozy-ui/compare/v128.3.3...v128.3.4) (2025-09-04)


### Bug Fixes

* Resolve issue item in table could not select :bug: ([dbab92d](https://github.com/cozy/cozy-ui/commit/dbab92d))

## [128.3.3](https://github.com/cozy/cozy-ui/compare/v128.3.2...v128.3.3) (2025-09-03)


### Bug Fixes

* **packages:** Don't apply patch-package if no package to patch ([8c9cc6c](https://github.com/cozy/cozy-ui/commit/8c9cc6c))

## [128.3.2](https://github.com/cozy/cozy-ui/compare/v128.3.1...v128.3.2) (2025-09-03)


### Bug Fixes

* Add `@fastify/deepmerge` as dep to apply patch correctly on apps ([20fdbc5](https://github.com/cozy/cozy-ui/commit/20fdbc5))

## [128.3.1](https://github.com/cozy/cozy-ui/compare/v128.3.0...v128.3.1) (2025-09-03)


### Bug Fixes

* `patch-package` wasn't a direct dep ([8085fd8](https://github.com/cozy/cozy-ui/commit/8085fd8))

# [128.3.0](https://github.com/cozy/cozy-ui/compare/v128.2.0...v128.3.0) (2025-09-03)


### Features

* Add ContactsAddModal component ([5e21445](https://github.com/cozy/cozy-ui/commit/5e21445))
* **DemoProvider:** Add ability to pass locales ([f6815a3](https://github.com/cozy/cozy-ui/commit/f6815a3))

# [128.2.0](https://github.com/cozy/cozy-ui/compare/v128.1.0...v128.2.0) (2025-09-03)


### Features

* Adjust view in drive to adapt shared drive :sparkles: ([dcf0204](https://github.com/cozy/cozy-ui/commit/dcf0204))

# [128.1.0](https://github.com/cozy/cozy-ui/compare/v128.0.0...v128.1.0) (2025-09-02)


### Features

* Remove useless Cordova behavior ([ff7490f](https://github.com/cozy/cozy-ui/commit/ff7490f))

# [128.0.0](https://github.com/cozy/cozy-ui/compare/v127.17.0...v128.0.0) (2025-09-02)


### Features

* upgrade cozy-client ([6dc714d](https://github.com/cozy/cozy-ui/commit/6dc714d))


### BREAKING CHANGES

* You must have `cozy-client >=60.5.0`

# [127.17.0](https://github.com/cozy/cozy-ui/compare/v127.16.0...v127.17.0) (2025-08-28)


### Features

* Implement range selection in list view and grid view :sparkles: ([a9274f2](https://github.com/cozy/cozy-ui/commit/a9274f2))

# [127.16.0](https://github.com/cozy/cozy-ui/compare/v127.15.0...v127.16.0) (2025-08-26)


### Features

* Update FileImageLoader to be used in shared drive :sparkles: ([cb4db8f](https://github.com/cozy/cozy-ui/commit/cb4db8f))

# [127.15.0](https://github.com/cozy/cozy-ui/compare/v127.14.0...v127.15.0) (2025-08-25)


### Features

* **ActionsMenuButton:** Add component ([cd65a6c](https://github.com/cozy/cozy-ui/commit/cd65a6c))

# [127.14.0](https://github.com/cozy/cozy-ui/compare/v127.13.1...v127.14.0) (2025-08-21)


### Features

* **Icons:** Add `AssignAdmin` and `AssignModerator` ([a66dedf](https://github.com/cozy/cozy-ui/commit/a66dedf))

## [127.13.1](https://github.com/cozy/cozy-ui/compare/v127.13.0...v127.13.1) (2025-08-21)


### Bug Fixes

* **ContactsList:** Revert moving locales inside `ContactsList` attribute ([eba17b6](https://github.com/cozy/cozy-ui/commit/eba17b6))
* **GroupsSelect:** Styles wasn't build correctly ([dc9d3ce](https://github.com/cozy/cozy-ui/commit/dc9d3ce))

# [127.13.0](https://github.com/cozy/cozy-ui/compare/v127.12.0...v127.13.0) (2025-08-21)


### Features

* **ContactsList:** Move locales inside `ContactsList` attribute ([068d23e](https://github.com/cozy/cozy-ui/commit/068d23e))

# [127.12.0](https://github.com/cozy/cozy-ui/compare/v127.11.0...v127.12.0) (2025-08-20)


### Features

* Add `Contacts/Header` and `Contacts/GroupsSelect` components ([41892e8](https://github.com/cozy/cozy-ui/commit/41892e8))

# [127.11.0](https://github.com/cozy/cozy-ui/compare/v127.10.1...v127.11.0) (2025-08-18)


### Features

* **ContactsList:** Add ContactCell component to show a contact in table ([234bfe2](https://github.com/cozy/cozy-ui/commit/234bfe2))
* **ContactsList:** Add makeGroupLabelsAndCounts function ([b628571](https://github.com/cozy/cozy-ui/commit/b628571))
* **Providers:** Add Selection provider ([b9854b6](https://github.com/cozy/cozy-ui/commit/b9854b6))

## [127.10.1](https://github.com/cozy/cozy-ui/compare/v127.10.0...v127.10.1) (2025-08-18)


### Bug Fixes

* Reorganize virtualized grid list to render item content :bug: ([62cf105](https://github.com/cozy/cozy-ui/commit/62cf105))

# [127.10.0](https://github.com/cozy/cozy-ui/compare/v127.9.0...v127.10.0) (2025-07-31)


### Features

* **Actions:** Add `makeAction` to simplify action creation ([941e9b7](https://github.com/cozy/cozy-ui/commit/941e9b7))

# [127.9.0](https://github.com/cozy/cozy-ui/compare/v127.8.0...v127.9.0) (2025-07-31)


### Features

* **VirtualizedTable:** Add `disableClick` prop on column config ([6c68c01](https://github.com/cozy/cozy-ui/commit/6c68c01))

# [127.8.0](https://github.com/cozy/cozy-ui/compare/v127.7.0...v127.8.0) (2025-07-30)


### Bug Fixes

* **SearchBar:** Adjust flex behavior ([34f78b2](https://github.com/cozy/cozy-ui/commit/34f78b2))


### Features

* **TableCell:** Set css for `sizeSmall` ([17ff031](https://github.com/cozy/cozy-ui/commit/17ff031))
* **VirtualizedTable:** Add `groups` props to be able to group data ([dac73e0](https://github.com/cozy/cozy-ui/commit/dac73e0))

# [127.7.0](https://github.com/cozy/cozy-ui/compare/v127.6.0...v127.7.0) (2025-07-29)


### Features

* Upgrade react-virtuoso ([63e064a](https://github.com/cozy/cozy-ui/commit/63e064a))

# [127.6.0](https://github.com/cozy/cozy-ui/compare/v127.5.0...v127.6.0) (2025-07-29)


### Bug Fixes

* **VirtualizedTable:** Remove ref on TableRow ([919f742](https://github.com/cozy/cozy-ui/commit/919f742))


### Features

* Upgrade rooks ([51de4e7](https://github.com/cozy/cozy-ui/commit/51de4e7))
* **VirtualizedTable:** Add `onLongPress` prop on Cell ([7e08d77](https://github.com/cozy/cozy-ui/commit/7e08d77))

# [127.5.0](https://github.com/cozy/cozy-ui/compare/v127.4.0...v127.5.0) (2025-07-29)


### Features

* **Layout:** Simplify the approach and make it compliant with v-tables ([0936323](https://github.com/cozy/cozy-ui/commit/0936323))

# [127.4.0](https://github.com/cozy/cozy-ui/compare/v127.3.0...v127.4.0) (2025-07-21)


### Features

* implement virtualized grid list drag and drop :sparkles: ([c4f93a1](https://github.com/cozy/cozy-ui/commit/c4f93a1))

# [127.3.0](https://github.com/cozy/cozy-ui/compare/v127.2.0...v127.3.0) (2025-07-21)


### Features

* implement virtualized grid :sparkles: ([9a6a475](https://github.com/cozy/cozy-ui/commit/9a6a475))

# [127.2.0](https://github.com/cozy/cozy-ui/compare/v127.1.0...v127.2.0) (2025-07-01)


### Features

* **InstallFlagshipAppDialog:** Replace wording and QRCode ([b1bc4c9](https://github.com/cozy/cozy-ui/commit/b1bc4c9))

# [127.1.0](https://github.com/cozy/cozy-ui/compare/v127.0.1...v127.1.0) (2025-07-01)


### Features

* **TableContainer:** Add `square` prop to remove radius ([2e7c6c1](https://github.com/cozy/cozy-ui/commit/2e7c6c1))

## [127.0.1](https://github.com/cozy/cozy-ui/compare/v127.0.0...v127.0.1) (2025-06-30)


### Bug Fixes

* **Button:** Use primary light background for ghost variant ([bbe5c2e](https://github.com/cozy/cozy-ui/commit/bbe5c2e)), closes [#D2E9](https://github.com/cozy/cozy-ui/issues/D2E9)

# [127.0.0](https://github.com/cozy/cozy-ui/compare/v126.6.0...v127.0.0) (2025-06-26)


### Bug Fixes

* **Checkbox:** Small size wasn't handle correctly ([38d8923](https://github.com/cozy/cozy-ui/commit/38d8923))
* **ContactIdentity:** Now show `me` correctly ([f009f34](https://github.com/cozy/cozy-ui/commit/f009f34))
* **ContactName:** Remove `&nbsp;` if not needed ([88834d9](https://github.com/cozy/cozy-ui/commit/88834d9))
* **ContactName:** Remove bottom gutter ([f37aed8](https://github.com/cozy/cozy-ui/commit/f37aed8))
* **ContactRow:** Remove required on `onClick` fn ([663816d](https://github.com/cozy/cozy-ui/commit/663816d))
* **VirtualizedTable:** Avoid spreading context object to DOM ([5a0637b](https://github.com/cozy/cozy-ui/commit/5a0637b))
* **VirtualizedTable:** Rename props spread to FixedHeaderContent and RowContent ([d6f7f4a](https://github.com/cozy/cozy-ui/commit/d6f7f4a))


### Features

* **Avatar:** Add `display` prop to control display type ([9d5c1c6](https://github.com/cozy/cozy-ui/commit/9d5c1c6))
* **Checkbox:** Adjust small size style and add `disableEffect` prop ([8578d3d](https://github.com/cozy/cozy-ui/commit/8578d3d))
* **ContactIdentity:** Add `noWrapper` to avoid using embedded TableCell ([787bd91](https://github.com/cozy/cozy-ui/commit/787bd91))
* **ContactIdentity:** Now use `contact` as prop ([ea76949](https://github.com/cozy/cozy-ui/commit/ea76949))
* **ContactIdentity:** Replace legacy avatar by actual one ([cd2c855](https://github.com/cozy/cozy-ui/commit/cd2c855))
* Expose all Mui utililties helpers ([b82fd81](https://github.com/cozy/cozy-ui/commit/b82fd81))
* **Table:** Add min-height on body cells (2rem) ([c4aed50](https://github.com/cozy/cozy-ui/commit/c4aed50))
* **TableContainer:** Force elevation, using Paper and set z-index ([b5bf6d2](https://github.com/cozy/cozy-ui/commit/b5bf6d2))
* **VirtualizedTable:** Add possibility to spread onClick fn on cells ([4e2d7bf](https://github.com/cozy/cozy-ui/commit/4e2d7bf))
* **VirtualizedTable:** Can now sort on deep object attribute ([ade4c3d](https://github.com/cozy/cozy-ui/commit/ade4c3d))
* **VirtualizedTable:** Extact dragndrop feature into separate component ([e78ec95](https://github.com/cozy/cozy-ui/commit/e78ec95))
* **VirtualizedTable:** Extract Dnd props to isolate dnd feature ([1f2e3b1](https://github.com/cozy/cozy-ui/commit/1f2e3b1))
* **VirtualizedTable:** Fill empty cell with simple dash ([501a815](https://github.com/cozy/cozy-ui/commit/501a815))
* **VirtualizedTable:** Hide checkbox by default (shown on hover only) ([480f7d2](https://github.com/cozy/cozy-ui/commit/480f7d2))
* **VirtualizedTable:** Use small checkbox and remove header hover effect ([7f71bd9](https://github.com/cozy/cozy-ui/commit/7f71bd9))


### BREAKING CHANGES

* **ContactIdentity:** When using `cozy-ui/transpiled/react/ContactsList/Contacts/ContactName` you have to pass a `contact` as prop and no longer `displayName` and `familyName`
* **VirtualizedTable:** When using `cozy-ui/transpiled/react/table/virtualized` you must replace `componentsProps.FixedHeaderContent` by `componentsProps.fixedHeaderContent` and `componentsProps.RowContent` by `componentsProps.rowContent`
* **VirtualizedTable:** If you used dragndrop in virtualized table, you now need to import table from elsewhere. Replace `cozy-ui/transpiled/react/Table/Virtualized` by `cozy-ui/transpiled/react/Table/Virtualized/Dnd`

# [126.6.0](https://github.com/cozy/cozy-ui/compare/v126.5.0...v126.6.0) (2025-06-26)


### Features

* **ActionsMenu:** Add autoclose on context menu event ([fb883f0](https://github.com/cozy/cozy-ui/commit/fb883f0))

# [126.5.0](https://github.com/cozy/cozy-ui/compare/v126.4.0...v126.5.0) (2025-06-19)


### Bug Fixes

* **VirtualizedTable:** Remove using react suspense ([a1f8030](https://github.com/cozy/cozy-ui/commit/a1f8030))


### Features

* **VirtualizedTable:** Add some prop spread to better give controls ([4b080e6](https://github.com/cozy/cozy-ui/commit/4b080e6))

# [126.4.0](https://github.com/cozy/cozy-ui/compare/v126.3.0...v126.4.0) (2025-06-17)


### Features

* **VirtualizedTable:** Lazy load dragndrop components ([620846e](https://github.com/cozy/cozy-ui/commit/620846e))

# [126.3.0](https://github.com/cozy/cozy-ui/compare/v126.2.0...v126.3.0) (2025-06-17)


### Features

* **ExtendableFab:** Forward ref in ExtendableFab component ([86e0b93](https://github.com/cozy/cozy-ui/commit/86e0b93))

# [126.2.0](https://github.com/cozy/cozy-ui/compare/v126.1.0...v126.2.0) (2025-06-16)


### Bug Fixes

* **Table:** Remove warning when using `ref` ([d81f9cb](https://github.com/cozy/cozy-ui/commit/d81f9cb))


### Features

* **ActionMenu:** Using `ref` is now optional ([e9f951f](https://github.com/cozy/cozy-ui/commit/e9f951f))

# [126.1.0](https://github.com/cozy/cozy-ui/compare/v126.0.0...v126.1.0) (2025-06-13)


### Features

* Add OnlyOffice icon ([fd8d3c0](https://github.com/cozy/cozy-ui/commit/fd8d3c0))

# [126.0.0](https://github.com/cozy/cozy-ui/compare/v125.1.0...v126.0.0) (2025-06-11)


### Features

* Add new QualificationIcon and use it in QualificationModal ([65cadc4](https://github.com/cozy/cozy-ui/commit/65cadc4))
* Remove QualificationIconStack component ([d520f80](https://github.com/cozy/cozy-ui/commit/d520f80))


### BREAKING CHANGES

* You must replace `QualificationIconStack` by `QualificationIcon`

# [125.1.0](https://github.com/cozy/cozy-ui/compare/v125.0.0...v125.1.0) (2025-06-11)


### Bug Fixes

* **Dialog:** Width wasn't correct for small screens ([0951f70](https://github.com/cozy/cozy-ui/commit/0951f70))


### Features

* **BreakpointsProvider:** Add `parentBasedIframe` prop ([4a49946](https://github.com/cozy/cozy-ui/commit/4a49946))

# [125.0.0](https://github.com/cozy/cozy-ui/compare/v124.2.0...v125.0.0) (2025-06-05)


### Features

* **Dialogs:** Add 50ms delay before showing backdrop ([868c2b7](https://github.com/cozy/cozy-ui/commit/868c2b7))
* **Layout:** Add refs on. Layout, Main and Content ([98ab20e](https://github.com/cozy/cozy-ui/commit/98ab20e))
* **Layout:** Always use background-color for Content ([f510fd0](https://github.com/cozy/cozy-ui/commit/f510fd0))
* **Layout:** Move style into sidebar and isolate layout styles ([f9045e9](https://github.com/cozy/cozy-ui/commit/f9045e9))


### BREAKING CHANGES

* **Layout:** Layout doesn't apply style on Main and Content anymore, they have their own styles now. So if you didn't use these components but, for example, `<main>` instead of `<Main>` and `<div role="main">` instead of `<Content>`, you could have a style problem. So prefer `Main` and `Content` components.

# [124.2.0](https://github.com/cozy/cozy-ui/compare/v124.1.1...v124.2.0) (2025-06-02)


### Features

* **Layout:** Spaces and responsive behavior wasn't correct ([3ad1a51](https://github.com/cozy/cozy-ui/commit/3ad1a51))

## [124.1.1](https://github.com/cozy/cozy-ui/compare/v124.1.0...v124.1.1) (2025-05-27)


### Bug Fixes

* **Icons:** cloud2 wasn't correct ([f846901](https://github.com/cozy/cozy-ui/commit/f846901))

# [124.1.0](https://github.com/cozy/cozy-ui/compare/v124.0.0...v124.1.0) (2025-05-26)


### Features

* **Icons:** Add cloud2, discuss, email-open, key2, peoples, secutiry ([76b2dff](https://github.com/cozy/cozy-ui/commit/76b2dff))

# [124.0.0](https://github.com/cozy/cozy-ui/compare/v123.2.1...v124.0.0) (2025-05-22)


### Features

* Add dragndrop on virtualized table ([519e610](https://github.com/cozy/cozy-ui/commit/519e610))
* Add react-dnd ([4f2805e](https://github.com/cozy/cozy-ui/commit/4f2805e))
* Add react-virtuoso ([e121afe](https://github.com/cozy/cozy-ui/commit/e121afe))
* Add Virtual table example and adjust style ([9cc9506](https://github.com/cozy/cozy-ui/commit/9cc9506))
* **Filename:** Add `path` and rework `icon` ([35a8459](https://github.com/cozy/cozy-ui/commit/35a8459))
* Memo rows and cells ([bae4212](https://github.com/cozy/cozy-ui/commit/bae4212))
* **TableRow:** Add disabled style ([2a0d626](https://github.com/cozy/cozy-ui/commit/2a0d626))
* Upgrade react ([fe320be](https://github.com/cozy/cozy-ui/commit/fe320be))
* **VirtualizedTable:** Add selection props ([f819531](https://github.com/cozy/cozy-ui/commit/f819531))


### BREAKING CHANGES

* You have to add `react-dnd ^16.0.1` and `react-dnd-html5-backend ^16.0.1` to use dragndrop on virtualized table. Typically if you use `dragProps: {{ enabled: true }}` on `react/Table/Virtualized` component.
You also need to wrap your table into the DnD Provider like so:
```
import { DndProvider } from 'react-dnd'
import { HTML5Backend } from 'react-dnd-html5-backend'

<DndProvider backend={HTML5Backend}>...</DndProvider>
```
* **Filename:** You must use `<Icon />` component to use `icon` prop. So replace `<Filename icon={something} />` by `<Filename icon={<Icon icon={something} />} />`
* You must have `react ^16.14.0` and `react-dom ^16.14.0`.

## [123.2.1](https://github.com/cozy/cozy-ui/compare/v123.2.0...v123.2.1) (2025-05-20)


### Bug Fixes

* Don't register Flagship UI on ActionsMenu until opened ([87def0d](https://github.com/cozy/cozy-ui/commit/87def0d))

# [123.2.0](https://github.com/cozy/cozy-ui/compare/v123.1.1...v123.2.0) (2025-05-15)


### Features

* update new UI illustration ([420fd31](https://github.com/cozy/cozy-ui/commit/420fd31))

## [123.1.1](https://github.com/cozy/cozy-ui/compare/v123.1.0...v123.1.1) (2025-05-14)


### Bug Fixes

* Missed some props on SVG Icons (Cube and Spinner) ([c877409](https://github.com/cozy/cozy-ui/commit/c877409))

# [123.1.0](https://github.com/cozy/cozy-ui/compare/v123.0.0...v123.1.0) (2025-05-14)


### Features

* Merge Old cozy Theme and new Twake theme overrides ([f784646](https://github.com/cozy/cozy-ui/commit/f784646))

# [123.0.0](https://github.com/cozy/cozy-ui/compare/v122.14.1...v123.0.0) (2025-05-14)


### Features

* Change default font from Lato to Inter ([a6bf542](https://github.com/cozy/cozy-ui/commit/a6bf542))
* Remove `isTwakeTheme` function ([1f69c9b](https://github.com/cozy/cozy-ui/commit/1f69c9b))
* Remove `isTwakeTheme` in components ([da7fa69](https://github.com/cozy/cozy-ui/commit/da7fa69))
* Replace icons and sprite functions ([7d763bb](https://github.com/cozy/cozy-ui/commit/7d763bb))
* **Theme:** Remove old Cozy theme ([4b0a8c0](https://github.com/cozy/cozy-ui/commit/4b0a8c0))


### BREAKING CHANGES

* `isTwakeTheme` has been removed. You no longer need to import it. You can safely remove it and keep the truthy result. Besides, you probably have to update your test snapshot, and maybe test itselves too.
* **Theme:** `useCozyTheme` doesn't return `name` anymore

## [122.14.1](https://github.com/cozy/cozy-ui/compare/v122.14.0...v122.14.1) (2025-05-14)


### Bug Fixes

* Allow cozy-device-helper >= 2.0.0 ([958b2e0](https://github.com/cozy/cozy-ui/commit/958b2e0))

# [122.14.0](https://github.com/cozy/cozy-ui/compare/v122.13.0...v122.14.0) (2025-05-13)


### Features

* **SquareAppIcon:** Change icon size and text size on mobile ([a8bb47f](https://github.com/cozy/cozy-ui/commit/a8bb47f))

# [122.13.0](https://github.com/cozy/cozy-ui/compare/v122.12.1...v122.13.0) (2025-05-12)


### Features

* Update isTwakeTheme condition to force it to `true` ([a1db759](https://github.com/cozy/cozy-ui/commit/a1db759))

## [122.12.1](https://github.com/cozy/cozy-ui/compare/v122.12.0...v122.12.1) (2025-05-07)


### Bug Fixes

* **AppLinker:** Call onAppSwitch in flagship app ([eced0d4](https://github.com/cozy/cozy-ui/commit/eced0d4))

# [122.12.0](https://github.com/cozy/cozy-ui/compare/v122.11.1...v122.12.0) (2025-05-05)


### Features

* **Dialogs:** Add `componentsProps.dialogContent.className` support ([cfa17e5](https://github.com/cozy/cozy-ui/commit/cfa17e5))
* **PermissionDialog:** Remove `inverted` theme ([43d3049](https://github.com/cozy/cozy-ui/commit/43d3049))

## [122.11.1](https://github.com/cozy/cozy-ui/compare/v122.11.0...v122.11.1) (2025-04-28)


### Bug Fixes

* Expose overriding DialogContent classes ([a4f6de6](https://github.com/cozy/cozy-ui/commit/a4f6de6))

# [122.11.0](https://github.com/cozy/cozy-ui/compare/v122.10.1...v122.11.0) (2025-04-24)


### Features

* Add Photos icon and title ([d89dcf9](https://github.com/cozy/cozy-ui/commit/d89dcf9))

## [122.10.1](https://github.com/cozy/cozy-ui/compare/v122.10.0...v122.10.1) (2025-04-17)


### Bug Fixes

* **AppTitle:** Bad passwords slug ([a6794c7](https://github.com/cozy/cozy-ui/commit/a6794c7))

# [122.10.0](https://github.com/cozy/cozy-ui/compare/v122.9.0...v122.10.0) (2025-04-16)


### Features

* **Sprite:** Add Twake icons ([8caa508](https://github.com/cozy/cozy-ui/commit/8caa508))

# [122.9.0](https://github.com/cozy/cozy-ui/compare/v122.8.0...v122.9.0) (2025-04-16)


### Features

* **BarTitle:** Adjust font size for Twake theme ([cba1b13](https://github.com/cozy/cozy-ui/commit/cba1b13))

# [122.8.0](https://github.com/cozy/cozy-ui/compare/v122.7.0...v122.8.0) (2025-04-16)


### Features

* Add Assistant icon ([bf045d0](https://github.com/cozy/cozy-ui/commit/bf045d0))

# [122.7.0](https://github.com/cozy/cozy-ui/compare/v122.6.0...v122.7.0) (2025-04-15)


### Bug Fixes

* Remove white border in Twake icons ([876aaa1](https://github.com/cozy/cozy-ui/commit/876aaa1))


### Features

* Update Contacts Twake icon ([cf53a2e](https://github.com/cozy/cozy-ui/commit/cf53a2e))

# [122.6.0](https://github.com/cozy/cozy-ui/compare/v122.5.0...v122.6.0) (2025-04-14)


### Features

* Add u-bdrs-7 and u-bdrs-8 ([c2a3c8d](https://github.com/cozy/cozy-ui/commit/c2a3c8d))

# [122.5.0](https://github.com/cozy/cozy-ui/compare/v122.4.0...v122.5.0) (2025-04-14)


### Features

* **Nav:** Spread classname on NavItem, NavText and NavIcon ([2396f11](https://github.com/cozy/cozy-ui/commit/2396f11))

# [122.4.0](https://github.com/cozy/cozy-ui/compare/v122.3.0...v122.4.0) (2025-04-11)


### Features

* Add typing for IconButton, ListItemIcon, ListItemText & Switch ([2bd8ae5](https://github.com/cozy/cozy-ui/commit/2bd8ae5))

# [122.3.0](https://github.com/cozy/cozy-ui/compare/v122.2.0...v122.3.0) (2025-04-10)


### Features

* Add contacts in AppTitle ([c0058e7](https://github.com/cozy/cozy-ui/commit/c0058e7))
* App title colors were overriden by icon default colors ([9e5ca1f](https://github.com/cozy/cozy-ui/commit/9e5ca1f))
* Update slug of Cozy Twake apps ([1d7904f](https://github.com/cozy/cozy-ui/commit/1d7904f))

# [122.2.0](https://github.com/cozy/cozy-ui/compare/v122.1.1...v122.2.0) (2025-04-10)


### Features

* **SearchBar:** Allow to disable hover ([7c97fe1](https://github.com/cozy/cozy-ui/commit/7c97fe1))

## [122.1.1](https://github.com/cozy/cozy-ui/compare/v122.1.0...v122.1.1) (2025-04-09)


### Bug Fixes

* **Icons:** Remove forced color on illus and permission icons ([734bf91](https://github.com/cozy/cozy-ui/commit/734bf91))

# [122.1.0](https://github.com/cozy/cozy-ui/compare/v122.0.1...v122.1.0) (2025-04-07)


### Features

* **SquareAppIcon:** Dark mode in Twake theme ([0089ee0](https://github.com/cozy/cozy-ui/commit/0089ee0))

## [122.0.1](https://github.com/cozy/cozy-ui/compare/v122.0.0...v122.0.1) (2025-04-03)


### Bug Fixes

* Update Workplace text icon ([7dae601](https://github.com/cozy/cozy-ui/commit/7dae601))
* Use correct slug for Twake Chat and Twake Mail ([dd1e5fa](https://github.com/cozy/cozy-ui/commit/dd1e5fa))
* Use correct stylus classes ([5c62e32](https://github.com/cozy/cozy-ui/commit/5c62e32))

# [122.0.0](https://github.com/cozy/cozy-ui/compare/v121.9.0...v122.0.0) (2025-04-03)


### Features

* Accept a number as elevation in SearchBar ([280fc63](https://github.com/cozy/cozy-ui/commit/280fc63))
* Update font size of SearchBar ([60ea8e8](https://github.com/cozy/cozy-ui/commit/60ea8e8))


### BREAKING CHANGES

* SearchBar accepts now a number as elevation instead
of a bool. If you used `elevation={true}` you can use
`elevation={1}` and if you used `elevation={false}` you can use
`elevation={0}.` Default value is kept (it was true so it is 1).

# [121.9.0](https://github.com/cozy/cozy-ui/compare/v121.8.0...v121.9.0) (2025-04-01)


### Features

* Add .u-bg-transparent utility class ([bbbb018](https://github.com/cozy/cozy-ui/commit/bbbb018))
* Add .u-elevation-0 utility class ([1e3f322](https://github.com/cozy/cozy-ui/commit/1e3f322))

# [121.8.0](https://github.com/cozy/cozy-ui/compare/v121.7.0...v121.8.0) (2025-03-27)


### Bug Fixes

* **Badge:** Force 100% radius ([cf87bbd](https://github.com/cozy/cozy-ui/commit/cf87bbd))
* Change error.50 Twake color ([02554fb](https://github.com/cozy/cozy-ui/commit/02554fb))
* **SquareAppIcon:** Background color for shortcut wasn't correct ([fa86122](https://github.com/cozy/cozy-ui/commit/fa86122))


### Features

* **CozyTheme:** Add theme name in hook result ([1dcb245](https://github.com/cozy/cozy-ui/commit/1dcb245))
* **InfosBadge:** Adjust Twake theme ([e71cd73](https://github.com/cozy/cozy-ui/commit/e71cd73))
* **MuiTheme:** Add theme type and variant ([be59079](https://github.com/cozy/cozy-ui/commit/be59079))
* Remove set of font in Twake theme css ([4851971](https://github.com/cozy/cozy-ui/commit/4851971))
* **SquareAppIcon:** Adjust Twake theme ([40ec0f7](https://github.com/cozy/cozy-ui/commit/40ec0f7))

# [121.7.0](https://github.com/cozy/cozy-ui/compare/v121.6.0...v121.7.0) (2025-03-27)


### Features

* Add CloudRainbow, Mosaic and PersonAdd icons ([dc8b4b0](https://github.com/cozy/cozy-ui/commit/dc8b4b0))

# [121.6.0](https://github.com/cozy/cozy-ui/compare/v121.5.0...v121.6.0) (2025-03-27)


### Features

* Add Twake apps text icons ([6881702](https://github.com/cozy/cozy-ui/commit/6881702))
* Rewritten AppTitle component ([59e37b9](https://github.com/cozy/cozy-ui/commit/59e37b9))

# [121.5.0](https://github.com/cozy/cozy-ui/compare/v121.4.0...v121.5.0) (2025-03-25)


### Features

* **Typography:** Adjust overline style ([352e215](https://github.com/cozy/cozy-ui/commit/352e215))

# [121.4.0](https://github.com/cozy/cozy-ui/compare/v121.3.0...v121.4.0) (2025-03-24)


### Features

* Add DesktopDownload icon ([97766b5](https://github.com/cozy/cozy-ui/commit/97766b5))
* Adjust PhoneDownload Icon ([8bd5753](https://github.com/cozy/cozy-ui/commit/8bd5753))
* **Banner:** Add possibility to hide bottom divider ([cc5a2c8](https://github.com/cozy/cozy-ui/commit/cc5a2c8))

# [121.3.0](https://github.com/cozy/cozy-ui/compare/v121.2.0...v121.3.0) (2025-03-20)


### Features

* Add Workplace icon ([d48aa3f](https://github.com/cozy/cozy-ui/commit/d48aa3f))
* Adjust LinearProgress style ([4b4c160](https://github.com/cozy/cozy-ui/commit/4b4c160))
* **Buttons:** Add auto height for multiline purpose ([88a3181](https://github.com/cozy/cozy-ui/commit/88a3181))

# [121.2.0](https://github.com/cozy/cozy-ui/compare/v121.1.2...v121.2.0) (2025-03-20)


### Features

* **Layout:** Add rounded style ([2350069](https://github.com/cozy/cozy-ui/commit/2350069))
* **UploadQueue:** Adjust style ([49f10c8](https://github.com/cozy/cozy-ui/commit/49f10c8))

## [121.1.2](https://github.com/cozy/cozy-ui/compare/v121.1.1...v121.1.2) (2025-03-19)


### Bug Fixes

* **Fab:** Default size wasn't correct ([2e0325a](https://github.com/cozy/cozy-ui/commit/2e0325a))
* **Nav:** Text and icon colors wasn't correct on mobile ([46ffea9](https://github.com/cozy/cozy-ui/commit/46ffea9))

## [121.1.1](https://github.com/cozy/cozy-ui/compare/v121.1.0...v121.1.1) (2025-03-17)


### Bug Fixes

* **Avatar:** Style wasn't correct ([932b3ec](https://github.com/cozy/cozy-ui/commit/932b3ec))

# [121.1.0](https://github.com/cozy/cozy-ui/compare/v121.0.0...v121.1.0) (2025-03-17)


### Features

* Add `u-bdrs-5` and `u-bdrs-6` utility classes ([8a031f4](https://github.com/cozy/cozy-ui/commit/8a031f4))
* Adjust style for ToggleButton and ToggleButtonGroupe ([d618a4a](https://github.com/cozy/cozy-ui/commit/d618a4a))

# [121.0.0](https://github.com/cozy/cozy-ui/compare/v120.0.0...v121.0.0) (2025-03-13)


### Features

* Revert "feat: Set pdf-lib as a peerDep" ([dd73546](https://github.com/cozy/cozy-ui/commit/dd73546))


### BREAKING CHANGES

* Remove pdf-lib as a dep in your app if you added it
in cozy-ui 120.0.0

# [120.0.0](https://github.com/cozy/cozy-ui/compare/v119.2.0...v120.0.0) (2025-03-13)


### Features

* Set pdf-lib as a peerDep ([15604af](https://github.com/cozy/cozy-ui/commit/15604af))


### BREAKING CHANGES

* If you use print action, please add pdf-lib as a dep in your app because it is now a peerDep in cozy-ui. `yarn add pdf-lib@1.17.1`

# [119.2.0](https://github.com/cozy/cozy-ui/compare/v119.1.0...v119.2.0) (2025-03-12)


### Features

* **Switch:** Adjust style component ([4e89011](https://github.com/cozy/cozy-ui/commit/4e89011))

# [119.1.0](https://github.com/cozy/cozy-ui/compare/v119.0.3...v119.1.0) (2025-03-12)


### Features

* Adjust cloud, company and from-user icons ([32dd9a2](https://github.com/cozy/cozy-ui/commit/32dd9a2))

## [119.0.3](https://github.com/cozy/cozy-ui/compare/v119.0.2...v119.0.3) (2025-03-11)


### Bug Fixes

* Now rely on method instead of local storage to get theme name ([74118ec](https://github.com/cozy/cozy-ui/commit/74118ec))

## [119.0.2](https://github.com/cozy/cozy-ui/compare/v119.0.1...v119.0.2) (2025-03-11)


### Bug Fixes

* **Cube:** Missed `ref` props ([d7c4010](https://github.com/cozy/cozy-ui/commit/d7c4010))

## [119.0.1](https://github.com/cozy/cozy-ui/compare/v119.0.0...v119.0.1) (2025-03-11)


### Bug Fixes

* **Spinner:** Missed `role` and `aria-busy` props ([f7f0894](https://github.com/cozy/cozy-ui/commit/f7f0894))

# [119.0.0](https://github.com/cozy/cozy-ui/compare/v118.0.0...v119.0.0) (2025-03-10)


### Features

* Add Avatar and AvatarGroup ([2d40db1](https://github.com/cozy/cozy-ui/commit/2d40db1))
* Add cozy-flags as peerDep ([7c1ea57](https://github.com/cozy/cozy-ui/commit/7c1ea57))
* Add helpers to use Twake theme ([6701dcd](https://github.com/cozy/cozy-ui/commit/6701dcd))
* Add logic to use a other theme than cozy's ([fcc9647](https://github.com/cozy/cozy-ui/commit/fcc9647))
* Add new twake icons and SVGR components ([911c503](https://github.com/cozy/cozy-ui/commit/911c503))
* Add ToggleButton and ToggleButtonGroup ([e98f54a](https://github.com/cozy/cozy-ui/commit/e98f54a))
* Add Twake app icons ([133d58c](https://github.com/cozy/cozy-ui/commit/133d58c))
* Add Twake illustration icons ([168bd4f](https://github.com/cozy/cozy-ui/commit/168bd4f))
* Add Twake permissions icons ([3258cef](https://github.com/cozy/cozy-ui/commit/3258cef))
* Adjust ActionsBar ([bb2aff3](https://github.com/cozy/cozy-ui/commit/bb2aff3))
* Adjust SearchBar ([43f728e](https://github.com/cozy/cozy-ui/commit/43f728e))
* Adjust twake ghost button ([49b1af7](https://github.com/cozy/cozy-ui/commit/49b1af7))
* Adjust Twake theme ([0179de7](https://github.com/cozy/cozy-ui/commit/0179de7))
* **IconButton:** Add xlarge value for size prop ([9d4e440](https://github.com/cozy/cozy-ui/commit/9d4e440))
* Modify Checkbox ([ade8443](https://github.com/cozy/cozy-ui/commit/ade8443))
* Modify Circle and LegacyAvatar ([15cb6a2](https://github.com/cozy/cozy-ui/commit/15cb6a2))
* Modify Sidebar and Nav ([5f3a2ba](https://github.com/cozy/cozy-ui/commit/5f3a2ba))
* Move Avatar to legacy folder ([d671f14](https://github.com/cozy/cozy-ui/commit/d671f14))


### BREAKING CHANGES

* You must now import `Avatar` and `nameToColor` from `cozy-ui/transpiled/react/legacy/Avatar` instead of `cozy-ui/transpiled/react/Avatar`
* You must have `cozy-flags >= 2.10.1`

# [118.0.0](https://github.com/cozy/cozy-ui/compare/v117.3.0...v118.0.0) (2025-03-07)


### Features

* Migrate date formatting to es module ([9d4ab11](https://github.com/cozy/cozy-ui/commit/9d4ab11))
* Migrate to es module ([b677678](https://github.com/cozy/cozy-ui/commit/b677678))
* Remove tracking API ([a2dade9](https://github.com/cozy/cozy-ui/commit/a2dade9))


### BREAKING CHANGES

* 'cozy-ui/transpiled/react/helpers/tracker' endpoint has been removed. It was unused since we removed Piwik. You can safely delete the code.

# [117.3.0](https://github.com/cozy/cozy-ui/compare/v117.2.2...v117.3.0) (2025-02-20)


### Features

* Add FileTypeServer illustration ([740ddb7](https://github.com/cozy/cozy-ui/commit/740ddb7))

## [117.2.2](https://github.com/cozy/cozy-ui/compare/v117.2.1...v117.2.2) (2025-02-04)


### Bug Fixes

* **NestedSelect:** Now add space between close button and content if no title ([0f20f2a](https://github.com/cozy/cozy-ui/commit/0f20f2a))
* **QualificationModal:** Now show initial list if search value is empty ([831b53e](https://github.com/cozy/cozy-ui/commit/831b53e))

## [117.2.1](https://github.com/cozy/cozy-ui/compare/v117.2.0...v117.2.1) (2025-02-04)


### Bug Fixes

* **Table:** Adjust selected color ([5e0fd17](https://github.com/cozy/cozy-ui/commit/5e0fd17))

# [117.2.0](https://github.com/cozy/cozy-ui/compare/v117.1.0...v117.2.0) (2025-01-30)


### Bug Fixes

* **NestedSelect:** Show now result according to searchResult ([debae36](https://github.com/cozy/cozy-ui/commit/debae36))


### Features

* **NestedSelect:** Add delay on search result ([fc57533](https://github.com/cozy/cozy-ui/commit/fc57533))
* **NestedSelect:** Replace Input by SearchBar for search options ([cf01651](https://github.com/cozy/cozy-ui/commit/cf01651))
* **QualificationModal:** Add search bar ([fab5baa](https://github.com/cozy/cozy-ui/commit/fab5baa))

# [117.1.0](https://github.com/cozy/cozy-ui/compare/v117.0.0...v117.1.0) (2025-01-21)


### Features

* Add Download and Add/Remove favorites actions ([6e4bca4](https://github.com/cozy/cozy-ui/commit/6e4bca4))

# [117.0.0](https://github.com/cozy/cozy-ui/compare/v116.0.0...v117.0.0) (2025-01-13)


### Features

* Remove cordova stuff from AppLinker ([add9fbb](https://github.com/cozy/cozy-ui/commit/add9fbb))
* Remove deprecated slug prop from AppLinker ([a3d47e0](https://github.com/cozy/cozy-ui/commit/a3d47e0))


### BREAKING CHANGES

* Use app={{ slug: 'drive' }} instead of slug='drive' as
AppLinker prop. Also, `name` is not passed anymore as render prop.

# [116.0.0](https://github.com/cozy/cozy-ui/compare/v115.1.0...v116.0.0) (2025-01-07)


### Bug Fixes

* **QualificationModal:** Now select `none` for unsupported qualification ([cdaba35](https://github.com/cozy/cozy-ui/commit/cdaba35))


### Features

* Upgrade cozy-client ([9dd4544](https://github.com/cozy/cozy-ui/commit/9dd4544))


### BREAKING CHANGES

* You must have `cozy-client >= 52.1.0`

# [115.1.0](https://github.com/cozy/cozy-ui/compare/v115.0.2...v115.1.0) (2025-01-02)


### Features

* **DatePicker:** Add DatePicker component ([1c5fa03](https://github.com/cozy/cozy-ui/commit/1c5fa03))

## [115.0.2](https://github.com/cozy/cozy-ui/compare/v115.0.1...v115.0.2) (2024-12-20)


### Bug Fixes

* **initFormat:** Ensure do not crash if no date is passed ([07564e7](https://github.com/cozy/cozy-ui/commit/07564e7))

## [115.0.1](https://github.com/cozy/cozy-ui/compare/v115.0.0...v115.0.1) (2024-12-20)


### Bug Fixes

* Ensure use correct format locales ([5d078db](https://github.com/cozy/cozy-ui/commit/5d078db)), closes [/github.com/date-fns/date-fns/blob/main/CHANGELOG.md#200---2019-08-20](https://github.com//github.com/date-fns/date-fns/blob/main/CHANGELOG.md/issues/200---2019-08-20)

# [115.0.0](https://github.com/cozy/cozy-ui/compare/v114.0.1...v115.0.0) (2024-12-19)


### Features

* Upgrade date-fns to 2.30.0 ([a89c524](https://github.com/cozy/cozy-ui/commit/a89c524))


### BREAKING CHANGES

* The date formatting function (`f` from `useI18n`) changes,
please refer to this doc.
https://date-fns.org/v2.30.0/docs/format

## [114.0.1](https://github.com/cozy/cozy-ui/compare/v114.0.0...v114.0.1) (2024-12-16)


### Bug Fixes

* **Export:** Wasn't good for Alert and I18n ([4770b0a](https://github.com/cozy/cozy-ui/commit/4770b0a))

# [114.0.0](https://github.com/cozy/cozy-ui/compare/v113.9.0...v114.0.0) (2024-12-12)


### Features

* Add QualificationModal component ([e2ebcc0](https://github.com/cozy/cozy-ui/commit/e2ebcc0))
* Upgrade packages ([4ca7867](https://github.com/cozy/cozy-ui/commit/4ca7867))


### BREAKING CHANGES

* You must have `cozy-client >= 51.6.0` and `cozy-intent >= 2.29.1`

# [113.9.0](https://github.com/cozy/cozy-ui/compare/v113.8.0...v113.9.0) (2024-12-10)


### Features

* **QualificationIconStack:** Add `theme` props ([61081a1](https://github.com/cozy/cozy-ui/commit/61081a1))

# [113.8.0](https://github.com/cozy/cozy-ui/compare/v113.7.1...v113.8.0) (2024-12-04)


### Features

* Add QualificationIconStack component ([21b48f3](https://github.com/cozy/cozy-ui/commit/21b48f3))
* **Icon:** Add number ([5fd2bd7](https://github.com/cozy/cozy-ui/commit/5fd2bd7))

## [113.7.1](https://github.com/cozy/cozy-ui/compare/v113.7.0...v113.7.1) (2024-11-28)


### Bug Fixes

* **Theme:** Shadow 25 wasn't in Mui theme ([cc5486e](https://github.com/cozy/cozy-ui/commit/cc5486e))

# [113.7.0](https://github.com/cozy/cozy-ui/compare/v113.6.0...v113.7.0) (2024-11-27)


### Features

* **Actions:** Add copyToClipboard and editAttribute ([a7e91a6](https://github.com/cozy/cozy-ui/commit/a7e91a6))

# [113.6.0](https://github.com/cozy/cozy-ui/compare/v113.5.0...v113.6.0) (2024-11-27)


### Features

* **Icon:** Add Text ([fc7ddcb](https://github.com/cozy/cozy-ui/commit/fc7ddcb))

# [113.5.0](https://github.com/cozy/cozy-ui/compare/v113.4.0...v113.5.0) (2024-11-27)


### Features

* **Icons:** Add CloudPlusOutlined icon ([e66cb72](https://github.com/cozy/cozy-ui/commit/e66cb72))

# [113.4.0](https://github.com/cozy/cozy-ui/compare/v113.3.0...v113.4.0) (2024-11-25)


### Features

* **Actions:** Add viewInDrive ([36bd091](https://github.com/cozy/cozy-ui/commit/36bd091))
* **Icon:** Add folderOpen ([6d72a55](https://github.com/cozy/cozy-ui/commit/6d72a55))

# [113.3.0](https://github.com/cozy/cozy-ui/compare/v113.2.0...v113.3.0) (2024-11-18)


### Features

* **SquareAppIcon:** Hide shortcut badges for a more app like feel ([49d8438](https://github.com/cozy/cozy-ui/commit/49d8438))

# [113.2.0](https://github.com/cozy/cozy-ui/compare/v113.1.0...v113.2.0) (2024-11-14)


### Features

* Add server icon ([88b8161](https://github.com/cozy/cozy-ui/commit/88b8161))

# [113.1.0](https://github.com/cozy/cozy-ui/compare/v113.0.0...v113.1.0) (2024-11-07)


### Bug Fixes

* **ShortcutTile:** Use relative import ([df81357](https://github.com/cozy/cozy-ui/commit/df81357))


### Features

* **Typography:** Add types ([94c9ae6](https://github.com/cozy/cozy-ui/commit/94c9ae6))

# [113.0.0](https://github.com/cozy/cozy-ui/compare/v112.3.0...v113.0.0) (2024-11-06)


### Features

* Remove cozy-harvest-lib ([df104df](https://github.com/cozy/cozy-ui/commit/df104df))


### BREAKING CHANGES

* you do not need anymore cozy-harvest-lib. Please check if you added it in your app only for cozy-ui.

# [112.3.0](https://github.com/cozy/cozy-ui/compare/v112.2.0...v112.3.0) (2024-10-31)


### Features

* Remove unused react-pdf dep ([ae84e89](https://github.com/cozy/cozy-ui/commit/ae84e89))

# [112.2.0](https://github.com/cozy/cozy-ui/compare/v112.1.0...v112.2.0) (2024-10-30)


### Features

* Remove useless cozy-sharing from peer deps ([5ac6a96](https://github.com/cozy/cozy-ui/commit/5ac6a96))

# [112.1.0](https://github.com/cozy/cozy-ui/compare/v112.0.0...v112.1.0) (2024-10-30)


### Features

* Upgrade Bundlemon to 3.1.0 ([e8da4a0](https://github.com/cozy/cozy-ui/commit/e8da4a0))

# [112.0.0](https://github.com/cozy/cozy-ui/compare/v111.21.0...v112.0.0) (2024-10-24)


### Features

* **hooks:** Add useClientErrors from cozy-client ([deb505e](https://github.com/cozy/cozy-ui/commit/deb505e))
* **providers:** Add Encrypted from cozy-viewer ([612cff6](https://github.com/cozy/cozy-ui/commit/612cff6))
* Remove Viewer ([7d2b7ef](https://github.com/cozy/cozy-ui/commit/7d2b7ef))


### BREAKING CHANGES

* if you want to use the Viewer, you must import components from `cozy-viewer`. So replace `import Something from 'cozy-ui/transpiled/react/Viewer/...'` by `import Something from 'cozy-viewer/...'`

# [111.21.0](https://github.com/cozy/cozy-ui/compare/v111.20.0...v111.21.0) (2024-10-21)


### Features

* **ListItemSkeleton:** Add gutters property to mock ListItem behavior ([01ce10a](https://github.com/cozy/cozy-ui/commit/01ce10a))

# [111.20.0](https://github.com/cozy/cozy-ui/compare/v111.19.0...v111.20.0) (2024-10-17)


### Features

* Add tab icon ([4431b22](https://github.com/cozy/cozy-ui/commit/4431b22))

# [111.19.0](https://github.com/cozy/cozy-ui/compare/v111.18.1...v111.19.0) (2024-10-16)


### Bug Fixes

* **SearchBar:** Ref wasn't spread correctly ([15fc5fe](https://github.com/cozy/cozy-ui/commit/15fc5fe))


### Features

* **SearchBar:** Add `onClear` and `disabledFocus` props ([6c8cabf](https://github.com/cozy/cozy-ui/commit/6c8cabf))

## [111.18.1](https://github.com/cozy/cozy-ui/compare/v111.18.0...v111.18.1) (2024-10-14)


### Bug Fixes

* **Dialog:** Classnames wasn't merged if set ([8a9453c](https://github.com/cozy/cozy-ui/commit/8a9453c))
* **FixedDialog:** Bottom divider wasn't fullwidth when small size dialog ([ecceb97](https://github.com/cozy/cozy-ui/commit/ecceb97))

# [111.18.0](https://github.com/cozy/cozy-ui/compare/v111.17.0...v111.18.0) (2024-10-14)


### Features

* **Dialogs:** Spread dialogActions classname to allow override ([fc2c414](https://github.com/cozy/cozy-ui/commit/fc2c414))

# [111.17.0](https://github.com/cozy/cozy-ui/compare/v111.16.0...v111.17.0) (2024-10-14)


### Features

* **CSS:** Add `important` prop on border and overflow class utilities ([eed43c7](https://github.com/cozy/cozy-ui/commit/eed43c7))
* **SearchBar:** Spread components.inputBase.className to InputBase ([b5dd59c](https://github.com/cozy/cozy-ui/commit/b5dd59c))

# [111.16.0](https://github.com/cozy/cozy-ui/compare/v111.15.2...v111.16.0) (2024-10-10)


### Features

* **Icon:** Add `img` tag and `.png` file support ([c1eeb5d](https://github.com/cozy/cozy-ui/commit/c1eeb5d))

## [111.15.2](https://github.com/cozy/cozy-ui/compare/v111.15.1...v111.15.2) (2024-10-09)


### Bug Fixes

* **BottomSheet:** Add safe area and flagship app height to compute toolbar height ([f452eca](https://github.com/cozy/cozy-ui/commit/f452eca))

## [111.15.1](https://github.com/cozy/cozy-ui/compare/v111.15.0...v111.15.1) (2024-10-09)


### Bug Fixes

* Show additional apps only when there ones ([64c6c5e](https://github.com/cozy/cozy-ui/commit/64c6c5e))

# [111.15.0](https://github.com/cozy/cozy-ui/compare/v111.14.0...v111.15.0) (2024-10-09)


### Features

* **Icon:** Add `stop` ([f975a5d](https://github.com/cozy/cozy-ui/commit/f975a5d))

# [111.14.0](https://github.com/cozy/cozy-ui/compare/v111.13.0...v111.14.0) (2024-10-03)


### Features

* **BottomSheet:** Add `hasMinHeightOffset` prop ([0e1af92](https://github.com/cozy/cozy-ui/commit/0e1af92))
* **CozyDialogs:** Add `full` size ([d141068](https://github.com/cozy/cozy-ui/commit/d141068))
* **CozyDialogs:** We can now propagates props to inner components ([01d9d48](https://github.com/cozy/cozy-ui/commit/01d9d48))
* **SearchBar:** Add `auto` size and possibility to control it in the app ([038555f](https://github.com/cozy/cozy-ui/commit/038555f))
* **SearchBar:** Add multiple props to improve component management ([13f8450](https://github.com/cozy/cozy-ui/commit/13f8450))

# [111.13.0](https://github.com/cozy/cozy-ui/compare/v111.12.0...v111.13.0) (2024-09-25)


### Bug Fixes

* **AppTile:** Display the name of the developer instead custom property ([ff428f8](https://github.com/cozy/cozy-ui/commit/ff428f8))
* **AppTile:** Show favorite label also desktop ([6477abe](https://github.com/cozy/cozy-ui/commit/6477abe))
* **I18n:** Allow multiple locales extensions in apps by isolating state ([2bf2645](https://github.com/cozy/cozy-ui/commit/2bf2645))


### Features

* **AppSections:** Rename shortcuts section to additional apps ([3b53853](https://github.com/cozy/cozy-ui/commit/3b53853))

# [111.12.0](https://github.com/cozy/cozy-ui/compare/v111.11.0...v111.12.0) (2024-09-23)


### Features

* Remove `ui.darkmode.enabled` flag condition ([67e67cd](https://github.com/cozy/cozy-ui/commit/67e67cd))

# [111.11.0](https://github.com/cozy/cozy-ui/compare/v111.10.0...v111.11.0) (2024-09-18)


### Features

* Expose `fileToArrayBuffer` from ActionsMenu actions helpers ([72b6e21](https://github.com/cozy/cozy-ui/commit/72b6e21))

# [111.10.0](https://github.com/cozy/cozy-ui/compare/v111.9.0...v111.10.0) (2024-09-16)


### Features

* Add secret in GA deploy script ([67e17f2](https://github.com/cozy/cozy-ui/commit/67e17f2))
* **Badge:** Add `success`, `warning`, `info` colors ([2445e51](https://github.com/cozy/cozy-ui/commit/2445e51))
* Revert adding token, seems not to be the problem ([4898612](https://github.com/cozy/cozy-ui/commit/4898612))
* Try to use GITHUB_TOKEN to deploy ([8a18c13](https://github.com/cozy/cozy-ui/commit/8a18c13))
* Update deploy config to avoid Protected branch update failed error ([5a13cfa](https://github.com/cozy/cozy-ui/commit/5a13cfa))

# [111.9.0](https://github.com/cozy/cozy-ui/compare/v111.8.1...v111.9.0) (2024-09-05)


### Features

* Add markdwon component ([366def6](https://github.com/cozy/cozy-ui/commit/366def6))

## [111.8.1](https://github.com/cozy/cozy-ui/compare/v111.8.0...v111.8.1) (2024-08-28)


### Bug Fixes

* **Alert:** Right action margin wasn't correct ([2e462b3](https://github.com/cozy/cozy-ui/commit/2e462b3))

# [111.8.0](https://github.com/cozy/cozy-ui/compare/v111.7.0...v111.8.0) (2024-08-19)


### Features

* **MobileStepper:** Add cozy design to MUI export ([d6728f8](https://github.com/cozy/cozy-ui/commit/d6728f8))

# [111.7.0](https://github.com/cozy/cozy-ui/compare/v111.6.0...v111.7.0) (2024-08-14)


### Features

* handle shortcuttiles ([e5ff800](https://github.com/cozy/cozy-ui/commit/e5ff800))

# [111.6.0](https://github.com/cozy/cozy-ui/compare/v111.5.0...v111.6.0) (2024-08-14)


### Bug Fixes

* handle auto fixable lint errors ([ec1c677](https://github.com/cozy/cozy-ui/commit/ec1c677))
* manually handle lint errors not auto fixable ([bf9df94](https://github.com/cozy/cozy-ui/commit/bf9df94))


### Features

* Prettier to 2.6 (current implicit version) ([0739fc7](https://github.com/cozy/cozy-ui/commit/0739fc7))
* update lint config ([e9637af](https://github.com/cozy/cozy-ui/commit/e9637af))

# [111.5.0](https://github.com/cozy/cozy-ui/compare/v111.4.0...v111.5.0) (2024-08-13)


### Features

* Reuse travis again since we have build problem with GA ([ebcb925](https://github.com/cozy/cozy-ui/commit/ebcb925))

# [111.4.0](https://github.com/cozy/cozy-ui/compare/v111.3.1...v111.4.0) (2024-08-12)


### Features

* Simplify CI ([4c4badd](https://github.com/cozy/cozy-ui/commit/4c4badd))

## [111.3.1](https://github.com/cozy/cozy-ui/compare/v111.3.0...v111.3.1) (2024-08-12)


### Bug Fixes

* We moved unnecessarily `puppeteer` from devDep to dep ([cc024b9](https://github.com/cozy/cozy-ui/commit/cc024b9))

# [111.3.0](https://github.com/cozy/cozy-ui/compare/v111.2.0...v111.3.0) (2024-08-07)


### Features

* **Buttons:** Support now `default, inherit, secondary` color for Text variant ([b9af84a](https://github.com/cozy/cozy-ui/commit/b9af84a))

# [111.2.0](https://github.com/cozy/cozy-ui/compare/v111.1.1...v111.2.0) (2024-07-25)


### Features

* **CozyTheme:** Add `ignoreCozySettings` prop to bypass settings query ([e49a312](https://github.com/cozy/cozy-ui/commit/e49a312))

## [111.1.1](https://github.com/cozy/cozy-ui/compare/v111.1.0...v111.1.1) (2024-07-18)


### Bug Fixes

* Replace commercial '&' by their equivalents ([4a679d1](https://github.com/cozy/cozy-ui/commit/4a679d1))

# [111.1.0](https://github.com/cozy/cozy-ui/compare/v111.0.0...v111.1.0) (2024-07-17)


### Features

* **Layout:** Use var css instead of stylus var to set Main min-height on mobile ([633f4ad](https://github.com/cozy/cozy-ui/commit/633f4ad))
* **Layout:** Use var css instead of stylus var to set Main min-height on mobile ([d717582](https://github.com/cozy/cozy-ui/commit/d717582))

# [111.0.0](https://github.com/cozy/cozy-ui/compare/v110.8.2...v111.0.0) (2024-07-12)


### Features

* **ExpirationAlert:** Do not display expiration link for foreign file ([dfeaa6e](https://github.com/cozy/cozy-ui/commit/dfeaa6e))
* Upgrade cozy-client to 48.8.0 ([03dbc6a](https://github.com/cozy/cozy-ui/commit/03dbc6a))


### BREAKING CHANGES

* you must have `cozy-client >= 48.8.0`

## [110.8.2](https://github.com/cozy/cozy-ui/compare/v110.8.1...v110.8.2) (2024-07-11)


### Bug Fixes

* **ViewerControls:** children can contain undefined values ([506fd4c](https://github.com/cozy/cozy-ui/commit/506fd4c))

## [110.8.1](https://github.com/cozy/cozy-ui/compare/v110.8.0...v110.8.1) (2024-07-10)


### Bug Fixes

* **PermissionDialog:** Show overflow icon on iOS ([f9f6073](https://github.com/cozy/cozy-ui/commit/f9f6073))

# [110.8.0](https://github.com/cozy/cozy-ui/compare/v110.7.1...v110.8.0) (2024-07-09)


### Features

* **AlertProvider:** Add `duration` prop ([03b2f0e](https://github.com/cozy/cozy-ui/commit/03b2f0e))

## [110.7.1](https://github.com/cozy/cozy-ui/compare/v110.7.0...v110.7.1) (2024-07-09)


### Bug Fixes

* **AlertProvider:** `filled` wasn't the default variant ([c4d545d](https://github.com/cozy/cozy-ui/commit/c4d545d))

# [110.7.0](https://github.com/cozy/cozy-ui/compare/v110.6.0...v110.7.0) (2024-07-09)


### Bug Fixes

* **ActionsMenu/addImageToPdf:** Correct excessive weight when adding img ([ee7e46c](https://github.com/cozy/cozy-ui/commit/ee7e46c))


### Features

* **ActionsMenu/resizeImage:** Remove unnecessary param ([c6d06e8](https://github.com/cozy/cozy-ui/commit/c6d06e8))

# [110.6.0](https://github.com/cozy/cozy-ui/compare/v110.5.0...v110.6.0) (2024-07-08)


### Features

* Add StarOutline icon ([831b793](https://github.com/cozy/cozy-ui/commit/831b793))

# [110.5.0](https://github.com/cozy/cozy-ui/compare/v110.4.0...v110.5.0) (2024-07-04)


### Features

* **Backdrop:** Add `isOver` props ([67e6de7](https://github.com/cozy/cozy-ui/commit/67e6de7))
* **Empty:** Add `componentsProps.icon/title/text/childrenContainer` props ([8d50ee6](https://github.com/cozy/cozy-ui/commit/8d50ee6))
* **IntentDialogOpener:** Add `Component` prop to replace Dialog ([01a4499](https://github.com/cozy/cozy-ui/commit/01a4499))
* **IntentIframe:** Add `iframeProps.setIsLoading` prop to wind it up ([bf0db3d](https://github.com/cozy/cozy-ui/commit/bf0db3d))
* **IntentProvider:** Add provider to deal with intents ([b00b893](https://github.com/cozy/cozy-ui/commit/b00b893))
* **Viewer:** Add BlankPaperViewer view and plug it to blank papers ([41ee4fe](https://github.com/cozy/cozy-ui/commit/41ee4fe))

# [110.4.0](https://github.com/cozy/cozy-ui/compare/v110.3.0...v110.4.0) (2024-07-04)


### Features

* Add TextInfo icon ([25488eb](https://github.com/cozy/cozy-ui/commit/25488eb))

# [110.3.0](https://github.com/cozy/cozy-ui/compare/v110.2.0...v110.3.0) (2024-07-01)


### Features

* **PermissionDialog:** Force icon background to be white ([8c46e64](https://github.com/cozy/cozy-ui/commit/8c46e64))
* **SquareAppIcon:** Force icon background to be white ([1ca2ab7](https://github.com/cozy/cozy-ui/commit/1ca2ab7))

# [110.2.0](https://github.com/cozy/cozy-ui/compare/v110.1.1...v110.2.0) (2024-06-28)


### Features

* Add new categories to appSections locales ([6830ab5](https://github.com/cozy/cozy-ui/commit/6830ab5))

## [110.1.1](https://github.com/cozy/cozy-ui/compare/v110.1.0...v110.1.1) (2024-06-26)


### Bug Fixes

* **Viewer:** On mobile, background and color are now theme responsive ([9da97dc](https://github.com/cozy/cozy-ui/commit/9da97dc))

# [110.1.0](https://github.com/cozy/cozy-ui/compare/v110.0.1...v110.1.0) (2024-06-24)


### Bug Fixes

* Correct status bar overlay for BottomSheet in flagship app ([cd2c0dc](https://github.com/cozy/cozy-ui/commit/cd2c0dc))
* **Intent:** Colors for component to be more dark mode compliant ([2c0bd99](https://github.com/cozy/cozy-ui/commit/2c0bd99))


### Features

* Adapt setFlagshipUI to dark mode ([51019b4](https://github.com/cozy/cozy-ui/commit/51019b4))
* **Modal:** Add theme responsive support ([2168457](https://github.com/cozy/cozy-ui/commit/2168457))
* Remove class creation on body and fix layout ([afdedbe](https://github.com/cozy/cozy-ui/commit/afdedbe))

## [110.0.1](https://github.com/cozy/cozy-ui/compare/v110.0.0...v110.0.1) (2024-06-19)


### Bug Fixes

* Print in Safari ([03bab6b](https://github.com/cozy/cozy-ui/commit/03bab6b))

# [110.0.0](https://github.com/cozy/cozy-ui/compare/v109.2.0...v110.0.0) (2024-06-18)


### Features

* **CozyTheme:** Use `io.cozy.settings` to determine default type ([9c513d4](https://github.com/cozy/cozy-ui/commit/9c513d4))


### BREAKING CHANGES

* **CozyTheme:** To use `<CozyTheme>` properly, you must have permission in your app to get `io.cozy.settings` documents. The experience would be even better with realtime on this doctypes.

# [109.2.0](https://github.com/cozy/cozy-ui/compare/v109.1.1...v109.2.0) (2024-06-17)


### Features

* Add Task icon ([2f9d2bc](https://github.com/cozy/cozy-ui/commit/2f9d2bc))

## [109.1.1](https://github.com/cozy/cozy-ui/compare/v109.1.0...v109.1.1) (2024-06-10)


### Bug Fixes

* **Viewer:** Icon color wasn't correct on file options ([8575332](https://github.com/cozy/cozy-ui/commit/8575332))

# [109.1.0](https://github.com/cozy/cozy-ui/compare/v109.0.2...v109.1.0) (2024-06-10)


### Features

* Add background color on `<body>` ([a2041f2](https://github.com/cozy/cozy-ui/commit/a2041f2))

## [109.0.2](https://github.com/cozy/cozy-ui/compare/v109.0.1...v109.0.2) (2024-06-10)


### Bug Fixes

* **InfosBadge:** Color wasn't theme responsive ([c3cf75e](https://github.com/cozy/cozy-ui/commit/c3cf75e))

## [109.0.1](https://github.com/cozy/cozy-ui/compare/v109.0.0...v109.0.1) (2024-06-06)


### Bug Fixes

* **ExpandedAttributes:** Use Client to get excluded metadata ([1b49153](https://github.com/cozy/cozy-ui/commit/1b49153))

# [109.0.0](https://github.com/cozy/cozy-ui/compare/v108.1.0...v109.0.0) (2024-06-06)


### Bug Fixes

* **Viewer:** Add displayName static property to `BottomSheetHeader` ([2b6dc97](https://github.com/cozy/cozy-ui/commit/2b6dc97))


### Features

* Change translation of `confidentialNumber` ([73e89fe](https://github.com/cozy/cozy-ui/commit/73e89fe))
* Upgrade cozy-sharing peerDeps ([9c2c839](https://github.com/cozy/cozy-ui/commit/9c2c839))


### BREAKING CHANGES

* you must have `cozy-sharing >= 14.1.0`

# [108.1.0](https://github.com/cozy/cozy-ui/compare/v108.0.0...v108.1.0) (2024-06-06)


### Features

* Improve contacts list performances ([bc8bc84](https://github.com/cozy/cozy-ui/commit/bc8bc84))

# [108.0.0](https://github.com/cozy/cozy-ui/compare/v107.4.1...v108.0.0) (2024-06-06)


### Features

* Add flag to activate dark mode ([5df55a8](https://github.com/cozy/cozy-ui/commit/5df55a8))


### BREAKING CHANGES

* you can now use safely `<meta name="color-scheme" content="light dark" />` in your app, and so replace `<meta name="color-scheme" content="only light" />` if necessary.
The light mode is forced by an other way, you can use `ui.darkmode.enabled` flag to enable the dark mode if you want.

## [107.4.1](https://github.com/cozy/cozy-ui/compare/v107.4.0...v107.4.1) (2024-06-05)


### Bug Fixes

* **AppsSection:** Change only ISP wording ([8542e61](https://github.com/cozy/cozy-ui/commit/8542e61))

# [107.4.0](https://github.com/cozy/cozy-ui/compare/v107.3.0...v107.4.0) (2024-06-05)


### Bug Fixes

* **useSetFlagshipUi:** The navbar and statusbar height should be dynamic ([bb931d1](https://github.com/cozy/cozy-ui/commit/bb931d1))


### Features

* **BottomSheet:** Open BottomSheet at minimum height ([53e00bb](https://github.com/cozy/cozy-ui/commit/53e00bb))
* **Viewer:** Open BottomSheet at minimum height in public view ([479f998](https://github.com/cozy/cozy-ui/commit/479f998))

# [107.3.0](https://github.com/cozy/cozy-ui/compare/v107.2.0...v107.3.0) (2024-06-04)


### Features

* Remove jobs for argos on branch master ([a4512d1](https://github.com/cozy/cozy-ui/commit/a4512d1))

# [107.2.0](https://github.com/cozy/cozy-ui/compare/v107.1.0...v107.2.0) (2024-05-29)


### Features

* **IconStack:** The `foregroundIcon` container is not useful ([1895af7](https://github.com/cozy/cozy-ui/commit/1895af7))

# [107.1.0](https://github.com/cozy/cozy-ui/compare/v107.0.0...v107.1.0) (2024-05-29)


### Features

* Add new icons ListMin and MosaicMin ([0418a8f](https://github.com/cozy/cozy-ui/commit/0418a8f))

# [107.0.0](https://github.com/cozy/cozy-ui/compare/v106.9.0...v107.0.0) (2024-05-29)


### Bug Fixes

* **Icon:** FileDuotone icon is now theme responsive ([582ced5](https://github.com/cozy/cozy-ui/commit/582ced5))


### Features

* **AppsSection:** Merge the ISP and telecom categories ([d5d4598](https://github.com/cozy/cozy-ui/commit/d5d4598))
* **packages:** Upgrade cozy-client 46.10.0 to 47.6.0 ([74caa67](https://github.com/cozy/cozy-ui/commit/74caa67))
* **Viewer:** Support for io.cozy.bills ([e3eeb6e](https://github.com/cozy/cozy-ui/commit/e3eeb6e))


### BREAKING CHANGES

* **packages:** you must have `cozy-client >= 47.6.0`

# [106.9.0](https://github.com/cozy/cozy-ui/compare/v106.8.0...v106.9.0) (2024-05-28)


### Features

* **Viewer:** On public view, bottomSheet must be lowered ([277de56](https://github.com/cozy/cozy-ui/commit/277de56))

# [106.8.0](https://github.com/cozy/cozy-ui/compare/v106.7.0...v106.8.0) (2024-05-23)


### Features

* Adjust colors for deprecated Infos and Alert components ([3e01fb9](https://github.com/cozy/cozy-ui/commit/3e01fb9))
* **Icon:** Add Chess icon ([c833a8a](https://github.com/cozy/cozy-ui/commit/c833a8a))
* **Theme:** Add `primaryBackground`, `secondaryBackground`, `successB.` ([49c12e1](https://github.com/cozy/cozy-ui/commit/49c12e1))

# [106.7.0](https://github.com/cozy/cozy-ui/compare/v106.6.0...v106.7.0) (2024-05-21)


### Features

* **ListItem:** Default expanded attributes are chosen if prop undefined ([13e03e5](https://github.com/cozy/cozy-ui/commit/13e03e5))
* **ListItem:** Exclude not expanded attributes from default ones ([105c8c4](https://github.com/cozy/cozy-ui/commit/105c8c4))

# [106.6.0](https://github.com/cozy/cozy-ui/compare/v106.5.0...v106.6.0) (2024-05-16)


### Features

* Adjust style for old component Field and SelectBox ([0b4a907](https://github.com/cozy/cozy-ui/commit/0b4a907))

# [106.5.0](https://github.com/cozy/cozy-ui/compare/v106.4.0...v106.5.0) (2024-05-16)


### Features

* Add description variant for SquareAppIcon ([379f150](https://github.com/cozy/cozy-ui/commit/379f150))
* Simplify making a demo documentation ([229e462](https://github.com/cozy/cozy-ui/commit/229e462))

# [106.4.0](https://github.com/cozy/cozy-ui/compare/v106.3.0...v106.4.0) (2024-05-15)


### Features

* **Flagship:** Mock getFlagshipMetadata if node_env = test ([5411534](https://github.com/cozy/cozy-ui/commit/5411534))

# [106.3.0](https://github.com/cozy/cozy-ui/compare/v106.2.0...v106.3.0) (2024-05-15)


### Features

* **TextField:** Force left text alignment for input ([d3ff3c2](https://github.com/cozy/cozy-ui/commit/d3ff3c2))

# [106.2.0](https://github.com/cozy/cozy-ui/compare/v106.1.1...v106.2.0) (2024-05-14)


### Bug Fixes

* **NestedSelect:** Search bar on desktop mode ([74938d9](https://github.com/cozy/cozy-ui/commit/74938d9))


### Features

* **ListItem/MenuItem:** Break word if text is too long ([6d87b42](https://github.com/cozy/cozy-ui/commit/6d87b42))

## [106.1.1](https://github.com/cozy/cozy-ui/compare/v106.1.0...v106.1.1) (2024-05-14)


### Bug Fixes

* **ActionsMenuWrapper:** Spread ev on menu child clicks ([9b9a5ed](https://github.com/cozy/cozy-ui/commit/9b9a5ed))
* **TextField:** Spread ev on MobileSelect item click ([49a71b0](https://github.com/cozy/cozy-ui/commit/49a71b0))

# [106.1.0](https://github.com/cozy/cozy-ui/compare/v106.0.0...v106.1.0) (2024-05-07)


### Features

* Add uncloud icon ([2dbb1bf](https://github.com/cozy/cozy-ui/commit/2dbb1bf))

# [106.0.0](https://github.com/cozy/cozy-ui/compare/v105.12.0...v106.0.0) (2024-04-25)


### Features

* Remove unused formatLocallyDistanceToNowStrict ([d9b09ca](https://github.com/cozy/cozy-ui/commit/d9b09ca))
* Remove unused package mockdate ([7c123ea](https://github.com/cozy/cozy-ui/commit/7c123ea))
* Update cozy-client ([09ee273](https://github.com/cozy/cozy-ui/commit/09ee273))
* Use expiration date messages from cozy-client ([00cf70a](https://github.com/cozy/cozy-ui/commit/00cf70a))


### BREAKING CHANGES

* formatLocallyDistanceToNowStrict has been removed. Use 'date-fns/formatDistanceToNowStrict' instead.

# [105.12.0](https://github.com/cozy/cozy-ui/compare/v105.11.0...v105.12.0) (2024-04-23)


### Features

* **ContactsListModal:** Add the contact prop to provide its own list ([8652fa6](https://github.com/cozy/cozy-ui/commit/8652fa6))
* **ContactsListModal:** Split query to specific file ([b232fe0](https://github.com/cozy/cozy-ui/commit/b232fe0))

# [105.11.0](https://github.com/cozy/cozy-ui/compare/v105.10.2...v105.11.0) (2024-04-19)


### Features

* **Icon:** Add Relationship icon ([06727bf](https://github.com/cozy/cozy-ui/commit/06727bf))

## [105.10.2](https://github.com/cozy/cozy-ui/compare/v105.10.1...v105.10.2) (2024-04-18)


### Bug Fixes

* **MidEllipsis:** It should not trim strings ([311e92d](https://github.com/cozy/cozy-ui/commit/311e92d))

## [105.10.1](https://github.com/cozy/cozy-ui/compare/v105.10.0...v105.10.1) (2024-04-18)


### Bug Fixes

* **TextField:** Props should not be overriden ([5636cf9](https://github.com/cozy/cozy-ui/commit/5636cf9))

# [105.10.0](https://github.com/cozy/cozy-ui/compare/v105.9.1...v105.10.0) (2024-04-18)


### Bug Fixes

* **Dialog:** Set disableEnforceFocus to true ([969c848](https://github.com/cozy/cozy-ui/commit/969c848))
* **TextField:** Force specific icon component for Select usage ([f14f998](https://github.com/cozy/cozy-ui/commit/f14f998))


### Features

* **TextField:** Use BottomDrawer on mobile for Select input ([20a0030](https://github.com/cozy/cozy-ui/commit/20a0030))

## [105.9.1](https://github.com/cozy/cozy-ui/compare/v105.9.0...v105.9.1) (2024-04-16)


### Bug Fixes

* **MenuItem:** Remove maxWidth and add it on Menu instead ([291c8cd](https://github.com/cozy/cozy-ui/commit/291c8cd))

# [105.9.0](https://github.com/cozy/cozy-ui/compare/v105.8.0...v105.9.0) (2024-04-11)


### Features

* Exclude shared drives dir from filepicker ([c29b26d](https://github.com/cozy/cozy-ui/commit/c29b26d))

# [105.8.0](https://github.com/cozy/cozy-ui/compare/v105.7.0...v105.8.0) (2024-04-09)


### Features

* Add missing proptypes to NestedSelect ([c474ece](https://github.com/cozy/cozy-ui/commit/c474ece))
* Open NestedSelect to a specific element ([8cf959e](https://github.com/cozy/cozy-ui/commit/8cf959e))
* Remove useless code in NestedSelect ([b88450c](https://github.com/cozy/cozy-ui/commit/b88450c))

# [105.7.0](https://github.com/cozy/cozy-ui/compare/v105.6.0...v105.7.0) (2024-04-09)


### Bug Fixes

* Add vertical scroll to sidebar when needed ([9e9e95c](https://github.com/cozy/cozy-ui/commit/9e9e95c))
* update nav.styl after broken lint passed PR ([28333d8](https://github.com/cozy/cozy-ui/commit/28333d8))


### Features

* Add `<NavLimiter />` component ([8c7a14a](https://github.com/cozy/cozy-ui/commit/8c7a14a))
* **ListItem:** Use cozy-client to make ExpandedAttributes label ([eb681e1](https://github.com/cozy/cozy-ui/commit/eb681e1))

# [105.6.0](https://github.com/cozy/cozy-ui/compare/v105.5.0...v105.6.0) (2024-04-03)


### Features

* **ListItem:** Add licenseNumber and confidentialNumber in ExpandedAttr ([4de21ff](https://github.com/cozy/cozy-ui/commit/4de21ff))
* Remove useless Viewer locales ([221a66f](https://github.com/cozy/cozy-ui/commit/221a66f))

# [105.5.0](https://github.com/cozy/cozy-ui/compare/v105.4.0...v105.5.0) (2024-04-02)


### Features

* Update node-polyglot ([fb41dca](https://github.com/cozy/cozy-ui/commit/fb41dca))

# [105.4.0](https://github.com/cozy/cozy-ui/compare/v105.3.1...v105.4.0) (2024-03-29)


### Features

* **Icons:** Add multiple icons for the new qualifications modal ([b5dca90](https://github.com/cozy/cozy-ui/commit/b5dca90))

## [105.3.1](https://github.com/cozy/cozy-ui/compare/v105.3.0...v105.3.1) (2024-03-28)


### Bug Fixes

* Argos screenshots could not be validated ([4cc3a0d](https://github.com/cozy/cozy-ui/commit/4cc3a0d))

# [105.3.0](https://github.com/cozy/cozy-ui/compare/v105.2.1...v105.3.0) (2024-03-27)


### Features

* **resizeImage:** Reduce quality for big image ([2b6cacf](https://github.com/cozy/cozy-ui/commit/2b6cacf))

## [105.2.1](https://github.com/cozy/cozy-ui/compare/v105.2.0...v105.2.1) (2024-03-26)


### Bug Fixes

* **Viewer:** Remove WebviewIntentProvider ([edfdc1d](https://github.com/cozy/cozy-ui/commit/edfdc1d))

# [105.2.0](https://github.com/cozy/cozy-ui/compare/v105.1.0...v105.2.0) (2024-03-21)


### Features

* **Viewer:** Refactor PrintButton and use `ActionsItems` ([8b7a068](https://github.com/cozy/cozy-ui/commit/8b7a068))

# [105.1.0](https://github.com/cozy/cozy-ui/compare/v105.0.2...v105.1.0) (2024-03-21)


### Bug Fixes

* **NestedSelect:** Remove title attribute on modal ([de57aff](https://github.com/cozy/cozy-ui/commit/de57aff))


### Features

* **NestedSelect:** Add ellipsis on modal title ([341db5a](https://github.com/cozy/cozy-ui/commit/341db5a))

## [105.0.2](https://github.com/cozy/cozy-ui/compare/v105.0.1...v105.0.2) (2024-03-20)


### Bug Fixes

* **Viewer:** Events must be limited on the image ([548994d](https://github.com/cozy/cozy-ui/commit/548994d))

## [105.0.1](https://github.com/cozy/cozy-ui/compare/v105.0.0...v105.0.1) (2024-03-19)


### Bug Fixes

* **Viewer:** The Pinch event doesn't have a "tapCount" property ([8cde71d](https://github.com/cozy/cozy-ui/commit/8cde71d))

# [105.0.0](https://github.com/cozy/cozy-ui/compare/v104.3.0...v105.0.0) (2024-03-16)


### Features

* Add all Table components from MUI ([5c6438f](https://github.com/cozy/cozy-ui/commit/5c6438f))


### BREAKING CHANGES

* `Table` component has been deprecated. Use codemods to deal with the change.

```
yarn global add @cozy/codemods
yarn global add jscodeshift@0.13.1
jscodeshift -t $(yarn global dir)/node_modules/@cozy/codemods/src/transforms/transform-ui-deprecated-table.js src babel --ignore-pattern=src/targets/ --extensions js,jsx,tsx --parser tsx
```

# [104.3.0](https://github.com/cozy/cozy-ui/compare/v104.2.0...v104.3.0) (2024-03-13)


### Features

* Add Account illus ([72d249c](https://github.com/cozy/cozy-ui/commit/72d249c))
* Add CreditCardLarge illus ([ee84462](https://github.com/cozy/cozy-ui/commit/ee84462))
* Add PopInside icon ([69cd131](https://github.com/cozy/cozy-ui/commit/69cd131))

# [104.2.0](https://github.com/cozy/cozy-ui/compare/v104.1.0...v104.2.0) (2024-03-12)


### Bug Fixes

* **Viewer:** Adjust toolbar spacing and button size ([6a2f8fe](https://github.com/cozy/cozy-ui/commit/6a2f8fe))


### Features

* **I18n:** Add useExtendI18n to be able to add locales to existing ones ([ad388b4](https://github.com/cozy/cozy-ui/commit/ad388b4))
* **I18n:** Expose polyglot, so can be get with useI18n ([7770e7b](https://github.com/cozy/cozy-ui/commit/7770e7b))
* Update cozy-client to 45.15.0 ([c5f2649](https://github.com/cozy/cozy-ui/commit/c5f2649))
* **Viewer:** Add Print button, based on print action definition ([ba80052](https://github.com/cozy/cozy-ui/commit/ba80052))
* **Viewer:** Add ToolbarButtons component ([e0b014c](https://github.com/cozy/cozy-ui/commit/e0b014c))
* **Viewer:** Add variants on Download/Forward/Sharing buttons ([594b79a](https://github.com/cozy/cozy-ui/commit/594b79a))
* **Viewer:** Add WebviewIntentProvider ([97f28ff](https://github.com/cozy/cozy-ui/commit/97f28ff))
* **Viewer:** Expose Toolbarbutton, FooterActionsButtons and ForwardButton ([2b9130f](https://github.com/cozy/cozy-ui/commit/2b9130f))
* **Viewer:** Modify default buttons on toolbar and footer ([d82013d](https://github.com/cozy/cozy-ui/commit/d82013d))
* **Viewer:** Remove HOC for locals on no viewer DownloadButton ([edda4a9](https://github.com/cozy/cozy-ui/commit/edda4a9))
* **Viewer:** Replace toolbar download button by icon button ([6f59eda](https://github.com/cozy/cozy-ui/commit/6f59eda))
* **Viewer:** Use contact formatting from cozy-client ([eb9c596](https://github.com/cozy/cozy-ui/commit/eb9c596))
* **Viewer:** Use date metadata qualification formatting from cozy-client ([14bc95d](https://github.com/cozy/cozy-ui/commit/14bc95d))
* **Viewer:** Use formatMetadataQualification and METADATA_NAMES from ([450fb74](https://github.com/cozy/cozy-ui/commit/450fb74))
* **Viewer:** Use getMetadataQualificationType from cozy-client ([ae133f4](https://github.com/cozy/cozy-ui/commit/ae133f4))
* **Viewer:** Use information metadata qualification formatting from cozy-client ([1d106ef](https://github.com/cozy/cozy-ui/commit/1d106ef))
* **Viewer:** Use other metadata qualification formatting from cozy-client ([98b6510](https://github.com/cozy/cozy-ui/commit/98b6510))
* **Viewer:** Use useExtendI18n ([d93b97d](https://github.com/cozy/cozy-ui/commit/d93b97d))

# [104.1.0](https://github.com/cozy/cozy-ui/compare/v104.0.0...v104.1.0) (2024-03-12)


### Features

* **ListItem:** Add locales for reference tax numbers ([a7d66d2](https://github.com/cozy/cozy-ui/commit/a7d66d2))

# [104.0.0](https://github.com/cozy/cozy-ui/compare/v103.12.0...v104.0.0) (2024-03-12)


### Bug Fixes

* Color & square props are ignored ([c37ad2f](https://github.com/cozy/cozy-ui/commit/c37ad2f)), closes [/github.com/mui/material-ui/blob/bda562b435a70e3e8f6d7fb04581c6816a5ba0c7/packages/material-ui/src/Snackbar/Snackbar.js#L235](https://github.com//github.com/mui/material-ui/blob/bda562b435a70e3e8f6d7fb04581c6816a5ba0c7/packages/material-ui/src/Snackbar/Snackbar.js/issues/L235) [#L193](https://github.com/cozy/cozy-ui/issues/L193)


### Features

* Add typedef to Alert component ([16f2097](https://github.com/cozy/cozy-ui/commit/16f2097))
* Improve AlertProvider ([723a627](https://github.com/cozy/cozy-ui/commit/723a627))
* Replace ViewerSnackbarProvider by AlertProvider ([374537a](https://github.com/cozy/cozy-ui/commit/374537a))


### BREAKING CHANGES

* The `showAlert` function returned by the `useAlert` hook changes signature.

Also, the `variant` was set to `filled`,
it now takes the default value of `Alert`, i.e. `standard`.

Before:
```
const { showAlert } = useAlert()
showAlert(t('foo.bar'), 'error',)
```

Now:
```
const { showAlert } = useAlert()
showAlert({ message: t('foo.bar'), severity: 'error' })
```

Its options now support Alert component props.
Example:
```
showAlert({
   message: t('foo.bar'),
   severity: 'info',
   icon: [secure],
   color: 'blue',
   square: true
})
```

# [103.12.0](https://github.com/cozy/cozy-ui/compare/v103.11.1...v103.12.0) (2024-03-07)


### Features

* **viewer:** Remove useless locales ([476fe37](https://github.com/cozy/cozy-ui/commit/476fe37))
* **viewer:** Use pinchend & tap events on mobile for download file ([8f4b2e7](https://github.com/cozy/cozy-ui/commit/8f4b2e7))

## [103.11.1](https://github.com/cozy/cozy-ui/compare/v103.11.0...v103.11.1) (2024-03-05)


### Bug Fixes

* Use /medium for PDF thumbnails ([d117ee6](https://github.com/cozy/cozy-ui/commit/d117ee6))

# [103.11.0](https://github.com/cozy/cozy-ui/compare/v103.10.0...v103.11.0) (2024-03-05)


### Features

* **ListItem:** Add `€` on net social amount and pay_sheet number values ([0c9f40f](https://github.com/cozy/cozy-ui/commit/0c9f40f))
* **ListItem:** Add translated pay_sheet flexsearchProps ([e19aa0e](https://github.com/cozy/cozy-ui/commit/e19aa0e))
* **ListItem:** Remove useless expanded attributes ([bd3dd4b](https://github.com/cozy/cozy-ui/commit/bd3dd4b)), closes [/github.com/cozy/mespapiers/blob/16c0b7bfc809518bd1e9fb2d54ad894ab77b74b0/src/helpers/migration/metadata.js#L17](https://github.com//github.com/cozy/mespapiers/blob/16c0b7bfc809518bd1e9fb2d54ad894ab77b74b0/src/helpers/migration/metadata.js/issues/L17)

# [103.10.0](https://github.com/cozy/cozy-ui/compare/v103.9.0...v103.10.0) (2024-03-05)


### Features

* **Viewer:** Add `€` for net social amount and pay_sheet number value ([a8e6800](https://github.com/cozy/cozy-ui/commit/a8e6800))
* **Viewer:** Add translate for reference tax number ([99da6d6](https://github.com/cozy/cozy-ui/commit/99da6d6))

# [103.9.0](https://github.com/cozy/cozy-ui/compare/v103.8.2...v103.9.0) (2024-03-04)


### Bug Fixes

* **ListItem:** Remove `contentAuthor` metadata for expanded attributes ([9f26d7d](https://github.com/cozy/cozy-ui/commit/9f26d7d))


### Features

* **Viewer:** Replace `contentAuthor` by `employerName` info metadata ([abe1ab2](https://github.com/cozy/cozy-ui/commit/abe1ab2))

## [103.8.2](https://github.com/cozy/cozy-ui/compare/v103.8.1...v103.8.2) (2024-02-29)


### Bug Fixes

* **Styles:** Remove import of stylus file with global class creation in it ([41808d7](https://github.com/cozy/cozy-ui/commit/41808d7))

## [103.8.1](https://github.com/cozy/cozy-ui/compare/v103.8.0...v103.8.1) (2024-02-27)


### Bug Fixes

* The background of ListSubHeader should use the default background ([fa58546](https://github.com/cozy/cozy-ui/commit/fa58546))

# [103.8.0](https://github.com/cozy/cozy-ui/compare/v103.7.0...v103.8.0) (2024-02-27)


### Bug Fixes

* **MidEllipsis:** Doesn't ellipsed anymore if not needed ([6830d0c](https://github.com/cozy/cozy-ui/commit/6830d0c))


### Features

* **MidEllipsis:** Remove react-middle-ellipsis lib and flag ([a75d1e8](https://github.com/cozy/cozy-ui/commit/a75d1e8))

# [103.7.0](https://github.com/cozy/cozy-ui/compare/v103.6.2...v103.7.0) (2024-02-26)


### Features

* **ListItem:** Add `netSocialAmount` and `contentAuthor` metadata support ([d54faa6](https://github.com/cozy/cozy-ui/commit/d54faa6))
* **Viewer:** Add `netSocialAmount` and `contentAuthor` metadata support ([63221f4](https://github.com/cozy/cozy-ui/commit/63221f4))

## [103.6.2](https://github.com/cozy/cozy-ui/compare/v103.6.1...v103.6.2) (2024-02-20)


### Bug Fixes

* **Viewer:** All files have konnector block ([a62c95b](https://github.com/cozy/cozy-ui/commit/a62c95b)), closes [#2563](https://github.com/cozy/cozy-ui/issues/2563)

## [103.6.1](https://github.com/cozy/cozy-ui/compare/v103.6.0...v103.6.1) (2024-02-19)


### Bug Fixes

* **CozyDialogs:** Divider for small dialog wasn't fullwidth ([594ec4e](https://github.com/cozy/cozy-ui/commit/594ec4e))

# [103.6.0](https://github.com/cozy/cozy-ui/compare/v103.5.0...v103.6.0) (2024-02-15)


### Features

* Add new translations for fine amount ([d7e681c](https://github.com/cozy/cozy-ui/commit/d7e681c))

# [103.5.0](https://github.com/cozy/cozy-ui/compare/v103.4.0...v103.5.0) (2024-02-15)


### Features

* **Snackbar:** Change position from `top` to `bottom` on desktop ([9278e06](https://github.com/cozy/cozy-ui/commit/9278e06))

# [103.4.0](https://github.com/cozy/cozy-ui/compare/v103.3.1...v103.4.0) (2024-02-15)


### Features

* Add new translations for fidelity card number ([8288587](https://github.com/cozy/cozy-ui/commit/8288587))

## [103.3.1](https://github.com/cozy/cozy-ui/compare/v103.3.0...v103.3.1) (2024-02-15)


### Bug Fixes

* **MidEllipsis:** Element width was incorrect on Safari ([e5d4b5a](https://github.com/cozy/cozy-ui/commit/e5d4b5a))

# [103.3.0](https://github.com/cozy/cozy-ui/compare/v103.2.0...v103.3.0) (2024-02-15)


### Features

* **OutlinedInput:** Adjust styles according to specs ([ca960b2](https://github.com/cozy/cozy-ui/commit/ca960b2))
* **ProgressionBanner:** Adjust background color ([d3b9c3e](https://github.com/cozy/cozy-ui/commit/d3b9c3e))
* **Theme:** Adjust border opacity and contrastBackgroundColor ([346789c](https://github.com/cozy/cozy-ui/commit/346789c))
* **Tile:** Adjust secondary background color ([6432d7a](https://github.com/cozy/cozy-ui/commit/6432d7a))

# [103.2.0](https://github.com/cozy/cozy-ui/compare/v103.1.1...v103.2.0) (2024-02-13)


### Features

* **Viewer:** Changing the behavior of the edit action ([3308336](https://github.com/cozy/cozy-ui/commit/3308336))

## [103.1.1](https://github.com/cozy/cozy-ui/compare/v103.1.0...v103.1.1) (2024-02-09)


### Bug Fixes

* Stop propagation of event ([167e50b](https://github.com/cozy/cozy-ui/commit/167e50b))

# [103.1.0](https://github.com/cozy/cozy-ui/compare/v103.0.0...v103.1.0) (2024-02-07)


### Bug Fixes

* **Filename:** Adjust style and DOM structure ([7f000a6](https://github.com/cozy/cozy-ui/commit/7f000a6))


### Features

* **MidEllipsis:** Use `ui.midellipsis-lib.enabled` flag for better one ([b7b484e](https://github.com/cozy/cozy-ui/commit/b7b484e))
* **Packages:** Add react-middle-ellipsis package ([a8991d9](https://github.com/cozy/cozy-ui/commit/a8991d9))

# [103.0.0](https://github.com/cozy/cozy-ui/compare/v102.2.1...v103.0.0) (2024-02-06)


### Features

* Add Popover and Popper from Mui ([e24016c](https://github.com/cozy/cozy-ui/commit/e24016c))


### BREAKING CHANGES

* Replace old Popover by Mui Popover. If you are using `import Popover from 'cozy-ui/transpiled/react/Popover'` in your app, see Mui documentation for migration.

## [102.2.1](https://github.com/cozy/cozy-ui/compare/v102.2.0...v102.2.1) (2024-01-31)


### Bug Fixes

* Use navigator.clipboard instead of copy-text-to-clipboard ([ae42cb9](https://github.com/cozy/cozy-ui/commit/ae42cb9))

# [102.2.0](https://github.com/cozy/cozy-ui/compare/v102.1.1...v102.2.0) (2024-01-29)


### Features

* **Viewer:** Add isPublic prop for manage panel blocks displayed ([7f8668a](https://github.com/cozy/cozy-ui/commit/7f8668a))

## [102.1.1](https://github.com/cozy/cozy-ui/compare/v102.1.0...v102.1.1) (2024-01-29)


### Bug Fixes

* **BottomSheet:** Default offset value wasn't good if flagship immersive [secure] ([b1551d2](https://github.com/cozy/cozy-ui/commit/b1551d2))

# [102.1.0](https://github.com/cozy/cozy-ui/compare/v102.0.0...v102.1.0) (2024-01-25)


### Features

* **Action:** Print can now deal with multiple docs ([ee5695d](https://github.com/cozy/cozy-ui/commit/ee5695d))
* Add pdf-lib package ([9b363e1](https://github.com/cozy/cozy-ui/commit/9b363e1))

# [102.0.0](https://github.com/cozy/cozy-ui/compare/v101.2.0...v102.0.0) (2024-01-23)


### Bug Fixes

* **ActionsMenuItem:** Props `t`, `f`, `lang` was spread to DOM element ([3636fe3](https://github.com/cozy/cozy-ui/commit/3636fe3))
* Func `getOnlyNeededActions` wasn't dealing with `divider` as `hr` ([ec4acf6](https://github.com/cozy/cozy-ui/commit/ec4acf6))


### Features

* **Actions:** Add `others` ([0186834](https://github.com/cozy/cozy-ui/commit/0186834))
* **ActionsBar:** Add this new component ([d80e3cf](https://github.com/cozy/cozy-ui/commit/d80e3cf))
* **ActionsItems:** Add `component` prop that manages the display ([db16d71](https://github.com/cozy/cozy-ui/commit/db16d71))
* **ActionsItems:** Add `webviewIntent` in actions ([a64595b](https://github.com/cozy/cozy-ui/commit/a64595b))
* **ActionsItems:** Spread the action to the displayed component ([a0a9aa4](https://github.com/cozy/cozy-ui/commit/a0a9aa4))
* **ActionsMenu:** Replace `doc` prop by `docs` ([1049809](https://github.com/cozy/cozy-ui/commit/1049809))
* **ActionsMenu:** Use own locales and add `getActionsI18n()` ([351595e](https://github.com/cozy/cozy-ui/commit/351595e))
* **I18n:** Add `getI18n()` that work like `useI18n` but without React ([4b65a35](https://github.com/cozy/cozy-ui/commit/4b65a35))
* **Icon:** Prop `icon` no longer required + can use Icon comp ([3bd5b9b](https://github.com/cozy/cozy-ui/commit/3bd5b9b))
* **SelectionBar:** Deprecates the component ([6e72491](https://github.com/cozy/cozy-ui/commit/6e72491))


### BREAKING CHANGES

* **ActionsMenu:** When using ActionsMenu, we no longer imply we deal with one single document, but several documents. Who can do more can do less. Beside, `disabled` on actions is no longer a boolean but a function. So:
- on `<ActionsMenu />` replace `doc` prop by `docs` and provide an array instead of object
- on actions, `disabled` must be a func instead of a boolean

# [101.2.0](https://github.com/cozy/cozy-ui/compare/v101.1.1...v101.2.0) (2024-01-19)


### Bug Fixes

* Translation into CoachCO2 paywall ([2efa596](https://github.com/cozy/cozy-ui/commit/2efa596))


### Features

* **ContactsList:** Show myself always at the top of the list ([c4bd940](https://github.com/cozy/cozy-ui/commit/c4bd940))

## [101.1.1](https://github.com/cozy/cozy-ui/compare/v101.1.0...v101.1.1) (2024-01-11)


### Bug Fixes

* The createNodeWithThemeCssVars must return null in test env ([a1ec359](https://github.com/cozy/cozy-ui/commit/a1ec359))

# [101.1.0](https://github.com/cozy/cozy-ui/compare/v101.0.0...v101.1.0) (2024-01-10)


### Features

* Add growth icon ([6b9605f](https://github.com/cozy/cozy-ui/commit/6b9605f))

# [101.0.0](https://github.com/cozy/cozy-ui/compare/v100.2.0...v101.0.0) (2024-01-10)


### Bug Fixes

* **DeprecatedDivider:** Use responsive theme instead of light theme ([2c51cf6](https://github.com/cozy/cozy-ui/commit/2c51cf6))
* **Theme:** Move global background-color and color from `body` to app node ([53a1b02](https://github.com/cozy/cozy-ui/commit/53a1b02))
* **Theme:** Shadows are now relative to the theme ([8477d9c](https://github.com/cozy/cozy-ui/commit/8477d9c))


### Features

* Add dark mode ([cc1db83](https://github.com/cozy/cozy-ui/commit/cc1db83))
* Add useMediaQuery hook ([f9edb8e](https://github.com/cozy/cozy-ui/commit/f9edb8e))
* **CSS:** Rename CozyTheme--xxx classe into CozyTheme--light-xxx ([e3b98ff](https://github.com/cozy/cozy-ui/commit/e3b98ff))
* Deal with useCozyTheme BC ([7a83553](https://github.com/cozy/cozy-ui/commit/7a83553))
* **MuiCozyTheme:** Introduce `type` prop in addition to `variant` ([1d1f053](https://github.com/cozy/cozy-ui/commit/1d1f053))
* Remove some css vars ([ffc71dc](https://github.com/cozy/cozy-ui/commit/ffc71dc))
* Rename `theme` to `variant` when using `useCozyTheme` ([4a88038](https://github.com/cozy/cozy-ui/commit/4a88038))
* **Theme:** Create specific node to hold theme css variables ([27f8995](https://github.com/cozy/cozy-ui/commit/27f8995))
* Use dark mode in CozyTheme, docs and tests ([fe25d07](https://github.com/cozy/cozy-ui/commit/fe25d07))


### BREAKING CHANGES

* - Remove some css vars. You should use semantic var instead. List of removed css vars :

```
--invertedBackgroundColor
--invertedContrastTextColor
--spinnerColor
--linkColor
--linkTextDecoration
--linkColorActive
--invertedTabsActiveTextColor
--invertedTabsInactiveTextColor
--invertedTabsIndicatorColor
--invertedTabsBackgroundColor
--regularButtonPrimaryColor
--regularButtonSecondaryColor
--regularButtonActiveColor
--regularButtonConstrastColor
--secondaryButtonPrimaryColor
--secondaryButtonSecondaryColor
--secondaryButtonActiveColor
--secondaryButtonContrastColor
--dividerColor2
--iconColor
--textIconColor
--actionMenuIconColor
--neutralBackground
--buttonTextTransform
--buttonBorderRadius
--alertErrorColor
--alertErrorBackgroundColor
--alertSuccessColor
--alertSuccessBackgroundColor
--alertInfoColor
--alertInfoBackgroundColor
```
* - `useCozyTheme()` return now an object with `type` and `variant`. You must replace `const theme = useCozyTheme()` by `const { variant } = useCozyTheme()`
- you can add `<meta name="color-scheme" content="only light" />` in your `index.ejs` app file to force Light Mode if Dark Mode not fully supported by your app.
* **MuiCozyTheme:** You can't now longer rely on `theme.palette.type` to determine `normal` or `inverted` theme, you have to use `theme.palette.variant` instead.
* **CSS:** if you want to get or override css var, you need to do it on new classes, see below:
`CozyTheme--normal` -> `CozyTheme--light-normal`
`CozyTheme--inverted` -> `CozyTheme--light-inverted`

# [100.2.0](https://github.com/cozy/cozy-ui/compare/v100.1.0...v100.2.0) (2023-12-22)


### Features

* Add MaxDaysToCapturePaywall component ([8b6bce6](https://github.com/cozy/cozy-ui/commit/8b6bce6))

# [100.1.0](https://github.com/cozy/cozy-ui/compare/v100.0.0...v100.1.0) (2023-12-18)


### Features

* **Icon:** Add support icon ([06eacfb](https://github.com/cozy/cozy-ui/commit/06eacfb))

# [100.0.0](https://github.com/cozy/cozy-ui/compare/v99.0.4...v100.0.0) (2023-12-15)


### Features

* **Paywall:** Add IAP support ([7b54299](https://github.com/cozy/cozy-ui/commit/7b54299))
* Remove useInstance helper ([01ec4de](https://github.com/cozy/cozy-ui/commit/01ec4de))
* Update cozy-client from 45.0.0 to 45.1.0 ([8f5ce38](https://github.com/cozy/cozy-ui/commit/8f5ce38))


### BREAKING CHANGES

* **Paywall:** To check if IAP is available, you need to wrap your Paywall into a `WebviewContext` component
```
import { WebviewIntentProvider } from 'cozy-intent'

<WebviewIntentProvider>
  <Paywall />
</WebviewIntentProvider>
```
* you must have

## [99.0.4](https://github.com/cozy/cozy-ui/compare/v99.0.3...v99.0.4) (2023-12-14)


### Bug Fixes

* **BottomSheet:** Did not rerender correctly after a change to children ([4d97075](https://github.com/cozy/cozy-ui/commit/4d97075))
* **NestedSelect:** Remove useless hack to force rerender when in BottomSheet ([0cbe62f](https://github.com/cozy/cozy-ui/commit/0cbe62f))

## [99.0.3](https://github.com/cozy/cozy-ui/compare/v99.0.2...v99.0.3) (2023-12-13)


### Bug Fixes

* **Viewer:** Adjust style when no thumbnail but with bottomSheet ([06dcf25](https://github.com/cozy/cozy-ui/commit/06dcf25))

## [99.0.2](https://github.com/cozy/cozy-ui/compare/v99.0.1...v99.0.2) (2023-12-12)


### Bug Fixes

* **Viewer:** Remove vertical scrollbar in info panel when not necessary ([86715e1](https://github.com/cozy/cozy-ui/commit/86715e1))

## [99.0.1](https://github.com/cozy/cozy-ui/compare/v99.0.0...v99.0.1) (2023-12-12)


### Bug Fixes

* **Viewer:** InformationPanel doesn't use Drawer anymore ([10ad0c6](https://github.com/cozy/cozy-ui/commit/10ad0c6))

# [99.0.0](https://github.com/cozy/cozy-ui/compare/v98.2.0...v99.0.0) (2023-12-12)


### Features

* Add `u-dc` utility css class to force `display: contents` ([700df67](https://github.com/cozy/cozy-ui/commit/700df67))
* **CozyTheme:** Add ignoreItself prop (add `u-dc` css class) ([8c82390](https://github.com/cozy/cozy-ui/commit/8c82390))


### BREAKING CHANGES

* **CozyTheme:** `CozyTheme` use now `display: contents` by default so as not to change the style of the page, since it's just a wrapper that supports styles and nothing else. If this causes problems in the structure of your app, you can always revert to the previous state by setting `<CozyTheme ignoreItself={[secure]}>`.

# [98.2.0](https://github.com/cozy/cozy-ui/compare/v98.1.1...v98.2.0) (2023-12-07)


### Features

* **ActionsMenu:** Add print action ([82d918d](https://github.com/cozy/cozy-ui/commit/82d918d))

## [98.1.1](https://github.com/cozy/cozy-ui/compare/v98.1.0...v98.1.1) (2023-12-06)


### Bug Fixes

* Add default values if flagship var not set ([8c14961](https://github.com/cozy/cozy-ui/commit/8c14961))

# [98.1.0](https://github.com/cozy/cozy-ui/compare/v98.0.0...v98.1.0) (2023-12-05)


### Features

* **NestedSelect:** A header can be passed for specifics option children ([ad4606d](https://github.com/cozy/cozy-ui/commit/ad4606d))
* **NestedSelect:** Add `level` arg at option.childrenHeader function ([5c48e2b](https://github.com/cozy/cozy-ui/commit/5c48e2b))

# [98.0.0](https://github.com/cozy/cozy-ui/compare/v97.2.1...v98.0.0) (2023-12-01)


### Features

* **ForwardButton:** Add `onClick` prop ([a35d3b1](https://github.com/cozy/cozy-ui/commit/a35d3b1))
* Upgrade cozy-client to 45.0.0 ([eb1b99e](https://github.com/cozy/cozy-ui/commit/eb1b99e))


### BREAKING CHANGES

* you must have `cozy-client >= 45.0.0`

## [97.2.1](https://github.com/cozy/cozy-ui/compare/v97.2.0...v97.2.1) (2023-11-30)


### Bug Fixes

* **Modals:** Use correct css var for zIndex ([b1317a3](https://github.com/cozy/cozy-ui/commit/b1317a3))
* **MuiTheme:** Remove direct call to getCssVariableValue and use css var instead ([bc09ee7](https://github.com/cozy/cozy-ui/commit/bc09ee7))

# [97.2.0](https://github.com/cozy/cozy-ui/compare/v97.1.0...v97.2.0) (2023-11-29)


### Bug Fixes

* **PointerAlert:** Reserve space for arrow ([3d7e4b4](https://github.com/cozy/cozy-ui/commit/3d7e4b4))


### Features

* **PointerAlert:** Make arrow position customisable ([2ed2cac](https://github.com/cozy/cozy-ui/commit/2ed2cac))

# [97.1.0](https://github.com/cozy/cozy-ui/compare/v97.0.0...v97.1.0) (2023-11-28)


### Bug Fixes

* **Alert:** Adjust colors ([29a3b80](https://github.com/cozy/cozy-ui/commit/29a3b80))


### Features

* **MuiPalette:** Add `theme.palette.background.contrastOpacity` ([a09926b](https://github.com/cozy/cozy-ui/commit/a09926b))
* **PointerAlert:** Add this new component based on Alert ([9d73f68](https://github.com/cozy/cozy-ui/commit/9d73f68))

# [97.0.0](https://github.com/cozy/cozy-ui/compare/v96.2.0...v97.0.0) (2023-11-28)


### Features

* Change Secondary color values ([7085cdf](https://github.com/cozy/cozy-ui/commit/7085cdf))


### BREAKING CHANGES

* Secondary color was previously red like error color. You should not be very impacted by this change. Here's what you should be concerned about:
- for `IconButton` and `Typography`: use `color="error"` instead of `color="secondary"`
- for `Tabs` make sure you are using `indicatorColor="primary"` and `textColor="primary"`

# [96.2.0](https://github.com/cozy/cozy-ui/compare/v96.1.1...v96.2.0) (2023-11-28)


### Features

* **NestedSelect:** Add `header` and `childrenHeader` props on `options` ([bf31c73](https://github.com/cozy/cozy-ui/commit/bf31c73))
* **NestedSelect:** Title is no longer required ([6a776cf](https://github.com/cozy/cozy-ui/commit/6a776cf))

## [96.1.1](https://github.com/cozy/cozy-ui/compare/v96.1.0...v96.1.1) (2023-11-27)


### Bug Fixes

* Improve IllustrationDialog layout in native ([2946e9d](https://github.com/cozy/cozy-ui/commit/2946e9d))

# [96.1.0](https://github.com/cozy/cozy-ui/compare/v96.0.0...v96.1.0) (2023-11-24)


### Features

* Add TrashDuotone icon ([b3b26b5](https://github.com/cozy/cozy-ui/commit/b3b26b5))

# [96.0.0](https://github.com/cozy/cozy-ui/compare/v95.11.1...v96.0.0) (2023-11-23)


### Bug Fixes

* **Body:** Use correct css var for color and bg color ([502234c](https://github.com/cozy/cozy-ui/commit/502234c))
* **Checkbox:** Remove useless css properties for inverted theme ([57e3f10](https://github.com/cozy/cozy-ui/commit/57e3f10))
* **FormLabel:** Remove useless css properties for inverted theme ([5014ba0](https://github.com/cozy/cozy-ui/commit/5014ba0))
* **Nav:** Replace css var to be theme responsive ([580a1ca](https://github.com/cozy/cozy-ui/commit/580a1ca))
* **Sidebar:** Use `defaultBackgroundColor` instead of `paleGrey bg color` ([2e3c378](https://github.com/cozy/cozy-ui/commit/2e3c378))
* **Theme:** Replace `white` by theme.palette.common.white ([8e6e4ee](https://github.com/cozy/cozy-ui/commit/8e6e4ee))
* **TooltIp:** Remove useless css properties ([7c62cd1](https://github.com/cozy/cozy-ui/commit/7c62cd1))


### Features

* Remove `navTextColor`, `navTextActiveColor`, `navTextHoverColor` ([e8aba76](https://github.com/cozy/cozy-ui/commit/e8aba76))
* Remove palette.grey[0] from Mui palette ([9b8e53f](https://github.com/cozy/cozy-ui/commit/9b8e53f))


### BREAKING CHANGES

* You should replace css var like this :
- `--navTextColor` -> `--actionColorActive`
- `--navTextActiveColor` -> `--primaryTextColor`
- `--navTextHoverColor` -> `--actionColorActive`
* You must use `palette.common.white` instead of `palette.grey[0]`

## [95.11.1](https://github.com/cozy/cozy-ui/compare/v95.11.0...v95.11.1) (2023-11-20)


### Bug Fixes

* **BottomSheet:** Did not compare peek heights correctly ([600c430](https://github.com/cozy/cozy-ui/commit/600c430))
* **BottomSheet:** Did not set default currentIndex correctly ([e22c482](https://github.com/cozy/cozy-ui/commit/e22c482))
* **BottomSheet:** Did not set topPosition and snapIndex correctly ([c23ee5a](https://github.com/cozy/cozy-ui/commit/c23ee5a))

# [95.11.0](https://github.com/cozy/cozy-ui/compare/v95.10.0...v95.11.0) (2023-11-20)


### Features

* Add missing `bicNumber` attribute ([ed37277](https://github.com/cozy/cozy-ui/commit/ed37277))
* Remove last occurence of `mespapiers.migrated.metadata` flag ([11c3147](https://github.com/cozy/cozy-ui/commit/11c3147))

# [95.10.0](https://github.com/cozy/cozy-ui/compare/v95.9.0...v95.10.0) (2023-11-14)


### Bug Fixes

* **BottomSheet:** Content was not displayed correctly with toolbar ([97e3198](https://github.com/cozy/cozy-ui/commit/97e3198))


### Features

* **NestedSelect:** Add `componentsProps` prop to spread to bottomsheet ([11af87c](https://github.com/cozy/cozy-ui/commit/11af87c))

# [95.9.0](https://github.com/cozy/cozy-ui/compare/v95.8.0...v95.9.0) (2023-11-13)


### Features

* Add content push to IllustrationDialog ([4880f78](https://github.com/cozy/cozy-ui/commit/4880f78))

# [95.8.0](https://github.com/cozy/cozy-ui/compare/v95.7.0...v95.8.0) (2023-11-09)


### Features

* Add pro category to Sections translation ([485c7c4](https://github.com/cozy/cozy-ui/commit/485c7c4))

# [95.7.0](https://github.com/cozy/cozy-ui/compare/v95.6.0...v95.7.0) (2023-11-07)


### Features

* Use the new onHide/onShowCross provided by cozy-interapp ([eb3ca57](https://github.com/cozy/cozy-ui/commit/eb3ca57))

# [95.6.0](https://github.com/cozy/cozy-ui/compare/v95.5.0...v95.6.0) (2023-10-30)


### Bug Fixes

* Update AllowLocationDialog to fit Play Store needs ([3a00bd2](https://github.com/cozy/cozy-ui/commit/3a00bd2))


### Features

* **Empty:** Accept now <Icon />, <img> and <svg> as icon prop value ([d13cf26](https://github.com/cozy/cozy-ui/commit/d13cf26))

# [95.5.0](https://github.com/cozy/cozy-ui/compare/v95.4.0...v95.5.0) (2023-10-24)


### Features

* **Empty:** Add centered props, max width and paddings ([8c03660](https://github.com/cozy/cozy-ui/commit/8c03660))

# [95.4.0](https://github.com/cozy/cozy-ui/compare/v95.3.0...v95.4.0) (2023-10-23)


### Bug Fixes

* **ActionsMenu:** ActionsMenuMobileHeader was unnecessarily in DOM on desktop ([805a030](https://github.com/cozy/cozy-ui/commit/805a030))
* **Menu, ActionsMenu:** The margins between elements were not as expected ([e021fdc](https://github.com/cozy/cozy-ui/commit/e021fdc))


### Features

* **ActionsMenuItem:** Add `cozyActionsMenuItem` class to be able to target it ([fcd6dfa](https://github.com/cozy/cozy-ui/commit/fcd6dfa))
* **ListItem:** Add min heights ([ceaba86](https://github.com/cozy/cozy-ui/commit/ceaba86))
* **ListItemIcon:** Add `cozyListItemIcon` class to be able to target it ([f0b218f](https://github.com/cozy/cozy-ui/commit/f0b218f))

# [95.3.0](https://github.com/cozy/cozy-ui/compare/v95.2.0...v95.3.0) (2023-10-18)


### Bug Fixes

* **BottomSheet:** IsTopPosition wasn't set if condition [secure] ([4ae9ac0](https://github.com/cozy/cozy-ui/commit/4ae9ac0))


### Features

* **BottomSheet:** Add rerendering content compliancy ([c93efb2](https://github.com/cozy/cozy-ui/commit/c93efb2))
* **NestedSelect:** Rerender BottomSheet if content change ([b26e6bd](https://github.com/cozy/cozy-ui/commit/b26e6bd))

# [95.2.0](https://github.com/cozy/cozy-ui/compare/v95.1.0...v95.2.0) (2023-10-11)


### Features

* Add ListSkeleton and ListItemSkeleton components ([742ec65](https://github.com/cozy/cozy-ui/commit/742ec65))

# [95.1.0](https://github.com/cozy/cozy-ui/compare/v95.0.0...v95.1.0) (2023-10-06)


### Features

* Add AllowLocationDialog in SpecificDialogs ([1843f63](https://github.com/cozy/cozy-ui/commit/1843f63))

# [95.0.0](https://github.com/cozy/cozy-ui/compare/v94.1.0...v95.0.0) (2023-10-03)


### Features

* **Modal:** Re-export Modal component ([1ad81f6](https://github.com/cozy/cozy-ui/commit/1ad81f6))
* **Viewer:** Use Modal by default instead Overlay in app ([7510557](https://github.com/cozy/cozy-ui/commit/7510557))


### BREAKING CHANGES

* **Viewer:** The Viewer is now wrapped with
a Modal by default.
You can remove the deprecated `Overlay` component
(which wraps the `Viewer` component) from your applications.
Or if you want to keep your implementation,
please use the `disableModal` props
on your `Viewer` components.

# [94.1.0](https://github.com/cozy/cozy-ui/compare/v94.0.0...v94.1.0) (2023-10-02)


### Features

* **NestedSelect:** Add NestedSelectResponsive and BottomSheet ([d1659fe](https://github.com/cozy/cozy-ui/commit/d1659fe))

# [94.0.0](https://github.com/cozy/cozy-ui/compare/v93.5.0...v94.0.0) (2023-10-02)


### Bug Fixes

* **ContactsList:** Center the spinner when fetching data ([52791a1](https://github.com/cozy/cozy-ui/commit/52791a1))
* **ContactsList:** Remove padding on cells ([bb6c237](https://github.com/cozy/cozy-ui/commit/bb6c237))


### Features

* **ContactsListModal:** Use default text on search, add button, result ([652d52f](https://github.com/cozy/cozy-ui/commit/652d52f))
* **getRandomUUID:** Returns something even without crypto API ([be65396](https://github.com/cozy/cozy-ui/commit/be65396))


### BREAKING CHANGES

* **ContactsListModal:** If you don't want any text in `ContactsListModal` for search input, add button and empty result, use respectively these props : `placeholder={[secure]}, addContactLabel={[secure]}, emptyMessage={[secure]}` instead of `undefined` values

# [93.5.0](https://github.com/cozy/cozy-ui/compare/v93.4.0...v93.5.0) (2023-09-29)


### Features

* **Viewer:** On mobile, the title benefits well from the midEllipsis ([5bfd8b3](https://github.com/cozy/cozy-ui/commit/5bfd8b3))

# [93.4.0](https://github.com/cozy/cozy-ui/compare/v93.3.0...v93.4.0) (2023-09-28)


### Features

* Add Alert provider ([ebccf42](https://github.com/cozy/cozy-ui/commit/ebccf42))

# [93.3.0](https://github.com/cozy/cozy-ui/compare/v93.2.0...v93.3.0) (2023-09-28)


### Features

* **Icon:** Add LabelOutlined ([b0efd5a](https://github.com/cozy/cozy-ui/commit/b0efd5a))

# [93.2.0](https://github.com/cozy/cozy-ui/compare/v93.1.1...v93.2.0) (2023-09-22)


### Features

* **NestedSelectModal:** The dialog must be centered ([6d4447f](https://github.com/cozy/cozy-ui/commit/6d4447f))

## [93.1.1](https://github.com/cozy/cozy-ui/compare/v93.1.0...v93.1.1) (2023-09-18)


### Bug Fixes

* Cozy-bar elements must appairs above the UploadQueue ([b6a2c92](https://github.com/cozy/cozy-ui/commit/b6a2c92))
* **z-index:** Remove comment that no longer makes sense ([a250037](https://github.com/cozy/cozy-ui/commit/a250037)), closes [/github.com/cozy/cozy-bar/blob/71a45f8e73601861f4e312e27bb9b5cc1b149f17/src/styles/bar.css#L5](https://github.com//github.com/cozy/cozy-bar/blob/71a45f8e73601861f4e312e27bb9b5cc1b149f17/src/styles/bar.css/issues/L5)

# [93.1.0](https://github.com/cozy/cozy-ui/compare/v93.0.1...v93.1.0) (2023-09-15)


### Features

* **NestedSelect:** Manage ellipsis ([adbabc9](https://github.com/cozy/cozy-ui/commit/adbabc9))

## [93.0.1](https://github.com/cozy/cozy-ui/compare/v93.0.0...v93.0.1) (2023-09-14)


### Bug Fixes

* **Checkbox:** Label wasn't spread to aria-label ([ffacda6](https://github.com/cozy/cozy-ui/commit/ffacda6))
* **Dialog:** Remove usage of RemoveScroll ([0c4cf1e](https://github.com/cozy/cozy-ui/commit/0c4cf1e))
* **TextField:** Remove error log because of wrong style override ([8c58b1f](https://github.com/cozy/cozy-ui/commit/8c58b1f))

# [93.0.0](https://github.com/cozy/cozy-ui/compare/v92.4.0...v93.0.0) (2023-09-14)


### Features

* **CozyTheme:** Move it into providers folder ([c3cf47e](https://github.com/cozy/cozy-ui/commit/c3cf47e))
* **I18n:** Move it into providers folder ([191f2d4](https://github.com/cozy/cozy-ui/commit/191f2d4))
* **useBreakpoints:** Move it into providers folder ([4d5e882](https://github.com/cozy/cozy-ui/commit/4d5e882))


### BREAKING CHANGES

* **I18n:** `I18n` and relative tools has been moved. Use codemods to deal with the change.

```
yarn global add @cozy/codemods
yarn global add jscodeshift@0.13.1
jscodeshift -t $(yarn global dir)/node_modules/@cozy/codemods/src/transforms/transform-ui-providers-imports.js src babel --ignore-pattern=src/targets/ --extensions js,jsx,tsx --parser tsx
```
* **useBreakpoints:** `useBreakpoints` has been moved. Use codemods to deal with the change.
* **CozyTheme:** `CozyTheme` has been moved. Use codemods to deal with the change.

# [92.4.0](https://github.com/cozy/cozy-ui/compare/v92.3.0...v92.4.0) (2023-09-13)


### Features

* Add cocktail, work and sport-bag icons ([62ee735](https://github.com/cozy/cozy-ui/commit/62ee735))

# [92.3.0](https://github.com/cozy/cozy-ui/compare/v92.2.0...v92.3.0) (2023-09-12)


### Features

* Add BIC number attribute ([c5e94f6](https://github.com/cozy/cozy-ui/commit/c5e94f6))

# [92.2.0](https://github.com/cozy/cozy-ui/compare/v92.1.0...v92.2.0) (2023-09-11)


### Bug Fixes

* Color of RightArrow icon ([ad5cc6b](https://github.com/cozy/cozy-ui/commit/ad5cc6b))
* **ItemRow:** In ListItem, Icon & Radio should be wrap in ListItemIcon ([6aaa10a](https://github.com/cozy/cozy-ui/commit/6aaa10a))
* The last ItemRow must not have a Divider ([0525a4c](https://github.com/cozy/cozy-ui/commit/0525a4c))


### Features

* Add multiple icons ([b7bf028](https://github.com/cozy/cozy-ui/commit/b7bf028))
* **ItemRow:** Add information text ([7d3207c](https://github.com/cozy/cozy-ui/commit/7d3207c))
* **ItemRow:** Add secondary actions ([2773d91](https://github.com/cozy/cozy-ui/commit/2773d91))
* **NestedSelect:** Wrap NestedSelect with List component ([5773308](https://github.com/cozy/cozy-ui/commit/5773308))

# [92.1.0](https://github.com/cozy/cozy-ui/compare/v92.0.1...v92.1.0) (2023-09-07)


### Features

* **CozyTheme:** Add error log if useCozyTheme is used outside provider ([889c92c](https://github.com/cozy/cozy-ui/commit/889c92c))

## [92.0.1](https://github.com/cozy/cozy-ui/compare/v92.0.0...v92.0.1) (2023-08-31)


### Bug Fixes

* **Viewer:** Remove filename on path ending with slash ([ad8b88c](https://github.com/cozy/cozy-ui/commit/ad8b88c))

# [92.0.0](https://github.com/cozy/cozy-ui/compare/v91.2.0...v92.0.0) (2023-08-28)


### Features

* **Viewer:** Display file path into the toolbar ([e76e2f7](https://github.com/cozy/cozy-ui/commit/e76e2f7))
* **Viewer:** Move toolbarProps into componentsProps ([b0582da](https://github.com/cozy/cozy-ui/commit/b0582da))
* **Viewer:** Remove onlyOfficeProps ([9983c4a](https://github.com/cozy/cozy-ui/commit/9983c4a))


### BREAKING CHANGES

* **Viewer:** The `toolbarProps` attribute from Viewer property has been moved into the `componentsProps` attribute.

You can use this codemods to migrate. **Don't forget to run js linter after the codemods.**

The `--parser` option is essential to manage any TSX files in the project.

```
yarn global add @cozy/codemods
yarn global add jscodeshift@0.13.1
jscodeshift -t $(yarn global dir)/node_modules/@cozy/codemods/src/transforms/transform-viewer-components-props.js src babel --ignore-pattern=src/targets/ --extensions js,jsx,tsx --parser tsx
```

You can do this manually by transferring the contents of `toolbarProps` to `componentsProps` under a `toolbarProps` property.
* **Viewer:** The `onlyOfficeProps` attribute from Viewer property has been moved into the `componentsProps` attribute.

You have to move the contents of `onlyOfficeProps ` to `componentsProps` under a `OnlyOfficeViewer` property.

# [91.2.0](https://github.com/cozy/cozy-ui/compare/v91.1.1...v91.2.0) (2023-08-24)


### Features

* **Section:** Add prop to manage click on AppTile ([ce9e6b9](https://github.com/cozy/cozy-ui/commit/ce9e6b9))

## [91.1.1](https://github.com/cozy/cozy-ui/compare/v91.1.0...v91.1.1) (2023-08-24)


### Bug Fixes

* **TimelineItem:** Wasn't exporting correct MUI component ([b8bdfff](https://github.com/cozy/cozy-ui/commit/b8bdfff))

# [91.1.0](https://github.com/cozy/cozy-ui/compare/v91.0.0...v91.1.0) (2023-08-24)


### Features

* Add components relative to Timeline ([c2203fc](https://github.com/cozy/cozy-ui/commit/c2203fc))

# [91.0.0](https://github.com/cozy/cozy-ui/compare/v90.7.1...v91.0.0) (2023-08-16)


### Features

* **Avatar:** Remove z-index ([3d95434](https://github.com/cozy/cozy-ui/commit/3d95434))


### BREAKING CHANGES

* **Avatar:** if you encounter some z-index problem with Avatar component, you must have to set it manually. Previously it was
set to `1`

## [90.7.1](https://github.com/cozy/cozy-ui/compare/v90.7.0...v90.7.1) (2023-08-16)


### Bug Fixes

* **ContactsList:** Avatar is no longer above list subheader ([a3310d3](https://github.com/cozy/cozy-ui/commit/a3310d3))

# [90.7.0](https://github.com/cozy/cozy-ui/compare/v90.6.0...v90.7.0) (2023-08-09)


### Features

* **ListItemFile:** Use Filename to show the primary text ([38c2bd2](https://github.com/cozy/cozy-ui/commit/38c2bd2))

# [90.6.0](https://github.com/cozy/cozy-ui/compare/v90.5.0...v90.6.0) (2023-08-08)


### Features

* **Filename:** Add midEllipsis prop ([1f9df73](https://github.com/cozy/cozy-ui/commit/1f9df73))

# [90.5.0](https://github.com/cozy/cozy-ui/compare/v90.4.0...v90.5.0) (2023-08-07)


### Features

* Add DemoProvider to simplify doc and tests ([73efeb4](https://github.com/cozy/cozy-ui/commit/73efeb4))
* **useI18n:** Throw error if not used inside I18n provider ([a54de0f](https://github.com/cozy/cozy-ui/commit/a54de0f))

# [90.4.0](https://github.com/cozy/cozy-ui/compare/v90.3.0...v90.4.0) (2023-08-07)


### Features

* **Paywall:** Allow to open premium on flagship when iap will be enabled ([b53abad](https://github.com/cozy/cozy-ui/commit/b53abad))

# [90.3.0](https://github.com/cozy/cozy-ui/compare/v90.2.0...v90.3.0) (2023-08-02)


### Features

* **ActionsItems:** Add possibility to spread arg between onClick and actions ([ef54841](https://github.com/cozy/cozy-ui/commit/ef54841))

# [90.2.0](https://github.com/cozy/cozy-ui/compare/v90.1.0...v90.2.0) (2023-07-31)


### Bug Fixes

* **Viewer:** Success alert for copied item is now with a success style ([f934e3c](https://github.com/cozy/cozy-ui/commit/f934e3c))


### Features

* Add copy-text-to-clipboard 3.2.0 package ([c79456f](https://github.com/cozy/cozy-ui/commit/c79456f))
* Replace navigator.clipboard by copy-text-to-clipboard ([2884a37](https://github.com/cozy/cozy-ui/commit/2884a37))

# [90.1.0](https://github.com/cozy/cozy-ui/compare/v90.0.0...v90.1.0) (2023-07-26)


### Bug Fixes

* **CozyTheme:** Set default variant to "normal" ([816034d](https://github.com/cozy/cozy-ui/commit/816034d))


### Features

* **ActionsMenu:** MakeActions() can now receive nullish actions ([de39ce7](https://github.com/cozy/cozy-ui/commit/de39ce7))

# [90.0.0](https://github.com/cozy/cozy-ui/compare/v89.1.0...v90.0.0) (2023-07-20)


### Features

* Add ButtonBase component ([9e77485](https://github.com/cozy/cozy-ui/commit/9e77485))
* Add QualificationGrid and QualificationItem components ([b773099](https://github.com/cozy/cozy-ui/commit/b773099))
* Upgrade cozy-client from 35.2.0 to 38.11.1 ([d59b93b](https://github.com/cozy/cozy-ui/commit/d59b93b))


### BREAKING CHANGES

* you must have `cozy-client >= 38.11.1`

# [89.1.0](https://github.com/cozy/cozy-ui/compare/v89.0.0...v89.1.0) (2023-07-18)


### Features

* **ListItemFile:** Show correct icon for notes ([ab03f13](https://github.com/cozy/cozy-ui/commit/ab03f13))

# [89.0.0](https://github.com/cozy/cozy-ui/compare/v88.6.0...v89.0.0) (2023-07-13)


### Bug Fixes

* **Alerts:** Use correct CSS variable for z-index property ([efd32d1](https://github.com/cozy/cozy-ui/commit/efd32d1))


### BREAKING CHANGES

* **Alerts:** Rename `--zindex-alert` CSS variable to `--zIndex-alert`

# [88.6.0](https://github.com/cozy/cozy-ui/compare/v88.5.0...v88.6.0) (2023-07-12)


### Bug Fixes

* **Paywall:** Improve wording to be more explicite ([d21b311](https://github.com/cozy/cozy-ui/commit/d21b311))
* **Paywall:** Open the premium link in the current window ([95ac4b7](https://github.com/cozy/cozy-ui/commit/95ac4b7))


### Features

* Add QuotaPaywall ([1263285](https://github.com/cozy/cozy-ui/commit/1263285))
* Update QuotaAlert design by exposing QuotaPaywall ([8a11f9b](https://github.com/cozy/cozy-ui/commit/8a11f9b))

# [88.5.0](https://github.com/cozy/cozy-ui/compare/v88.4.0...v88.5.0) (2023-07-06)


### Features

* Add images to transpiled folder ([17c2440](https://github.com/cozy/cozy-ui/commit/17c2440)), closes [/github.com/babel/babel/issues/11394#issuecomment-649014113](https://github.com//github.com/babel/babel/issues/11394/issues/issuecomment-649014113)
* Move InstallFlagshipAppDialog images from ./assets to ./icons folder ([e8100e9](https://github.com/cozy/cozy-ui/commit/e8100e9))


### Reverts

* Assets were not in the good directory ([aaf3fc3](https://github.com/cozy/cozy-ui/commit/aaf3fc3))

# [88.4.0](https://github.com/cozy/cozy-ui/compare/v88.3.0...v88.4.0) (2023-07-06)


### Features

* **AuthentificationDialog:** Allow redirection after password reset ([0ba12cc](https://github.com/cozy/cozy-ui/commit/0ba12cc)), closes [cozy/cozy-stack#4040](https://github.com/cozy/cozy-stack/issues/4040)

# [88.3.0](https://github.com/cozy/cozy-ui/compare/v88.2.1...v88.3.0) (2023-07-05)


### Bug Fixes

* **EyeClosed:** Remove withe stroke to adapt color change ([047cf55](https://github.com/cozy/cozy-ui/commit/047cf55))


### Features

* Add AuthentificationDialog ([52ee385](https://github.com/cozy/cozy-ui/commit/52ee385))
* Add CozyAuthentification illustration ([a63249a](https://github.com/cozy/cozy-ui/commit/a63249a))
* Add PasswordField ([4e2a854](https://github.com/cozy/cozy-ui/commit/4e2a854))
* Add PermissionDialog ([cf85f4c](https://github.com/cozy/cozy-ui/commit/cf85f4c))

## [88.2.1](https://github.com/cozy/cozy-ui/compare/v88.2.0...v88.2.1) (2023-07-05)


### Bug Fixes

* **InstallFlagshipAppDialog:** Assets were not in the good directory ([512bcef](https://github.com/cozy/cozy-ui/commit/512bcef))

# [88.2.0](https://github.com/cozy/cozy-ui/compare/v88.1.1...v88.2.0) (2023-07-05)


### Features

* **InstallFlagshipAppDialog:** Add InstallFlagshipAppDialog new component ([6c984e9](https://github.com/cozy/cozy-ui/commit/6c984e9))

## [88.1.1](https://github.com/cozy/cozy-ui/compare/v88.1.0...v88.1.1) (2023-06-30)


### Bug Fixes

* **Viewer:** Force style of ActionMenuDesktop ([3cf40c4](https://github.com/cozy/cozy-ui/commit/3cf40c4))

# [88.1.0](https://github.com/cozy/cozy-ui/compare/v88.0.0...v88.1.0) (2023-06-29)


### Bug Fixes

* **css:** Add two missing z-index in CSS var ([f7ef7d4](https://github.com/cozy/cozy-ui/commit/f7ef7d4))
* **css:** Avoid importing z-index.styl in each css of legacy component ([8bc65ee](https://github.com/cozy/cozy-ui/commit/8bc65ee))


### Features

* **css:** Use z-index from CSS var instead of stylus var ([bc2f05e](https://github.com/cozy/cozy-ui/commit/bc2f05e))
* **Viewer:** Add missing translation ([58014bf](https://github.com/cozy/cozy-ui/commit/58014bf))

# [88.0.0](https://github.com/cozy/cozy-ui/compare/v87.0.0...v88.0.0) (2023-06-28)


### Features

* **AccordionExpandIcon:** Moved to `./AccordionSummary` folder ([d58dd51](https://github.com/cozy/cozy-ui/commit/d58dd51))
* Deprecation and fallback for some components in MuiCozyTheme ([c2f4acd](https://github.com/cozy/cozy-ui/commit/c2f4acd))
* Move `MuiCozyTheme/MuiBreadcrumbs` in `/Breadcrumbs` ([1678047](https://github.com/cozy/cozy-ui/commit/1678047))
* Move Breadcrumbs component into `./legacy` folder ([ffc9c9b](https://github.com/cozy/cozy-ui/commit/ffc9c9b))
* Move components from `MuiCozyTheme` folder to `react` folder ([b9f5324](https://github.com/cozy/cozy-ui/commit/b9f5324))
* Remove `MuiCozyTheme/Dialog` content ([549c20a](https://github.com/cozy/cozy-ui/commit/549c20a))


### BREAKING CHANGES

* We moved these components into `/react` folder.

This is the list of impacted components: `MuiCozyTheme/Buttons`, `MuiCozyTheme/MuiBreadcrumbs`, `MuiCozyTheme/Dialog`, `MuiCozyTheme/Accordion`, `MuiCozyTheme/AccordionDetails`, `MuiCozyTheme/AccordionSummary`, `MuiCozyTheme/Divider`, `MuiCozyTheme/Grid`, `MuiCozyTheme/List`, `MuiCozyTheme/ListItem`, `MuiCozyTheme/ListItemIcon`, `MuiCozyTheme/ListItemSecondaryAction`, `MuiCozyTheme/ListSubheader`, `MuiCozyTheme/Menu`, `MuiCozyTheme/Switch`, `MuiCozyTheme/TextField`

You can use this codemods to migrate:

```
$ yarn global add @cozy/codemods
$ jscodeshift -t $(yarn global dir)/node_modules/@cozy/codemods/src/transforms/transform-ui-muicozytheme-imports.js src --parser babel --ignore-pattern=src/targets/ --extensions js,jsx
```
* you must replace `cozy-ui/transpiled/react/Breadcrumbs` by `cozy-ui/transpiled/react/legacy/Breadcrumbs`

# [87.0.0](https://github.com/cozy/cozy-ui/compare/v86.3.0...v87.0.0) (2023-06-28)


### Features

* Deprecates some component ([85404bd](https://github.com/cozy/cozy-ui/commit/85404bd))


### BREAKING CHANGES

* This is the list of deprecated component
`ActionMenu`, `Alerter`, `BottomDrawer`, `Button`, `ButtonAction`, `Chip`, `CompositeRow`, `GridItem`, `Infos`, `InfosCarrousel`, `InlineCard`, `IntentModal`, `IntentOpener`, `Media`, `Menus`, `Modal`, `NarrowContent`, `Overlay`, `PercentageBar`, `PercentageLine`, `PushClientButton`, `QuotaAlert`, `Radio`, `RaisedList`, `ViewStack`

These components are now in a `deprecated` subfolder. Use this codemods to migrate:

```
$ yarn global add @cozy/codemods
$ jscodeshift -t $(yarn global dir)/node_modules/@cozy/codemods/src/transforms/transform-ui-deprecated-imports.js src --parser babel --ignore-pattern=src/targets/ --extensions js,jsx
```

# [86.3.0](https://github.com/cozy/cozy-ui/compare/v86.2.0...v86.3.0) (2023-06-27)


### Features

* **Paywall:** Add MaxPapersPaywall ([a9b744f](https://github.com/cozy/cozy-ui/commit/a9b744f))
* **Paywall:** Change `I understood` in `I understand` ([ba43862](https://github.com/cozy/cozy-ui/commit/ba43862))

# [86.2.0](https://github.com/cozy/cozy-ui/compare/v86.1.0...v86.2.0) (2023-06-21)


### Features

* Add "ArrowUp" UI Icon ([b0c3711](https://github.com/cozy/cozy-ui/commit/b0c3711))

# [86.1.0](https://github.com/cozy/cozy-ui/compare/v86.0.0...v86.1.0) (2023-06-20)


### Features

* Remove `mespapiers.migrated.metadata` flag ([43bcc3e](https://github.com/cozy/cozy-ui/commit/43bcc3e))

# [86.0.0](https://github.com/cozy/cozy-ui/compare/v85.9.0...v86.0.0) (2023-06-20)


### Bug Fixes

* **ActionsMenu:** Divider actions wasn't spreading ref ([15a9554](https://github.com/cozy/cozy-ui/commit/15a9554))
* **ActionsMenu:** Now force autofocus on first item for better a11y ([4264903](https://github.com/cozy/cozy-ui/commit/4264903))
* **ActionsMenu:** Now spread props first to avoid override ([c30e183](https://github.com/cozy/cozy-ui/commit/c30e183))
* **ActionsMenu:** Prop `doc` was spread to ActionsMenuItem child ([a2160c1](https://github.com/cozy/cozy-ui/commit/a2160c1))
* **Divider:** Ref wasn't spreaded ([8220dba](https://github.com/cozy/cozy-ui/commit/8220dba))
* **I18n:** Translate() wasn't spreading ref ([b23c16f](https://github.com/cozy/cozy-ui/commit/b23c16f))
* **I18n:** WithOnlyLocales wasn't spreading ref ([5ca4004](https://github.com/cozy/cozy-ui/commit/5ca4004))
* **ListItem:** Remove autoFocus and set focus on mount in RenameInput ([04d9985](https://github.com/cozy/cozy-ui/commit/04d9985))


### Features

* **ActionsMenu:** Add possibility to spread props to ActionsItems ([20534cb](https://github.com/cozy/cozy-ui/commit/20534cb))
* **ListItemContact:** Use new ActionsMenu to get better accessibility ([e77d043](https://github.com/cozy/cozy-ui/commit/e77d043))


### BREAKING CHANGES

* **ActionsMenu:** `ActionsItems` no longer support `isLast` and `setIsRenaming` props. You have to use `actionOptions` to pass them. You should not be worried about this BC, `ActionsItems` is generally not used directly in apps

# [85.9.0](https://github.com/cozy/cozy-ui/compare/v85.8.1...v85.9.0) (2023-06-19)


### Bug Fixes

* **css:** Avoid importing palette.styl and utils.styl in each css of ([311644b](https://github.com/cozy/cozy-ui/commit/311644b))
* **css:** Now import spaces stylus method from settings ([087245b](https://github.com/cozy/cozy-ui/commit/087245b))
* Now remove useless import of display css utilities ([ee6553a](https://github.com/cozy/cozy-ui/commit/ee6553a))


### Features

* Remove direct import of palette.styl in legacy components ([95ac529](https://github.com/cozy/cozy-ui/commit/95ac529))

## [85.8.1](https://github.com/cozy/cozy-ui/compare/v85.8.0...v85.8.1) (2023-06-16)


### Bug Fixes

* Change default wording for paywall ([87f2680](https://github.com/cozy/cozy-ui/commit/87f2680))

# [85.8.0](https://github.com/cozy/cozy-ui/compare/v85.7.0...v85.8.0) (2023-06-15)


### Bug Fixes

* Linting format issue ([5b0c319](https://github.com/cozy/cozy-ui/commit/5b0c319))
* **Viewer:** ContractType metadata must display default value ([b3c5ca8](https://github.com/cozy/cozy-ui/commit/b3c5ca8))


### Features

* Add MaxAccountByKonnectorPaywall ([16ea048](https://github.com/cozy/cozy-ui/commit/16ea048))
* Add MaxAccountsPaywall ([b40765c](https://github.com/cozy/cozy-ui/commit/b40765c))
* Add propTypes and jsDoc to Paywall ([f14d3d8](https://github.com/cozy/cozy-ui/commit/f14d3d8))

# [85.7.0](https://github.com/cozy/cozy-ui/compare/v85.6.0...v85.7.0) (2023-06-05)


### Features

* Add withOnlyLocales HOC  ([f7fd728](https://github.com/cozy/cozy-ui/commit/f7fd728))

# [85.6.0](https://github.com/cozy/cozy-ui/compare/v85.5.0...v85.6.0) (2023-06-01)


### Bug Fixes

* GetComponentName was crashing when using string arg ([df8647f](https://github.com/cozy/cozy-ui/commit/df8647f))


### Features

* Add Thumbnail component ([f060e70](https://github.com/cozy/cozy-ui/commit/f060e70))
* Export shadows value in --shadowX css variables ([d7a0f04](https://github.com/cozy/cozy-ui/commit/d7a0f04))
* **ListItemFile:** Use Thumbnail in ItemIcon ([03eb7f0](https://github.com/cozy/cozy-ui/commit/03eb7f0))

# [85.5.0](https://github.com/cozy/cozy-ui/compare/v85.4.0...v85.5.0) (2023-05-30)


### Features

* Add InputBase component ([aef4a77](https://github.com/cozy/cozy-ui/commit/aef4a77))
* Add SearchBar component ([a46e3ee](https://github.com/cozy/cozy-ui/commit/a46e3ee))

# [85.4.0](https://github.com/cozy/cozy-ui/compare/v85.3.1...v85.4.0) (2023-05-30)


### Features

* **Viewer:** To be consistent with recent wording changes ([36d7d78](https://github.com/cozy/cozy-ui/commit/36d7d78))

## [85.3.1](https://github.com/cozy/cozy-ui/compare/v85.3.0...v85.3.1) (2023-05-24)


### Bug Fixes

* **QualificationListItemDate:** Expiration annotation was shown not only on expiration date ([d29e263](https://github.com/cozy/cozy-ui/commit/d29e263))

# [85.3.0](https://github.com/cozy/cozy-ui/compare/v85.2.0...v85.3.0) (2023-05-23)


### Bug Fixes

* **BottomSheetItem:** Use correct shadow value ([7779c1e](https://github.com/cozy/cozy-ui/commit/7779c1e))
* **Shadows:** Adjust shadows value ([c5b4906](https://github.com/cozy/cozy-ui/commit/c5b4906))
* **SquareAppIcon:** Use correct shadow value ([316d02d](https://github.com/cozy/cozy-ui/commit/316d02d))


### Features

* **Shadows:** Add shadow 25 ([a21ba12](https://github.com/cozy/cozy-ui/commit/a21ba12))
* **Shadows:** Add shadow0 css variable ([43741b5](https://github.com/cozy/cozy-ui/commit/43741b5))

# [85.2.0](https://github.com/cozy/cozy-ui/compare/v85.1.0...v85.2.0) (2023-05-23)


### Bug Fixes

* Remove usage of theme.mixin.gutters ([faa161d](https://github.com/cozy/cozy-ui/commit/faa161d))


### Features

* **MidEllipsis:** We can now spread any prop and ref to the first child ([8082cec](https://github.com/cozy/cozy-ui/commit/8082cec))
* Move default props def from theme creation to components ([233ea87](https://github.com/cozy/cozy-ui/commit/233ea87))

# [85.1.0](https://github.com/cozy/cozy-ui/compare/v85.0.2...v85.1.0) (2023-05-17)


### Bug Fixes

* FullScreenCozyDialog on flagship ([273db8e](https://github.com/cozy/cozy-ui/commit/273db8e))


### Features

* Add className in order to be able to target them ([8ead89c](https://github.com/cozy/cozy-ui/commit/8ead89c))

## [85.0.2](https://github.com/cozy/cozy-ui/compare/v85.0.1...v85.0.2) (2023-05-17)


### Bug Fixes

* **Fab:** Hover background color is no longer transparent ([74b6f54](https://github.com/cozy/cozy-ui/commit/74b6f54))

## [85.0.1](https://github.com/cozy/cozy-ui/compare/v85.0.0...v85.0.1) (2023-05-12)


### Bug Fixes

* show spinner when needed in squareappIcon ([0e92a42](https://github.com/cozy/cozy-ui/commit/0e92a42))

# [85.0.0](https://github.com/cozy/cozy-ui/compare/v84.3.0...v85.0.0) (2023-05-12)


### Bug Fixes

* Update SquareAppIcon tests snapshots ([360d29a](https://github.com/cozy/cozy-ui/commit/360d29a))


### Features

* Apply shadow to SquareAppIcon title only on inverted theme ([8c16952](https://github.com/cozy/cozy-ui/commit/8c16952))
* Blend ghost SquareAppIcon with `luminosity` in normal theme ([9374e9b](https://github.com/cozy/cozy-ui/commit/9374e9b))
* Force `normal` theme on SquareAppIcon badge (except for ghost/add) ([c15ea7c](https://github.com/cozy/cozy-ui/commit/c15ea7c))
* Make SquareAppIcon ghost and add variants adapt to CozyTheme ([43364e7](https://github.com/cozy/cozy-ui/commit/43364e7))
* Make SquareAppIcon shortcut's letter always white ([317a2fd](https://github.com/cozy/cozy-ui/commit/317a2fd))
* Make SquareAppIcon's title adapt to CozyTheme ([620623c](https://github.com/cozy/cozy-ui/commit/620623c))


### BREAKING CHANGES

* To keep previous SquareAppIcon render, you should
display it inside of an inverted Cozy Theme
```js
import CozyTheme from 'cozy-ui/transpiled/react/CozyTheme'

<CozyTheme variant="inverted">
  <SquareAppIcon /* ... */ />
</CozyTheme>
```

# [84.3.0](https://github.com/cozy/cozy-ui/compare/v84.2.0...v84.3.0) (2023-05-12)


### Features

* Use CSS vars for shadows ([13ef786](https://github.com/cozy/cozy-ui/commit/13ef786))

# [84.2.0](https://github.com/cozy/cozy-ui/compare/v84.1.6...v84.2.0) (2023-05-11)


### Features

* **ExpandedAttributes:** Add support for CAF file number ([3166693](https://github.com/cozy/cozy-ui/commit/3166693))

## [84.1.6](https://github.com/cozy/cozy-ui/compare/v84.1.5...v84.1.6) (2023-05-11)


### Bug Fixes

* **SelectionBar:** Mismatch between max action key ([7a66eda](https://github.com/cozy/cozy-ui/commit/7a66eda))

## [84.1.5](https://github.com/cozy/cozy-ui/compare/v84.1.4...v84.1.5) (2023-05-11)


### Bug Fixes

* Apply flagship style to closebutton higher ([e11eb97](https://github.com/cozy/cozy-ui/commit/e11eb97))

## [84.1.4](https://github.com/cozy/cozy-ui/compare/v84.1.3...v84.1.4) (2023-05-04)


### Bug Fixes

* **MenuItem:** Override `component` prop ([d816549](https://github.com/cozy/cozy-ui/commit/d816549))

## [84.1.3](https://github.com/cozy/cozy-ui/compare/v84.1.2...v84.1.3) (2023-04-27)


### Bug Fixes

* **ActionsMenu actions:** Stop spreading `t`, `f`, `lang` into child ([4fa0cc0](https://github.com/cozy/cozy-ui/commit/4fa0cc0))
* **ActionsMenuItem:** We used transpiled version of imports, and... ([233ae1f](https://github.com/cozy/cozy-ui/commit/233ae1f))
* **ListItem:** Stop spreading `gutters` and `ellipsis` to children ([0de5e66](https://github.com/cozy/cozy-ui/commit/0de5e66))
* **ListItemText:** DisplayName and forwardRef was missing ([a70322c](https://github.com/cozy/cozy-ui/commit/a70322c))

## [84.1.2](https://github.com/cozy/cozy-ui/compare/v84.1.1...v84.1.2) (2023-04-27)


### Bug Fixes

* ActionsMenu target wasn't good in global import ([cac334a](https://github.com/cozy/cozy-ui/commit/cac334a))

## [84.1.1](https://github.com/cozy/cozy-ui/compare/v84.1.0...v84.1.1) (2023-04-27)


### Bug Fixes

* use includes() not startsWith() in animation ([3c71bc6](https://github.com/cozy/cozy-ui/commit/3c71bc6))

# [84.1.0](https://github.com/cozy/cozy-ui/compare/v84.0.0...v84.1.0) (2023-04-27)


### Bug Fixes

* **ActionsMenuWrapper:** Use now React.isValidElement on children and... ([68c5b60](https://github.com/cozy/cozy-ui/commit/68c5b60))
* **ListItem:** LastChild should be undefined in some case without crash ([0686bb3](https://github.com/cozy/cozy-ui/commit/0686bb3))


### Features

* **ActionsItems:** Rename prop `isEnabled` in `disabled` ([f4bcb0f](https://github.com/cozy/cozy-ui/commit/f4bcb0f))
* **ActionsMenuItem:** Force `ellipsis` [secure] on MenuItem and ListItem ([8a1725e](https://github.com/cozy/cozy-ui/commit/8a1725e))
* **ActionsMenuItem:** Set `ellipsis` to [secure] for ListItem chlidren ([cacf53c](https://github.com/cozy/cozy-ui/commit/cacf53c))
* **ListItem:** Add `ellipsis` prop to set ListItemText ellipsis ([135ef2a](https://github.com/cozy/cozy-ui/commit/135ef2a))
* **MenuItem:** Change maxWidth and whiteSpace ([e845f10](https://github.com/cozy/cozy-ui/commit/e845f10))
* **MenuItem:** Use ListItem from cozy-ui and not from Mui ([607315f](https://github.com/cozy/cozy-ui/commit/607315f))

# [84.0.0](https://github.com/cozy/cozy-ui/compare/v83.4.0...v84.0.0) (2023-04-26)


### Features

* Add doc and adjust overrides for Menu from Mui. ([40b5f0d](https://github.com/cozy/cozy-ui/commit/40b5f0d))
* Add new component ActionsMenu ([d1a57b1](https://github.com/cozy/cozy-ui/commit/d1a57b1))
* Deprecates ActionMenu, use ActionsMenu instead ([c71f6d8](https://github.com/cozy/cozy-ui/commit/c71f6d8))
* Remove old deprecated Menu ([36a4f6e](https://github.com/cozy/cozy-ui/commit/36a4f6e))
* **Viewer:** Limit the average height of the BottomSheet ([ebd964f](https://github.com/cozy/cozy-ui/commit/ebd964f))


### BREAKING CHANGES

* You must replace `react/Menu` component by `react/ActionsMenu` or `react/MuiCozyTheme/Menu`. Since`react/Menu` has been depreciated for 3 years now, this should not be a problem.

# [83.4.0](https://github.com/cozy/cozy-ui/compare/v83.3.0...v83.4.0) (2023-04-25)


### Features

* **ContactsList:** Adjust style after modification on ListItem ([6049a7b](https://github.com/cozy/cozy-ui/commit/6049a7b))
* **FilePicker:** Adjust style after ListItem modifications ([fa3b646](https://github.com/cozy/cozy-ui/commit/fa3b646))
* **List:** Update List, ListItem, ListItemText, ListSubheader, ListItemIcon ([3e64e8e](https://github.com/cozy/cozy-ui/commit/3e64e8e))
* **NestedSelect:** Adjust style after ListItem modifications ([b951426](https://github.com/cozy/cozy-ui/commit/b951426))

# [83.3.0](https://github.com/cozy/cozy-ui/compare/v83.2.0...v83.3.0) (2023-04-21)


### Features

* Add event listener on ref ([5fcc981](https://github.com/cozy/cozy-ui/commit/5fcc981))
* Add ExtendableFab ([511b5fc](https://github.com/cozy/cozy-ui/commit/511b5fc))
* Add useScroll hook to get scroll position from an element ([fdf2a74](https://github.com/cozy/cozy-ui/commit/fdf2a74))

# [83.2.0](https://github.com/cozy/cozy-ui/compare/v83.1.1...v83.2.0) (2023-04-21)


### Features

* Add units on two attributes on ExpandedAttributes component ([5410558](https://github.com/cozy/cozy-ui/commit/5410558))

## [83.1.1](https://github.com/cozy/cozy-ui/compare/v83.1.0...v83.1.1) (2023-04-21)


### Bug Fixes

* **SelectionBar:** Adapt max actions to wide device ([641f081](https://github.com/cozy/cozy-ui/commit/641f081))

# [83.1.0](https://github.com/cozy/cozy-ui/compare/v83.0.0...v83.1.0) (2023-04-18)


### Features

* Add success/fail animations to SquareAppIcon ([abbb4ed](https://github.com/cozy/cozy-ui/commit/abbb4ed))

# [83.0.0](https://github.com/cozy/cozy-ui/compare/v82.14.0...v83.0.0) (2023-04-17)


### Features

* Update react-pdf from 4.0.5 to 5.7.2 ([fe9608e](https://github.com/cozy/cozy-ui/commit/fe9608e))
* **Viewer:** Navigate between pdf pages with keyboard ([d05f712](https://github.com/cozy/cozy-ui/commit/d05f712))


### BREAKING CHANGES

* This update requires the two changes above in your application if you use the `Viewer` to display PDF. You can find more detail in `Viewer` documentation : https://docs.cozy.io/cozy-ui/react/#!/Viewer

Before :
- react-pdf alias : `react-pdf/dist/entry.webpack.js`
- public import for pdf worker : `react-pdf/dist/pdf.worker.entry.js`

After :
- react-pdf alias : `react-pdf/dist/esm/entry.webpack`
- public import for pdf worker : `react-pdf/dist/esm/pdf.worker.entry`

# [82.14.0](https://github.com/cozy/cozy-ui/compare/v82.13.0...v82.14.0) (2023-04-13)


### Features

* **TextField:** Update style and documentation ([8ff4ae0](https://github.com/cozy/cozy-ui/commit/8ff4ae0))

# [82.13.0](https://github.com/cozy/cozy-ui/compare/v82.12.0...v82.13.0) (2023-04-12)


### Bug Fixes

* **SelectionBar:** Limit the number of actions displayed ([bdfd9dd](https://github.com/cozy/cozy-ui/commit/bdfd9dd))


### Features

* **SelectionBar:** Remove separator between count and actions ([2930d3d](https://github.com/cozy/cozy-ui/commit/2930d3d))

# [82.12.0](https://github.com/cozy/cozy-ui/compare/v82.11.0...v82.12.0) (2023-04-06)


### Features

* Update Fab component ([cd4f0a6](https://github.com/cozy/cozy-ui/commit/cd4f0a6))

# [82.11.0](https://github.com/cozy/cozy-ui/compare/v82.10.0...v82.11.0) (2023-04-05)


### Features

* **ExpandedAttributes:** Add some translated attributes as expanded ([866bb00](https://github.com/cozy/cozy-ui/commit/866bb00))

# [82.10.0](https://github.com/cozy/cozy-ui/compare/v82.9.0...v82.10.0) (2023-04-04)


### Features

* Updated English translation for premium title in paywall ([578836e](https://github.com/cozy/cozy-ui/commit/578836e))

# [82.9.0](https://github.com/cozy/cozy-ui/compare/v82.8.0...v82.9.0) (2023-04-03)


### Bug Fixes

* **helpers:** GetRandomUUID was called even if undefined ([749f79b](https://github.com/cozy/cozy-ui/commit/749f79b))
* **ListItemContact:** DisplayName wasn't compliant with old contact app ([1cd6ffb](https://github.com/cozy/cozy-ui/commit/1cd6ffb))
* **ListItemContact:** UseActions wasn't executed correctly in prod env ([8c06496](https://github.com/cozy/cozy-ui/commit/8c06496))
* **Viewer:** Typo for contractType ([382bf2e](https://github.com/cozy/cozy-ui/commit/382bf2e))


### Features

* **ExpandedAttributes:** Add localized contact address support ([52fffe3](https://github.com/cozy/cozy-ui/commit/52fffe3))
* **ExpandedAttributes:** Add support for residence_permit... ([90c3af0](https://github.com/cozy/cozy-ui/commit/90c3af0))
* **ExpandedAttributes:** Remove driver license obtention date support ([3b7db1b](https://github.com/cozy/cozy-ui/commit/3b7db1b))
* **Viewer:** Add locales for residence permit ([f410942](https://github.com/cozy/cozy-ui/commit/f410942))

# [82.8.0](https://github.com/cozy/cozy-ui/compare/v82.7.0...v82.8.0) (2023-03-31)


### Features

* Use helper for get random UUID ([e659a9b](https://github.com/cozy/cozy-ui/commit/e659a9b))

# [82.7.0](https://github.com/cozy/cozy-ui/compare/v82.6.1...v82.7.0) (2023-03-31)


### Features

* Add passwordSharingPaywall ([64a5fa4](https://github.com/cozy/cozy-ui/commit/64a5fa4))
* Override TextField for improve accessibility ([85b32d1](https://github.com/cozy/cozy-ui/commit/85b32d1))

## [82.6.1](https://github.com/cozy/cozy-ui/compare/v82.6.0...v82.6.1) (2023-03-31)


### Bug Fixes

* Detect flagship app on paywall ([593e135](https://github.com/cozy/cozy-ui/commit/593e135))

# [82.6.0](https://github.com/cozy/cozy-ui/compare/v82.5.1...v82.6.0) (2023-03-30)


### Bug Fixes

* Improve accessibility colors ([ce9e6f6](https://github.com/cozy/cozy-ui/commit/ce9e6f6))


### Features

* Improve CircleButton accessibility ([7da40e0](https://github.com/cozy/cozy-ui/commit/7da40e0))
* Improve ContactListModal components accessibility ([4806067](https://github.com/cozy/cozy-ui/commit/4806067))

## [82.5.1](https://github.com/cozy/cozy-ui/compare/v82.5.0...v82.5.1) (2023-03-30)


### Bug Fixes

* **ExpandedAttributes:** Translated label was forgotten for flexsearch ([46491bc](https://github.com/cozy/cozy-ui/commit/46491bc))

# [82.5.0](https://github.com/cozy/cozy-ui/compare/v82.4.0...v82.5.0) (2023-03-30)


### Features

* Update OnlyOffice paywall premium title ([1c62ee6](https://github.com/cozy/cozy-ui/commit/1c62ee6))

# [82.4.0](https://github.com/cozy/cozy-ui/compare/v82.3.0...v82.4.0) (2023-03-30)


### Features

* Change OnlyOffice paywall action for mobile app ([c3b3406](https://github.com/cozy/cozy-ui/commit/c3b3406))
* **ExpandedAttributes:** Change flexsearchProps translated keys ([4b8c4ee](https://github.com/cozy/cozy-ui/commit/4b8c4ee))
* Update OnlyOffice paywall wording ([58af6d8](https://github.com/cozy/cozy-ui/commit/58af6d8))

# [82.3.0](https://github.com/cozy/cozy-ui/compare/v82.2.0...v82.3.0) (2023-03-29)


### Bug Fixes

* **ExpandedAttributes:** Secondary font wasn't correct ([a9800df](https://github.com/cozy/cozy-ui/commit/a9800df))
* **Filename:** Props `filename` was required ([910ff05](https://github.com/cozy/cozy-ui/commit/910ff05))


### Features

* **ExpandedAttributes:** Add some locales ([6fbcfe4](https://github.com/cozy/cozy-ui/commit/6fbcfe4))
* **ExpandedAttributes:** Change supported attributes and modify logic ([238e359](https://github.com/cozy/cozy-ui/commit/238e359))

# [82.2.0](https://github.com/cozy/cozy-ui/compare/v82.1.2...v82.2.0) (2023-03-27)


### Features

* Export Breadcrumbs from MUI ([3bf0588](https://github.com/cozy/cozy-ui/commit/3bf0588))

## [82.1.2](https://github.com/cozy/cozy-ui/compare/v82.1.1...v82.1.2) (2023-03-24)


### Bug Fixes

* Missing Viewer translation keys ([0f79e7e](https://github.com/cozy/cozy-ui/commit/0f79e7e))

## [82.1.1](https://github.com/cozy/cozy-ui/compare/v82.1.0...v82.1.1) (2023-03-23)


### Bug Fixes

* remove margin on sqAppIcon spinner ([6d74024](https://github.com/cozy/cozy-ui/commit/6d74024))

# [82.1.0](https://github.com/cozy/cozy-ui/compare/v82.0.0...v82.1.0) (2023-03-23)


### Bug Fixes

* **ActionMenuItemWrapper:** Icon prop was required (now optional) ([58b98a6](https://github.com/cozy/cozy-ui/commit/58b98a6))
* **ActionMenuWithClose:** Props wasn't propagated to ActionMenu ([0007d81](https://github.com/cozy/cozy-ui/commit/0007d81))
* **ListItem:** ExpandedAttributes wasn't using correct local ([97c704a](https://github.com/cozy/cozy-ui/commit/97c704a))


### Features

* **ActionMenu:** Add some export to have better DX ([fda803a](https://github.com/cozy/cozy-ui/commit/fda803a))

# [82.0.0](https://github.com/cozy/cozy-ui/compare/v81.9.0...v82.0.0) (2023-03-23)


### Features

* Move ActionsMenu from ListItemBase into ActionMenu folder ([02a91b9](https://github.com/cozy/cozy-ui/commit/02a91b9))


### BREAKING CHANGES

* `react/MuiCozyTheme/ListItem/ListItemBase/ActionsMenu` has been removed. You need to change some imports :
- `cozy-ui/transpiled/react/MuiCozyTheme/ListItem/ListItemBase/ActionsMenu/ActionMenuItemWrapper` to `cozy-ui/transpiled/react/ActionMenu/ActionMenuItemWrapper`
- `cozy-ui/transpiled/react/MuiCozyTheme/ListItem/ListItemBase/ActionsMenu/ActionMenuWithClose` to `cozy-ui/transpiled/react/ActionMenu/ActionMenuWithClose`
- `cozy-ui/transpiled/react/MuiCozyTheme/ListItem/ListItemBase/ActionsMenu/ActionsItems` to `cozy-ui/transpiled/react/ActionMenu/Actions/ActionsItems`
- `cozy-ui/transpiled/react/MuiCozyTheme/ListItem/ListItemBase/ActionsMenu/helpers` to `cozy-ui/transpiled/react/ActionMenu/Actions/helpers`
- `cozy-ui/transpiled/react/MuiCozyTheme/ListItem/ListItemBase/ActionsMenu/Actions/*` to `cozy-ui/transpiled/react/ActionMenu/Actions/*`

# [81.9.0](https://github.com/cozy/cozy-ui/compare/v81.8.0...v81.9.0) (2023-03-23)


### Bug Fixes

* **ListItemBase:** Clicking on actions wasn't toggling the menu ([3fbfa31](https://github.com/cozy/cozy-ui/commit/3fbfa31))


### Features

* Add ActionMenuItemWrapper for actions menus item ([068f247](https://github.com/cozy/cozy-ui/commit/068f247))
* **ListItemContact:** Add action menu header ([633ecf8](https://github.com/cozy/cozy-ui/commit/633ecf8))
* **ListItemContact:** Add default actions ([9164e87](https://github.com/cozy/cozy-ui/commit/9164e87))

# [81.8.0](https://github.com/cozy/cozy-ui/compare/v81.7.0...v81.8.0) (2023-03-22)


### Features

* Fake commit to trigger CI deployment ([ea46474](https://github.com/cozy/cozy-ui/commit/ea46474))

# [81.7.0](https://github.com/cozy/cozy-ui/compare/v81.6.1...v81.7.0) (2023-03-22)


### Features

* Fake commit to trigger CI deployment ([149531b](https://github.com/cozy/cozy-ui/commit/149531b))
* **ListItem:** Add ExpandedAttributes comp ([93c0471](https://github.com/cozy/cozy-ui/commit/93c0471))
* **ListItem:** Add ListItemBase and its logic ([fd094e0](https://github.com/cozy/cozy-ui/commit/fd094e0))
* **ListItem:** Add ListItemContact based on ListItemBase ([8138158](https://github.com/cozy/cozy-ui/commit/8138158))
* **ListItem:** Add ListItemDoc ([6972163](https://github.com/cozy/cozy-ui/commit/6972163))
* **ListItem:** Add ListItemFile based on ListItemBase ([8ae5ce7](https://github.com/cozy/cozy-ui/commit/8ae5ce7))
* **ListItem:** Add locales and hoc to use them ([d83876f](https://github.com/cozy/cozy-ui/commit/d83876f))
* Some minors fixes after review ([31f4e55](https://github.com/cozy/cozy-ui/commit/31f4e55))

## [81.6.1](https://github.com/cozy/cozy-ui/compare/v81.6.0...v81.6.1) (2023-03-21)


### Bug Fixes

* QualificationListItemInformation component ([2698d9f](https://github.com/cozy/cozy-ui/commit/2698d9f))

# [81.6.0](https://github.com/cozy/cozy-ui/compare/v81.5.0...v81.6.0) (2023-03-17)


### Features

* Add a flag around the attribute migration feature... ([93790ce](https://github.com/cozy/cozy-ui/commit/93790ce))

# [81.5.0](https://github.com/cozy/cozy-ui/compare/v81.4.0...v81.5.0) (2023-03-14)


### Features

* Add `loading` variant to SquareAppIcon ([f72b657](https://github.com/cozy/cozy-ui/commit/f72b657))

# [81.4.0](https://github.com/cozy/cozy-ui/compare/v81.3.0...v81.4.0) (2023-03-13)


### Bug Fixes

* CI wasn't deploying during deploy job ([3b967ca](https://github.com/cozy/cozy-ui/commit/3b967ca))


### Features

* Add CozyUpgrade illustration ([25821e1](https://github.com/cozy/cozy-ui/commit/25821e1))
* Add OnlyOfficePaywall ([ad344d5](https://github.com/cozy/cozy-ui/commit/ad344d5))
* Add state on useInstance ([9aa68fc](https://github.com/cozy/cozy-ui/commit/9aa68fc))
* Remove codemods, use theme from `@cozy/codemods` instead ([a6502e8](https://github.com/cozy/cozy-ui/commit/a6502e8))

# [81.3.0](https://github.com/cozy/cozy-ui/compare/v81.2.1...v81.3.0) (2023-03-02)


### Features

* Add Mui Menu component ([2aa5f6b](https://github.com/cozy/cozy-ui/commit/2aa5f6b))

## [81.2.1](https://github.com/cozy/cozy-ui/compare/v81.2.0...v81.2.1) (2023-02-22)


### Bug Fixes

* ImageViewer crashes when render are too fast ([c9e7698](https://github.com/cozy/cozy-ui/commit/c9e7698))

# [81.2.0](https://github.com/cozy/cozy-ui/compare/v81.1.0...v81.2.0) (2023-02-20)


### Features

* add new icon cloud sync ([9af423e](https://github.com/cozy/cozy-ui/commit/9af423e))

# [81.1.0](https://github.com/cozy/cozy-ui/compare/v81.0.0...v81.1.0) (2023-02-14)


### Features

* Use bare directories instead of index files in specifiers ([00dd09e](https://github.com/cozy/cozy-ui/commit/00dd09e))

# [81.0.0](https://github.com/cozy/cozy-ui/compare/v80.3.0...v81.0.0) (2023-02-13)


### Features

* Upgrade cozy-client from 34.8.0 to 35.2.0 ([3d1c855](https://github.com/cozy/cozy-ui/commit/3d1c855))
* **Viewer:** Add support of contract type in enhanced viewer ([69ca4c8](https://github.com/cozy/cozy-ui/commit/69ca4c8))


### BREAKING CHANGES

* you must have `cozy-client >= 35.2.0`

# [80.3.0](https://github.com/cozy/cozy-ui/compare/v80.2.1...v80.3.0) (2023-02-13)


### Features

* Show CAF file number and reference tax income in the viewer ([1431b3d](https://github.com/cozy/cozy-ui/commit/1431b3d))

## [80.2.1](https://github.com/cozy/cozy-ui/compare/v80.2.0...v80.2.1) (2023-02-02)


### Bug Fixes

* **format:** FormatLocallyDistanceToNowStrict wasn't returning correct ([4fb7425](https://github.com/cozy/cozy-ui/commit/4fb7425))

# [80.2.0](https://github.com/cozy/cozy-ui/compare/v80.1.1...v80.2.0) (2023-02-01)


### Bug Fixes

* **Viewer:** Add default value to calc to avoid undefined ([fd13e45](https://github.com/cozy/cozy-ui/commit/fd13e45))


### Features

* **Viewer:** Add componentsProps and support OnlyOfficeViewer inside ([bf205e1](https://github.com/cozy/cozy-ui/commit/bf205e1))
* **Viewer:** Display content top when file from konnector ([070ab58](https://github.com/cozy/cozy-ui/commit/070ab58))

## [80.1.1](https://github.com/cozy/cozy-ui/compare/v80.1.0...v80.1.1) (2023-01-27)


### Bug Fixes

* Allow overriding `Alert` classes ([62f18bf](https://github.com/cozy/cozy-ui/commit/62f18bf))
* Make sure the message fills all the width available inside `Alert` ([2f0a608](https://github.com/cozy/cozy-ui/commit/2f0a608))

# [80.1.0](https://github.com/cozy/cozy-ui/compare/v80.0.2...v80.1.0) (2023-01-25)


### Features

* Add Filter on qualificationLabels ([539111f](https://github.com/cozy/cozy-ui/commit/539111f))

## [80.0.2](https://github.com/cozy/cozy-ui/compare/v80.0.1...v80.0.2) (2023-01-19)


### Bug Fixes

* Force formatLocallyDistanceToNowStrict to use whole number of day ([a30442f](https://github.com/cozy/cozy-ui/commit/a30442f))

## [80.0.1](https://github.com/cozy/cozy-ui/compare/v80.0.0...v80.0.1) (2023-01-19)


### Bug Fixes

* **IllustrationDialog:** The title was not centered properly ([584a58c](https://github.com/cozy/cozy-ui/commit/584a58c))

# [80.0.0](https://github.com/cozy/cozy-ui/compare/v79.5.0...v80.0.0) (2023-01-18)


### Features

* Deprecates `generateWebLink` in AppLinker ([3ab64e9](https://github.com/cozy/cozy-ui/commit/3ab64e9))
* Upgrade cozy-client from 34.4.0 to 34.8.0 ([2a40c08](https://github.com/cozy/cozy-ui/commit/2a40c08))


### BREAKING CHANGES

* `cozy-client` must be `>=34.8.0`

# [79.5.0](https://github.com/cozy/cozy-ui/compare/v79.4.0...v79.5.0) (2023-01-10)


### Features

* **BottomSheet:** Add BottomSheetTitle component ([4fa2484](https://github.com/cozy/cozy-ui/commit/4fa2484))
* **BottomSheet:** Add missing BottomSheetHeader export in react/index.js ([c29fb3a](https://github.com/cozy/cozy-ui/commit/c29fb3a))
* **BottomSheet:** Forward ref in BottomSheetItem ([2e9ab47](https://github.com/cozy/cozy-ui/commit/2e9ab47))

# [79.4.0](https://github.com/cozy/cozy-ui/compare/v79.3.0...v79.4.0) (2023-01-06)


### Features

* Add CrossCircleOutline icon ([2048f8c](https://github.com/cozy/cozy-ui/commit/2048f8c))

# [79.3.0](https://github.com/cozy/cozy-ui/compare/v79.2.3...v79.3.0) (2023-01-03)


### Features

* adapt BottomSheet to flagship app ([18e93f8](https://github.com/cozy/cozy-ui/commit/18e93f8))

## [79.2.3](https://github.com/cozy/cozy-ui/compare/v79.2.2...v79.2.3) (2023-01-03)


### Bug Fixes

* **AppSections:** MakeMatcherFromSearch now accept unsupported filter ([1652d1c](https://github.com/cozy/cozy-ui/commit/1652d1c))

## [79.2.2](https://github.com/cozy/cozy-ui/compare/v79.2.1...v79.2.2) (2022-12-23)


### Bug Fixes

* **Buttons:** LineHeight property ([5ba65be](https://github.com/cozy/cozy-ui/commit/5ba65be))

## [79.2.1](https://github.com/cozy/cozy-ui/compare/v79.2.0...v79.2.1) (2022-12-22)


### Bug Fixes

* **Viewer:** Wording of expiration description ([56b72f1](https://github.com/cozy/cozy-ui/commit/56b72f1))

# [79.2.0](https://github.com/cozy/cozy-ui/compare/v79.1.0...v79.2.0) (2022-12-22)


### Features

* **BottomSheet:** Add `offset` prop to set bottom offset ([490461a](https://github.com/cozy/cozy-ui/commit/490461a))

# [79.1.0](https://github.com/cozy/cozy-ui/compare/v79.0.0...v79.1.0) (2022-12-21)


### Features

* Add a `formatLocallyDistanceToNowStrict` helper ([ff6b565](https://github.com/cozy/cozy-ui/commit/ff6b565))

# [79.0.0](https://github.com/cozy/cozy-ui/compare/v78.1.1...v79.0.0) (2022-12-15)


### Bug Fixes

* **search.js:** rename underMaintenance to showMaintenance ([295058a](https://github.com/cozy/cozy-ui/commit/295058a))


### BREAKING CHANGES

* **search.js:** You need to use showMaintenance instead underMaintenance matcher in AppSection filters

## [78.1.1](https://github.com/cozy/cozy-ui/compare/v78.1.0...v78.1.1) (2022-12-08)


### Bug Fixes

* Update expiration date and notice period wordings ([d6169ba](https://github.com/cozy/cozy-ui/commit/d6169ba))

# [78.1.0](https://github.com/cozy/cozy-ui/compare/v78.0.0...v78.1.0) (2022-12-08)


### Features

* Add FileTypeBankingAccount, Contacts, Papers and Store illustration ([4d4a1b8](https://github.com/cozy/cozy-ui/commit/4d4a1b8))

# [78.0.0](https://github.com/cozy/cozy-ui/compare/v77.10.0...v78.0.0) (2022-12-07)


### Bug Fixes

* Require `file` prop in `Qualification` ([c29f5c7](https://github.com/cozy/cozy-ui/commit/c29f5c7))


### Features

* Add an `ExpirationAlert` component ([9793851](https://github.com/cozy/cozy-ui/commit/9793851))
* Add an `ExpirationAnnotation` component ([50109bc](https://github.com/cozy/cozy-ui/commit/50109bc))
* Add expiration annotations to date qualifications ([a48496d](https://github.com/cozy/cozy-ui/commit/a48496d))
* Add the expiration alert to the qualification block ([651be00](https://github.com/cozy/cozy-ui/commit/651be00))
* Update `cozy-client` to 34.4.0 ([6bdaa34](https://github.com/cozy/cozy-ui/commit/6bdaa34))


### BREAKING CHANGES

* You need to update `cozy-client` to `>34.4.0`.

# [77.10.0](https://github.com/cozy/cozy-ui/compare/v77.9.2...v77.10.0) (2022-12-05)


### Features

* **search.js:** add maintenance activated matcher ([633c7b2](https://github.com/cozy/cozy-ui/commit/633c7b2))

## [77.9.2](https://github.com/cozy/cozy-ui/compare/v77.9.1...v77.9.2) (2022-11-29)


### Bug Fixes

* handle `open` prop in Dialog component ([ecff9fa](https://github.com/cozy/cozy-ui/commit/ecff9fa))

## [77.9.1](https://github.com/cozy/cozy-ui/compare/v77.9.0...v77.9.1) (2022-11-29)


### Bug Fixes

* Fix bottomSheet height if the content is pretty small ([884f89d](https://github.com/cozy/cozy-ui/commit/884f89d))
* Remove duplicate paths in icons ([5233668](https://github.com/cozy/cozy-ui/commit/5233668))

# [77.9.0](https://github.com/cozy/cozy-ui/compare/v77.8.0...v77.9.0) (2022-11-28)


### Features

* **Viewer:** Add notice period metadata ([956fd83](https://github.com/cozy/cozy-ui/commit/956fd83))

# [77.8.0](https://github.com/cozy/cozy-ui/compare/v77.7.1...v77.8.0) (2022-11-28)


### Features

* Add InputAdornment component ([b92a034](https://github.com/cozy/cozy-ui/commit/b92a034))

## [77.7.1](https://github.com/cozy/cozy-ui/compare/v77.7.0...v77.7.1) (2022-11-22)


### Bug Fixes

* Load default langage when using createUseI18n ([5ce65fe](https://github.com/cozy/cozy-ui/commit/5ce65fe))

# [77.7.0](https://github.com/cozy/cozy-ui/compare/v77.6.0...v77.7.0) (2022-11-21)


### Features

* Add cozy-lock and cozy-release icons ([360e7e4](https://github.com/cozy/cozy-ui/commit/360e7e4))

# [77.6.0](https://github.com/cozy/cozy-ui/compare/v77.5.0...v77.6.0) (2022-11-15)


### Features

* Add skeleton from mui ([20cc960](https://github.com/cozy/cozy-ui/commit/20cc960))

# [77.5.0](https://github.com/cozy/cozy-ui/compare/v77.4.0...v77.5.0) (2022-11-09)


### Features

* Table components now forward ref ([f599a39](https://github.com/cozy/cozy-ui/commit/f599a39))

# [77.4.0](https://github.com/cozy/cozy-ui/compare/v77.3.0...v77.4.0) (2022-11-09)


### Features

* **CozyDialogs:** Add possibility to override DialogTitle props ([c4a1995](https://github.com/cozy/cozy-ui/commit/c4a1995))

# [77.3.0](https://github.com/cozy/cozy-ui/compare/v77.2.0...v77.3.0) (2022-11-08)


### Features

* Override `StepConnector`, `StepContent` and `StepLabel` ([49e1f3d](https://github.com/cozy/cozy-ui/commit/49e1f3d))

# [77.2.0](https://github.com/cozy/cozy-ui/compare/v77.1.0...v77.2.0) (2022-11-07)


### Features

* **Viewer:** Add passport qualif locales ([47bc84f](https://github.com/cozy/cozy-ui/commit/47bc84f))

# [77.1.0](https://github.com/cozy/cozy-ui/compare/v77.0.0...v77.1.0) (2022-10-20)


### Features

* **Icon:** Add compare and clock-outline icons ([97e00db](https://github.com/cozy/cozy-ui/commit/97e00db))

# [77.0.0](https://github.com/cozy/cozy-ui/compare/v76.2.0...v77.0.0) (2022-10-17)


### Bug Fixes

* **ContactsList:** Adjust list construction ([f301927](https://github.com/cozy/cozy-ui/commit/f301927))
* **UploadQueue:** Remove default vertical paddings ([830bad3](https://github.com/cozy/cozy-ui/commit/830bad3))


### Features

* **List:** Add vertical padding of 8px inside List ([f17d0b7](https://github.com/cozy/cozy-ui/commit/f17d0b7))


### BREAKING CHANGES

* **List:** List elements have been readjusted. The result may not be appropriate for your use case, refer to the documentation to apply adjustments if necessary. A simple trick might be to remove the vertical paddings `<List className="u-pv-0">`

# [76.2.0](https://github.com/cozy/cozy-ui/compare/v76.1.0...v76.2.0) (2022-10-10)


### Bug Fixes

* **BottomSheet:** Add safe area ([06b0ff3](https://github.com/cozy/cozy-ui/commit/06b0ff3))


### Features

* **ActionMenu:** Use BottomSheet instead of BottomDrawer on mobile ([9967d0c](https://github.com/cozy/cozy-ui/commit/9967d0c))
* Add helper to get safe area value ([650e901](https://github.com/cozy/cozy-ui/commit/650e901))
* Add safe area inset css value in root variable ([abe1b48](https://github.com/cozy/cozy-ui/commit/abe1b48))
* **BottomSheet:** Larger handle for easier handling ([7e7baba](https://github.com/cozy/cozy-ui/commit/7e7baba))

# [76.1.0](https://github.com/cozy/cozy-ui/compare/v76.0.0...v76.1.0) (2022-10-10)


### Features

* **CozyDialogs:** Add background prop to set a background ([38bf008](https://github.com/cozy/cozy-ui/commit/38bf008))

# [76.0.0](https://github.com/cozy/cozy-ui/compare/v75.6.1...v76.0.0) (2022-10-05)


### Bug Fixes

* **List:** Change default color and position of List element ([2f11d48](https://github.com/cozy/cozy-ui/commit/2f11d48))
* **NestedSelect:** Remove useless divider in header ([b4c4f46](https://github.com/cozy/cozy-ui/commit/b4c4f46))
* **NestedSelect:** Remove useless style override in ItemRow ([b9e347e](https://github.com/cozy/cozy-ui/commit/b9e347e))


### Features

* Add CircularChart component ([d1b7283](https://github.com/cozy/cozy-ui/commit/d1b7283))


### BREAKING CHANGES

* **List:** Style, color and position of List elements have been readjusted. The result may not be appropriate for your use case, refer to the documentation to apply adjustments if necessary.

## [75.6.1](https://github.com/cozy/cozy-ui/compare/v75.6.0...v75.6.1) (2022-09-30)


### Bug Fixes

* **Viewer:** Do not use MidEllipsys component if text prop is falsy ([abefe41](https://github.com/cozy/cozy-ui/commit/abefe41))

# [75.6.0](https://github.com/cozy/cozy-ui/compare/v75.5.0...v75.6.0) (2022-09-30)


### Bug Fixes

* **Viewer:** Contacts no longer display in the Viewer ([2d3e379](https://github.com/cozy/cozy-ui/commit/2d3e379))
* **Viewer:** The country name must be limited in size ([8b8fa84](https://github.com/cozy/cozy-ui/commit/8b8fa84))


### Features

* Add FaceId icon ([6571aed](https://github.com/cozy/cozy-ui/commit/6571aed))

# [75.5.0](https://github.com/cozy/cozy-ui/compare/v75.4.1...v75.5.0) (2022-09-29)


### Features

* **Viewer:** Add new condition for isEditableAttribute helper ([af99054](https://github.com/cozy/cozy-ui/commit/af99054))

## [75.4.1](https://github.com/cozy/cozy-ui/compare/v75.4.0...v75.4.1) (2022-09-27)


### Bug Fixes

* Rename componentWill* to UNSAFE_componentWill* ([10b5fba](https://github.com/cozy/cozy-ui/commit/10b5fba))

# [75.4.0](https://github.com/cozy/cozy-ui/compare/v75.3.0...v75.4.0) (2022-09-26)


### Bug Fixes

* **Viewer:** Ensute bool type for isEditable in ActionMenuWrapper ([464caac](https://github.com/cozy/cozy-ui/commit/464caac))
* **Viewer:** QualificationListItemText was using bad dom structure and prop ([53c351b](https://github.com/cozy/cozy-ui/commit/53c351b))


### Features

* **Input:** Disables spell checking ([43040df](https://github.com/cozy/cozy-ui/commit/43040df))
* **Viewer:** Show all possible qualification data, uninformed if empty ([c3d13d5](https://github.com/cozy/cozy-ui/commit/c3d13d5))

# [75.3.0](https://github.com/cozy/cozy-ui/compare/v75.2.0...v75.3.0) (2022-09-22)


### Features

* **Viewer:** Add metadata for stranger driver license ([95ba1f5](https://github.com/cozy/cozy-ui/commit/95ba1f5))

# [75.2.0](https://github.com/cozy/cozy-ui/compare/v75.1.0...v75.2.0) (2022-09-22)


### Features

* **Viewer:** Change wording for the side of the document ([d04c206](https://github.com/cozy/cozy-ui/commit/d04c206))

# [75.1.0](https://github.com/cozy/cozy-ui/compare/v75.0.1...v75.1.0) (2022-09-21)


### Features

* **Viewer:** Contact can now be edited ([2b9cee9](https://github.com/cozy/cozy-ui/commit/2b9cee9))

## [75.0.1](https://github.com/cozy/cozy-ui/compare/v75.0.0...v75.0.1) (2022-09-20)


### Bug Fixes

* **Field:** Use ref instead of inputRef when using Input comp ([d7317a9](https://github.com/cozy/cozy-ui/commit/d7317a9))

# [75.0.0](https://github.com/cozy/cozy-ui/compare/v74.7.0...v75.0.0) (2022-09-16)


### Bug Fixes

* **DropdownText:** Icon and text was misaligned for `body1` variant ([53cd532](https://github.com/cozy/cozy-ui/commit/53cd532))


### Features

* **DropdownButton:** Add ripple effect and some props ([cecf1f0](https://github.com/cozy/cozy-ui/commit/cecf1f0))


### BREAKING CHANGES

* **DropdownButton:** Horizontal alignment could be different. You have to use `className="u-mh-half"` if you want the old behavior.

# [74.7.0](https://github.com/cozy/cozy-ui/compare/v74.6.1...v74.7.0) (2022-09-16)


### Features

* **Viewer:** Add "edit" option ([f40c926](https://github.com/cozy/cozy-ui/commit/f40c926))
* **Viewer:** Add ActionMenuDesktop component ([e5db778](https://github.com/cozy/cozy-ui/commit/e5db778))
* **Viewer:** Add ActionMenuMobile component ([87dac4d](https://github.com/cozy/cozy-ui/commit/87dac4d))
* **Viewer:** Add ActionMenuProvider component ([7938117](https://github.com/cozy/cozy-ui/commit/7938117))
* **Viewer:** Add buildEditAttributePath helper ([677bff7](https://github.com/cozy/cozy-ui/commit/677bff7))
* **Viewer:** Add editPathByModelProps prop to ViewerContainer ([c615600](https://github.com/cozy/cozy-ui/commit/c615600))
* **Viewer:** Add name & fileId props to ActionMenuWrapper ([fbcf1bc](https://github.com/cozy/cozy-ui/commit/fbcf1bc))
* **Viewer:** Add optionFile & file props to ActionMenuWrapper ([a5f0b2d](https://github.com/cozy/cozy-ui/commit/a5f0b2d))
* **Viewer:** Remove filename attribute in Viewer information ([8f76f46](https://github.com/cozy/cozy-ui/commit/8f76f46))
* **Viewer:** Use actionMenuContext in ActionMenuWrapper ([89518aa](https://github.com/cozy/cozy-ui/commit/89518aa))

## [74.6.1](https://github.com/cozy/cozy-ui/compare/v74.6.0...v74.6.1) (2022-09-15)


### Bug Fixes

* **ListItem:** Focus effect remains after a click on button ListItem ([c45c506](https://github.com/cozy/cozy-ui/commit/c45c506))

# [74.6.0](https://github.com/cozy/cozy-ui/compare/v74.5.0...v74.6.0) (2022-09-12)


### Features

* Add Swap icon ([cb3dc06](https://github.com/cozy/cozy-ui/commit/cb3dc06))

# [74.5.0](https://github.com/cozy/cozy-ui/compare/v74.4.2...v74.5.0) (2022-09-09)


### Bug Fixes

* Change defaultProps to Snackbar component ([c749957](https://github.com/cozy/cozy-ui/commit/c749957))
* Disabling the Portal on the BottomSheet component in the Viewer ([35ede40](https://github.com/cozy/cozy-ui/commit/35ede40))
* Translations of the Qualification Viewer ([489f27a](https://github.com/cozy/cozy-ui/commit/489f27a))


### Features

* Add ActionMenuWrapper component ([653e7d5](https://github.com/cozy/cozy-ui/commit/653e7d5))
* Add arrays of known metadata names ([ab84458](https://github.com/cozy/cozy-ui/commit/ab84458))
* Add helper for formatting all known metadata ([2fa5906](https://github.com/cozy/cozy-ui/commit/2fa5906))
* Add QualificationListItem's components ([93f2dd1](https://github.com/cozy/cozy-ui/commit/93f2dd1))
* Add QualificationListItem's components to Qualification ([c987346](https://github.com/cozy/cozy-ui/commit/c987346))
* Add ViewerSnackbar component to display alerts in Viewer ([1aef68c](https://github.com/cozy/cozy-ui/commit/1aef68c))
* Add ViewerSnackbarContext to manage internal Snackbar component ([ce4d2f1](https://github.com/cozy/cozy-ui/commit/ce4d2f1))
* Create an alert when the attribute is copied ([ccbd467](https://github.com/cozy/cozy-ui/commit/ccbd467))
* Implement ViewerSnackbar in ViewerContainer component ([3c5eeae](https://github.com/cozy/cozy-ui/commit/3c5eeae))
* Move `useReferencedContactName` call to Qualification component ([39ccd6e](https://github.com/cozy/cozy-ui/commit/39ccd6e))
* Update Viewer locales files ([f418f95](https://github.com/cozy/cozy-ui/commit/f418f95))

## [74.4.2](https://github.com/cozy/cozy-ui/compare/v74.4.1...v74.4.2) (2022-09-08)


### Bug Fixes

* isLoadingContacts on useReferencedContactName hook  ([dab3e09](https://github.com/cozy/cozy-ui/commit/dab3e09))

## [74.4.1](https://github.com/cozy/cozy-ui/compare/v74.4.0...v74.4.1) (2022-09-08)


### Bug Fixes

* Restore BottomSheet items' gap in `FooterContent` container ([7ba1caf](https://github.com/cozy/cozy-ui/commit/7ba1caf))

# [74.4.0](https://github.com/cozy/cozy-ui/compare/v74.3.0...v74.4.0) (2022-09-06)


### Bug Fixes

* Add a mid ellipsis to the filename in the qualification list ([4f30229](https://github.com/cozy/cozy-ui/commit/4f30229))
* Add a missing `overflow: hidden;` property to the viewer filename ([6d9b5c2](https://github.com/cozy/cozy-ui/commit/6d9b5c2))


### Features

* Display Viewer's Download button on iOS Flagship app ([b21726c](https://github.com/cozy/cozy-ui/commit/b21726c)), closes [cozy/cozy-ui#2215](https://github.com/cozy/cozy-ui/issues/2215)

# [74.3.0](https://github.com/cozy/cozy-ui/compare/v74.2.0...v74.3.0) (2022-09-02)


### Features

* Add copy icon ([f6c9275](https://github.com/cozy/cozy-ui/commit/f6c9275))

# [74.2.0](https://github.com/cozy/cozy-ui/compare/v74.1.0...v74.2.0) (2022-09-02)


### Bug Fixes

* **BottomSheet:** Adjust height when content changes ([1c0ad64](https://github.com/cozy/cozy-ui/commit/1c0ad64))
* **BottomSheet:** Force modal zindex value for BottomSheet ([a22405d](https://github.com/cozy/cozy-ui/commit/a22405d))
* **BottomSheet:** Remove container if no backdrop ([3830e52](https://github.com/cozy/cozy-ui/commit/3830e52))
* **BottomSheet:** Remove fragment prop if no portal ([cc49949](https://github.com/cozy/cozy-ui/commit/cc49949))


### Features

* **BottomSheet:** Upgrade mui-bottom-sheet to 1.0.9 ([59484ae](https://github.com/cozy/cozy-ui/commit/59484ae))

# [74.1.0](https://github.com/cozy/cozy-ui/compare/v74.0.0...v74.1.0) (2022-09-02)


### Features

* Add help-outlined and refresh icons ([b33458c](https://github.com/cozy/cozy-ui/commit/b33458c))

# [74.0.0](https://github.com/cozy/cozy-ui/compare/v73.3.0...v74.0.0) (2022-09-01)


### Features

* Wrap BottomSheet in Portal ([00156fe](https://github.com/cozy/cozy-ui/commit/00156fe))


### BREAKING CHANGES

* BottomSheet now use Portal by default to work as a modal, and so is attached to the body. If for some reasons you need to use the BottomSheet inside a specific place in the DOM, you can use `disablePortal` prop.

# [73.3.0](https://github.com/cozy/cozy-ui/compare/v73.2.3...v73.3.0) (2022-09-01)


### Features

* Adding CozyCircle and LockScreen icons ([5e8886b](https://github.com/cozy/cozy-ui/commit/5e8886b))

## [73.2.3](https://github.com/cozy/cozy-ui/compare/v73.2.2...v73.2.3) (2022-08-31)


### Bug Fixes

* Add openapp icon to Available UI Icons section ([4ee16ee](https://github.com/cozy/cozy-ui/commit/4ee16ee))

## [73.2.2](https://github.com/cozy/cozy-ui/compare/v73.2.1...v73.2.2) (2022-08-30)


### Bug Fixes

* bump semantic-release and @semantic-release/changelog ([00b75b8](https://github.com/cozy/cozy-ui/commit/00b75b8))

## [73.2.1](https://github.com/cozy/cozy-ui/compare/v73.2.0...v73.2.1) (2022-08-29)


### Bug Fixes

* Don't rely on cozy-doctypes ([784e9c7](https://github.com/cozy/cozy-ui/commit/784e9c7))

# [73.2.0](https://github.com/cozy/cozy-ui/compare/v73.1.0...v73.2.0) (2022-08-26)


### Features

* Add genNavLinkForV6() in Nav component ([b5df157](https://github.com/cozy/cozy-ui/commit/b5df157))

# [73.1.0](https://github.com/cozy/cozy-ui/compare/v73.0.1...v73.1.0) (2022-08-26)


### Bug Fixes

* **Typography:** Modify subtitle1 and subtitle2 properties ([39f4ba4](https://github.com/cozy/cozy-ui/commit/39f4ba4))


### Features

* **palette:** Add background.contrast value and --contrastBackgroundColor ([a09c7fc](https://github.com/cozy/cozy-ui/commit/a09c7fc))
* **Tabs/Tab:** Add react/Tabs and react/Tab component ([123e3e1](https://github.com/cozy/cozy-ui/commit/123e3e1))

## [73.0.1](https://github.com/cozy/cozy-ui/compare/v73.0.0...v73.0.1) (2022-08-25)


### Bug Fixes

* Remove useless exports already processed ([1c7d283](https://github.com/cozy/cozy-ui/commit/1c7d283))

# [73.0.0](https://github.com/cozy/cozy-ui/compare/v72.1.0...v73.0.0) (2022-08-25)


### Features

* Upgrade cozy-client to 33.0.0 ([e449adc](https://github.com/cozy/cozy-ui/commit/e449adc)), closes [cozy/cozy-client#1227](https://github.com/cozy/cozy-client/issues/1227)


### BREAKING CHANGES

* You need to update `cozy-client` to `>33.0.0`.

# [72.1.0](https://github.com/cozy/cozy-ui/compare/v72.0.0...v72.1.0) (2022-08-25)


### Features

* Let the user able to select content ([7efff3d](https://github.com/cozy/cozy-ui/commit/7efff3d))

# [72.0.0](https://github.com/cozy/cozy-ui/compare/v71.0.0...v72.0.0) (2022-08-24)


### Bug Fixes

* Do not display Viewer's Download button on iOS Flagship app ([db2303d](https://github.com/cozy/cozy-ui/commit/db2303d))


### Code Refactoring

* Handle footer items' gap in `FooterContent` container ([22776e2](https://github.com/cozy/cozy-ui/commit/22776e2))


### BREAKING CHANGES

* Items inside of `FooterActionButtons` should not have
specified margins anymore as those are now handled by its container.
Remove them to avoid duplicate margins

# [71.0.0](https://github.com/cozy/cozy-ui/compare/v70.7.0...v71.0.0) (2022-08-24)


### Features

* Exports all MUI styles functions ([8e9228c](https://github.com/cozy/cozy-ui/commit/8e9228c))


### BREAKING CHANGES

* Imports of `makeStyles`, `useTheme` and `withStyles`
are no longer done like this
`import ... from cozy-ui/transpiled/react/helpers/[makeStyles|useTheme|withStyles]`
but instead
`import { ... } from cozy-ui/transpiled/react/styles`

You can use a codemods `transform-mui-styles-imports.js`
to automatically handle this breaking change.
[See the codemods documentation](https://github.com/cozy/cozy-libs/tree/master/packages/cozy-codemods).
Using linter js auto-correction can be a good idea after that.
Here a common example (don't forget to change `src` value):
```
jscodeshift -t $(yarn global dir)/node_modules/@cozy/codemods/src/transforms/transform-mui-styles-imports.js src --parser babel --extensions js,jsx && yarn lint:js --fix
```

# [70.7.0](https://github.com/cozy/cozy-ui/compare/v70.6.2...v70.7.0) (2022-08-23)


### Bug Fixes

* LoadMore component effect ([b196201](https://github.com/cozy/cozy-ui/commit/b196201))


### Features

* add openapp icon ([545883b](https://github.com/cozy/cozy-ui/commit/545883b))

## [70.6.2](https://github.com/cozy/cozy-ui/compare/v70.6.1...v70.6.2) (2022-08-16)


### Bug Fixes

* **Permissions:** Display correct Icon names in readme ([3e38d4c](https://github.com/cozy/cozy-ui/commit/3e38d4c))

## [70.6.1](https://github.com/cozy/cozy-ui/compare/v70.6.0...v70.6.1) (2022-08-12)


### Bug Fixes

* To refresh the BottomSheet when the height of the content changes ([d5d66bf](https://github.com/cozy/cozy-ui/commit/d5d66bf))

# [70.6.0](https://github.com/cozy/cozy-ui/compare/v70.5.1...v70.6.0) (2022-08-09)


### Bug Fixes

* Prevent `AppLinker` to call openApp when target link has same slug ([3c87b96](https://github.com/cozy/cozy-ui/commit/3c87b96))


### Features

* Add `@testing-library/user-event` to devDependencies ([a5beaf0](https://github.com/cozy/cozy-ui/commit/a5beaf0))

## [70.5.1](https://github.com/cozy/cozy-ui/compare/v70.5.0...v70.5.1) (2022-08-08)


### Bug Fixes

* Add missing document date label in the viewer ([ace3449](https://github.com/cozy/cozy-ui/commit/ace3449))

# [70.5.0](https://github.com/cozy/cozy-ui/compare/v70.4.2...v70.5.0) (2022-08-04)


### Features

* **Permissions:** add permissions icons ([d8ffdd3](https://github.com/cozy/cozy-ui/commit/d8ffdd3))

## [70.4.2](https://github.com/cozy/cozy-ui/compare/v70.4.1...v70.4.2) (2022-07-29)


### Bug Fixes

* Apply top/bottom spacing on dialog fullscreen ([1a3aebb](https://github.com/cozy/cozy-ui/commit/1a3aebb))

## [70.4.1](https://github.com/cozy/cozy-ui/compare/v70.4.0...v70.4.1) (2022-07-28)


### Bug Fixes

* Improve double dialog onUnmount ([996be83](https://github.com/cozy/cozy-ui/commit/996be83))
* Temporary fix ESLint version ([2d7a8c2](https://github.com/cozy/cozy-ui/commit/2d7a8c2))

# [70.4.0](https://github.com/cozy/cozy-ui/compare/v70.3.0...v70.4.0) (2022-07-27)


### Features

* **ButtomSheet:** Add `skipAnimation` prop ([36651ed](https://github.com/cozy/cozy-ui/commit/36651ed))
* **ButtomSheet:** Upgrade mui-bottom-sheet to 1.0.8 ([876c751](https://github.com/cozy/cozy-ui/commit/876c751))

# [70.3.0](https://github.com/cozy/cozy-ui/compare/v70.2.4...v70.3.0) (2022-07-27)


### Features

* **Alert:** Add new Alert and AlertTitle components ([0e23359](https://github.com/cozy/cozy-ui/commit/0e23359))
* **MUI:** Add material-ui/lab dep ([8fb878b](https://github.com/cozy/cozy-ui/commit/8fb878b))
* **Snackbar:** Modify default behavior of Snackbar and add Alert expl ([20b89e4](https://github.com/cozy/cozy-ui/commit/20b89e4))

## [70.2.4](https://github.com/cozy/cozy-ui/compare/v70.2.3...v70.2.4) (2022-07-26)


### Bug Fixes

* **BottomSheet:** Backdrop click behavior ([7fdb297](https://github.com/cozy/cozy-ui/commit/7fdb297))

## [70.2.3](https://github.com/cozy/cozy-ui/compare/v70.2.2...v70.2.3) (2022-07-26)


### Bug Fixes

* **BottomSheet:** Remove bouncerSafer when clicking in backdrop ([93233dd](https://github.com/cozy/cozy-ui/commit/93233dd))
* **CozyDialogs:** Close and Back button z-index ([a943399](https://github.com/cozy/cozy-ui/commit/a943399))

## [70.2.2](https://github.com/cozy/cozy-ui/compare/v70.2.1...v70.2.2) (2022-07-26)


### Bug Fixes

* Shortcut with IconContent ([a83c320](https://github.com/cozy/cozy-ui/commit/a83c320))

## [70.2.1](https://github.com/cozy/cozy-ui/compare/v70.2.0...v70.2.1) (2022-07-25)


### Bug Fixes

* Improve double dialog onUnmount ([bd1d4ea](https://github.com/cozy/cozy-ui/commit/bd1d4ea))

# [70.2.0](https://github.com/cozy/cozy-ui/compare/v70.1.0...v70.2.0) (2022-07-25)


### Features

* Add withStyles and useTheme helpers from MUI ([578db69](https://github.com/cozy/cozy-ui/commit/578db69))

# [70.1.0](https://github.com/cozy/cozy-ui/compare/v70.0.0...v70.1.0) (2022-07-25)


### Features

* **BottomSheet:** Add backdrop and onClose props ([097e4e4](https://github.com/cozy/cozy-ui/commit/097e4e4))

# [70.0.0](https://github.com/cozy/cozy-ui/compare/v69.4.1...v70.0.0) (2022-07-22)


### Features

* **deps:** Material UI is dependency of CozyUI ([1e2d1e8](https://github.com/cozy/cozy-ui/commit/1e2d1e8)), closes [#1865](https://github.com/cozy/cozy-ui/issues/1865)


### BREAKING CHANGES

* **deps:** Material UI is not needed any more as a peer
dependency of Cozy-UI.

For application that uses CozyUI only for Icon, it is possible to
mock Material UI to {} in order not to increase the bundle size of
the app (if there is no deep import in the codebase)

## [69.4.1](https://github.com/cozy/cozy-ui/compare/v69.4.0...v69.4.1) (2022-07-22)


### Bug Fixes

* **Icon:** Remove fill on Tag icon ([f678665](https://github.com/cozy/cozy-ui/commit/f678665))

# [69.4.0](https://github.com/cozy/cozy-ui/compare/v69.3.0...v69.4.0) (2022-07-12)


### Features

* **Input:** Ref must be passed by forwardRef ([da7c553](https://github.com/cozy/cozy-ui/commit/da7c553))

# [69.3.0](https://github.com/cozy/cozy-ui/compare/v69.2.0...v69.3.0) (2022-07-07)


### Bug Fixes

* **Chips:** Using classname doesn't break style anymore ([3272df1](https://github.com/cozy/cozy-ui/commit/3272df1))


### Features

* **Chips:** Add ref forwarding ([8d7513e](https://github.com/cozy/cozy-ui/commit/8d7513e))

# [69.2.0](https://github.com/cozy/cozy-ui/compare/v69.1.0...v69.2.0) (2022-07-07)


### Features

* **BottomDrawer:** Add possibility to use it with long content ([59296f0](https://github.com/cozy/cozy-ui/commit/59296f0))
* **Overlay:** Add ref propagation ([6a0b3f0](https://github.com/cozy/cozy-ui/commit/6a0b3f0))

# [69.1.0](https://github.com/cozy/cozy-ui/compare/v69.0.0...v69.1.0) (2022-07-05)


### Features

* **Icon:** Add new tag icon ([514402f](https://github.com/cozy/cozy-ui/commit/514402f))

# [69.0.0](https://github.com/cozy/cozy-ui/compare/v68.9.1...v69.0.0) (2022-07-01)


### Bug Fixes

* **Typography:** Removed forced color ([1880d93](https://github.com/cozy/cozy-ui/commit/1880d93))


### BREAKING CHANGES

* **Typography:** Old deprecated texts components are removed : `Text`, `Title`, `MainTitle`, `SubTitle`, `Bold`, `Uppercase`, `Caption`, `ErrorMessage`, `NewSubTitle` from `/react/Text`. You now have to rely on `Typography` component. You can use a codemod for that :
```
$ yarn global add @cozy/codemods
$ jscodeshift -t $(yarn global dir)/node_modules/@cozy/codemods/src/transforms/transform-typography.js src --parser babel --ignore-pattern=src/targets/ --extensions js,jsx
```

## [68.9.1](https://github.com/cozy/cozy-ui/compare/v68.9.0...v68.9.1) (2022-06-30)


### Bug Fixes

* **ListSubheader:** Only 1rem of text indent on mobile ([af38d1d](https://github.com/cozy/cozy-ui/commit/af38d1d))

# [68.9.0](https://github.com/cozy/cozy-ui/compare/v68.8.0...v68.9.0) (2022-06-30)


### Features

* **Icon:** Change `setting` icon ([32f4d5a](https://github.com/cozy/cozy-ui/commit/32f4d5a))

# [68.8.0](https://github.com/cozy/cozy-ui/compare/v68.7.0...v68.8.0) (2022-06-28)


### Features

* **Icon:** Add paper icon ([c17df6f](https://github.com/cozy/cozy-ui/commit/c17df6f))

# [68.7.0](https://github.com/cozy/cozy-ui/compare/v68.6.0...v68.7.0) (2022-06-27)


### Features

* **IconStack:** Add offset prop ([2e22160](https://github.com/cozy/cozy-ui/commit/2e22160))

# [68.6.0](https://github.com/cozy/cozy-ui/compare/v68.5.1...v68.6.0) (2022-06-23)


### Features

* **Icon:** Add hand icon ([c7c814f](https://github.com/cozy/cozy-ui/commit/c7c814f))

## [68.5.1](https://github.com/cozy/cozy-ui/compare/v68.5.0...v68.5.1) (2022-06-17)


### Bug Fixes

* Reduce console spam by AppLinker ([27d9064](https://github.com/cozy/cozy-ui/commit/27d9064))

# [68.5.0](https://github.com/cozy/cozy-ui/compare/v68.4.0...v68.5.0) (2022-06-08)


### Features

* **DropdownText:** Add possibility to ellipsis text and pass more props ([8971e52](https://github.com/cozy/cozy-ui/commit/8971e52))

# [68.4.0](https://github.com/cozy/cozy-ui/compare/v68.3.1...v68.4.0) (2022-06-08)


### Bug Fixes

* **UploadQueue:** The progress bar changes correctly every second ([e57a609](https://github.com/cozy/cozy-ui/commit/e57a609))


### Features

* **Chore:** Add rooks lib to use useIntervalWhen hook ([256e86d](https://github.com/cozy/cozy-ui/commit/256e86d))

## [68.3.1](https://github.com/cozy/cozy-ui/compare/v68.3.0...v68.3.1) (2022-06-08)


### Bug Fixes

* **CozyDialogs:** Remove margin on action buttons for column layout ([6afd50f](https://github.com/cozy/cozy-ui/commit/6afd50f))

# [68.3.0](https://github.com/cozy/cozy-ui/compare/v68.2.0...v68.3.0) (2022-06-03)


### Features

* **ListItem:** Active ripple effect ([cd7e169](https://github.com/cozy/cozy-ui/commit/cd7e169))

# [68.2.0](https://github.com/cozy/cozy-ui/compare/v68.1.1...v68.2.0) (2022-05-30)


### Bug Fixes

* Improve react-native calls ([bca2877](https://github.com/cozy/cozy-ui/commit/bca2877))


### Features

* Improve callername logging ([c2f0471](https://github.com/cozy/cozy-ui/commit/c2f0471))

## [68.1.1](https://github.com/cozy/cozy-ui/compare/v68.1.0...v68.1.1) (2022-05-25)


### Bug Fixes

* Do not crash if the component does not find the child ([57f296b](https://github.com/cozy/cozy-ui/commit/57f296b))
* The name "FooterActionButtons" does not exist in the build version ([2d13777](https://github.com/cozy/cozy-ui/commit/2d13777))

# [68.1.0](https://github.com/cozy/cozy-ui/compare/v68.0.1...v68.1.0) (2022-05-24)


### Features

* Update the Viewer buttons to use the new cozy-ui Buttons ([5fa2868](https://github.com/cozy/cozy-ui/commit/5fa2868))
* **Banner:** Add disableIconStyles props ([fb6d274](https://github.com/cozy/cozy-ui/commit/fb6d274))

## [68.0.1](https://github.com/cozy/cozy-ui/compare/v68.0.0...v68.0.1) (2022-05-24)


### Bug Fixes

* Style of Viewer ([d6cfb28](https://github.com/cozy/cozy-ui/commit/d6cfb28))

# [68.0.0](https://github.com/cozy/cozy-ui/compare/v67.0.4...v68.0.0) (2022-05-24)


### Bug Fixes

* Warning of proptypes ([7b2c464](https://github.com/cozy/cozy-ui/commit/7b2c464))


### Features

* Add FooterActionButtons component ([1c3efc1](https://github.com/cozy/cozy-ui/commit/1c3efc1))
* Refactor the viewer to let the app handle the action buttons ([60084d6](https://github.com/cozy/cozy-ui/commit/60084d6))


### BREAKING CHANGES

* The management of action buttons
should now be handled on the application side
via the `FooterActionButtons` component.
The `disableSharing` prop has also been removed, as it is no longer needed.

Example:
```
<Viewer {...props}>
   <FooterActionButtons>
      <SharingButton />
      <ForwardOrDownloadButton />
   </FooterActionButtons>
</Viewer>
```
You can use a codemods `transform-viewer.js` to automatically handle this breaking change.
[See the codemods documentation](https://github.com/cozy/cozy-libs/tree/master/packages/cozy-codemods).
Using linter js auto-correction can be a good idea after that.
Here a common example (don't forget to change `src` value):
```
jscodeshift -t $(yarn global dir)/node_modules/@cozy/codemods/src/transforms/transform-viewer.js src --parser babel --extensions js,jsx && yarn lint:js --fix
```

## [67.0.4](https://github.com/cozy/cozy-ui/compare/v67.0.3...v67.0.4) (2022-05-20)


### Bug Fixes

* **Buttons:** Classname when using ghost variant ([c070c0c](https://github.com/cozy/cozy-ui/commit/c070c0c))

## [67.0.3](https://github.com/cozy/cozy-ui/compare/v67.0.2...v67.0.3) (2022-05-20)


### Bug Fixes

* Action buttons at the bottom of Dialog/IllustrationDialog on mobile ([b924001](https://github.com/cozy/cozy-ui/commit/b924001))

## [67.0.2](https://github.com/cozy/cozy-ui/compare/v67.0.1...v67.0.2) (2022-05-12)


### Bug Fixes

* Matomo tracking ([2156cde](https://github.com/cozy/cozy-ui/commit/2156cde))

## [67.0.1](https://github.com/cozy/cozy-ui/compare/v67.0.0...v67.0.1) (2022-05-11)


### Bug Fixes

* **viewer:** Amiral displays PDF without enouggh margin-top ([875ebba](https://github.com/cozy/cozy-ui/commit/875ebba))

# [67.0.0](https://github.com/cozy/cozy-ui/compare/v66.2.4...v67.0.0) (2022-05-10)


### Bug Fixes

* Set size of IconButton to `medium` because of previous BC ([56fc346](https://github.com/cozy/cozy-ui/commit/56fc346))


### Features

* Set default size of IconButton to `large` ([c7d405a](https://github.com/cozy/cozy-ui/commit/c7d405a))


### BREAKING CHANGES

* `IconButton`'s default props has been changed from `medium` to `large`. To keep the old behavior, you can use a codemods `transform-iconButton.js` to automatically handle this breaking change by setting `IconButton` size to `medium`. [See the codemods documentation](https://github.com/cozy/cozy-libs/tree/master/packages/cozy-codemods). Using linter js auto-correction can be a good idea after that. Here a common example (don't forget to change `src` value): `jscodeshift -t $(yarn global dir)/node_modules/@cozy/codemods/src/transforms/transform-iconButton.js src --parser babel --extensions js,jsx && yarn lint:js --fix`

## [66.2.4](https://github.com/cozy/cozy-ui/compare/v66.2.3...v66.2.4) (2022-05-10)


### Bug Fixes

* Buttons hover on mobile ([9407c76](https://github.com/cozy/cozy-ui/commit/9407c76))
* CircleButton hover on mobile ([ab9fa0e](https://github.com/cozy/cozy-ui/commit/ab9fa0e))

## [66.2.3](https://github.com/cozy/cozy-ui/compare/v66.2.2...v66.2.3) (2022-05-09)


### Bug Fixes

* LowerCase the app name ([558da08](https://github.com/cozy/cozy-ui/commit/558da08))

## [66.2.2](https://github.com/cozy/cozy-ui/compare/v66.2.1...v66.2.2) (2022-05-09)


### Bug Fixes

* **IconButton:** Implementation of forwardRef ([a6405ba](https://github.com/cozy/cozy-ui/commit/a6405ba))

## [66.2.1](https://github.com/cozy/cozy-ui/compare/v66.2.0...v66.2.1) (2022-05-05)


### Bug Fixes

* IconButton propagates ref ([0aba625](https://github.com/cozy/cozy-ui/commit/0aba625))

# [66.2.0](https://github.com/cozy/cozy-ui/compare/v66.1.0...v66.2.0) (2022-05-03)


### Bug Fixes

* Small size for IconButton ([63b6f70](https://github.com/cozy/cozy-ui/commit/63b6f70))


### Features

* Add CircleButton ([bd2692a](https://github.com/cozy/cozy-ui/commit/bd2692a))

# [66.1.0](https://github.com/cozy/cozy-ui/compare/v66.0.0...v66.1.0) (2022-05-03)


### Features

* Add large size on IconButton ([2a58a7a](https://github.com/cozy/cozy-ui/commit/2a58a7a))

# [66.0.0](https://github.com/cozy/cozy-ui/compare/v65.1.3...v66.0.0) (2022-05-02)


### Bug Fixes

* Upgrade cozy-device-helper API ([45b22fa](https://github.com/cozy/cozy-ui/commit/45b22fa))


### BREAKING CHANGES

* This will use a more robust CDH API.
In order to support the update, it is need to upgrade CDH to >=2.0.0

## [65.1.3](https://github.com/cozy/cozy-ui/compare/v65.1.2...v65.1.3) (2022-04-29)


### Bug Fixes

* Export toolbarPropsPropType correctly ([ccf994f](https://github.com/cozy/cozy-ui/commit/ccf994f))

## [65.1.2](https://github.com/cozy/cozy-ui/compare/v65.1.1...v65.1.2) (2022-04-29)


### Bug Fixes

* Use `circular | rectangular` on Badge overlap ([ae374ff](https://github.com/cozy/cozy-ui/commit/ae374ff))

## [65.1.1](https://github.com/cozy/cozy-ui/compare/v65.1.0...v65.1.1) (2022-04-29)


### Bug Fixes

* `--iconColor` value for inverted theme ([4263ff7](https://github.com/cozy/cozy-ui/commit/4263ff7))
* ActionMenu colors ([39dd4b7](https://github.com/cozy/cozy-ui/commit/39dd4b7))
* Colors on Infos and InfosCarrousel ([3feaf2d](https://github.com/cozy/cozy-ui/commit/3feaf2d))
* DateMonthPicker colors ([c37d1e7](https://github.com/cozy/cozy-ui/commit/c37d1e7))
* DropdownButton colors ([d6d0a25](https://github.com/cozy/cozy-ui/commit/d6d0a25))
* Menu colors ([13bc805](https://github.com/cozy/cozy-ui/commit/13bc805))

# [65.1.0](https://github.com/cozy/cozy-ui/compare/v65.0.1...v65.1.0) (2022-04-28)


### Features

* Display client-side encrypted files ([06425c3](https://github.com/cozy/cozy-ui/commit/06425c3))
* Download file through URL ([923eb49](https://github.com/cozy/cozy-ui/commit/923eb49))
* Upgrade cozy-client ([618bed1](https://github.com/cozy/cozy-ui/commit/618bed1))

## [65.0.1](https://github.com/cozy/cozy-ui/compare/v65.0.0...v65.0.1) (2022-04-27)


### Bug Fixes

* **Viewer:** Forward button on web mobile ([eb1c65a](https://github.com/cozy/cozy-ui/commit/eb1c65a))

# [65.0.0](https://github.com/cozy/cozy-ui/compare/v64.0.0...v65.0.0) (2022-04-27)


### Bug Fixes

* Upgrade cozy-device-helper in peerDeps ([9d926bb](https://github.com/cozy/cozy-ui/commit/9d926bb))


### BREAKING CHANGES

* cozy-ui needs this updated version
The Flagship App API changed in cozy-device-helper.
Some components will break if the parent app does not have
cozy-device-helper at ^1.18.0
All components importing flagshipMetadata are impacted
Resolve with yarn upgrade cozy-device-helper@^1.8.0

# [64.0.0](https://github.com/cozy/cozy-ui/compare/v63.0.0...v64.0.0) (2022-04-26)


### Features

* Add AddContactDialog to add a contact from the contact list ([7333bf9](https://github.com/cozy/cozy-ui/commit/7333bf9))
* Add ContactsList locales and HOC to get them ([e315f40](https://github.com/cozy/cozy-ui/commit/e315f40))


### BREAKING CHANGES

* the app must now have `POST` permission on `io.cozy.contacts` doctype to use `ContactsListModal`

# [63.0.0](https://github.com/cozy/cozy-ui/compare/v62.12.0...v63.0.0) (2022-04-26)


### Features

* **Viewer:** Improve ForwardButton ([2195cb4](https://github.com/cozy/cozy-ui/commit/2195cb4))
* Update cozy-client ([45a4a48](https://github.com/cozy/cozy-ui/commit/45a4a48))


### BREAKING CHANGES

* You need to update `cozy-client` to `>28.1.0`.

# [62.12.0](https://github.com/cozy/cozy-ui/compare/v62.11.0...v62.12.0) (2022-04-26)


### Bug Fixes

* Hide bottom of screen in immersive mode ([65fcc5f](https://github.com/cozy/cozy-ui/commit/65fcc5f))
* Revert icons to white in immersive mode ([43bc925](https://github.com/cozy/cozy-ui/commit/43bc925))
* Upgrade cozy-intent and cozy-device-helper ([44904b4](https://github.com/cozy/cozy-ui/commit/44904b4))


### Features

* Use new caller API in components ([10742b0](https://github.com/cozy/cozy-ui/commit/10742b0))

# [62.11.0](https://github.com/cozy/cozy-ui/compare/v62.10.0...v62.11.0) (2022-04-22)


### Features

* Add dropdown ([ee214f8](https://github.com/cozy/cozy-ui/commit/ee214f8))

# [62.10.0](https://github.com/cozy/cozy-ui/compare/v62.9.1...v62.10.0) (2022-04-21)


### Features

* Add chart.js and react-chartjs-2 packages ([16df033](https://github.com/cozy/cozy-ui/commit/16df033))
* Add PieChart component ([b7ce49f](https://github.com/cozy/cozy-ui/commit/b7ce49f))

## [62.9.1](https://github.com/cozy/cozy-ui/compare/v62.9.0...v62.9.1) (2022-04-21)


### Bug Fixes

* bump convict from 6.0.0 to 6.2.2 ([403c38e](https://github.com/cozy/cozy-ui/commit/403c38e))

# [62.9.0](https://github.com/cozy/cozy-ui/compare/v62.8.0...v62.9.0) (2022-04-20)


### Features

* Add makeStyles helper from Mui ([7962227](https://github.com/cozy/cozy-ui/commit/7962227))

# [62.8.0](https://github.com/cozy/cozy-ui/compare/v62.7.0...v62.8.0) (2022-04-19)


### Bug Fixes

* **deps:** Piwik-react-router should be a dependency ([ba6130b](https://github.com/cozy/cozy-ui/commit/ba6130b))


### Features

* Add mime-types package ([cc96d4a](https://github.com/cozy/cozy-ui/commit/cc96d4a))
* Improve FilePicker component ([d52c45d](https://github.com/cozy/cozy-ui/commit/d52c45d)), closes [#2026](https://github.com/cozy/cozy-ui/issues/2026)
* Update documentation ([dbb6098](https://github.com/cozy/cozy-ui/commit/dbb6098))

# [62.7.0](https://github.com/cozy/cozy-ui/compare/v62.6.0...v62.7.0) (2022-04-14)


### Features

* Add `radio` prop to `Variants` comp ([95f5d6a](https://github.com/cozy/cozy-ui/commit/95f5d6a))
* Add new `Chips` component ([97039de](https://github.com/cozy/cozy-ui/commit/97039de))

# [62.6.0](https://github.com/cozy/cozy-ui/compare/v62.5.3...v62.6.0) (2022-04-11)


### Features

* Add variant prop to Filename component ([eaaa770](https://github.com/cozy/cozy-ui/commit/eaaa770)), closes [#2018](https://github.com/cozy/cozy-ui/issues/2018)

## [62.5.3](https://github.com/cozy/cozy-ui/compare/v62.5.2...v62.5.3) (2022-04-07)


### Bug Fixes

* **deps:** Upgrade caniuse-lite ([8881188](https://github.com/cozy/cozy-ui/commit/8881188))

## [62.5.2](https://github.com/cozy/cozy-ui/compare/v62.5.1...v62.5.2) (2022-04-07)


### Bug Fixes

* Implement flagship top/bottom spacing ([50f2ff9](https://github.com/cozy/cozy-ui/commit/50f2ff9))

## [62.5.1](https://github.com/cozy/cozy-ui/compare/v62.5.0...v62.5.1) (2022-04-06)


### Bug Fixes

* Propagate the ref on the MUIButton ([86f52eb](https://github.com/cozy/cozy-ui/commit/86f52eb))

# [62.5.0](https://github.com/cozy/cozy-ui/compare/v62.4.3...v62.5.0) (2022-04-05)


### Bug Fixes

* Table use theme colors ([7339482](https://github.com/cozy/cozy-ui/commit/7339482))


### Features

* ContactsList behave as Contacts app does ([5a3837c](https://github.com/cozy/cozy-ui/commit/5a3837c))

## [62.4.3](https://github.com/cozy/cozy-ui/compare/v62.4.2...v62.4.3) (2022-04-01)


### Bug Fixes

* **deps:** update babel monorepo ([e0f7159](https://github.com/cozy/cozy-ui/commit/e0f7159))
* **deps:** update dependency kss to v3.0.1 ([31d81b2](https://github.com/cozy/cozy-ui/commit/31d81b2))
* **deps:** update dependency react-redux to v7.2.7 ([0af0356](https://github.com/cozy/cozy-ui/commit/0af0356))

## [62.4.2](https://github.com/cozy/cozy-ui/compare/v62.4.1...v62.4.2) (2022-04-01)


### Bug Fixes

* **deps:** update dependency copyfiles to v2.4.1 ([c73b02b](https://github.com/cozy/cozy-ui/commit/c73b02b))
* **deps:** update dependency normalize.css to v8 ([466af5b](https://github.com/cozy/cozy-ui/commit/466af5b))
* **deps:** update dependency semantic-release to v17.4.7 ([de218b2](https://github.com/cozy/cozy-ui/commit/de218b2))

## [62.4.1](https://github.com/cozy/cozy-ui/compare/v62.4.0...v62.4.1) (2022-03-28)


### Bug Fixes

* bump @semantic-release/npm from 5.3.4 to 9.0.1 ([cfb30eb](https://github.com/cozy/cozy-ui/commit/cfb30eb))

# [62.4.0](https://github.com/cozy/cozy-ui/compare/v62.3.0...v62.4.0) (2022-03-28)


### Features

* Add tiny size for FileImageLoader ([ae6ba29](https://github.com/cozy/cozy-ui/commit/ae6ba29))

# [62.3.0](https://github.com/cozy/cozy-ui/compare/v62.2.0...v62.3.0) (2022-03-25)


### Features

* Implement openApp animation from cozy-ui ([45e9e3b](https://github.com/cozy/cozy-ui/commit/45e9e3b))

# [62.2.0](https://github.com/cozy/cozy-ui/compare/v62.1.4...v62.2.0) (2022-03-22)


### Bug Fixes

* **deps:** Upgrade few packages ([5df4e2b](https://github.com/cozy/cozy-ui/commit/5df4e2b))


### Features

* Add Typescript support ([1ad1a48](https://github.com/cozy/cozy-ui/commit/1ad1a48))
* Handle FlagshipUI for cozy-drive cases ([6fa0228](https://github.com/cozy/cozy-ui/commit/6fa0228))
* Refactor setFlagshipUI feature ([64ca864](https://github.com/cozy/cozy-ui/commit/64ca864))
* Update cozy-intent for flagship-UI ([2b3d026](https://github.com/cozy/cozy-ui/commit/2b3d026))

## [62.1.4](https://github.com/cozy/cozy-ui/compare/v62.1.3...v62.1.4) (2022-03-03)


### Bug Fixes

* Do not stretch small screenshots ([4af1a3f](https://github.com/cozy/cozy-ui/commit/4af1a3f))

## [62.1.3](https://github.com/cozy/cozy-ui/compare/v62.1.2...v62.1.3) (2022-03-02)


### Bug Fixes

* **AppIcon:** Add appData to getIconUrl without using blob ([9e99569](https://github.com/cozy/cozy-ui/commit/9e99569))

## [62.1.2](https://github.com/cozy/cozy-ui/compare/v62.1.1...v62.1.2) (2022-02-24)


### Bug Fixes

* **changelog:** Update changelog with missing release ([b14fb86](https://github.com/cozy/cozy-ui/commit/b14fb86))

# [62.1.1](https://github.com/cozy/cozy-ui/compare/v62.1.0...v62.1.1) (2022-02-24)


### Bug Fixes

* Merge v62.1.0 and v62.0.4


# [62.1.0](https://github.com/cozy/cozy-ui/compare/v62.0.0...v62.1.0) (2022-02-15)


### Bug Fixes

* **upload:** Make progress bar size fixed ([1f58eee](https://github.com/cozy/cozy-ui/commit/1f58eee))


### Features

* **Avatar:** Add ghost property ([d09135c](https://github.com/cozy/cozy-ui/commit/d09135c))


## [62.0.4](https://github.com/cozy/cozy-ui/compare/v62.0.3...v62.0.4) (2022-02-24)


### Bug Fixes

* **Grid:** Use justifyContent props inside Grid component ([9325ec1](https://github.com/cozy/cozy-ui/commit/9325ec1))

## [62.0.3](https://github.com/cozy/cozy-ui/compare/v62.0.2...v62.0.3) (2022-02-22)


### Bug Fixes

* **Grid:** Use justifyContent props inside Grid component ([d5eb807](https://github.com/cozy/cozy-ui/commit/d5eb807))

## [62.0.2](https://github.com/cozy/cozy-ui/compare/v62.0.1...v62.0.2) (2022-02-21)


### Bug Fixes

* Inverted palette opacity values ([c90b554](https://github.com/cozy/cozy-ui/commit/c90b554))

## [62.0.1](https://github.com/cozy/cozy-ui/compare/v62.0.0...v62.0.1) (2022-02-18)


### Bug Fixes

* **deps:** bump url-parse from 1.4.3 to 1.5.7 in /examples/webpack-app ([af9429c](https://github.com/cozy/cozy-ui/commit/af9429c))

# [62.0.0](https://github.com/cozy/cozy-ui/compare/v61.1.1...v62.0.0) (2022-02-11)


### Bug Fixes

* Use correct color for checkbox in inverted theme ([878c8ad](https://github.com/cozy/cozy-ui/commit/878c8ad))
* **UploadQueue:** UploadQueue manage internationalized progress message ([ecb00e1](https://github.com/cozy/cozy-ui/commit/ecb00e1))


### Features

* Remove useless IconButton stylus ([7749774](https://github.com/cozy/cozy-ui/commit/7749774))


### BREAKING CHANGES

* The .IconButton css class is no longer available in the stylesheet

## [61.1.1](https://github.com/cozy/cozy-ui/compare/v61.1.0...v61.1.1) (2022-02-10)


### Bug Fixes

* **deps:** update dependency handlebars to v4.7.7 [security] ([3df65a0](https://github.com/cozy/cozy-ui/commit/3df65a0))

# [61.1.0](https://github.com/cozy/cozy-ui/compare/v61.0.0...v61.1.0) (2022-02-10)


### Features

* **import-cost:** Decrease size of import of date-fns ([9f2dc1f](https://github.com/cozy/cozy-ui/commit/9f2dc1f))

# [61.0.0](https://github.com/cozy/cozy-ui/compare/v60.12.0...v61.0.0) (2022-02-09)


### Features

* Upgrade mui to 4.12.3 ([b1b83d8](https://github.com/cozy/cozy-ui/commit/b1b83d8))


### BREAKING CHANGES

* Use must have `@material-ui/core` version `>= 4.12` in your application

# [60.12.0](https://github.com/cozy/cozy-ui/compare/v60.11.0...v60.12.0) (2022-02-07)


### Features

* Use new Radio button for FilePicker and NestedSelect ([a602dca](https://github.com/cozy/cozy-ui/commit/a602dca))

# [60.11.0](https://github.com/cozy/cozy-ui/compare/v60.10.1...v60.11.0) (2022-02-02)


### Features

* BottomSheet settings accept `mediumHeight` new prop ([0e2b254](https://github.com/cozy/cozy-ui/commit/0e2b254))

## [60.10.1](https://github.com/cozy/cozy-ui/compare/v60.10.0...v60.10.1) (2022-02-02)


### Bug Fixes

* Radios and Checkbox css to use correct primary/secondary colors ([a81e5e3](https://github.com/cozy/cozy-ui/commit/a81e5e3))

# [60.10.0](https://github.com/cozy/cozy-ui/compare/v60.9.1...v60.10.0) (2022-01-31)


### Bug Fixes

* Update cozy-intent and device helper ([87d612c](https://github.com/cozy/cozy-ui/commit/87d612c))


### Features

* Inject webviewService into BarContext ([b6c269f](https://github.com/cozy/cozy-ui/commit/b6c269f))
* Update BarContext testing ([15803f4](https://github.com/cozy/cozy-ui/commit/15803f4))
* Upgrade cozy-intent to latest ([8653ad1](https://github.com/cozy/cozy-ui/commit/8653ad1))

## [60.9.1](https://github.com/cozy/cozy-ui/compare/v60.9.0...v60.9.1) (2022-01-27)


### Bug Fixes

* Error when attributes doesn't exists ([f2d4e41](https://github.com/cozy/cozy-ui/commit/f2d4e41))

# [60.9.0](https://github.com/cozy/cozy-ui/compare/v60.8.2...v60.9.0) (2022-01-27)


### Features

* Add WebviewProvider in BarProvider ([bd2823e](https://github.com/cozy/cozy-ui/commit/bd2823e))

## [60.8.2](https://github.com/cozy/cozy-ui/compare/v60.8.1...v60.8.2) (2022-01-26)


### Bug Fixes

* Auto ref on BottomSheet Header now use displayName too ([0f1e067](https://github.com/cozy/cozy-ui/commit/0f1e067))

## [60.8.1](https://github.com/cozy/cozy-ui/compare/v60.8.0...v60.8.1) (2022-01-26)


### Bug Fixes

* PreventDefault on cozy-intent event ([f0ad95b](https://github.com/cozy/cozy-ui/commit/f0ad95b))

# [60.8.0](https://github.com/cozy/cozy-ui/compare/v60.7.0...v60.8.0) (2022-01-25)


### Features

* Add PhoneUpload icon ([d88c4ba](https://github.com/cozy/cozy-ui/commit/d88c4ba))

# [60.7.0](https://github.com/cozy/cozy-ui/compare/v60.6.1...v60.7.0) (2022-01-25)


### Features

* Add FolderMoveto icon ([7d68e72](https://github.com/cozy/cozy-ui/commit/7d68e72))

## [60.6.1](https://github.com/cozy/cozy-ui/compare/v60.6.0...v60.6.1) (2022-01-24)


### Bug Fixes

* Bump cozy-device-helper ([04463f7](https://github.com/cozy/cozy-ui/commit/04463f7))
* Show breadcrumb on FilePicker documentation ([8f92f09](https://github.com/cozy/cozy-ui/commit/8f92f09))

# [60.6.0](https://github.com/cozy/cozy-ui/compare/v60.5.0...v60.6.0) (2022-01-20)


### Bug Fixes

* Remove `isRequired` on AppLinker's `href` prop ([5c8b799](https://github.com/cozy/cozy-ui/commit/5c8b799))


### Features

* Open apps using their native mobile version when available ([d4bd421](https://github.com/cozy/cozy-ui/commit/d4bd421))
* Replace `slug` prop by `app.slug` in `AppLinker` ([fc9cd87](https://github.com/cozy/cozy-ui/commit/fc9cd87))
* Upgrade cozy-intent to 1.3.0 ([e65af63](https://github.com/cozy/cozy-ui/commit/e65af63))

# [60.5.0](https://github.com/cozy/cozy-ui/compare/v60.4.0...v60.5.0) (2022-01-20)


### Features

* Add FilePicker component ([288d047](https://github.com/cozy/cozy-ui/commit/288d047))
* Add filesize package ([9286dcd](https://github.com/cozy/cozy-ui/commit/9286dcd))

# [60.4.0](https://github.com/cozy/cozy-ui/compare/v60.3.0...v60.4.0) (2022-01-20)


### Features

* Add new BottomSheet component ([7064202](https://github.com/cozy/cozy-ui/commit/7064202))
* Replace the Viewer BottomSheet by the new one ([184b5af](https://github.com/cozy/cozy-ui/commit/184b5af))

# [60.3.0](https://github.com/cozy/cozy-ui/compare/v60.2.0...v60.3.0) (2022-01-19)


### Features

* Add new icons radio-checked and radio-unchecked ([d441d6c](https://github.com/cozy/cozy-ui/commit/d441d6c))
* Add new Radios button ([13cf089](https://github.com/cozy/cozy-ui/commit/13cf089))
* Deprecates old Radio component ([b5785b4](https://github.com/cozy/cozy-ui/commit/b5785b4))

# [60.2.0](https://github.com/cozy/cozy-ui/compare/v60.1.0...v60.2.0) (2022-01-19)


### Features

* Add `titleRef` on CozyDialogs ([9bd885b](https://github.com/cozy/cozy-ui/commit/9bd885b))

# [60.1.0](https://github.com/cozy/cozy-ui/compare/v60.0.0...v60.1.0) (2022-01-19)


### Features

* Add optimized new Icons ([1bae76a](https://github.com/cozy/cozy-ui/commit/1bae76a))
* Add svgo package ([427e409](https://github.com/cozy/cozy-ui/commit/427e409))
* Svgr generator script can now deal with folder ([cb65cb5](https://github.com/cozy/cozy-ui/commit/cb65cb5))

# [60.0.0](https://github.com/cozy/cozy-ui/compare/v59.3.0...v60.0.0) (2022-01-14)


### Features

* Replace `data-test-id` by `data-testid` on some components ([8087cb1](https://github.com/cozy/cozy-ui/commit/8087cb1))


### BREAKING CHANGES

* If you were using `data-test-id` prop to test `NestedSelect` or `UploadQueue` components, you should now use `data-testid`. Besides if something fail on `CozyDialog` components, take a look at our helpers in `react/CozyDialogs` to know how to test these components.

# [59.3.0](https://github.com/cozy/cozy-ui/compare/v59.2.0...v59.3.0) (2022-01-14)


### Bug Fixes

* CozyDialogs doesn't show title block anymore if undefined ([1c7170c](https://github.com/cozy/cozy-ui/commit/1c7170c))


### Features

* Add `disableGutters` prop to CozyDialogs ([a55f5fb](https://github.com/cozy/cozy-ui/commit/a55f5fb))

# [59.2.0](https://github.com/cozy/cozy-ui/compare/v59.1.0...v59.2.0) (2022-01-11)


### Bug Fixes

* **mixins:** Name correctly mixins in styleguide tools ([ce0c7a8](https://github.com/cozy/cozy-ui/commit/ce0c7a8))
* **sorter:** Categories sorted alphabetically + cozy value goes second ([f493f89](https://github.com/cozy/cozy-ui/commit/f493f89))
* **stylus:** Remove warning accessing non existing property error ([b756060](https://github.com/cozy/cozy-ui/commit/b756060)), closes [/github.com/stylus/stylus/issues/2534#issuecomment-659414984](https://github.com//github.com/stylus/stylus/issues/2534/issues/issuecomment-659414984)
* **test:** Resolve each failing tests ([cb09aa8](https://github.com/cozy/cozy-ui/commit/cb09aa8))
* **test:** Use async/await in testFromStyleguidist ([fd6ca37](https://github.com/cozy/cozy-ui/commit/fd6ca37))


### Features

* **node16:** Upgrade to node 16 ([5e647b2](https://github.com/cozy/cozy-ui/commit/5e647b2))

# [59.1.0](https://github.com/cozy/cozy-ui/compare/v59.0.0...v59.1.0) (2022-01-11)


### Features

* Add ListItemAvatar from Mui ([84f9d3c](https://github.com/cozy/cozy-ui/commit/84f9d3c))

# [59.0.0](https://github.com/cozy/cozy-ui/compare/v58.5.1...v59.0.0) (2022-01-10)


### Features

* Change cozy-intent dependency mode ([cec9b4a](https://github.com/cozy/cozy-ui/commit/cec9b4a))


### BREAKING CHANGES

* cozy-intent@1.1.2 or later is now required
otherwise, AppLinker will crash
* Wrap your App in the WebviewIntentProvider (via import { WebviewIntentProvider } from 'cozy-intent)

## [58.5.1](https://github.com/cozy/cozy-ui/compare/v58.5.0...v58.5.1) (2022-01-07)


### Bug Fixes

* Handle context flow without undefined return ([68a33ff](https://github.com/cozy/cozy-ui/commit/68a33ff))

# [58.5.0](https://github.com/cozy/cozy-ui/compare/v58.4.1...v58.5.0) (2022-01-07)


### Bug Fixes

* Update cozy-intent version ([a1640c6](https://github.com/cozy/cozy-ui/commit/a1640c6))


### Features

* Go back to static method ([a1cf102](https://github.com/cozy/cozy-ui/commit/a1cf102))
* Update applinker to work with intents ([72d8dcb](https://github.com/cozy/cozy-ui/commit/72d8dcb))
* Update applinker to work with intents ([ef68367](https://github.com/cozy/cozy-ui/commit/ef68367))

## [58.4.1](https://github.com/cozy/cozy-ui/compare/v58.4.0...v58.4.1) (2022-01-04)


### Bug Fixes

* BottomSheet no longer opens fully ([ddb8715](https://github.com/cozy/cozy-ui/commit/ddb8715))

# [58.4.0](https://github.com/cozy/cozy-ui/compare/v58.3.0...v58.4.0) (2021-12-14)


### Features

* Added Qualification panel block ([9fbaaa6](https://github.com/cozy/cozy-ui/commit/9fbaaa6))
* Upgrade cozy-client ([8820f81](https://github.com/cozy/cozy-ui/commit/8820f81))

# [58.3.0](https://github.com/cozy/cozy-ui/compare/v58.2.0...v58.3.0) (2021-12-13)


### Features

* Disable sharing button on Viewer ([c7303b3](https://github.com/cozy/cozy-ui/commit/c7303b3))

# [58.2.0](https://github.com/cozy/cozy-ui/compare/v58.1.2...v58.2.0) (2021-12-08)


### Features

* Add `noWrap` prop on BarTitle ([74e3742](https://github.com/cozy/cozy-ui/commit/74e3742))

## [58.1.2](https://github.com/cozy/cozy-ui/compare/v58.1.1...v58.1.2) (2021-12-07)


### Bug Fixes

* Correct colors about Alerter buttons ([050c2b9](https://github.com/cozy/cozy-ui/commit/050c2b9))

## [58.1.1](https://github.com/cozy/cozy-ui/compare/v58.1.0...v58.1.1) (2021-12-07)


### Bug Fixes

* Replace jest function in documentation ([cdbc01f](https://github.com/cozy/cozy-ui/commit/cdbc01f))

# [58.1.0](https://github.com/cozy/cozy-ui/compare/v58.0.0...v58.1.0) (2021-12-06)


### Features

* Add realtime to FileImageLoader component ([621fe47](https://github.com/cozy/cozy-ui/commit/621fe47))

# [58.0.0](https://github.com/cozy/cozy-ui/compare/v57.10.0...v58.0.0) (2021-12-03)


### Features

* Renamed ImageLoader & Exposed it directly ([2ca789b](https://github.com/cozy/cozy-ui/commit/2ca789b))


### BREAKING CHANGES

* `ImageLoader` is rename `FileImageLoader`.
If you were previously importing `ImageLoader`
via the `Viewer`like this
`import ImageLoader from 'cozy-ui/transpiled/react/Viewer/ImageLoader'`
this no longer works, there is a more direct path:
`import ImageLoader from 'cozy-ui/transpiled/react/ImageLoader`.
The method `checkImageSource` has been moved also
from `Viewer` folder to `ImageLoader` folder.

Co-authored-by: JF-Cozy

# [57.10.0](https://github.com/cozy/cozy-ui/compare/v57.9.2...v57.10.0) (2021-11-29)


### Features

* Forward remaining props to AppIcon ([ed86adf](https://github.com/cozy/cozy-ui/commit/ed86adf))

## [57.9.2](https://github.com/cozy/cozy-ui/compare/v57.9.1...v57.9.2) (2021-11-23)


### Bug Fixes

* Update LogoutLarge icon properly from the source ([48e3810](https://github.com/cozy/cozy-ui/commit/48e3810)), closes [/github.com/cozy/cozy-ui/pull/1968#discussion_r750010959](https://github.com//github.com/cozy/cozy-ui/pull/1968/issues/discussion_r750010959)

## [57.9.1](https://github.com/cozy/cozy-ui/compare/v57.9.0...v57.9.1) (2021-11-18)


### Bug Fixes

* ProgressionBanner use styled span instead of h6 to show text ([5f32367](https://github.com/cozy/cozy-ui/commit/5f32367))
* Use contact model from cozy-client in ContactsList ([5b0707e](https://github.com/cozy/cozy-ui/commit/5b0707e))

# [57.9.0](https://github.com/cozy/cozy-ui/compare/v57.8.0...v57.9.0) (2021-11-17)


### Bug Fixes

* Allow `Radio` to be part of a `RadioGroup` ([0e3cb6c](https://github.com/cozy/cozy-ui/commit/0e3cb6c)), closes [cozy/cozy-ui#1901](https://github.com/cozy/cozy-ui/issues/1901)


### Features

* Refactor Radio documentation with variants ([fa2efc4](https://github.com/cozy/cozy-ui/commit/fa2efc4))

# [57.8.0](https://github.com/cozy/cozy-ui/compare/v57.7.0...v57.8.0) (2021-11-15)


### Bug Fixes

* Set correct action opacity for Mui theme ([ebb4f45](https://github.com/cozy/cozy-ui/commit/ebb4f45))
* Set correct border opacities in Mui theme ([7b4c6e0](https://github.com/cozy/cozy-ui/commit/7b4c6e0))


### Features

* New Button component conform to the figma specifications ([46e551b](https://github.com/cozy/cozy-ui/commit/46e551b))

# [57.7.0](https://github.com/cozy/cozy-ui/compare/v57.6.0...v57.7.0) (2021-11-12)


### Bug Fixes

* Add viewBox to LogoutLarge icon ([6196caa](https://github.com/cozy/cozy-ui/commit/6196caa))


### Features

* Add IconComponent prop to SquareAppIcon ([22591ff](https://github.com/cozy/cozy-ui/commit/22591ff))
* Add type prop to SquareAppIcon ([d9799c7](https://github.com/cozy/cozy-ui/commit/d9799c7))
* Do not use backdrop-filter on SquareAppIcon anymore ([451d54f](https://github.com/cozy/cozy-ui/commit/451d54f))

# [57.6.0](https://github.com/cozy/cozy-ui/compare/v57.5.5...v57.6.0) (2021-11-08)


### Features

* Add `autoCapitalize` prop in Fields ([54efb34](https://github.com/cozy/cozy-ui/commit/54efb34))

## [57.5.5](https://github.com/cozy/cozy-ui/compare/v57.5.4...v57.5.5) (2021-11-08)


### Bug Fixes

* Do not stretch small screenshots ([4c7f48f](https://github.com/cozy/cozy-ui/commit/4c7f48f))
* Revert "Merge pull request [#1956](https://github.com/cozy/cozy-ui/issues/1956) from cozy/test/waitFor" ([#1962](https://github.com/cozy/cozy-ui/issues/1962)) ([374bda4](https://github.com/cozy/cozy-ui/commit/374bda4))

## [57.5.4](https://github.com/cozy/cozy-ui/compare/v57.5.3...v57.5.4) (2021-11-04)


### Bug Fixes

* AppTile doesn't require name prop ([3a74932](https://github.com/cozy/cozy-ui/commit/3a74932))

## [57.5.3](https://github.com/cozy/cozy-ui/compare/v57.5.2...v57.5.3) (2021-11-04)


### Bug Fixes

* Border color of Accordion ([4628488](https://github.com/cozy/cozy-ui/commit/4628488))

## [57.5.2](https://github.com/cozy/cozy-ui/compare/v57.5.1...v57.5.2) (2021-11-02)


### Bug Fixes

* Use u-spacellipsis instead of u-ellipsis ([3a4a6c3](https://github.com/cozy/cozy-ui/commit/3a4a6c3))

## [57.5.1](https://github.com/cozy/cozy-ui/compare/v57.5.0...v57.5.1) (2021-11-02)


### Bug Fixes

* Set correct argos batchCount ([8a6179d](https://github.com/cozy/cozy-ui/commit/8a6179d)), closes [cozy/cozy-ui#1917](https://github.com/cozy/cozy-ui/issues/1917)

# [57.5.0](https://github.com/cozy/cozy-ui/compare/v57.4.0...v57.5.0) (2021-10-28)


### Bug Fixes

* SquareAppIcon error badge appearance ([b1c0275](https://github.com/cozy/cozy-ui/commit/b1c0275))
* Various style updates after review ([2d6f829](https://github.com/cozy/cozy-ui/commit/2d6f829))


### Features

* Add shadows on SquareAppIcon text and icon background ([5008d63](https://github.com/cozy/cozy-ui/commit/5008d63))
* Allow more width for the name ([12b280c](https://github.com/cozy/cozy-ui/commit/12b280c))
* Allow two lines for the name ([64776ea](https://github.com/cozy/cozy-ui/commit/64776ea))

# [57.4.0](https://github.com/cozy/cozy-ui/compare/v57.3.1...v57.4.0) (2021-10-19)


### Features

* Add piwik-react-router package ([e3bd229](https://github.com/cozy/cozy-ui/commit/e3bd229))

## [57.3.1](https://github.com/cozy/cozy-ui/compare/v57.3.0...v57.3.1) (2021-10-15)


### Bug Fixes

* Display shortcut letter as upper case in SquareAppIcon ([3792d10](https://github.com/cozy/cozy-ui/commit/3792d10))

# [57.3.0](https://github.com/cozy/cozy-ui/compare/v57.2.1...v57.3.0) (2021-10-14)


### Bug Fixes

* SquareAppIcon background on Chrome ([dea5fd6](https://github.com/cozy/cozy-ui/commit/dea5fd6))


### Features

* Expose SquareAppIcon component ([b11a9aa](https://github.com/cozy/cozy-ui/commit/b11a9aa))

## [57.2.1](https://github.com/cozy/cozy-ui/compare/v57.2.0...v57.2.1) (2021-10-13)


### Bug Fixes

* Title is not required ([53976ad](https://github.com/cozy/cozy-ui/commit/53976ad))

# [57.2.0](https://github.com/cozy/cozy-ui/compare/v57.1.0...v57.2.0) (2021-10-12)


### Bug Fixes

* Adapt to new Badge overlap api ([7ea416f](https://github.com/cozy/cozy-ui/commit/7ea416f))
* Handle no app.slug and no name prop with app prop ([21cfc92](https://github.com/cozy/cozy-ui/commit/21cfc92))
* SquareAppIcon wrapper border size ([1e7783e](https://github.com/cozy/cozy-ui/commit/1e7783e))
* Use Grid component in Readme ([f6886ab](https://github.com/cozy/cozy-ui/commit/f6886ab))
* Use Typography instead of h3 in SquareAppIcon ([ee43ec0](https://github.com/cozy/cozy-ui/commit/ee43ec0))


### Features

* Add docs/styleguide.config.js to lint:js ([6c61504](https://github.com/cozy/cozy-ui/commit/6c61504))
* Add shortcut variant ([3ccd351](https://github.com/cozy/cozy-ui/commit/3ccd351))
* Add SquareAppIcon react component ([370d06a](https://github.com/cozy/cozy-ui/commit/370d06a))
* Use Badge Component ([a62f5e6](https://github.com/cozy/cozy-ui/commit/a62f5e6))

# [57.1.0](https://github.com/cozy/cozy-ui/compare/v57.0.0...v57.1.0) (2021-10-07)


### Features

* New sizes for badges according to spec ([b933c96](https://github.com/cozy/cozy-ui/commit/b933c96))

# [57.0.0](https://github.com/cozy/cozy-ui/compare/v56.0.1...v57.0.0) (2021-10-06)


### Bug Fixes

* Adjust some comp color in inverted theme ([057302f](https://github.com/cozy/cozy-ui/commit/057302f))
* Switch inverted default color ([12b92a0](https://github.com/cozy/cozy-ui/commit/12b92a0))
* Use relative theme in makeOverrides() and don't force normalTheme ([d7d1a88](https://github.com/cozy/cozy-ui/commit/d7d1a88))


### Features

* Add getInvertedCssVariableValue() ([8708bf4](https://github.com/cozy/cozy-ui/commit/8708bf4))
* Move inverted stylus theme in global css ([f72082e](https://github.com/cozy/cozy-ui/commit/f72082e))
* Remove defaultValues from Mui theme ([48ccfb3](https://github.com/cozy/cozy-ui/commit/48ccfb3))
* Use correct css value for inverted Mui theme ([69291db](https://github.com/cozy/cozy-ui/commit/69291db))


### BREAKING CHANGES

* You can't use `defaultValues` from `cozy-ui/transpiled/react/MuiCozyTheme` anymore, please use `theme` object instead

## [56.0.1](https://github.com/cozy/cozy-ui/compare/v56.0.0...v56.0.1) (2021-10-04)


### Bug Fixes

* Action prop in mui palette ([d4a0d3a](https://github.com/cozy/cozy-ui/commit/d4a0d3a))

# [56.0.0](https://github.com/cozy/cozy-ui/compare/v55.0.0...v56.0.0) (2021-10-01)


### Features

* Add cozy-harvest-lib package ([68407f7](https://github.com/cozy/cozy-ui/commit/68407f7))
* Add cozy-sharing package ([6f816d8](https://github.com/cozy/cozy-ui/commit/6f816d8))
* Add mui-bottom-sheet package ([1f6d6c3](https://github.com/cozy/cozy-ui/commit/1f6d6c3))
* Upgrade Viewer ([936a537](https://github.com/cozy/cozy-ui/commit/936a537))


### BREAKING CHANGES

* - The `Viewer` will automatically display information panels,
   if the file comes from a Konnector and/or if it is certified

- Removed the `panelInfoProps` & `footerProps` props
   which are now managed by the `Viewer`.

- Adding the `disablePanel` &` disableFooter` props to return
  to a simple `Viewer` (without the informations panels),
  on Desktop and/or on Mobile.

Exemple :
```javascript
// Only on Mobile
<Viewer ... disablePanel = {true} />

 // Only on Desktop
<Viewer ... disableFooter = {true} />
```

# [55.0.0](https://github.com/cozy/cozy-ui/compare/v54.1.1...v55.0.0) (2021-10-01)


### Bug Fixes

* MuiTabs color ([4aba58f](https://github.com/cozy/cozy-ui/commit/4aba58f))
* PercentageBar colors ([c6e65b3](https://github.com/cozy/cozy-ui/commit/c6e65b3))
* Remove useless background utility class ([66f7583](https://github.com/cozy/cozy-ui/commit/66f7583))
* Switch track color ([652632a](https://github.com/cozy/cozy-ui/commit/652632a))


### Features

* Add Info and Common color in Mui json palette ([e0a5f72](https://github.com/cozy/cozy-ui/commit/e0a5f72))
* Add missing colors in Mui palette for normal theme ([528506a](https://github.com/cozy/cozy-ui/commit/528506a))
* Add new semantic variable colors ([e7a6b12](https://github.com/cozy/cozy-ui/commit/e7a6b12))
* Define colors of css variable for inverted theme ([63acc69](https://github.com/cozy/cozy-ui/commit/63acc69))
* Remove some css stylus variables ([d044c6f](https://github.com/cozy/cozy-ui/commit/d044c6f))
* Reorganize palette ([8c4d1d0](https://github.com/cozy/cozy-ui/commit/8c4d1d0))
* Replace palette colors in stylus by Mui palette colors ([3524a71](https://github.com/cozy/cozy-ui/commit/3524a71))
* Use correct css variable for Mui theme ([635eddb](https://github.com/cozy/cozy-ui/commit/635eddb))


### BREAKING CHANGES

* We removed these stylus variables  :
```
- $errorColor
- $errorBackground
- $successColor
- $warningColor
- $infoColor
```
* As we have replaced the colors associated with css variables, after this update the color of some elements may have changed

## [54.1.1](https://github.com/cozy/cozy-ui/compare/v54.1.0...v54.1.1) (2021-09-30)


### Bug Fixes

* Add scripts to remove empty blocks ([8e5b3f5](https://github.com/cozy/cozy-ui/commit/8e5b3f5))

# [54.1.0](https://github.com/cozy/cozy-ui/compare/v54.0.0...v54.1.0) (2021-09-29)


### Bug Fixes

* Allow badge class to be extended ([ec2f6d5](https://github.com/cozy/cozy-ui/commit/ec2f6d5))


### Features

* Add withBorder prop ([87339a2](https://github.com/cozy/cozy-ui/commit/87339a2))

# [54.0.0](https://github.com/cozy/cozy-ui/compare/v53.0.0...v54.0.0) (2021-09-28)


### Bug Fixes

* Add missing config properties to inverted theme ([85c9026](https://github.com/cozy/cozy-ui/commit/85c9026))
* Correctly override DialogTitle's className in `ContactsListModal` ([69e0fa6](https://github.com/cozy/cozy-ui/commit/69e0fa6))


### Features

* Add `isFluidTitle` prop to `useCozyDialog` ([2d4f8b7](https://github.com/cozy/cozy-ui/commit/2d4f8b7))
* Add plain background to dialogs buttons ([82a4b78](https://github.com/cozy/cozy-ui/commit/82a4b78))
* Add tests for Dialog ([ec468db](https://github.com/cozy/cozy-ui/commit/ec468db))
* Handle `onBack` prop on CozyDialogs ([eb86578](https://github.com/cozy/cozy-ui/commit/eb86578))
* Rework CozyDialogs style to fit latest UI specs ([8ff3766](https://github.com/cozy/cozy-ui/commit/8ff3766))
* Set DialogBackButton's position to absolute ([98fe795](https://github.com/cozy/cozy-ui/commit/98fe795))


### BREAKING CHANGES

* `<DialogBackButton>` is now using absolute positioning. To prevent
`<DialogTitle>` to overlap with this button, `useCozyDialog()` handles
its positioning with `dialogTitleProps`.
If you use `cozy-ui/transpiled/react/Dialog` with `useCozyDialog()` but
without `<DialogBackButton>` then you may be impacted as a left margin
will be applied on `<DialogTitle>` on mobile, which would leave a blank
space if no `<DialogBackButton>` is present.
In this case, please add `disableTitleAutoPadding` to
`useCozyDialog()` props. Then title will take all available space and
you will be able to handle its positionning by yourself.
```js
const {
  dialogTitleProps
} = useCozyDialog({ ...props, disableTitleAutoPadding: true })
```

# [53.0.0](https://github.com/cozy/cozy-ui/compare/v52.0.1...v53.0.0) (2021-09-28)


### Features

* Remove layout prop ([e78fe34](https://github.com/cozy/cozy-ui/commit/e78fe34))


### BREAKING CHANGES

* Deleting the layout prop & mobile style associated

    - If you were not using the `layout` prop or if it was set to `true` on the `Empty` component, to get the previous centering, then you will need to add the following style on the `Empty` component:
    ```styl
    @require 'settings/breakpoints'

    +small-screen()
        margin-top: calc(50vh - 6rem);
        transform: translateY(-50%);

    ```

    - If you were using the `layout` prop at `false`, you can simply delete the prop that is no longer needed

## [52.0.1](https://github.com/cozy/cozy-ui/compare/v52.0.0...v52.0.1) (2021-09-24)


### Bug Fixes

* Change import about Sprite ([5f0b88f](https://github.com/cozy/cozy-ui/commit/5f0b88f))
* Lint ([53ef0ce](https://github.com/cozy/cozy-ui/commit/53ef0ce))

# [52.0.0](https://github.com/cozy/cozy-ui/compare/v51.12.0...v52.0.0) (2021-09-22)


### Bug Fixes

* Remove export Sprite from Icon (index.jsx) ([478e9d2](https://github.com/cozy/cozy-ui/commit/478e9d2))
* Remove unused import ([adee11b](https://github.com/cozy/cozy-ui/commit/adee11b))


### BREAKING CHANGES

*  `<Sprite>` is no longer exported by `<Icon>`. However, you can import it directly with `import Sprite from 'cozy-ui/transpiled/react/Icon/Sprite'`. Be carful, it's no longer possible to set an icon with a string like this `<Icon icon="myIcon" />` without importing `<Sprite>`. If don't need the sprite, you can still use svgr icons:
```
import MyIcon from 'cozy-ui/transpiled/react/Icons/MyIcon'
<Icon icon={MyIcon} />
```

# [51.12.0](https://github.com/cozy/cozy-ui/compare/v51.11.0...v51.12.0) (2021-09-15)


### Features

* Add text features to `Divider` component ([e509bb9](https://github.com/cozy/cozy-ui/commit/e509bb9))

# [51.11.0](https://github.com/cozy/cozy-ui/compare/v51.10.0...v51.11.0) (2021-09-10)


### Features

* Add & fix snaps with Variants ([9d6ab89](https://github.com/cozy/cozy-ui/commit/9d6ab89))
* Add prop iconSize ([5398f53](https://github.com/cozy/cozy-ui/commit/5398f53))
* Delete useless spaces ([b5e21a4](https://github.com/cozy/cozy-ui/commit/b5e21a4))
* Refactor Empty Readme with Variants ([ddf999e](https://github.com/cozy/cozy-ui/commit/ddf999e))

# [51.10.0](https://github.com/cozy/cozy-ui/compare/v51.9.1...v51.10.0) (2021-09-08)


### Features

* Add shield icon ([d94e7aa](https://github.com/cozy/cozy-ui/commit/d94e7aa))

## [51.9.1](https://github.com/cozy/cozy-ui/compare/v51.9.0...v51.9.1) (2021-09-08)


### Bug Fixes

* Desactivate MUI transition for inverted theme if is testing ([6c3f32e](https://github.com/cozy/cozy-ui/commit/6c3f32e))

# [51.9.0](https://github.com/cozy/cozy-ui/compare/v51.8.0...v51.9.0) (2021-09-03)


### Features

* Move 2 lines title style to `Tile` component ([a69ab40](https://github.com/cozy/cozy-ui/commit/a69ab40))
* Move installed app's greyed style to `Tile` component ([51efba8](https://github.com/cozy/cozy-ui/commit/51efba8))
* Move updatable app's blue status style to `Tile` component ([9a2ce92](https://github.com/cozy/cozy-ui/commit/9a2ce92))

# [51.8.0](https://github.com/cozy/cozy-ui/compare/v51.7.1...v51.8.0) (2021-08-31)


### Features

* Allow app tiles' names to be displayed on two lines ([f1a4142](https://github.com/cozy/cozy-ui/commit/f1a4142))
* Highlight already installed app tiles ([b86055e](https://github.com/cozy/cozy-ui/commit/b86055e))
* Highlight app tiles that have available update ([8e00950](https://github.com/cozy/cozy-ui/commit/8e00950))

## [51.7.1](https://github.com/cozy/cozy-ui/compare/v51.7.0...v51.7.1) (2021-08-31)


### Bug Fixes

* Remove `height:auto` from `app-2panes-sticky` class ([fc93cef](https://github.com/cozy/cozy-ui/commit/fc93cef))

# [51.7.0](https://github.com/cozy/cozy-ui/compare/v51.6.0...v51.7.0) (2021-08-30)


### Features

* Decouple FilePathLink from stylesheet ([f95d386](https://github.com/cozy/cozy-ui/commit/f95d386))

# [51.6.0](https://github.com/cozy/cozy-ui/compare/v51.5.2...v51.6.0) (2021-08-25)


### Features

* Add file path component ([6a9e745](https://github.com/cozy/cozy-ui/commit/6a9e745))

## [51.5.2](https://github.com/cozy/cozy-ui/compare/v51.5.1...v51.5.2) (2021-08-19)


### Bug Fixes

* Change text orientation in MidEllipsis ([ccb2e6b](https://github.com/cozy/cozy-ui/commit/ccb2e6b))

## [51.5.1](https://github.com/cozy/cozy-ui/compare/v51.5.0...v51.5.1) (2021-08-13)


### Bug Fixes

* Correct border-color on hover for text fields ([b2117a2](https://github.com/cozy/cozy-ui/commit/b2117a2))

# [51.5.0](https://github.com/cozy/cozy-ui/compare/v51.4.0...v51.5.0) (2021-08-09)


### Features

* Do not render `DialogActions` when `actions` prop is undefined ([bbfe215](https://github.com/cozy/cozy-ui/commit/bbfe215)), closes [#1861](https://github.com/cozy/cozy-ui/issues/1861)

# [51.4.0](https://github.com/cozy/cozy-ui/compare/v51.3.1...v51.4.0) (2021-07-28)


### Features

* Add checkbox icon ([001a491](https://github.com/cozy/cozy-ui/commit/001a491))

## [51.3.1](https://github.com/cozy/cozy-ui/compare/v51.3.0...v51.3.1) (2021-07-15)


### Bug Fixes

* Set cozy-client minimum version in peer dependencies ([335d27b](https://github.com/cozy/cozy-ui/commit/335d27b))

# [51.3.0](https://github.com/cozy/cozy-ui/compare/v51.2.1...v51.3.0) (2021-07-13)


### Features

* Improve IconStack ([4edc727](https://github.com/cozy/cozy-ui/commit/4edc727))

## [51.2.1](https://github.com/cozy/cozy-ui/compare/v51.2.0...v51.2.1) (2021-07-13)


### Bug Fixes

* Generates screenshots with `captureBeyondViewport` disabled ([48d1178](https://github.com/cozy/cozy-ui/commit/48d1178))
* Upgrade puppeteer ([a8b8aa0](https://github.com/cozy/cozy-ui/commit/a8b8aa0))

# [51.2.0](https://github.com/cozy/cozy-ui/compare/v51.1.0...v51.2.0) (2021-07-08)


### Features

* Add `toBeInTheDocument()` support with `@testing-library/jest-dom` ([1690b88](https://github.com/cozy/cozy-ui/commit/1690b88))
* Add optional `icon` prop to `PushClientButton` ([23bc4ad](https://github.com/cozy/cozy-ui/commit/23bc4ad))
* Improve `PushClientButton` documentation ([0ddd96b](https://github.com/cozy/cozy-ui/commit/0ddd96b))

# [51.1.0](https://github.com/cozy/cozy-ui/compare/v51.0.2...v51.1.0) (2021-07-08)


### Features

* Add disabled prop on SelectionBar actions ([0f32e9e](https://github.com/cozy/cozy-ui/commit/0f32e9e))

## [51.0.2](https://github.com/cozy/cozy-ui/compare/v51.0.1...v51.0.2) (2021-07-02)


### Bug Fixes

* Add label and data-testid to SelectionBar to improve tests ([e1458f1](https://github.com/cozy/cozy-ui/commit/e1458f1))
* Remove useless actionName condition on SelectionBar ([da54989](https://github.com/cozy/cozy-ui/commit/da54989))
* Remove useless fragment in SelectionBar and fix key missing ([1bc1ae4](https://github.com/cozy/cozy-ui/commit/1bc1ae4))

## [51.0.1](https://github.com/cozy/cozy-ui/compare/v51.0.0...v51.0.1) (2021-07-01)


### Bug Fixes

* SelectionBar use Mui Button and IconButton ([88ae168](https://github.com/cozy/cozy-ui/commit/88ae168))

# [51.0.0](https://github.com/cozy/cozy-ui/compare/v50.9.3...v51.0.0) (2021-06-29)


### Bug Fixes

* InvertedTheme success and action colors ([98ea26d](https://github.com/cozy/cozy-ui/commit/98ea26d))


### Features

* Replace our custom Checkbox by MUI checkbox API ([6724ccf](https://github.com/cozy/cozy-ui/commit/6724ccf))


### BREAKING CHANGES

* Checkbox no longer accept `name` prop

## [50.9.3](https://github.com/cozy/cozy-ui/compare/v50.9.2...v50.9.3) (2021-06-24)


### Bug Fixes

* Remove wide space between count and text in mobile SelectionBar ([783ebe0](https://github.com/cozy/cozy-ui/commit/783ebe0))

## [50.9.2](https://github.com/cozy/cozy-ui/compare/v50.9.1...v50.9.2) (2021-06-18)


### Bug Fixes

* Divider styles ([e03b9c7](https://github.com/cozy/cozy-ui/commit/e03b9c7))

## [50.9.1](https://github.com/cozy/cozy-ui/compare/v50.9.0...v50.9.1) (2021-06-18)


### Bug Fixes

* ReadCozyDataFromDOM can now deal with "boolean string" ([0b429e1](https://github.com/cozy/cozy-ui/commit/0b429e1))

# [50.9.0](https://github.com/cozy/cozy-ui/compare/v50.8.0...v50.9.0) (2021-06-10)


### Features

* Re-export core components from [@material-ui](https://github.com/material-ui) ([a191f58](https://github.com/cozy/cozy-ui/commit/a191f58))

# [50.8.0](https://github.com/cozy/cozy-ui/compare/v50.7.0...v50.8.0) (2021-06-10)


### Features

* Icon is not required for Empty component ([1ea8975](https://github.com/cozy/cozy-ui/commit/1ea8975))

# [50.7.0](https://github.com/cozy/cozy-ui/compare/v50.6.0...v50.7.0) (2021-06-08)


### Features

* Add an info modal to easily copy/paste icon code ([c2f7e4d](https://github.com/cozy/cozy-ui/commit/c2f7e4d))

# [50.6.0](https://github.com/cozy/cozy-ui/compare/v50.5.0...v50.6.0) (2021-06-07)


### Features

* **deps:** update dependency @material-ui/core to v4.11.4 ([#1827](https://github.com/cozy/cozy-ui/issues/1827)) ([a5b464b](https://github.com/cozy/cozy-ui/commit/a5b464b))

# [50.5.0](https://github.com/cozy/cozy-ui/compare/v50.4.0...v50.5.0) (2021-06-07)


### Features

* Add maintenance display ([8c135f7](https://github.com/cozy/cozy-ui/commit/8c135f7))

# [50.4.0](https://github.com/cozy/cozy-ui/compare/v50.3.0...v50.4.0) (2021-06-04)


### Features

* Add Edge-Chromium icon ([8b3b199](https://github.com/cozy/cozy-ui/commit/8b3b199))

# [50.3.0](https://github.com/cozy/cozy-ui/compare/v50.2.0...v50.3.0) (2021-05-31)


### Features

* Put styles as part of theme ([b1c13c5](https://github.com/cozy/cozy-ui/commit/b1c13c5))

# [50.2.0](https://github.com/cozy/cozy-ui/compare/v50.1.2...v50.2.0) (2021-05-24)


### Features

* Add --sidebarHeight to expose the height of the bottom sidebar ([6af3549](https://github.com/cozy/cozy-ui/commit/6af3549))
* Add Fab component ([0fe4744](https://github.com/cozy/cozy-ui/commit/0fe4744))

## [50.1.2](https://github.com/cozy/cozy-ui/compare/v50.1.1...v50.1.2) (2021-05-12)


### Bug Fixes

* TileTitle ([#1821](https://github.com/cozy/cozy-ui/issues/1821)) ([246a196](https://github.com/cozy/cozy-ui/commit/246a196))

## [50.1.1](https://github.com/cozy/cozy-ui/compare/v50.1.0...v50.1.1) (2021-05-11)


### Bug Fixes

* CozyDialogs Title width and close button ([bc434d4](https://github.com/cozy/cozy-ui/commit/bc434d4))

# [50.1.0](https://github.com/cozy/cozy-ui/compare/v50.0.0...v50.1.0) (2021-05-10)


### Features

* Ability to remove a notification programmatically ([70f9644](https://github.com/cozy/cozy-ui/commit/70f9644))
* Support for Infinity as a duration ([fb4279c](https://github.com/cozy/cozy-ui/commit/fb4279c))

# [50.0.0](https://github.com/cozy/cozy-ui/compare/v49.5.0...v50.0.0) (2021-05-07)


### Features

* Remove preloader from AppIcon, use client getIconURL instead ([faca1b1](https://github.com/cozy/cozy-ui/commit/faca1b1))


### BREAKING CHANGES

* AppIcon has now two more props `type` and `priority` to match client.getIconURL() API. By default, and without any fetchIcon fn as prop, AppIcon will fetch icon from apps, so the `type` must be specified as `konnector` if necessary. Note that `type` (`app` by default) and `priority` (`stack` by default) are not required.

# [49.5.0](https://github.com/cozy/cozy-ui/compare/v49.4.0...v49.5.0) (2021-04-23)


### Bug Fixes

* Change order display search checkbox ([4c8b4bf](https://github.com/cozy/cozy-ui/commit/4c8b4bf))
* Split hasSearch (decoupled of displaySearchResultItem) ([66ebde9](https://github.com/cozy/cozy-ui/commit/66ebde9))


### Features

* Add search input ([9a13d93](https://github.com/cozy/cozy-ui/commit/9a13d93))

# [49.4.0](https://github.com/cozy/cozy-ui/compare/v49.3.0...v49.4.0) (2021-04-21)


### Features

* Add file-type-note icon ([3af6319](https://github.com/cozy/cozy-ui/commit/3af6319))

# [49.3.0](https://github.com/cozy/cozy-ui/compare/v49.2.0...v49.3.0) (2021-04-19)


### Features

* Replace Slide icon by vertical one ([0924978](https://github.com/cozy/cozy-ui/commit/0924978))

# [49.2.0](https://github.com/cozy/cozy-ui/compare/v49.1.1...v49.2.0) (2021-04-19)


### Features

* Viewer - add support for only office ([1325b1e](https://github.com/cozy/cozy-ui/commit/1325b1e))

## [49.1.1](https://github.com/cozy/cozy-ui/compare/v49.1.0...v49.1.1) (2021-04-08)


### Bug Fixes

* Prevent default when opening intent dialog ([34f3712](https://github.com/cozy/cozy-ui/commit/34f3712))

# [49.1.0](https://github.com/cozy/cozy-ui/compare/v49.0.4...v49.1.0) (2021-04-08)


### Features

* Show alerts on top of mui dialogs ([9299426](https://github.com/cozy/cozy-ui/commit/9299426))

## [49.0.4](https://github.com/cozy/cozy-ui/compare/v49.0.3...v49.0.4) (2021-04-08)


### Bug Fixes

* UploadQueue header style ([55b0995](https://github.com/cozy/cozy-ui/commit/55b0995))

## [49.0.3](https://github.com/cozy/cozy-ui/compare/v49.0.2...v49.0.3) (2021-04-02)


### Bug Fixes

* Spacing in AppSections ([50a22dd](https://github.com/cozy/cozy-ui/commit/50a22dd))

## [49.0.2](https://github.com/cozy/cozy-ui/compare/v49.0.1...v49.0.2) (2021-04-02)


### Bug Fixes

* Typo in CSS styleguide ([ecc579b](https://github.com/cozy/cozy-ui/commit/ecc579b))

## [49.0.1](https://github.com/cozy/cozy-ui/compare/v49.0.0...v49.0.1) (2021-04-01)


### Bug Fixes

* Fix closing issue with the cross on iOS ([7da01d4](https://github.com/cozy/cozy-ui/commit/7da01d4))

# [49.0.0](https://github.com/cozy/cozy-ui/compare/v48.0.0...v49.0.0) (2021-03-31)


### Bug Fixes

* Use colors from JSON palette for PasswordExample ([523dafa](https://github.com/cozy/cozy-ui/commit/523dafa))
* Use colors from JSON palette in styleguide ([353e2a4](https://github.com/cozy/cozy-ui/commit/353e2a4))
* Use theme colors for Chip ([9126b54](https://github.com/cozy/cozy-ui/commit/9126b54))
* Use theme colors for Chip ([dbc43a5](https://github.com/cozy/cozy-ui/commit/dbc43a5))


### Features

* Remove absolute colors from utility classes ([2964d8f](https://github.com/cozy/cozy-ui/commit/2964d8f))
* Remove css custom properties for absolute colors ([5fd473a](https://github.com/cozy/cozy-ui/commit/5fd473a)), closes [#EEF5](https://github.com/cozy/cozy-ui/issues/EEF5) [#C2](https://github.com/cozy/cozy-ui/issues/C2) [#1FA8F1](https://github.com/cozy/cozy-ui/issues/1FA8F1) [#0](https://github.com/cozy/cozy-ui/issues/0) [#DEF7E7](https://github.com/cozy/cozy-ui/issues/DEF7E7) [#3DA67](https://github.com/cozy/cozy-ui/issues/3DA67) [#FFC644](https://github.com/cozy/cozy-ui/issues/FFC644) [#FFAE5](https://github.com/cozy/cozy-ui/issues/FFAE5) [#FF7F1](https://github.com/cozy/cozy-ui/issues/FF7F1) [#FC6D00](https://github.com/cozy/cozy-ui/issues/FC6D00) [#FD7461](https://github.com/cozy/cozy-ui/issues/FD7461) [#C2ADF4](https://github.com/cozy/cozy-ui/issues/C2ADF4) [#6984](https://github.com/cozy/cozy-ui/issues/6984) [#7F6](https://github.com/cozy/cozy-ui/issues/7F6) [#9169F2](https://github.com/cozy/cozy-ui/issues/9169F2) [#B449E7](https://github.com/cozy/cozy-ui/issues/B449E7) [#922BC2](https://github.com/cozy/cozy-ui/issues/922BC2)
* Use absolute variables in palette.js ([4bdc0a0](https://github.com/cozy/cozy-ui/commit/4bdc0a0))
* Use correct variables ([21b28f3](https://github.com/cozy/cozy-ui/commit/21b28f3))
* Use material ui names for intention colors ([7e809ef](https://github.com/cozy/cozy-ui/commit/7e809ef))
* Use palette for absolute colors ([3634eb4](https://github.com/cozy/cozy-ui/commit/3634eb4))


### BREAKING CHANGES

* 'u-valid' and 'u-warn' intention utility classes have
been renamed to be closer to material ui names.

* `u-valid` -> `u-success`
* `u-warn` -> `u-warning`
* `u-danger` -> `u-error`

You can use the following codemod commands to update your project:

```
codemod --extension js,jsx,styl,md,snap '\bu-danger\b' 'u-error';
codemod --extension js,jsx,styl,md,snap '\bu-warn\b' 'u-warning';
codemod --extension js,jsx,styl,md,snap '\bu-valid\b' 'u-success';
```

See
https://material-ui.com/customization/palette/#palette-colors
* Some utility classes for text/background color have
been removed, please use semantic utility classes instead.

- u-primaryColor
- u-secondaryColor
- u-bg-primaryColor
- u-bg-secondaryColor
- u-warning
- u-error
- u-success
* Some CSS custom variables for colors have been removed,
you are encouraged to import directly the colors from
cozy-ui/stylus/settings/palette if necessary.

Here is the list of colors that have been removed:

# [48.0.0](https://github.com/cozy/cozy-ui/compare/v47.6.0...v48.0.0) (2021-03-25)


### Bug Fixes

* Remove withPrefix function, that no longer seems necessary ([15a6c6f](https://github.com/cozy/cozy-ui/commit/15a6c6f))
* Use SVGr icon for example ([696e9a9](https://github.com/cozy/cozy-ui/commit/696e9a9))


### Features

* Upgrade react-select ([f60569e](https://github.com/cozy/cozy-ui/commit/f60569e)), closes [/github.com/JedWatson/react-select/blob/master/packages/react-select/CHANGELOG.md#400](https://github.com//github.com/JedWatson/react-select/blob/master/packages/react-select/CHANGELOG.md/issues/400) [/github.com/JedWatson/react-select/blob/master/packages/react-select/CHANGELOG.md#300](https://github.com//github.com/JedWatson/react-select/blob/master/packages/react-select/CHANGELOG.md/issues/300)


### BREAKING CHANGES

* react-select is upgraded from v2 to v4. It should
not impact you but you should be extra careful around the areas that
use a select.

Values are now normalized: https://github.com/JedWatson/react-select/pull/4339
The onChange callback receives values that are more coherent now (array
if multi select, value is always an array (can be empty), if a single
select, value can be object/null.

# [47.6.0](https://github.com/cozy/cozy-ui/compare/v47.5.1...v47.6.0) (2021-03-25)


### Features

* Viewer on tablet is now like on mobile ([9d28cf8](https://github.com/cozy/cozy-ui/commit/9d28cf8))

## [47.5.1](https://github.com/cozy/cozy-ui/compare/v47.5.0...v47.5.1) (2021-03-24)


### Bug Fixes

* Add data-testid on Viewer Toolbar ([ce51422](https://github.com/cozy/cozy-ui/commit/ce51422))
* PdfMobileViewer shows thumbnail on mobile and correct error ([ad5840b](https://github.com/cozy/cozy-ui/commit/ad5840b))

# [47.5.0](https://github.com/cozy/cozy-ui/compare/v47.4.0...v47.5.0) (2021-03-23)


### Features

* Ability to remove color on password example ([643cec2](https://github.com/cozy/cozy-ui/commit/643cec2))

# [47.4.0](https://github.com/cozy/cozy-ui/compare/v47.3.0...v47.4.0) (2021-03-22)


### Features

* Add onFocus prop on Field component ([4f11a44](https://github.com/cozy/cozy-ui/commit/4f11a44))

# [47.3.0](https://github.com/cozy/cozy-ui/compare/v47.2.0...v47.3.0) (2021-03-18)


### Features

* Add bp provider in BarContextProvider ([8471f0d](https://github.com/cozy/cozy-ui/commit/8471f0d))

# [47.2.0](https://github.com/cozy/cozy-ui/compare/v47.1.0...v47.2.0) (2021-03-17)


### Features

* Better support for inverted theme in List ([49ba7a1](https://github.com/cozy/cozy-ui/commit/49ba7a1))
* Remove absolute color class and use same variable as IconButton ([a146c8e](https://github.com/cozy/cozy-ui/commit/a146c8e))

# [47.1.0](https://github.com/cozy/cozy-ui/compare/v47.0.1...v47.1.0) (2021-03-17)


### Bug Fixes

* Cancel height increase of modal header from back button ([f6a706d](https://github.com/cozy/cozy-ui/commit/f6a706d))
* Improve BarTitle ([7b6dbb5](https://github.com/cozy/cozy-ui/commit/7b6dbb5))
* NestedSelect would not show back button when navigating deeply ([e8a7d02](https://github.com/cozy/cozy-ui/commit/e8a7d02))


### Features

* Capacity for dialogs to be aligned to the top ([ad01c55](https://github.com/cozy/cozy-ui/commit/ad01c55))
* Relax dep pinning for deps ([029a2cc](https://github.com/cozy/cozy-ui/commit/029a2cc))

## [47.0.1](https://github.com/cozy/cozy-ui/compare/v47.0.0...v47.0.1) (2021-03-17)


### Bug Fixes

* Viewer toolbar back button position ([52864f7](https://github.com/cozy/cozy-ui/commit/52864f7))

# [47.0.0](https://github.com/cozy/cozy-ui/compare/v46.1.0...v47.0.0) (2021-03-16)


### Features

* Replace "role" of Viewer toolbar by "ref" ([32f1139](https://github.com/cozy/cozy-ui/commit/32f1139))


### BREAKING CHANGES

* There is no role anymore on Viewer toolbar
Since this is an invalid role.
Ref is useful to get the height value of this element

# [46.1.0](https://github.com/cozy/cozy-ui/compare/v46.0.0...v46.1.0) (2021-03-12)


### Bug Fixes

* Do not wait when screenshots process is frozen ([d012399](https://github.com/cozy/cozy-ui/commit/d012399))
* Invalid boolean prop passed to className ([f27bfdf](https://github.com/cozy/cozy-ui/commit/f27bfdf))


### Features

* Do not display icon when there is no icon ([5140e1d](https://github.com/cozy/cozy-ui/commit/5140e1d))
* Extract static props object ([f7370b6](https://github.com/cozy/cozy-ui/commit/f7370b6))
* NestedSelect row title text should be in body1 ([0e9e86a](https://github.com/cozy/cozy-ui/commit/0e9e86a))

# [46.0.0](https://github.com/cozy/cozy-ui/compare/v45.5.0...v46.0.0) (2021-03-11)


### Bug Fixes

* Use css --paperBackgroundColor instead of --paperColor ([fe63667](https://github.com/cozy/cozy-ui/commit/fe63667))
* Viewer toolbar have now a higher zIndex than the footer ([003b665](https://github.com/cozy/cozy-ui/commit/003b665))


### Features

* Viewer no longer enforce footer style ([189e894](https://github.com/cozy/cozy-ui/commit/189e894))


### BREAKING CHANGES

* The footer is now only a simple bottom container
The style have to be set in the application

# [45.5.0](https://github.com/cozy/cozy-ui/compare/v45.4.1...v45.5.0) (2021-03-11)


### Features

* Add test file for useCycle ([420a572](https://github.com/cozy/cozy-ui/commit/420a572))
* Add useCycle hook ([9607772](https://github.com/cozy/cozy-ui/commit/9607772))
* Improve useCycle and add doc ([8f76808](https://github.com/cozy/cozy-ui/commit/8f76808))

## [45.4.1](https://github.com/cozy/cozy-ui/compare/v45.4.0...v45.4.1) (2021-03-09)


### Bug Fixes

* Fix a typo in MUI palette ([#1759](https://github.com/cozy/cozy-ui/issues/1759)) ([5ca0a39](https://github.com/cozy/cozy-ui/commit/5ca0a39))

# [45.4.0](https://github.com/cozy/cozy-ui/compare/v45.3.0...v45.4.0) (2021-03-04)


### Features

* Add mobile actions footer on Viewer ([ef728d4](https://github.com/cozy/cozy-ui/commit/ef728d4))
* Add reply and shareIos icons ([9a22acc](https://github.com/cozy/cozy-ui/commit/9a22acc))

# [45.3.0](https://github.com/cozy/cozy-ui/compare/v45.2.0...v45.3.0) (2021-03-03)


### Features

* Mobile contact dialog via inverted/Paper MUI components ([b1e7648](https://github.com/cozy/cozy-ui/commit/b1e7648))
* Use Dialog instead of Modal for contact list ([0a46058](https://github.com/cozy/cozy-ui/commit/0a46058))

# [45.2.0](https://github.com/cozy/cozy-ui/compare/v45.1.0...v45.2.0) (2021-03-03)


### Bug Fixes

* Viewer FileIcon use now svgr icons ([8c26e2c](https://github.com/cozy/cozy-ui/commit/8c26e2c))


### Features

* Add pdf viewer on mobile for Viewer component ([3608587](https://github.com/cozy/cozy-ui/commit/3608587))
* Add tap/doubletap behavior management in Viewer ([edc3f51](https://github.com/cozy/cozy-ui/commit/edc3f51))
* Set Alerter z-index to alert-index even on mobile ([395b543](https://github.com/cozy/cozy-ui/commit/395b543))
* Upgrade cozy-client to 18.1.2 ([b9e033d](https://github.com/cozy/cozy-ui/commit/b9e033d))
* Viewer ImageLoader can now deal with "preview" size ([45c0f37](https://github.com/cozy/cozy-ui/commit/45c0f37))

# [45.1.0](https://github.com/cozy/cozy-ui/compare/v45.0.0...v45.1.0) (2021-03-01)


### Bug Fixes

* CozyDialog Title should have ellipsis with long text ([ed7022f](https://github.com/cozy/cozy-ui/commit/ed7022f))
* Revert travis and deploy modification ([4ca25a7](https://github.com/cozy/cozy-ui/commit/4ca25a7))
* Viewer isMobile based on breakpoint, not device ([b488a69](https://github.com/cozy/cozy-ui/commit/b488a69))
* Viewer spinners should not be white in mobile ([8deb594](https://github.com/cozy/cozy-ui/commit/8deb594))


### Features

* Ability to show maintenance ([29d3c2e](https://github.com/cozy/cozy-ui/commit/29d3c2e))
* Add filter grayscale utility class to styleguide ([043ae4f](https://github.com/cozy/cozy-ui/commit/043ae4f))
* Have the option of not having a layout ([f42d40c](https://github.com/cozy/cozy-ui/commit/f42d40c))
* IntentIframe can receive props to be tweaked ([54be890](https://github.com/cozy/cozy-ui/commit/54be890))
* Use semantic colors for wizard ([2423b5c](https://github.com/cozy/cozy-ui/commit/2423b5c))

# [45.0.0](https://github.com/cozy/cozy-ui/compare/v44.10.1...v45.0.0) (2021-02-17)

### Bug Fixes

* Correct margin for left radio in nested modal ([6a29d34](https://github.com/cozy/cozy-ui/commit/6a29d34))
* Dense should be used instead of textDense ([c2ce5cf](https://github.com/cozy/cozy-ui/commit/c2ce5cf))
* Do not stretch small screenshots ([f6a3d51](https://github.com/cozy/cozy-ui/commit/f6a3d51))
* Forward ref to transition component ([721cde0](https://github.com/cozy/cozy-ui/commit/721cde0))
* Prop has been renamed (caused warnings in the console in harvest) ([4717b00](https://github.com/cozy/cozy-ui/commit/4717b00))
* Remove CSS prop to keep old behavior ([0a09c4f](https://github.com/cozy/cozy-ui/commit/0a09c4f))
* Set text-transform to uppercase to keep old behacvior ([a7161df](https://github.com/cozy/cozy-ui/commit/a7161df))
* Small tweaks to text field to match with previous screenshots ([9f4baf8](https://github.com/cozy/cozy-ui/commit/9f4baf8))
* Switch thumb is white even when disabled ([d5d44ae](https://github.com/cozy/cozy-ui/commit/d5d44ae))
* Tweak example since spacing API has changed for Grid ([118b99a](https://github.com/cozy/cozy-ui/commit/118b99a))
* Tweak example to use variant='inset' instead of inset for Dividers ([4e98c18](https://github.com/cozy/cozy-ui/commit/4e98c18))
* Tweaks to badge for it to work like before ([a0292a6](https://github.com/cozy/cozy-ui/commit/a0292a6))
* Tweaks to Variants to show as before ([0989b32](https://github.com/cozy/cozy-ui/commit/0989b32))


### Features

* Ability for screenshots command to be launched against a server ([2f4f9bf](https://github.com/cozy/cozy-ui/commit/2f4f9bf))
* Add BreakpointsProvider ([badbd38](https://github.com/cozy/cozy-ui/commit/badbd38))
* Add embryo of local Argos ([0c0d304](https://github.com/cozy/cozy-ui/commit/0c0d304))
* Add log ([839ce44](https://github.com/cozy/cozy-ui/commit/839ce44))
* Add pixelmatch server ([20d4331](https://github.com/cozy/cozy-ui/commit/20d4331))
* Allow screenshots of different heights to be compared ([5e8e14c](https://github.com/cozy/cozy-ui/commit/5e8e14c))
* Correct style for inverted switch ([4cf2d31](https://github.com/cozy/cozy-ui/commit/4cf2d31))
* DateMonthPicker uses useI18n instead of translate ([4adc5a6](https://github.com/cozy/cozy-ui/commit/4adc5a6))
* Disable MUI v4 new styles to keep old behavior ([ad4248e](https://github.com/cozy/cozy-ui/commit/ad4248e))
* Double the selector to increase specificity ([cd9c228](https://github.com/cozy/cozy-ui/commit/cd9c228))
* Force caption to display as block ([b581e7a](https://github.com/cozy/cozy-ui/commit/b581e7a))
* Only support url argument for --styleguide-url ([a1f1818](https://github.com/cozy/cozy-ui/commit/a1f1818))
* Pixelmatch server crashes if folders are not set up ([90daa1c](https://github.com/cozy/cozy-ui/commit/90daa1c))
* Remove accordion styles from build ([f1f8c02](https://github.com/cozy/cozy-ui/commit/f1f8c02))
* Remove touch ripples from snapshots ([0930c45](https://github.com/cozy/cozy-ui/commit/0930c45))
* Rename ExpansionPanel into Accordion and add icon in theme ([9640ffa](https://github.com/cozy/cozy-ui/commit/9640ffa))
* Replace CSS vars for colors in overrides by theme colors ([6c5c664](https://github.com/cozy/cozy-ui/commit/6c5c664))
* Small tweaks on Accordion theme ([7937316](https://github.com/cozy/cozy-ui/commit/7937316))
* Tweak ExpansionPanel to match previous screenshots ([8fef825](https://github.com/cozy/cozy-ui/commit/8fef825))
* Tweak Infos close button to match previous screenshot ([432d46c](https://github.com/cozy/cozy-ui/commit/432d46c))
* Tweak Switch after Mui update ([155ce8a](https://github.com/cozy/cozy-ui/commit/155ce8a))
* Tweak Tooltip after mui v4 update ([663de0b](https://github.com/cozy/cozy-ui/commit/663de0b))
* Tweaks NestedSelect to better match previous screenshots ([81d811d](https://github.com/cozy/cozy-ui/commit/81d811d))
* Update snapshots ([3a3c394](https://github.com/cozy/cozy-ui/commit/3a3c394))
* Update to muiv4 ([2b3402f](https://github.com/cozy/cozy-ui/commit/2b3402f))
* Use a Typography inside CozyTheme otherwise text is white ([cabd63b](https://github.com/cozy/cozy-ui/commit/cabd63b))
* Use Dialog instead of Modal for NestedSelectModal ([a032a34](https://github.com/cozy/cozy-ui/commit/a032a34))
* Use Dialog instead of Modal in DateMonthPicker ([c99a90c](https://github.com/cozy/cozy-ui/commit/c99a90c))
* Use Divider from MUI in NestedSelectModal ([948d537](https://github.com/cozy/cozy-ui/commit/948d537))
* Use List/ListItemText/ListItemIcon to implement NestedSelect rows ([d3fe37b](https://github.com/cozy/cozy-ui/commit/d3fe37b))
* Use setTimeout for example to work in jsdom ([04a63a8](https://github.com/cozy/cozy-ui/commit/04a63a8))
* Use useBreakpoints instead of withBreakpoints ([1d94e8f](https://github.com/cozy/cozy-ui/commit/1d94e8f))
* Use useBreakpoints instead of withBreakpoints ([12f92ef](https://github.com/cozy/cozy-ui/commit/12f92ef))


### BREAKING CHANGES

* You need to replace ExpansionPanel by Accordion, the
API has not changed.

ExpansionPanel -> Accordion
ExpansionPanelSummary -> AccordionSummary
ExpansionPanelDetails -> AccordionDetails

The icon is added since this is the default styles in Banks
* @material-ui/core@4 is now necessary

# [44.14.0](https://github.com/cozy/cozy-ui/compare/v44.13.0...v44.14.0) (2021-03-01)

### Features

* Add filter grayscale utility class to styleguide ([043ae4f](https://github.com/cozy/cozy-ui/commit/043ae4f))

# [44.13.0](https://github.com/cozy/cozy-ui/compare/v44.12.0...v44.13.0) (2021-02-25)


### Bug Fixes

* Viewer spinners should not be white in mobile ([8deb594](https://github.com/cozy/cozy-ui/commit/8deb594))


### Features

* Ability to show maintenance ([29d3c2e](https://github.com/cozy/cozy-ui/commit/29d3c2e))

# [44.12.0](https://github.com/cozy/cozy-ui/compare/v44.11.0...v44.12.0) (2021-02-24)


### Features

* Have the option of not having a layout ([f42d40c](https://github.com/cozy/cozy-ui/commit/f42d40c))

# [44.11.0](https://github.com/cozy/cozy-ui/compare/v44.10.1...v44.11.0) (2021-02-22)


### Bug Fixes

* CozyDialog Title should have ellipsis with long text ([ed7022f](https://github.com/cozy/cozy-ui/commit/ed7022f))
* Revert travis and deploy modification ([4ca25a7](https://github.com/cozy/cozy-ui/commit/4ca25a7))
* Viewer isMobile based on breakpoint, not device ([b488a69](https://github.com/cozy/cozy-ui/commit/b488a69))


### Features

* IntentIframe can receive props to be tweaked ([54be890](https://github.com/cozy/cozy-ui/commit/54be890))
* Use semantic colors for wizard ([2423b5c](https://github.com/cozy/cozy-ui/commit/2423b5c))

## [44.10.1](https://github.com/cozy/cozy-ui/compare/v44.10.0...v44.10.1) (2021-02-16)


### Bug Fixes

* Viewer doc example for ImageLoader ([9619ff2](https://github.com/cozy/cozy-ui/commit/9619ff2))

# [44.10.0](https://github.com/cozy/cozy-ui/compare/v44.9.0...v44.10.0) (2021-02-15)


### Features

* Remove Viewer dark prop ([f6f37e8](https://github.com/cozy/cozy-ui/commit/f6f37e8))
* Viewer has now white background on mobile ([5a316ff](https://github.com/cozy/cozy-ui/commit/5a316ff))
* Viewer toolbar is now white with grey back button on mobile ([ea54036](https://github.com/cozy/cozy-ui/commit/ea54036))

# [44.9.0](https://github.com/cozy/cozy-ui/compare/v44.8.0...v44.9.0) (2021-02-12)


### Features

* Add IntentDialogOpener and depreciate IntentOpener ([41af7bc](https://github.com/cozy/cozy-ui/commit/41af7bc))
* Depreciate IntentModal, use Dialog with IntentIframe instead ([ab710a3](https://github.com/cozy/cozy-ui/commit/ab710a3))

# [44.8.0](https://github.com/cozy/cozy-ui/compare/v44.7.0...v44.8.0) (2021-02-08)


### Features

* Publish next-major branch ([43ad834](https://github.com/cozy/cozy-ui/commit/43ad834))
* Update semantic release ([1f4b818](https://github.com/cozy/cozy-ui/commit/1f4b818))

# [44.7.0](https://github.com/cozy/cozy-ui/compare/v44.6.0...v44.7.0) (2021-02-03)


### Bug Fixes

* Use svgr icons in examples ([b9da282](https://github.com/cozy/cozy-ui/commit/b9da282))
* Use svgr icons in examples ([321f7b4](https://github.com/cozy/cozy-ui/commit/321f7b4))


### Features

* Change argos upload commands not to shadow argos CLI ([b010537](https://github.com/cozy/cozy-ui/commit/b010537))
* Update argos CLI ([f96cc48](https://github.com/cozy/cozy-ui/commit/f96cc48))
* Use svgr icons ([47370b9](https://github.com/cozy/cozy-ui/commit/47370b9))
* Use svgr icons in examples ([0b5fa4a](https://github.com/cozy/cozy-ui/commit/0b5fa4a))

# [44.6.0](https://github.com/cozy/cozy-ui/compare/v44.5.0...v44.6.0) (2021-02-01)


### Bug Fixes

* Adjust examples ([fcdcb7a](https://github.com/cozy/cozy-ui/commit/fcdcb7a))


### Features

* Better example for mui buttons ([e534560](https://github.com/cozy/cozy-ui/commit/e534560))

# [44.5.0](https://github.com/cozy/cozy-ui/compare/v44.4.0...v44.5.0) (2021-02-01)


### Bug Fixes

* Wrap close button in div since IconButton doesn't deal with layout ([49a5bf9](https://github.com/cozy/cozy-ui/commit/49a5bf9))


### Features

* Adjust margins for Dialog close button ([4bc03f4](https://github.com/cozy/cozy-ui/commit/4bc03f4))
* Better example for IconButton ([316aa9c](https://github.com/cozy/cozy-ui/commit/316aa9c))
* Props forwarding for Infos/InfosCarrousel children ([0eeebf7](https://github.com/cozy/cozy-ui/commit/0eeebf7))
* Use IconButton for Infos dismissAction button ([1abadf2](https://github.com/cozy/cozy-ui/commit/1abadf2))

# [44.4.0](https://github.com/cozy/cozy-ui/compare/v44.3.0...v44.4.0) (2021-01-29)


### Features

* Add deprecation mentions on Menu and RaisedList ([c48e2f6](https://github.com/cozy/cozy-ui/commit/c48e2f6))
* Breadcrumbs use Typography and IconButton ([69a9563](https://github.com/cozy/cozy-ui/commit/69a9563))
* Deprecate RaisedList as it can be made with List & Paper ([7c10639](https://github.com/cozy/cozy-ui/commit/7c10639))
* Move material ui components to normal navigation ([31b8cc5](https://github.com/cozy/cozy-ui/commit/31b8cc5))
* Reorganize styleguide sections ([dbc4747](https://github.com/cozy/cozy-ui/commit/dbc4747))

# [44.3.0](https://github.com/cozy/cozy-ui/compare/v44.2.0...v44.3.0) (2021-01-28)


### Bug Fixes

* Use icon component for fallback icon in AppIcon ([e61c62b](https://github.com/cozy/cozy-ui/commit/e61c62b))


### Features

* Ability to use lib locales without withLocales ([ab5d70d](https://github.com/cozy/cozy-ui/commit/ab5d70d))

# [44.2.0](https://github.com/cozy/cozy-ui/compare/v44.1.3...v44.2.0) (2021-01-25)


### Features

* Read tracking setting from data-cozy or data-cozy-tracking ([e2298db](https://github.com/cozy/cozy-ui/commit/e2298db))

## [44.1.3](https://github.com/cozy/cozy-ui/compare/v44.1.2...v44.1.3) (2021-01-21)


### Bug Fixes

* Destructure prop to avoid passing it to children ([c39691a](https://github.com/cozy/cozy-ui/commit/c39691a))

## [44.1.2](https://github.com/cozy/cozy-ui/compare/v44.1.1...v44.1.2) (2021-01-19)


### Bug Fixes

* Viewer gives `file` to children rather than `currentFile` ([e4593c0](https://github.com/cozy/cozy-ui/commit/e4593c0))

## [44.1.1](https://github.com/cozy/cozy-ui/compare/v44.1.0...v44.1.1) (2021-01-18)


### Bug Fixes

* Viewer now uses UI locales only for specific component ([664f523](https://github.com/cozy/cozy-ui/commit/664f523))

# [44.1.0](https://github.com/cozy/cozy-ui/compare/v44.0.5...v44.1.0) (2021-01-15)


### Features

* Add bill icon ([3ec5e02](https://github.com/cozy/cozy-ui/commit/3ec5e02))

## [44.0.5](https://github.com/cozy/cozy-ui/compare/v44.0.4...v44.0.5) (2021-01-14)


### Bug Fixes

* Viewer exemple use small stack spacing ([341da41](https://github.com/cozy/cozy-ui/commit/341da41))
* Viewer title use now ellipsis ([9f3c1ca](https://github.com/cozy/cozy-ui/commit/9f3c1ca))
* Viewer toolbar no longer cover content ([a097d36](https://github.com/cozy/cozy-ui/commit/a097d36))

## [44.0.4](https://github.com/cozy/cozy-ui/compare/v44.0.3...v44.0.4) (2021-01-13)


### Bug Fixes

* Viewer panelInfoProps defaultProps ([16312c5](https://github.com/cozy/cozy-ui/commit/16312c5))

## [44.0.3](https://github.com/cozy/cozy-ui/compare/v44.0.2...v44.0.3) (2021-01-13)


### Bug Fixes

* Viewer defaultProps and Toolbar title position ([de74342](https://github.com/cozy/cozy-ui/commit/de74342))

## [44.0.2](https://github.com/cozy/cozy-ui/compare/v44.0.1...v44.0.2) (2021-01-13)


### Bug Fixes

* OnClose is not required for CozyDialogs ([79bef46](https://github.com/cozy/cozy-ui/commit/79bef46))

## [44.0.1](https://github.com/cozy/cozy-ui/compare/v44.0.0...v44.0.1) (2021-01-13)


### Bug Fixes

* CozyDialog back button use now IconButton ([e2a8c72](https://github.com/cozy/cozy-ui/commit/e2a8c72))
* CozyTheme doesn't add markup inside Dialog children ([48428c8](https://github.com/cozy/cozy-ui/commit/48428c8))
* Remove trainling spaces in CozyDialog readme ([311ae74](https://github.com/cozy/cozy-ui/commit/311ae74))

# [44.0.0](https://github.com/cozy/cozy-ui/compare/v43.6.0...v44.0.0) (2021-01-13)


### Bug Fixes

* Fix Color icons ([36c92d5](https://github.com/cozy/cozy-ui/commit/36c92d5))


### Features

* Ability to override alert info color via CSS variable ([18568dd](https://github.com/cozy/cozy-ui/commit/18568dd))
* Error background loses "light" ([ab25f3c](https://github.com/cozy/cozy-ui/commit/ab25f3c))
* Remove fill color ([c5190df](https://github.com/cozy/cozy-ui/commit/c5190df))


### BREAKING CHANGES

* Removing of fill color to can specify it

# [43.6.0](https://github.com/cozy/cozy-ui/compare/v43.5.0...v43.6.0) (2021-01-12)


### Features

* Add arrow on Tooltip and change style ([b3b59a7](https://github.com/cozy/cozy-ui/commit/b3b59a7))

# [43.5.0](https://github.com/cozy/cozy-ui/compare/v43.4.0...v43.5.0) (2021-01-11)


### Bug Fixes

* Border color as a variable ([dc9257a](https://github.com/cozy/cozy-ui/commit/dc9257a))


### Features

* Popover supports inverted theme ([e321e37](https://github.com/cozy/cozy-ui/commit/e321e37))

# [43.4.0](https://github.com/cozy/cozy-ui/compare/v43.3.0...v43.4.0) (2021-01-11)


### Bug Fixes

* Add gutterBottom to ActionMenu ([387162f](https://github.com/cozy/cozy-ui/commit/387162f))


### Features

* Use dividerColor for card border color ([76260a3](https://github.com/cozy/cozy-ui/commit/76260a3))

# [43.3.0](https://github.com/cozy/cozy-ui/compare/v43.2.0...v43.3.0) (2021-01-11)


### Features

* Add blocks in Viewer InformationPanel ([0c6382c](https://github.com/cozy/cozy-ui/commit/0c6382c))

# [43.2.0](https://github.com/cozy/cozy-ui/compare/v43.1.0...v43.2.0) (2021-01-11)


### Features

* Add possibility to hide close button of Viewer ([ed9a304](https://github.com/cozy/cozy-ui/commit/ed9a304))
* Add support of Information panel in Viewer ([9dd9f68](https://github.com/cozy/cozy-ui/commit/9dd9f68))
* Change Viewer Navigation arrow icons ([3135a15](https://github.com/cozy/cozy-ui/commit/3135a15))
* New toolbar for Viewer ([51d0daa](https://github.com/cozy/cozy-ui/commit/51d0daa))

# [43.1.0](https://github.com/cozy/cozy-ui/compare/v43.0.0...v43.1.0) (2021-01-08)


### Bug Fixes

* Correct path for stylus file ([00d23bf](https://github.com/cozy/cozy-ui/commit/00d23bf))


### Features

* Better support for inverted theme for u-links ([bd7f261](https://github.com/cozy/cozy-ui/commit/bd7f261))

# [43.0.0](https://github.com/cozy/cozy-ui/compare/v42.4.1...v43.0.0) (2021-01-08)


### Bug Fixes

* Remove one gutterBottom in HistoryRow ([959033b](https://github.com/cozy/cozy-ui/commit/959033b))


### Features

* Better spacing for Empty text ([5e921fd](https://github.com/cozy/cozy-ui/commit/5e921fd))
* Better support inverted theme for UploadQueue ([eacd8af](https://github.com/cozy/cozy-ui/commit/eacd8af))
* Deprecate Modal and Text ([6e7163d](https://github.com/cozy/cozy-ui/commit/6e7163d))
* Move CompositeRow & InlineCard to deprecated section of styleguide ([1ae301e](https://github.com/cozy/cozy-ui/commit/1ae301e))
* Move tooltip styles to theme and support inverted theme ([27ae826](https://github.com/cozy/cozy-ui/commit/27ae826))
* Remove ContextHeader./ Well / ThresholdBar / PushClientBanner ([c2cf02b](https://github.com/cozy/cozy-ui/commit/c2cf02b))
* Remove old Tabs ([36d02e8](https://github.com/cozy/cozy-ui/commit/36d02e8))
* UploadQueue better supports the theme ([ed0b64c](https://github.com/cozy/cozy-ui/commit/ed0b64c))
* Use MuiButton for Upload header in mobile ([d621ef4](https://github.com/cozy/cozy-ui/commit/d621ef4))


### BREAKING CHANGES

* Old tabs are removed, MUI tabs should be used now
* Modal and Text are no longer importable via
import cozy-ui/transpiled/react, they still are importable from
import cozy-ui/transpiled/react/{Text,Modal} though
* Removed ContextHeader / Well and ThresholdBar

## [42.4.1](https://github.com/cozy/cozy-ui/compare/v42.4.0...v42.4.1) (2021-01-06)


### Bug Fixes

* Can or not show status in AppTile ([67de390](https://github.com/cozy/cozy-ui/commit/67de390))

# [42.4.0](https://github.com/cozy/cozy-ui/compare/v42.3.0...v42.4.0) (2021-01-05)


### Bug Fixes

* Text secondary color for navigation section headers ([7a6d8dc](https://github.com/cozy/cozy-ui/commit/7a6d8dc))


### Features

* Better support inverted theme for AppSections and Tiles ([d4aea4a](https://github.com/cozy/cozy-ui/commit/d4aea4a))
* Update snapshot and test ([ba6472d](https://github.com/cozy/cozy-ui/commit/ba6472d))

# [42.3.0](https://github.com/cozy/cozy-ui/compare/v42.2.0...v42.3.0) (2021-01-05)


### Bug Fixes

* ErrorMessage uses u-error and thus is correctly styled in inverted ([d4f2be4](https://github.com/cozy/cozy-ui/commit/d4f2be4))
* Lighter color for ExpansionPanel border ([f965914](https://github.com/cozy/cozy-ui/commit/f965914))
* No border for ListSubHeader ([8042c75](https://github.com/cozy/cozy-ui/commit/8042c75))
* Switch example ([fbb0766](https://github.com/cozy/cozy-ui/commit/fbb0766))
* Theme inverted switcher was under ListSubHeader ([bc2034d](https://github.com/cozy/cozy-ui/commit/bc2034d))


### Features

* Add deprecation warning to CompositeRow ([8fee6cf](https://github.com/cozy/cozy-ui/commit/8fee6cf))
* Add elevation examples to Paper ([5ddbdd5](https://github.com/cozy/cozy-ui/commit/5ddbdd5))
* Add global theme selector ([1747679](https://github.com/cozy/cozy-ui/commit/1747679))
* Add inverted colors for intents ([001601c](https://github.com/cozy/cozy-ui/commit/001601c))
* Add our custom shadows ([8cafa94](https://github.com/cozy/cozy-ui/commit/8cafa94))
* Add palette that can be imported in sketch ([455eed8](https://github.com/cozy/cozy-ui/commit/455eed8))
* Add shadow generation ([19e4cdd](https://github.com/cozy/cozy-ui/commit/19e4cdd))
* Add way to switch to inverted theme in each example ([78029e7](https://github.com/cozy/cozy-ui/commit/78029e7))
* Banner supports inverted theme ([03b81b5](https://github.com/cozy/cozy-ui/commit/03b81b5))
* Better support for Dialog in inverted theme ([9a9256d](https://github.com/cozy/cozy-ui/commit/9a9256d))
* Better support for inverted theme for List ([d43d5c1](https://github.com/cozy/cozy-ui/commit/d43d5c1))
* Error intent color supports inverted ([813fc31](https://github.com/cozy/cozy-ui/commit/813fc31))
* FigureBlock supports inverted mode ([91b3dcd](https://github.com/cozy/cozy-ui/commit/91b3dcd))
* Filename supports inverted mode ([6f4a3cf](https://github.com/cozy/cozy-ui/commit/6f4a3cf))
* Icon buttons are in text secondary color ([bb234a6](https://github.com/cozy/cozy-ui/commit/bb234a6))
* Put TextField inverted example in CozyTheme example ([33ebdf1](https://github.com/cozy/cozy-ui/commit/33ebdf1))
* Refresh navigation list example ([e351857](https://github.com/cozy/cozy-ui/commit/e351857))
* Spinner works in inverted mode ([4592799](https://github.com/cozy/cozy-ui/commit/4592799))
* U-link is supported by inverted theme ([c9be8fd](https://github.com/cozy/cozy-ui/commit/c9be8fd))
* Update @cozy/codemods and remark-jscodeshift ([f1f0dbc](https://github.com/cozy/cozy-ui/commit/f1f0dbc))
* Use default color instead of adhoc "banner" background color ([56e9ad6](https://github.com/cozy/cozy-ui/commit/56e9ad6))
* Use intent color in UploadQueue ([e57568e](https://github.com/cozy/cozy-ui/commit/e57568e))
* Use Typography for BarTitle ([ef3d4b6](https://github.com/cozy/cozy-ui/commit/ef3d4b6))

# [42.2.0](https://github.com/cozy/cozy-ui/compare/v42.1.1...v42.2.0) (2020-12-23)


### Bug Fixes

* Show app icon under the key icon ([f406668](https://github.com/cozy/cozy-ui/commit/f406668))


### Features

* Add role=progressbar and aria-busy=true to Spinner ([d7aa268](https://github.com/cozy/cozy-ui/commit/d7aa268))
* Do not show close button if onClose is falsy ([e51fd74](https://github.com/cozy/cozy-ui/commit/e51fd74))
* Rename to jsx ([4e98913](https://github.com/cozy/cozy-ui/commit/4e98913))
* Use Dialog for useConfirmExit ([4852f16](https://github.com/cozy/cozy-ui/commit/4852f16))
* Use Typography for AppTitle ([66c87f0](https://github.com/cozy/cozy-ui/commit/66c87f0))

## [42.1.1](https://github.com/cozy/cozy-ui/compare/v42.1.0...v42.1.1) (2020-12-15)


### Bug Fixes

* Safe-Area for fullscreen Dialog's DialogActions ([c2d9194](https://github.com/cozy/cozy-ui/commit/c2d9194))

# [42.1.0](https://github.com/cozy/cozy-ui/compare/v42.0.1...v42.1.0) (2020-12-14)


### Features

* Add carbonCopy and Safe icons ([40f3817](https://github.com/cozy/cozy-ui/commit/40f3817))

## [42.0.1](https://github.com/cozy/cozy-ui/compare/v42.0.0...v42.0.1) (2020-12-14)


### Bug Fixes

* Pass the filename to download() ([#1685](https://github.com/cozy/cozy-ui/issues/1685)) ([bdce2e3](https://github.com/cozy/cozy-ui/commit/bdce2e3))

# [42.0.0](https://github.com/cozy/cozy-ui/compare/v41.4.1...v42.0.0) (2020-12-11)


### Bug Fixes

* Raised list uses ListItems with Dividers ([451d3e2](https://github.com/cozy/cozy-ui/commit/451d3e2))
* Text secondary color is coolGrey ([e554f67](https://github.com/cozy/cozy-ui/commit/e554f67))


### Features

* Add inset dividers on NavigationList example ([ea8b66a](https://github.com/cozy/cozy-ui/commit/ea8b66a))
* Add outline to listitem when hovered to hide list item divider ([9a67e62](https://github.com/cozy/cozy-ui/commit/9a67e62))
* Better behavior for ListItem buttons focus and hover ([66db925](https://github.com/cozy/cozy-ui/commit/66db925))
* Rework Dividers ([deab976](https://github.com/cozy/cozy-ui/commit/deab976))
* Support inset dividers in Dialogs ([34a07c5](https://github.com/cozy/cozy-ui/commit/34a07c5))
* Use typography components for Empty ([5f9ea6c](https://github.com/cozy/cozy-ui/commit/5f9ea6c))


### BREAKING CHANGES

* List, ListItem and Divider do not have the same
behavior: they do not add automatically a divider border; you have to
add a top Divider and use the divider prop on ListItems to achieve the
same behavior as before. This BC was necessary since we had put the
borders in our default theme and we could not achieve the "inset" effect
with default CSS borders, we needed an extra HTML element for that. We
are now closer to the original MUI implementation.

Summary of changes

```
- import { CardDivider } from 'cozy-ui/transpiled/react/Divider'
+ import Divider from 'cozy-ui/transpiled/react/Divider'

- import Divider from 'cozy-ui/transpiled/react/Divider'
+ import { DeprecatedDivider } from 'cozy-ui/transpiled/react/Divider'

- <List>
+ <Divider />
+ <List>

- <ListItem />
+ <ListItem divider />
```

## [41.4.1](https://github.com/cozy/cozy-ui/compare/v41.4.0...v41.4.1) (2020-12-08)


### Bug Fixes

* Missing variable in palette would cause blank page ([f2afb60](https://github.com/cozy/cozy-ui/commit/f2afb60))

# [41.4.0](https://github.com/cozy/cozy-ui/compare/v41.3.1...v41.4.0) (2020-11-30)


### Features

* BlockScroll on mobile screen ([7eddad1](https://github.com/cozy/cozy-ui/commit/7eddad1))

## [41.3.1](https://github.com/cozy/cozy-ui/compare/v41.3.0...v41.3.1) (2020-11-27)


### Bug Fixes

* Only consider opened prop if open is undefined ([15169cb](https://github.com/cozy/cozy-ui/commit/15169cb))
* Remove warning ([98cbe38](https://github.com/cozy/cozy-ui/commit/98cbe38))

# [41.3.0](https://github.com/cozy/cozy-ui/compare/v41.2.0...v41.3.0) (2020-11-27)


### Features

* Better support for secondary color ([f4910be](https://github.com/cozy/cozy-ui/commit/f4910be))

# [41.2.0](https://github.com/cozy/cozy-ui/compare/v41.1.0...v41.2.0) (2020-11-26)


### Features

* Use primaryColorDark CSS variable in MUI theme ([83d9721](https://github.com/cozy/cozy-ui/commit/83d9721))

# [41.1.0](https://github.com/cozy/cozy-ui/compare/v41.0.0...v41.1.0) (2020-11-25)


### Features

* Add ForbiddenSign illustration icon ([b29e1e6](https://github.com/cozy/cozy-ui/commit/b29e1e6))
* Add how to import illustrations directly ([2c186ad](https://github.com/cozy/cozy-ui/commit/2c186ad))

# [41.0.0](https://github.com/cozy/cozy-ui/compare/v40.10.0...v41.0.0) (2020-11-19)


### Features

* Add secondary text color ([69327d5](https://github.com/cozy/cozy-ui/commit/69327d5))
* Better alignment for Radio/Checkbox ([f93db43](https://github.com/cozy/cozy-ui/commit/f93db43))


### BREAKING CHANGES

* A margin-bottom has been removed from checkbox/radio,
you must check in your app that it has not broken anything

# [40.10.0](https://github.com/cozy/cozy-ui/compare/v40.9.1...v40.10.0) (2020-11-17)


### Features

* Add mode to screenshots ([a157bbf](https://github.com/cozy/cozy-ui/commit/a157bbf))
* Screenshot KSS styleguide ([3452e8e](https://github.com/cozy/cozy-ui/commit/3452e8e))

## [40.9.1](https://github.com/cozy/cozy-ui/compare/v40.9.0...v40.9.1) (2020-11-17)


### Bug Fixes

* Banner style and elements positions ([1a8c8c4](https://github.com/cozy/cozy-ui/commit/1a8c8c4))
* Icon isProperIcon can be use with svgr ([8593b96](https://github.com/cozy/cozy-ui/commit/8593b96))

# [40.9.0](https://github.com/cozy/cozy-ui/compare/v40.8.0...v40.9.0) (2020-11-17)


### Features

* Add cloud-sync icon ([2965a1f](https://github.com/cozy/cozy-ui/commit/2965a1f))
* Add MUI Progress ([88bf000](https://github.com/cozy/cozy-ui/commit/88bf000))
* Add ProgressionBanner ([7696267](https://github.com/cozy/cozy-ui/commit/7696267))
* Add useProgression to simulate progression ([287e5c7](https://github.com/cozy/cozy-ui/commit/287e5c7))
* Remove unstable Mui Box from Banner ([c36cd00](https://github.com/cozy/cozy-ui/commit/c36cd00))

# [40.8.0](https://github.com/cozy/cozy-ui/compare/v40.7.2...v40.8.0) (2020-11-17)


### Features

* Use CozyDialog in QuotaAlert ([#1662](https://github.com/cozy/cozy-ui/issues/1662)) ([0c94a8a](https://github.com/cozy/cozy-ui/commit/0c94a8a))

## [40.7.2](https://github.com/cozy/cozy-ui/compare/v40.7.1...v40.7.2) (2020-11-16)


### Bug Fixes

* Add changelog step ([1cfcf65](https://github.com/cozy/cozy-ui/commit/1cfcf65))
* Add npm publication with semantic-release ([0e12489](https://github.com/cozy/cozy-ui/commit/0e12489))

# [40.1.0](https://github.com/cozy/cozy-ui/compare/v40.0.0...v40.1.0) (2020-11-02)


### Features

* Ability to cache the component list, for faster debug ([5fa634e](https://github.com/cozy/cozy-ui/commit/5fa634e))
* Ability to control content via radio ([eb2f32c](https://github.com/cozy/cozy-ui/commit/eb2f32c))
* Add aria-labelledby attributes ([dde97b9](https://github.com/cozy/cozy-ui/commit/dde97b9))
* Add CozyDialogs ([c1e1081](https://github.com/cozy/cozy-ui/commit/c1e1081))
* Add Dialog back and close button, and Transition ([d3f3215](https://github.com/cozy/cozy-ui/commit/d3f3215))
* Buttons grow to take all the space on mobile ([7102e97](https://github.com/cozy/cozy-ui/commit/7102e97))
* DialogTransition is based on fullScreen ([c376d59](https://github.com/cozy/cozy-ui/commit/c376d59))
* Inverse button order when in column layout ([e8385fc](https://github.com/cozy/cozy-ui/commit/e8385fc))
* Move files to have a clearer API ([ac2c5db](https://github.com/cozy/cozy-ui/commit/ac2c5db))
* Screenshot CozyDialogs ([d6101c6](https://github.com/cozy/cozy-ui/commit/d6101c6))
* Use small / medium / large for Dialog::size ([3651ff9](https://github.com/cozy/cozy-ui/commit/3651ff9))
* Use small/medium/large for dialog size property ([433c488](https://github.com/cozy/cozy-ui/commit/433c488))

# [35.23.0](https://github.com/cozy/cozy-ui/compare/v35.22.0...v35.23.0) (2020-07-02)


### Bug Fixes

* Use toSource() on codemod ([88a8c32](https://github.com/cozy/cozy-ui/commit/88a8c32))


### Features

* Status colors go through semantic indirection ([12a69ff](https://github.com/cozy/cozy-ui/commit/12a69ff))
* Use custom css prop for active color ([d76f0e7](https://github.com/cozy/cozy-ui/commit/d76f0e7))
* Use primaryColor for nav ([950ac12](https://github.com/cozy/cozy-ui/commit/950ac12))
* Use primaryTextColor for text classes ([86cb7fa](https://github.com/cozy/cozy-ui/commit/86cb7fa))

# [35.22.0](https://github.com/cozy/cozy-ui/compare/v35.21.0...v35.22.0) (2020-05-19)


### Features

* Add cozy text icon ([dee0f62](https://github.com/cozy/cozy-ui/commit/dee0f62))
* Add sad cozy icon ([ab41bbe](https://github.com/cozy/cozy-ui/commit/ab41bbe))
* Move cozy-text and sad-cozy to icons ([aedecde](https://github.com/cozy/cozy-ui/commit/aedecde))

# [35.21.0](https://github.com/cozy/cozy-ui/compare/v35.20.0...v35.21.0) (2020-05-15)


### Bug Fixes

* Incoherence between bottom drawer display and rounder radius ([f2ddfbd](https://github.com/cozy/cozy-ui/commit/f2ddfbd))


### Features

* Download logo (can cause problems on CI to have it remote) ([286f2d1](https://github.com/cozy/cozy-ui/commit/286f2d1))
* Manage action menu icon color through CSS variables ([32ba963](https://github.com/cozy/cozy-ui/commit/32ba963))
* Rounder style for action menu ([5c80fdc](https://github.com/cozy/cozy-ui/commit/5c80fdc))
* Spacing for ActionMenuItems ([c8a094c](https://github.com/cozy/cozy-ui/commit/c8a094c))
* Tab button mobile layout ([e96ae5b](https://github.com/cozy/cozy-ui/commit/e96ae5b))
* Tabs grow to fill the space ([2af071e](https://github.com/cozy/cozy-ui/commit/2af071e))

<a name="9.13.0"></a>
# [9.13.0](https://github.com/cozy/cozy-ui/compare/v9.12.1...v9.13.0) (2018-06-18)


### Features

* **selectbox:** adds overlay for outside clicks not to trigger anything ([9c9dc0b](https://github.com/cozy/cozy-ui/commit/9c9dc0b))

<a name="9.12.1"></a>
## [9.12.1](https://github.com/cozy/cozy-ui/compare/v9.12.0...v9.12.1) (2018-06-15)


### Bug Fixes

* IntentModal Cross position ([a2763a3](https://github.com/cozy/cozy-ui/commit/a2763a3)), closes [#545](https://github.com/cozy/cozy-ui/issues/545)

<a name="9.12.0"></a>
# [9.12.0](https://github.com/cozy/cozy-ui/compare/v9.11.0...v9.12.0) (2018-06-15)


### Features

* add popup opener :sparkles: ([0a359f3](https://github.com/cozy/cozy-ui/commit/0a359f3))

<a name="9.11.0"></a>
# [9.11.0](https://github.com/cozy/cozy-ui/compare/v9.10.1...v9.11.0) (2018-06-14)


### Features

* **IntentModal:** set height to 90vh ([7de2492](https://github.com/cozy/cozy-ui/commit/7de2492))

<a name="9.10.1"></a>
## [9.10.1](https://github.com/cozy/cozy-ui/compare/v9.10.0...v9.10.1) (2018-06-14)


### Bug Fixes

* cannot have stylus expression in css calc ([60dc2f1](https://github.com/cozy/cozy-ui/commit/60dc2f1))

<a name="9.10.0"></a>
# [9.10.0](https://github.com/cozy/cozy-ui/compare/v9.9.1...v9.10.0) (2018-06-13)


### Features

* Exposed initTranslation() and allowed polyglot prop for I18n ([45f4824](https://github.com/cozy/cozy-ui/commit/45f4824))

<a name="9.9.1"></a>
## [9.9.1](https://github.com/cozy/cozy-ui/compare/v9.9.0...v9.9.1) (2018-06-13)


### Bug Fixes

* border on table divider ([d5840e2](https://github.com/cozy/cozy-ui/commit/d5840e2))

<a name="9.9.0"></a>
# [9.9.0](https://github.com/cozy/cozy-ui/compare/v9.8.1...v9.9.0) (2018-06-13)


### Bug Fixes

* modal width which can exceed the window 🌽 ([5511af1](https://github.com/cozy/cozy-ui/commit/5511af1))


### Features

* add rem() mixin ([ca262a3](https://github.com/cozy/cozy-ui/commit/ca262a3))

<a name="9.8.1"></a>
## [9.8.1](https://github.com/cozy/cozy-ui/compare/v9.8.0...v9.8.1) (2018-06-13)


### Bug Fixes

* select box bottom border on fixed element 🐛 ([5c44e29](https://github.com/cozy/cozy-ui/commit/5c44e29))

<a name="9.8.0"></a>
# [9.8.0](https://github.com/cozy/cozy-ui/compare/v9.7.0...v9.8.0) (2018-06-12)


### Features

* add title classes ([8808a72](https://github.com/cozy/cozy-ui/commit/8808a72))

<a name="9.7.0"></a>
# [9.7.0](https://github.com/cozy/cozy-ui/compare/v9.6.0...v9.7.0) (2018-06-12)


### Features

* bad icon does not throw an error ([9df4f3b](https://github.com/cozy/cozy-ui/commit/9df4f3b))

<a name="9.6.0"></a>
# [9.6.0](https://github.com/cozy/cozy-ui/compare/v9.5.0...v9.6.0) (2018-06-12)


### Features

* add disabled option style ([739087b](https://github.com/cozy/cozy-ui/commit/739087b))

<a name="9.5.0"></a>
# [9.5.0](https://github.com/cozy/cozy-ui/compare/v9.4.0...v9.5.0) (2018-06-08)


### Features

* **SelectBox:** bump react-select version ([539ca4d](https://github.com/cozy/cozy-ui/commit/539ca4d))
* **SelectBox:** export react-select components ([0f4fda7](https://github.com/cozy/cozy-ui/commit/0f4fda7))

<a name="9.4.0"></a>
# [9.4.0](https://github.com/cozy/cozy-ui/compare/v9.3.2...v9.4.0) (2018-06-08)


### Features

* add cursor utility classes ([36caee2](https://github.com/cozy/cozy-ui/commit/36caee2)), closes [#478](https://github.com/cozy/cozy-ui/issues/478)

<a name="9.3.2"></a>
## [9.3.2](https://github.com/cozy/cozy-ui/compare/v9.3.1...v9.3.2) (2018-06-08)


### Bug Fixes

* global styles are compiled only when used with CSS-modules ([71c5c81](https://github.com/cozy/cozy-ui/commit/71c5c81))

<a name="9.3.1"></a>
## [9.3.1](https://github.com/cozy/cozy-ui/compare/v9.3.0...v9.3.1) (2018-06-07)


### Bug Fixes

* **action button:** fix hover/focus colors ([e71115d](https://github.com/cozy/cozy-ui/commit/e71115d))
* **action button:** remove outline ([83eade9](https://github.com/cozy/cozy-ui/commit/83eade9))

<a name="9.3.0"></a>
# [9.3.0](https://github.com/cozy/cozy-ui/compare/v9.2.0...v9.3.0) (2018-06-06)


### Features

* added download icon ([1ef0ade](https://github.com/cozy/cozy-ui/commit/1ef0ade))

<a name="9.2.0"></a>
# [9.2.0](https://github.com/cozy/cozy-ui/compare/v9.1.2...v9.2.0) (2018-06-06)


### Features

* add global utility classes ([47fad03](https://github.com/cozy/cozy-ui/commit/47fad03))

<a name="9.1.2"></a>
## [9.1.2](https://github.com/cozy/cozy-ui/compare/v9.1.1...v9.1.2) (2018-06-06)


### Bug Fixes

* **action button:** fix focus styles ([1b01831](https://github.com/cozy/cozy-ui/commit/1b01831))

<a name="9.1.2"></a>
## [9.1.2](https://github.com/cozy/cozy-ui/compare/v9.1.1...v9.1.2) (2018-06-06)


### Bug Fixes

* **action button:** fix focus styles ([1b01831](https://github.com/cozy/cozy-ui/commit/1b01831))

<a name="9.1.1"></a>
## [9.1.1](https://github.com/cozy/cozy-ui/compare/v9.1.0...v9.1.1) (2018-06-05)


### Bug Fixes

* enables only overflow-y on small screen ([370bb69](https://github.com/cozy/cozy-ui/commit/370bb69))

# Change Log
All notable changes to this project will be documented in this file.
We use lerna-changelog to generate the changelog based on the PRs.
This project adheres to [Semantic Versioning](http://semver.org/).

## v[9.1.0] (2018-05-30)
#### :bug: Bug Fix
* [#516](https://github.com/cozy/cozy-ui/pull/516) Remove default `htmlFor` for `<Label/>`. ([@CPatchane](https://github.com/CPatchane))

#### :rocket: Enhancement
* [#509](https://github.com/cozy/cozy-ui/pull/509) Show deprecation warnings in the styleguide in production. ([@ptbrowne](https://github.com/ptbrowne))
* [#511](https://github.com/cozy/cozy-ui/pull/511) Expose all palette colors as css variables. ([@CPatchane](https://github.com/CPatchane))
* [#512](https://github.com/cozy/cozy-ui/pull/512) Configure modal through IntentOpener. ([@y-lohse](https://github.com/y-lohse))
* [#517](https://github.com/cozy/cozy-ui/pull/517) Add overlayClassName and wrapperClassName props. ([@drazik](https://github.com/drazik))

## v[9.0.1] (2018-05-22)

#### :bug: Bug Fix
* [#506](https://github.com/cozy/cozy-ui/pull/506) Fixes link styles inside forms
* [#507](https://github.com/cozy/cozy-ui/pull/507) Fixes select box indicator in firefox
* [#508](https://github.com/cozy/cozy-ui/pull/508) Hides selection bar labels on mobile

## v[9.0.0] (2018-05-16)

#### :rocket: Enhancement
* [#498](https://github.com/cozy/cozy-ui/pull/498) Set intent modal overflow to 'hidden' to preserve border radius. ([@gregorylegarec](https://github.com/gregorylegarec))
* [#413](https://github.com/cozy/cozy-ui/pull/413) feat: add Empty component. **BREAKING** ([@GoOz](https://github.com/GoOz))

#### :bug: Bug Fix
* [#505](https://github.com/cozy/cozy-ui/pull/505) fix: renamed SelectBoxWithFixedOptions file from js to jsx. ([@GoOz](https://github.com/GoOz))
* [#504](https://github.com/cozy/cozy-ui/pull/504) fix: Mono-Column layout have a padding at the end of page on mobile. ([@GoOz](https://github.com/GoOz))


## v[8.0.0] (2018-05-15)

#### :rocket: Enhancement
* [#501](https://github.com/cozy/cozy-ui/pull/501) feat: add SelectBoxWithFixedOptions. ([@ptbrowne](https://github.com/ptbrowne))
* [#488](https://github.com/cozy/cozy-ui/pull/488) feat: Button can render with a different Tag [breaking]. ([@ptbrowne](https://github.com/ptbrowne))

#### :bug: Bug Fix
* [#499](https://github.com/cozy/cozy-ui/pull/499) Remove IntentModal width CSS property. ([@gregorylegarec](https://github.com/gregorylegarec))
* [#502](https://github.com/cozy/cozy-ui/pull/502) 🐝 fix: use oneOfType. ([@ptbrowne](https://github.com/ptbrowne))
* [#497](https://github.com/cozy/cozy-ui/pull/497) fix: close button in selection bar. ([@y-lohse](https://github.com/y-lohse))

## v7.22.0 (2018-05-09)

#### :rocket: Enhancement
* [#484](https://github.com/cozy/cozy-ui/pull/484) Add <AsButton /> wrapper. ([@gregorylegarec](https://github.com/gregorylegarec))
* [#479](https://github.com/cozy/cozy-ui/pull/479) <IntentHeader /> little improvements. ([@gregorylegarec](https://github.com/gregorylegarec))

#### :bug: Bug Fix
* [#485](https://github.com/cozy/cozy-ui/pull/485) Fix examples jest and snapshots. ([@gregorylegarec](https://github.com/gregorylegarec))

## v7.21.0 (2018-05-09)

#### :rocket: Enhancement
* [#487](https://github.com/cozy/cozy-ui/pull/487) add className prop on Chip.Separator. ([@drazik](https://github.com/drazik))
* [#483](https://github.com/cozy/cozy-ui/pull/483) Pass all <Modal /> props from <IntentModal />. ([@gregorylegarec](https://github.com/gregorylegarec))
* [#477](https://github.com/cozy/cozy-ui/pull/477) ✨ feat: add chip button. ([@ptbrowne](https://github.com/ptbrowne))
* [#476](https://github.com/cozy/cozy-ui/pull/476) feat: add calendar icon. ([@drazik](https://github.com/drazik))

#### :bug: Bug Fix
* [#486](https://github.com/cozy/cozy-ui/pull/486) Fix <ButtonLink /> className prop format. ([@gregorylegarec](https://github.com/gregorylegarec))

## [7.20.0] (2018-05-02)

#### :rocket: Enhancement
* [#470](https://github.com/cozy/cozy-ui/pull/470) Adds `size` prop for <Icon /> component. ([@gregorylegarec](https://github.com/gregorylegarec))
* [#466](https://github.com/cozy/cozy-ui/pull/466) Expose I18n extend() method. ([@gregorylegarec](https://github.com/gregorylegarec))

#### :bug: Bug Fix
* [#467](https://github.com/cozy/cozy-ui/pull/467) Fix visited button overwritting styles. ([@CPatchane](https://github.com/CPatchane))

## [7.19.0] (2018-05-02)

#### :rocket: Enhancement
* [#461](https://github.com/cozy/cozy-ui/pull/461) Add mobileFullscreen on IntentModal. ([@CPatchane](https://github.com/CPatchane))
* [#459](https://github.com/cozy/cozy-ui/pull/459) ✨ feat: pass props down in MenuItem. ([@ptbrowne](https://github.com/ptbrowne))
* [#460](https://github.com/cozy/cozy-ui/pull/460) feat: spin/rotate for icons. ([@ptbrowne](https://github.com/ptbrowne))
* [#455](https://github.com/cozy/cozy-ui/pull/455) Add chip. ([@ptbrowne](https://github.com/ptbrowne))
* [#443](https://github.com/cozy/cozy-ui/pull/443) enhancement: Adds "subtle" <Button /> variant. ([@gregorylegarec](https://github.com/gregorylegarec))
* [#454](https://github.com/cozy/cozy-ui/pull/454) ✨ feat: add small-arrow icon. ([@ptbrowne](https://github.com/ptbrowne))
* [#414](https://github.com/cozy/cozy-ui/pull/414) feat: Elastic alerts + use of Button component. ([@GoOz](https://github.com/GoOz))

#### :bug: Bug Fix
* [#456](https://github.com/cozy/cozy-ui/pull/456) Fix toggle state return from onToggle + add tests. ([@CPatchane](https://github.com/CPatchane))
* [#449](https://github.com/cozy/cozy-ui/pull/449) Fix/minorfixes. ([@GoOz](https://github.com/GoOz))
* [#448](https://github.com/cozy/cozy-ui/pull/448) fix: buttonAction line height. ([@GoOz](https://github.com/GoOz))

## [7.18.0] (2018-04-23)

#### :rocket: Enhancement
* [#446](https://github.com/cozy/cozy-ui/pull/446) feat: add width and height to compact ButtonAction. ([@drazik](https://github.com/drazik))
* [#445](https://github.com/cozy/cozy-ui/pull/445) feat: add 3px margin on caption inside ListItemText. ([@drazik](https://github.com/drazik))

## [7.17.0] (2018-04-19)

#### :rocket: Enhancement
* [#442](https://github.com/cozy/cozy-ui/pull/442) feat: ListItemText forward its props. ([@ptbrowne](https://github.com/ptbrowne))
* [#441](https://github.com/cozy/cozy-ui/pull/441) feat: add ...rest prop to Bd. ([@drazik](https://github.com/drazik))

## [7.16.0] (2018-04-19)

#### :rocket: Enhancement
* [#437](https://github.com/cozy/cozy-ui/pull/437) feat: add Badge component. ([@drazik](https://github.com/drazik))

## [7.15.0] (2018-04-18)

#### :rocket: Enhancement
* [#435](https://github.com/cozy/cozy-ui/pull/435) feat: add top/bottom icon. ([@ptbrowne](https://github.com/ptbrowne))
* [#434](https://github.com/cozy/cozy-ui/pull/434) feat: remove dimensions and border on compact version of ButtonAction. ([@drazik](https://github.com/drazik))
* [#431](https://github.com/cozy/cozy-ui/pull/431) feat: add 'into' prop on IntentOpener and IntentModal. ([@drazik](https://github.com/drazik))

## [7.14.0] (2018-04-18)

### :rocket: Enhancement
* [#429](https://github.com/cozy/cozy-ui/pull/429) enhancement: Better spinner centering during intent loading. ([@gregorylegarec](https://github.com/gregorylegarec))
* [#427](https://github.com/cozy/cozy-ui/pull/427) enhancement: Add `fullwidth` props on `Input` & `Textarea` ([@GoOz](https://github.com/GoOz))
* [#427](https://github.com/cozy/cozy-ui/pull/427) enhancement: Add `fullwidth` styles for select element ([@GoOz](https://github.com/GoOz))

### :bug: Bug Fix
* [#428](https://github.com/cozy/cozy-ui/pull/428) 🚑  fix: avoid IntentModal dismissAction to be called twice. ([@gregorylegarec](https://github.com/gregorylegarec))
* [#427](https://github.com/cozy/cozy-ui/pull/427) fix: Ensure font-family on form elements is respected ([@GoOz](https://github.com/GoOz))
* [#427](https://github.com/cozy/cozy-ui/pull/427) fix: Increase modal fullscreen's selector specificity ([@GoOz](https://github.com/GoOz))

## [7.13.0] (2018-04-17)

### :rocket: Enhancement
* [#426](https://github.com/cozy/cozy-ui/pull/426) Added support for className prop to ActionMenu. ([@goldoraf](https://github.com/goldoraf))

### :bug: Bug Fix
* [#425](https://github.com/cozy/cozy-ui/pull/425) fix: fix IntentModal API and add Jest tests ✨. ([@gregorylegarec](https://github.com/gregorylegarec))

## [7.12.0] - 2018-04-13

### Changed
- `<IntentIframe />` has been extracted from `<IntentModal />` and it is now a standalone component.
- `<Bd />` now hides its overflowing content

### Added
- `disabled` attribute for `<ButtonLink />` component


## [7.11.0] - 2018-04-11
### Fixed
- `:hover` on Buttons are now easily overwritable

### Added
- Input `<Checkbox />` component
- Input `<Radio />` component
- `<ButtonLink />` can be disabled
- `<listItemText />` component
- `<Text />` component
- `<Caption />` component
- `<MidEllipsis />` component

### Changed
- Modal's ModalFooter can have any children now
- `<Alerter />` reworked with a customizable duration


## [7.10.0] - 2018-03-27
### Added
- Added an Alerter component
- Added a Checkbox component


## [7.9.2] - 2018-03-26
### Added
- Utility classes to cancel margin/padding `.u-m-0`, `.u-p-0`, etc

### Fixed
- Scrolling modal on Safari


## [7.9.1] - 2018-03-21
### Added
- focus style on SelectBox's options
- Cozy style for SelectBox


## [7.9.0] - 2018-03-21
### Added
- Different sizes for inputs and textareas

### Fixed
`IntentHeader` styles are not imported with the file extension
- ModalHeaders that are not simple text won't be wrapped in a `<h2>` element and won't inherit styles from it


## [7.8.0] - 2018-03-20
### Added
- Styles for `select` elements
- The `SelectBox` component, based on `react-select`


## [7.7.3] - 2018-03-15
### Added
- New `<IntentModal />` component

### Changed
- `<IntentOpener />` internally uses now the new `<IntentModal />` component

## [7.7.2] - 2018-03-13
### Fixed
- `<Button />` without icons don't break anymore


## [7.7.1] - 2018-03-13
### Changed
- `<Button />`'s `Icon` props can get a string or `<Icon />

### Added
- Added Panel layout for Modals
- Added `style` props to `ModalBrandedHeader` to pass some style
- Added `type` props to `<Button />`

### Fixed
- Support deprecated `ModalTitle` & `ModalButtons`
- Use of children in `<Button />`


## [7.7.0] - 2018-03-02
### Changed
- Refactoring `Modal` component using Elastic layout

### Fixed
- `Button` now use flexbox to deal with vertical centering of its content

### Added
- Elastic layout with fixed header and/or footer and scrollable content
- Modal has now a compressed and a wide rendering with `spacing` props with two available values : `small` & `large`
- Modal has a new Branded header component `ModalBrandedHeader` which allows a background and a logo with `bg` & `logo` props

### Deprecated
- `ModalTitle` is replaced by `ModalHeader`
- `ModalButtons` is replaced by `ModalFooter`


## [7.6.0] - 2018-02-27
### Changed
- Renamed breakpoints sizes variable with prefix to avoid potential conflicts

### Added
- Added disabled prop to Toggle
- Added utility classes for colors
- `<Button />` & `<ButtonLink />` take `label` and/or `icon` instead of `basic children` but `children` is still available to build complex buttons A [codeshift](http://astexplorer.net/#/gist/cc94c9c4cc446d1958729300581bb250/6bf37610671a21717f53623367e0f755f506301b) is available for easier transition.


## [7.5.0] - 2018-02-23
### Changed
- Nav in Sidebar layout changes, <Icon /> are now mandatory in Nav's items
- `<Avatar />` waits for any string now and doesn't process initials anymore

### Fixed
- Modals keep their set size unless there's no room for it anymore
- `<ButtonLink />` on normal size is now vertically centered
- Added `.styl` extensions to import to avoid resolving issues
- `<Icon />`'s SVGs where sometimes blurry on Firefox

### Added
- Forwarding props to `<Icon />`, `<Input />` & `<Textarea />`
- `<Hero />` component


## [7.4.2] - 2018-02-13
### Fixed
- Enforce Button's modifier classes specificity to avoid conflicts when classes are not in order


## [7.4.1] - 2018-02-12
### Fixed
- Cross button in Intent Modal was misplaced
- Empty View on tablet don't block click events anymore


## [7.4.0] - 2018-02-8
### Changed
- ButtonLink's target attribute becomes a string instead of a boolean
- Increase alert size

### Fixed
- Better behaviour for hover effects on some element on mobile
- Made selection bar's close button narrow
- Modal cross button's size
- Vertical alignment of initials

### Added
- Add Modal size option
- Empty avatar view


## [7.3.0] - 2018-02-5
### Added
- Divider style for table
- Sizes for buttons (tiny, small, large)
- Extensions for buttons (full width or narrow)
- `<Avatar />` component
- `<IntentHeader />` component for intent modal

### Changed
- Button now should have their content wrapped inside a span

### Fixed
- Really fixed buttons on Safari 10


## [7.2.1] - 2018-01-30
### Fixed
- Wide buttons on Safari 10 have now their content centered


## [7.2.0] - 2018-01-29
### Fixed
- Nav icon on mobile

### Added
- Add new breakpoint for tablet
- Add Portal for Modal so you can decide where in the DOM it pops

### Deprecated
- Breakpoint functions `no-mobile()` & `no-desktop()` renamed respectively `gt-mobile()` & `lt-desktop()` for more clarity


## [7.1.0] - 2018-01-17
### Changed
- Nav now requires SVG icons, not in CSS background anymore, using `<Icon />` for instance
- `<Nav />` component generate NavLink with a function in order to works better with react-Router's `Link`
- Table styles are not global anmore, you must specifically `@extend` every bit you need, like `$table-head`, `$table-cell`, `$table-row`, etc
- Removed all `em()`

### Added
- One column layout


## [7.0.3] - 2018-01-10
### Changed
- removed duplication of code for `$visuallyhidden` by using a mixin instead

### Added
- `<Textarea />` React component [see](https://cozy.github.io/cozy-ui/react/#textarea)
- `<Field />` React component [see](https://cozy.github.io/cozy-ui/react/#field)

### Fixed
- Alerts rendering on desktop
- React Styleguide was broken


## [7.0.2] - 2018-01-09
### Fixed
- wrong colors by default for modal's buttons
- Fix selectionbar's buttons label on desktop

### Added
- `<Label />` React component [see](https://cozy.github.io/cozy-ui/react/#label)
- `<Input />` React component [see](https://cozy.github.io/cozy-ui/react/#input)


## [7.0.1] - 2018-01-08
### Fixed
- Modal and its buttons were broken
- Selection bar's icons on mobile were hidden


## [7.0.0] - 2018-01-04
### Changed
- Default theme for `<Button />` is now `regular`
- Made default size of <Icon /> 16px instead of 1em to avoid font-size inheritance

### Added
- Added `<ButtonLink />` component, same as `<Button />` but with a `<a>` tag
- Added `disabled` parameter for  `<Button />`
- Icon's color is by default the currentColor of its button parent.

### Removed
- Some icons `fill` attribute
- Removed classes for button w/ icons, to be replaced by the use of SVG instead


## [6.0.3] - 2017-12-15
### Fixed
- Sidebar doesn't scroll with content anymore on desktop


## [6.0.2] - 2017-12-14
### Fixed
- Removed old layout styles that broke Mobile app
- Tablet view (768px to 1024px)


## [6.0.1] - 2017-12-14
### Fixed
- Fixed new layout mobile on Safari iOS 9-10

### Added
- Ability to pass a class to ModalCross


## [6.0.0] - 2017-12-13
### Changed
- Change global layout on mobile to enable browsers' minimal UI

### Fixed
- Nav classes were broken in dist version

### Added
- `<Nav />` component
- `<Sidebar />` component
- `<Menu />` component
- `<IntentOpener />` component
- `<Media />`object


## [5.0.2] - 2017-12-07
### Added
- Add a minified version of cozy-ui styles in `dist/cozy-ui.min.css` (built before publishing on npm)

### Changed
- Modal : `withCross` is now `closable`. Deprecation warning. [#237](https://github.com/cozy/cozy-ui/pull/237)
- Modal : `dismissAction` property has been added and will be called when clicking outside or on the cross. For now, secondaryAction will be copied into it if it is undefined. Deprecation warning. [#237](https://github.com/cozy/cozy-ui/pull/237)
- Colors variable:
    ```
    pale-grey -> paleGrey
    cool-grey -> coolGrey
    slate-grey -> slateGrey
    charcoal-grey -> charcoalGrey
    dodger-blue -> dodgerBlue
    science-blue -> scienceBlue
    puerto-rico -> puertoRico
    texas-rose -> texasRose
    your-pink -> yourPink
    ```


## [5.0.1] - 2017-12-06
## Fixed
- Fix normalize node_modules path


## [5.0.0] - 2017-12-06
## Added
- Standalone compiled CSS
  If you do not want to use the library as Stylus placeholders and prefer using one compiled CSS with every available classes, yoou can do so.
  In your terminal, type the following command (with `yarn` or `npm`):
  ```
  $ yarn build:css:app
  ```
  It will compile the CSS file `app.css` into `build/styleguide/` folder.

## Removed
- Removed deprecated classes `.coz-sidebar`, `coz-error`, `coz-error--warning`, `coz-hidden`, `coz-desktop`, `coz-mobile`
- Removed exported classes like `.o-sidebar` & `.c-nav`
  You can't `@extend` classes as it doesn't exist anymore but you can `@extend` the equivalent placeholder. Just replace by the occurence you need and you're done! :)
  `.o-sidebar` => `$sidebar`
  `.c-nav` => `$nav`
  `.c-nav-item` => `$nav-item`
  `.c-nav-link` => `$nav-link`
- Removed global classes like buttons & utilities
  You have to declare explicitly button & utility classes.
  If you use React, the best way is to use the `<Button />` [component](https://github.com/cozy/cozy-ui/tree/master/react/Button).
  If not, you should manually `@extend` those components like any other CSS components with their `$placeholder`.
  ```
  .c-btn {
    @extend $button
  }
  .u-visuallyhidden {
    @extend $visuallyhidden
  }
  ```


## [4.1.1] - 2017-12-05
## Changed
- Color palette is now a json to ease JS use.
- Lower margins for modals header & footer

## Added
- Default theme for the `<button />` component


## [4.1.0] - 2017-11-28
### Changed
- Use babel-preset-cozy-app in .babelrc
- Modal improvements:
  - Cannot scroll while Modal is opened
  - Modal content is scrollable
  - Buttons are correctly displayed on mobile
  - Exports <ModalDescription/> and <ModalTitle /> for complex usages
  - Modal title can be a node

### Fixed
- Default Spinner color prevented other colors to be used
- Visited links color

### Added
- Add direction parameter to breakpoints
- Add shortcut to access breakpoints helper
- Add back & forward icons
- Add `<ActionMenu />` component: see on [style guide](https://cozy.github.io/cozy-ui/react/#actionmenu)
- Add `<Overlay />` component: see on [style guide](https://cozy.github.io/cozy-ui/react/#overlay)

### Removed
- Remove i18n duplicate file


## [4.0.5] - 2017-11-16
### Fixed
- 🎨 Fixing default html element's background color

### Added
- ✨ Add input[type=url] as default themed input


## [4.0.4] - 2017-11-2
### Fixed
-  🚑 Breakpoint helper should works now 😅


## [4.0.3] - 2017-10-25
### Fixed
-  🚑 Alert's padding are now back in the game, sorry, some commas were well hidden.


## [4.0.2] - 2017-10-19
### Fixed
-  🚒 Reinstated .c-link--upload & .c-link--delete that were actually needed, sorry 😅

### Added
-  🚑 Explicitely import palette.styl & mixins.styl in button.styl so you can use button on its own


## [4.0.1] - 2017-10-17
### Changed
- 📝 Changed some `em` to `rem`
- 🐎 Use `@require` instead of `@import`
- 🔥 React components don't use global classes anymore
- 📝 Renamed `.u-hidden`class to `.u-visuallyhidden`

### Fixed
- 🚑 Fixed active links in main nav
- 🚑 Items on mobile nav weren't using the available space smartly
- 🚑 Fixed some buttons to make sure it goes well in any situation
- 🍎 Fixed the annoying double tap on nav links on iPad

### Added
- 📚 Added Icon, Button & Spinner react component to the React Styleguide


## [4.0.0] - 2017-09-26
### Changed
- Clean up comments & typos ✨

### Fixed
- Fix modal position on desktop 🔧
- Fixed Nav items position on mobile 👷

### Added
- Added buttons global classes (without CSS Modules) 🎉
- Ensure retro-compatibility for previous global classes with CSS Modules ⚙
- Added Nav component 🗞

### Removed
- Removed mixins `padded` and `spaced` ♻
- Removed Lato font from UI & moved to the stack (you'll need to add a `<link>` tag to your app `<link rel="stylesheet" type="text/css" href="//{{.Domain}}/assets/fonts/fonts.css">` 🔀


## [4.0.0-beta] - 2017-09-20
### Fixed
- Toggle component has cursor pointer now 👆
- Font Lota for IE11 by adding woff format 🐒
- btn--extra buttons' hover state 🐦

### Changed
- 🔥 Files architecture completely changed to [ITCSS](https://www.xfive.co/blog/itcss-scalable-maintainable-css-architecture/) methodology

### Added
- CSS Styleguide with KSS 🎉
- Breakpoints mixins + HOC 👪
- Added preserveColor property to Icon component ✨
- Spacers utility classes for quick & easy padding/margin 😍

### Removed
- Deprecated greys ☠


## [3.0.0-beta46] - 2017-09-15
### Changed
- Mobile nav has bigger icons
- Modal on Mobile are now vertically centered

### Added
- Woff font for IE11 support
- `.coz-btn--download` class
- use styleguidist to generate react styleguide

### Fixed
- handle new svg-sprite-loader format
- Spinner in buttons was broken


## [3.0.0-beta45] - 2017-09-08
### Changed
- Default button `.coz-btn` now has white text color and blue background on `:hover`


## [3.0.0-beta44] - 2017-09-01
### Added
- Ability to import components directly from `cozy-ui/react`


## [3.0.0-beta43] - 2017-08-30
### Fixed
- layout broken on scroll (iOS)


## [3.0.0-beta42] - 2017-08-24
### Removed
- Modal doesn't have `overflow: hidden` property by default anymore

### Added
- Modal component's new boolean option `overflowHidden`


## [3.0.0-beta41] - 2017-08-21
### Fixed
- Made normalize.css import absolute


## [3.0.0-beta40] - 2017-08-07
### Added
- Styles for textarea element (same styles than other inputs)
- `$button--send` class for button with paperplan icon


## [3.0.0-beta39] - 2017-06-27
### Changed
- Tabs units from `px` to `rem`

### Fixed
- Alert position on mobile
- Modal responsiveness

### Removed
- Content component in Modal Component


## [3.0.0-beta38] - 2017-06-23
### Fixed
- wrong file name when importing i18n in Spinner component prevented apps from buidling


## [3.0.0-beta37] - 2017-06-22
### Changed
- Position of the modal is now relative to the viewport's height
- Modal has now a min-width so it's not too narrow with tiny content
- Refactored form controls such as submit buttons

### Fixed
- Closing cross size in modals
- Select element has now its arrow when on focus

### Added
- `<Spinner />` component with several options like color, size, Box-model…
- `<Icon />` component to use cozy-ui icons easily à la [FontAwesome](http://fontawesome.io/). `Icon`s can be styled with CSS.

```jsx
import Icon from 'cozy-ui/react/Icon'
<Icon icon='warn' width='2rem' height='2rem' color='red' />
```


## [3.0.0-beta36] - 2017-06-13
### Changed
- Stick the modal on top juuuuust a lil' bit hover the cozy-bar
- Aligned modal title with the closing cross button
- Refactored how the modal handle the flow of its content, for the padding mostly
- Disabled buttons have now a `not-allowed` cursor when hovered
- Disabled buttons in selection bar have now `opacity: .5` even on desktop
- Update cross icon
- Greys vars names are now consistent with the other color vars

### Fixed
- Selection bar classes were not consistent
- Height of items in selection bar on mobile were way bigger than it should

### Removed
- removed inputs' grey `background-color`

### Deprecated
- Formers greys from previous identity are deprecated but with a fallback to the nearest grey of the new identity


## [3.0.0-beta35] - 2017-06-09
### Fixed
- Update album icon to fix selectionbar.styl


## [3.0.0-beta34] - 2017-06-09
### Fixed
- Add .jsx extension on i18n import


## [3.0.0-beta33] - 2017-06-09
### Fixed
- Add .jsx extension on i18n component

### Added
- Add SelectionBar component


## [3.0.0-beta32] - 2017-06-08
### Fixed
- The previously added usage-tracking helper had the wrong file format for usage in our project configurations


## [3.0.0-beta31] - 2017-06-08
### Added
- Added usage tracking helpers


## [3.0.0-beta30] - 2017-06-02
### Added
- Add special button App download for both desktop and mobile


## [3.0.0-beta29] - 2017-05-30
### Changed
- Modal now has no padding by default. Padding are added in children or using `ModalContent` or `ModalSection` components.

### Fixed
- Remove hover style on `[disabled]` and `[aria-disabled=true]` attribute for buttons: `$button--danger`, `$button--danger-outline` and `$button--highlight`

### Added
- Add a new icon variable: `$icon-spinner-red`
- Add white spinner on buttons `$button--danger` and `$button--highlight` with `[aria-busy=true]` attribute
- Add red spinner on `$button--danger-outline` with `[aria-busy=true]` attribute

### Deprecated
- The use of `Content` component in modals is deprecated and replaced by `ModalContent`.


## [3.0.0-beta28] - 2017-05-29
### Fixed
- Remove deprecated message when we used Toggle
- Modal sticks to viewport and does not overflow anymore


## [3.0.0-beta27] - 2017-05-23
### Added
- Special button for client downloading

### Removed
- Modal title is no more required

## [3.0.0-beta26] - 2017-05-19
### Changed
- The Toggle component's `name` prop has been renamed to `id` and the appropriated depreciation warnings have been added.

### Added
- Added spinner on react Button component with parameter `busy`.
- Handle closing modal by outside click and escape key


## [3.0.0-beta25] - 2017-05-16
### Changed
- Modal now adapts from content width

### Added
- Sharing button
- Delete button
- Button component
- ModalContent component


## [3.0.0-beta24] - 2017-05-11
### Changed
- Display rename button on responsive page


## [3.0.0-beta23] - 2017-05-11
### Added
- Better handling of long nav items
- Moved layout code from cozy-bar's (should be transparent)


## [3.0.0-beta22] - 2017-05-03
### Changed
- Change more-button's background-color from white to transparent


## [3.0.0-beta21] - 2017-05-02
### Added
- Added a Tabs component
- Added a Toggle component


## [3.0.0-beta20] - 2017-04-21
### Changed
- Center icons in responsive view
- SelectionBar overhead than above for responsive

### Added
- Add a "openWith" icon
- Add a default value to Modal secondaryType

### Removed
- Remove unnecessary deprecated message on Modal component


## [3.0.0-beta19] - 2017-03-24
### Changed
V3 branch merge into master as it is the codebase we're all working on now.
Nothing else has changed.


## [3.0.0-beta18] - 2017-03-22
### Changed
- form classes changed for BEM consistency:
  - `.coz-desc` becomes `.coz-form-desc`
  - `.coz-label` becomes `.coz-form-label`
  - `.coz-error-label` becomes `.coz-form-label--error`
  - `.coz-errors` becomes `.coz-form-errors`

### Added
- New utility classes `.coz-error` and variant `.coz-error--warning` to display error text, without or with a warning sign
- Added table default style


## [3.0.0-beta17] - 2017-03-17
### Fixed
- Overlay should take all the space in the viewport now
- Put back children nodes removed by spread operator usage on props (modal component)


## [3.0.0-beta16] - 2017-03-17 [YANKED]
### Changed
- Change icons placeholders dimensions with rem instead of em so it doesn't grow with the font-size of an element
- Separate extra and extra--white buttons
- Refactoring modal component

### Fixed
- Nav height on mobile is now 48px which is what it was supposed to be in the first place.
- selectionbar's height wasn't right according to the mockups
- Fix sidebar width on Chrome when resizing
- Nav height on mobile was bigger than it was supposed to

### Added
- Empty component style
- add position relative on contentinfo so we can position absolutely the loading spinner
- Add disabled button style in selection bar

### Removed
- remove agressive `!important` on all `[aria-hidden=true]` elements

### Deprecated
- Modal props `cancelType` & `validateType`. See refactoring


## [3.0.0-beta15] - 2017-03-08
### Changed
- Sticky layout management (flexbox-only)

### Fixed
- Lots of minor UI fixes

### Added
- Fixed table header on scroll


## [3.0.0-beta14] - 2017-03-07
### Fixed
- Avoid hover effect on disabled buttons
- Improve sidebar height on mobile, to be equal to selection bottom offset

### Added
- Class .coz-link--upload to use for an upload button in a menu


## [3.0.0-beta13] - 2017-03-03
### Changed
- Rendering on Checkboxes
- Z-indexes all over
- Updated selectionbar component's style

### Fixed
- Alerter height on mobile
- Modal component's mayhem after refactoring
- Layout's height fixed after adding Cozy-bar
- Various micro rendering fix

### Added
- Utils classes .coz-mobile & .coz-desktop to show/hide elements
on desktop or mobile view


## [3.0.0-beta12] - 2017-02-27
### Changed
- Enhance modal header margins
- Modal : do not display the button panel if there is no button
- Modal horizontal padding is now set on children
- Renamed alert buttons
- Spinners are not centered by default anymore
- Moved forms.styl from ui-app folder to ui-components for more consistency
- depthlimit increase to 4 because Stylint treats its depth oddly

### Fixed
- Fix typo blocking modal cancel action

### Added
- Allow modal with no properies except title + allow children
- New placeholders for buttons : $button--secondary, $button--danger, $button--danger-outline, $button--highlight
- z-index manager in ui-base/z-index.styl

### Removed
- Removed buttons classes .primary, .secondary, .danger, .danger-outline, .hightlight
- Removed placeholders $icon-spinner-small-blue, build your own options instead
- Removed Drawer layout that wasn't functional anyway
- Removed dialog, background, foreground, dropdown files


## [3.0.0-beta11] - 2017-02-21
### Changed
- Extracted the 'more' menu styling

### Added
- Add more button with dots only
- Adds support for formatting i18n function
- Added SelectionBar styling


## [3.0.0-beta10] - 2017-02-14
### Added
- Added mobile styles for alerts

### Changed
- Make the alerter slide under the nav menu on mobile
- Reduced alerter delay
- Refactoring on Modal

### Fixed
- import on react components


## [3.0.0-beta9] - 2017-02-09
### Changed
- Updated Modal JSX component


## [3.0.0-beta8] - 2017-02-09
### Added
- test NPM's autopublishing


## [3.0.0-beta7] - 2017-02-08
### Added
- Added a coz-form-group selector for group of elements constituting a single field
- Made autoclose delay configurable
- Added modal close button cursor
- Added optional alerter close callback

### Changed
- Fixed withState react import
- Bumped default notification delay
- Adjusted modal's width for mobile


## [3.0.0-beta6] - 2017-02-07
### Added
- Added alerter component!
- Added css loaders
- Added embedded cross icon
- Added Modals
- Added Linter
- Added babel config for exported components

### Changed
- Moved alert and modal styles to components
- Moved icons

### Fixed
- Fix checkbox on every browser or so except Firefox that did its…

### Removed
- Removed input css outline on focus


## [3.0.0-beta5] - 2017-02-01
- Everything we did before adopting CHANGELOG…

[9.1.0]: https://github.com/cozy/cozy-ui/compare/v9.0.1...v9.1.0
[9.0.1]: https://github.com/cozy/cozy-ui/compare/v9.0.0...v9.0.1
[9.0.0]: https://github.com/cozy/cozy-ui/compare/v8.0.0...v9.0.0
[8.0.0]: https://github.com/cozy/cozy-ui/compare/v7.22.0...v8.0.0
[7.22.0]: https://github.com/cozy/cozy-ui/compare/v7.21.0...v7.22.0
[7.21.0]: https://github.com/cozy/cozy-ui/compare/v7.20.0...v7.21.0
[7.20.0]: https://github.com/cozy/cozy-ui/compare/v7.19.0...v7.20.0
[7.19.0]: https://github.com/cozy/cozy-ui/compare/v7.18.0...v7.19.0
[7.18.0]: https://github.com/cozy/cozy-ui/compare/v7.17.0...v7.18.0
[7.17.0]: https://github.com/cozy/cozy-ui/compare/v7.16.0...v7.17.0
[7.16.0]: https://github.com/cozy/cozy-ui/compare/v7.15.0...v7.16.0
[7.15.0]: https://github.com/cozy/cozy-ui/compare/v7.14.0...v7.15.0
[7.14.0]: https://github.com/cozy/cozy-ui/compare/v7.13.0...v7.14.0
[7.13.0]: https://github.com/cozy/cozy-ui/compare/v7.12.0...v7.13.0
[7.12.0]: https://github.com/cozy/cozy-ui/compare/v7.11.0...v7.12.0
[7.11.0]: https://github.com/cozy/cozy-ui/compare/v7.10.0...v7.11.0
[7.10.0]: https://github.com/cozy/cozy-ui/compare/v7.9.2...v7.10.0
[7.9.2]: https://github.com/cozy/cozy-ui/compare/v7.9.1...v7.9.2
[7.9.1]: https://github.com/cozy/cozy-ui/compare/v7.9.0...v7.9.1
[7.9.0]: https://github.com/cozy/cozy-ui/compare/v7.8.0...v7.9.0
[7.8.0]: https://github.com/cozy/cozy-ui/compare/v7.7.3...v7.8.0
[7.7.3]: https://github.com/cozy/cozy-ui/compare/v7.7.2...v7.7.3
[7.7.2]: https://github.com/cozy/cozy-ui/compare/v7.7.1...v7.7.2
[7.7.1]: https://github.com/cozy/cozy-ui/compare/v7.7.0...v7.7.1
[7.7.0]: https://github.com/cozy/cozy-ui/compare/v7.6.0...v7.7.0
[7.6.0]: https://github.com/cozy/cozy-ui/compare/v7.5.0...v7.6.0
[7.5.0]: https://github.com/cozy/cozy-ui/compare/v7.4.2...v7.5.0
[7.4.2]: https://github.com/cozy/cozy-ui/compare/v7.4.1...v7.4.2
[7.4.1]: https://github.com/cozy/cozy-ui/compare/v7.4.0...v7.4.1
[7.4.0]: https://github.com/cozy/cozy-ui/compare/v7.3.0...v7.4.0
[7.3.0]: https://github.com/cozy/cozy-ui/compare/v7.2.1...v7.3.0
[7.2.1]: https://github.com/cozy/cozy-ui/compare/v7.2.0...v7.2.1
[7.2.0]: https://github.com/cozy/cozy-ui/compare/v7.1.0...v7.2.0
[7.1.0]: https://github.com/cozy/cozy-ui/compare/v7.0.3...v7.1.0
[7.0.3]: https://github.com/cozy/cozy-ui/compare/v7.0.2...v7.0.3
[7.0.2]: https://github.com/cozy/cozy-ui/compare/v7.0.1...v7.0.2
[7.0.1]: https://github.com/cozy/cozy-ui/compare/v7.0.0...v7.0.1
[7.0.0]: https://github.com/cozy/cozy-ui/compare/v6.0.3...v7.0.0
[6.0.3]: https://github.com/cozy/cozy-ui/compare/v6.0.2...v6.0.3
[6.0.2]: https://github.com/cozy/cozy-ui/compare/v6.0.1...v6.0.2
[6.0.1]: https://github.com/cozy/cozy-ui/compare/v6.0.0...v6.0.1
[6.0.0]: https://github.com/cozy/cozy-ui/compare/v5.0.2...v6.0.0
[5.0.2]: https://github.com/cozy/cozy-ui/compare/v5.0.1...v5.0.2
[5.0.1]: https://github.com/cozy/cozy-ui/compare/v5.0.0...v5.0.1
[5.0.0]: https://github.com/cozy/cozy-ui/compare/v4.1.1...v5.0.0
[4.1.1]: https://github.com/cozy/cozy-ui/compare/v4.1.0...v4.1.1
[4.1.0]: https://github.com/cozy/cozy-ui/compare/v4.0.5...v4.1.0
[4.0.5]: https://github.com/cozy/cozy-ui/compare/v4.0.4...v4.0.5
[4.0.4]: https://github.com/cozy/cozy-ui/compare/v4.0.3...v4.0.4
[4.0.3]: https://github.com/cozy/cozy-ui/compare/v4.0.2...v4.0.3
[4.0.2]: https://github.com/cozy/cozy-ui/compare/v4.0.1...v4.0.2
[4.0.1]: https://github.com/cozy/cozy-ui/compare/v4.0.0...v4.0.1
[4.0.0]: https://github.com/cozy/cozy-ui/compare/v4.0.0-beta...v4.0.0
[4.0.0-beta]: https://github.com/cozy/cozy-ui/compare/v3.0.0-beta46...v4.0.0-beta
[3.0.0-beta46]: https://github.com/cozy/cozy-ui/compare/v3.0.0-beta45...v3.0.0-beta46
[3.0.0-beta45]: https://github.com/cozy/cozy-ui/compare/v3.0.0-beta44...v3.0.0-beta45
[3.0.0-beta44]: https://github.com/cozy/cozy-ui/compare/v3.0.0-beta43...v3.0.0-beta44
[3.0.0-beta43]: https://github.com/cozy/cozy-ui/compare/v3.0.0-beta42...v3.0.0-beta43
[3.0.0-beta42]: https://github.com/cozy/cozy-ui/compare/v3.0.0-beta41...v3.0.0-beta42
[3.0.0-beta41]: https://github.com/cozy/cozy-ui/compare/v3.0.0-beta40...v3.0.0-beta41
[3.0.0-beta40]: https://github.com/cozy/cozy-ui/compare/v3.0.0-beta39...v3.0.0-beta40
[3.0.0-beta39]: https://github.com/cozy/cozy-ui/compare/v3.0.0-beta38...v3.0.0-beta39
[3.0.0-beta38]: https://github.com/cozy/cozy-ui/compare/v3.0.0-beta37...v3.0.0-beta38
[3.0.0-beta37]: https://github.com/cozy/cozy-ui/compare/v3.0.0-beta36...v3.0.0-beta37
[3.0.0-beta36]: https://github.com/cozy/cozy-ui/compare/v3.0.0-beta35...v3.0.0-beta36
[3.0.0-beta35]: https://github.com/cozy/cozy-ui/compare/v3.0.0-beta34...v3.0.0-beta35
[3.0.0-beta34]: https://github.com/cozy/cozy-ui/compare/v3.0.0-beta33...v3.0.0-beta34
[3.0.0-beta33]: https://github.com/cozy/cozy-ui/compare/v3.0.0-beta32...v3.0.0-beta33
[3.0.0-beta32]: https://github.com/cozy/cozy-ui/compare/v3.0.0-beta31...v3.0.0-beta32
[3.0.0-beta31]: https://github.com/cozy/cozy-ui/compare/v3.0.0-beta30...v3.0.0-beta31
[3.0.0-beta30]: https://github.com/cozy/cozy-ui/compare/v3.0.0-beta29...v3.0.0-beta30
[3.0.0-beta29]: https://github.com/cozy/cozy-ui/compare/v3.0.0-beta28...v3.0.0-beta29
[3.0.0-beta28]: https://github.com/cozy/cozy-ui/compare/v3.0.0-beta27...v3.0.0-beta28
[3.0.0-beta27]: https://github.com/cozy/cozy-ui/compare/v3.0.0-beta26...v3.0.0-beta27
[3.0.0-beta26]: https://github.com/cozy/cozy-ui/compare/v3.0.0-beta25...v3.0.0-beta26
[3.0.0-beta25]: https://github.com/cozy/cozy-ui/compare/v3.0.0-beta24...v3.0.0-beta25
[3.0.0-beta24]: https://github.com/cozy/cozy-ui/compare/v3.0.0-beta23...v3.0.0-beta24
[3.0.0-beta23]: https://github.com/cozy/cozy-ui/compare/v3.0.0-beta22...v3.0.0-beta23
[3.0.0-beta22]: https://github.com/cozy/cozy-ui/compare/v3.0.0-beta21...v3.0.0-beta22
[3.0.0-beta21]: https://github.com/cozy/cozy-ui/compare/v3.0.0-beta20...v3.0.0-beta21
[3.0.0-beta20]: https://github.com/cozy/cozy-ui/compare/3.0.0-beta19...v3.0.0-beta20
[3.0.0-beta19]: https://github.com/cozy/cozy-ui/compare/3.0.0-beta18...3.0.0-beta19
[3.0.0-beta18]: https://github.com/cozy/cozy-ui/compare/3.0.0-beta17...3.0.0-beta18
[3.0.0-beta17]: https://github.com/cozy/cozy-ui/compare/3.0.0-beta16...3.0.0-beta17
[3.0.0-beta16]: https://github.com/cozy/cozy-ui/compare/3.0.0-beta15...3.0.0-beta16
[3.0.0-beta15]: https://github.com/cozy/cozy-ui/compare/3.0.0-beta14...3.0.0-beta15
[3.0.0-beta14]: https://github.com/cozy/cozy-ui/compare/3.0.0-beta13...3.0.0-beta14
[3.0.0-beta13]: https://github.com/cozy/cozy-ui/compare/3.0.0-beta12...3.0.0-beta13
[3.0.0-beta12]: https://github.com/cozy/cozy-ui/compare/3.0.0-beta11...3.0.0-beta12
[3.0.0-beta11]: https://github.com/cozy/cozy-ui/compare/3.0.0-beta10...3.0.0-beta11
[3.0.0-beta10]: https://github.com/cozy/cozy-ui/compare/3.0.0-beta9...3.0.0-beta10
[3.0.0-beta9]: https://github.com/cozy/cozy-ui/compare/3.0.0-beta8...3.0.0-beta9
[3.0.0-beta8]: https://github.com/cozy/cozy-ui/compare/3.0.0-beta7...3.0.0-beta8
[3.0.0-beta7]: https://github.com/cozy/cozy-ui/compare/3.0.0-beta6...3.0.0-beta7
[3.0.0-beta6]: https://github.com/cozy/cozy-ui/compare/3.0.0-beta5...3.0.0-beta6
[3.0.0-beta5]: https://github.com/cozy/cozy-ui/compare/3.0.0-beta4...3.0.0-beta5
