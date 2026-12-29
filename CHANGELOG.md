# Changelog

## 4.3.1

- Fix types

## 4.3.0

- Add injectClient option to use a custom UI ([#20](https://github.com/ArnaudBarre/vite-plugin-react-click-to-component/pull/20))
- Remove module query from source path before opening editor ([#19](https://github.com/ArnaudBarre/vite-plugin-react-click-to-component/pull/19))

## 4.2.3

- Support Vite 8.1 `bundledDev` mode ([#18](https://github.com/ArnaudBarre/vite-plugin-react-click-to-component/pull/18))

## 4.2.2

- Fix usage inside Radix UI dialog (fixes [#17](https://github.com/ArnaudBarre/vite-plugin-react-click-to-component/issues/17))

## 4.2.1

- Add vite@8 to peer dependency ranges

## 4.2.0

- Add support for frameworks not using transformIndexHtml hook like React Router 7 (fixes #13)

## 4.1.0

- Add support for React 19.2
- Add support for Vite base path
- Use filter hook for better performance in rolldown-vite

## 4.0.0

- Align with Vite 7: ESM only, node 20.19+

## 3.1.1

- Correctly display component using forwardRef
- Fix menu position when the target is taller than viewport
- Use dynamic z-index to always be on top of the targeted element (like MUI dialog) (fixes #9)

## 3.1.0

- Experimental support for React 19. `_debugSource` [was removed](https://github.com/facebook/react/pull/28265) in React 19. The PR says that tools should lazily generate component stack strace, but I couldn't find a way to use the React devtools globals to generate one for a given Fiber node. I've aksed some React team members about insights on how to make this works, but for now I decided to patch the jsx dev runtime (when serving it) to reinject into Fiber node the source prop added by JSX transform.

## 3.0.1

- Add vite@6 to peer dependency ranges

## 3.0.0

- Add vite@5 to peer dependency ranges
- Switch plugin to ESM. This removes the CJS warning when using the plugin with Vite 5. A CJS wrapper is still provided but [migrating](https://vitejs.dev/guide/migration.html#deprecate-cjs-node-api) to running Vite in ESM is encouraged
- Drop support for Vite 2 & 3 & node<18 (aligns with Vite 5)

## 2.0.0

Context menu on option+right click to see all the intermediate components and jump to the right place!
Direct click is removed for two reasons:

- It doesn't play well with buttons and links
- In large apps, you often end up on the generic component instead of going inside the usage of it

## 1.0.3

- Add Vite 4 to peer dependency range
- Don't show outline for non-clickable targets
- Use debug log when no React instance was found

## 1.0.1

Fix tooltip position for elements on the right side of the screen

## 1.0.0

Initial release
