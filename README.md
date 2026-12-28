# tree-structure-simple

My solution to a front-end take-home exercise: render an editable animal tree in React.

The exercise had three steps:

1. **Layout and style.** Replace inline `&nbsp;` indentation with real HTML and CSS.
2. **Data modeling.** Describe the tree as JSON in [`src/tree/data.json`](src/tree/data.json) and render it from that data.
3. **Interactions.** Put a text input next to each node. Typing a name and pressing Enter adds it as a child of that node.

## How it works

[`src/tree/index.js`](src/tree/index.js) renders the tree recursively. Each node carries its index path from the root (for example `[1, 1, 0]`), and the indent comes from a `level-N` CSS class.

When you add a child, the component deep-copies the data, follows the path to the target node, pushes the new child and sets state. That gives React a new object, so it re-renders.

## Run it

```bash
npm install
npm start        # http://localhost:3000
npm test
```

Built with React 18, Create React App, Bootstrap 5 and reactstrap. Deployable to Netlify (`netlify.toml`).
