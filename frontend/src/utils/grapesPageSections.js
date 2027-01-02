// // // GrapesJS: FAQ accordion, cards row, movable calculator placeholder and "move up / down" buttons.
// // import { DEFAULT_FAQ, faqItemHtml } from "./estimatorSections";

// // const hasAttr = (el, value) => el?.getAttribute?.("data-hc-block") === value;
// // const hasClass = (el, name) => Boolean(el?.classList?.contains(name));
// // const NEW_QUESTION = faqItemHtml("New question?", "Write the answer here.");

// // const button = (command, label, title) => ({ command, label, attributes: { title } });
// // const MOVE_UP = button("hc-move-up", "▲", "Move up");
// // const MOVE_DOWN = button("hc-move-down", "▼", "Move down");
// // const ADD_QUESTION = button("hc-faq-add", "+Q", "Add question");

// // const move = (editor, step) => {
// //     const component = editor.getSelected();
// //     const list = component?.parent()?.components();
// //     if (!list) return;
// //     const from = list.indexOf(component);
// //     const to = from + step;
// //     if (to < 0 || to >= list.length) return;
// //     list.remove(component, { temporary: true });
// //     list.add(component, { at: to });
// //     editor.select(component);
// // };

// // export function registerPageSections(editor) {
// //     const types = editor.Components;

// //     types.addType("hc-calculator", {
// //         isComponent: (el) => hasAttr(el, "calculator"),
// //         model: {
// //             defaults: {
// //                 name: "Calculator",
// //                 draggable: "[data-gjs-type=wrapper]", // top level only, so the page can be split around it
// //                 droppable: false,
// //                 removable: false,
// //                 copyable: false,
// //                 editable: false,
// //                 stylable: false,
// //                 attributes: { "data-hc-block": "calculator" },
// //             },
// //         },
// //     });

// //     types.addType("hc-faq", {
// //         isComponent: (el) => hasAttr(el, "faq"),
// //         model: { defaults: { name: "FAQ accordion" } },
// //     });

// //     types.addType("hc-faq-item", {
// //         isComponent: (el) => hasClass(el, "hc-faq-item"),
// //         model: { defaults: { tagName: "details", name: "FAQ question", draggable: "[data-gjs-type=hc-faq]" } },
// //         view: {
// //             // Always open while editing (view only: the saved page starts closed)
// //             onRender({ el }) {
// //                 el.setAttribute("open", "");
// //             },
// //         },
// //     });

// //     types.addType("hc-faq-summary", {
// //         isComponent: (el) => el?.tagName === "SUMMARY",
// //         model: { defaults: { tagName: "summary", name: "Question row", droppable: false, draggable: false, removable: false, copyable: false } },
// //         view: {
// //             onRender({ el }) {
// //                 el.addEventListener("click", (event) => event.preventDefault()); // no toggling in the editor
// //                 // A space typed inside <summary> would toggle it instead of being written
// //                 el.addEventListener("keydown", (event) => {
// //                     if (event.key !== " " || !event.target.isContentEditable) return;
// //                     event.preventDefault();
// //                     el.ownerDocument.execCommand("insertText", false, " ");
// //                 });
// //                 el.addEventListener("keyup", (event) => event.key === " " && event.preventDefault());
// //             },
// //         },
// //     });

// //     types.addType("hc-faq-q", {
// //         extend: "text",
// //         isComponent: (el) => hasClass(el, "hc-faq-q"),
// //         model: { defaults: { name: "Question text", draggable: false, removable: false, copyable: false } },
// //     });

// //     editor.Commands.add("hc-move-up", { run: (ed) => move(ed, -1) });
// //     editor.Commands.add("hc-move-down", { run: (ed) => move(ed, 1) });
// //     editor.Commands.add("hc-faq-add", {
// //         run(ed) {
// //             let component = ed.getSelected();
// //             while (component && !component.is("hc-faq")) component = component.parent();
// //             const [added] = component?.append(NEW_QUESTION) || [];
// //             if (added) ed.select(added);
// //         },
// //     });

// //     // Arrows on page sections and on each question; "+Q" on the accordion and its questions
// //     editor.on("component:selected", (component) => {
// //         const parent = component?.parent?.();
// //         if (!parent) return;
// //         const wanted = [];
// //         if (component.is("hc-faq") || component.is("hc-faq-item")) wanted.push(ADD_QUESTION);
// //         if (parent.is("wrapper") || component.is("hc-faq-item")) wanted.push(MOVE_UP, MOVE_DOWN);
// //         const toolbar = component.get("toolbar") || [];
// //         const missing = wanted.filter((item) => !toolbar.some((t) => t.command === item.command));
// //         if (missing.length) component.set("toolbar", [...missing, ...toolbar]);
// //     });

// //     const card = (title) =>
// //         `<div data-hc="col" style="flex:1 1 220px;min-width:0;padding:18px;border:1px solid #d9d9d9;border-radius:12px;text-align:center;"><h3>${title}</h3><p>Write a short description here.</p></div>`;

// //     editor.Blocks.add("section-heading", {
// //         label: "Heading + intro",
// //         category: "Page sections",
// //         content: '<section><h2 style="text-align:center">Section heading</h2><p style="text-align:center">Short introduction.</p></section>',
// //     });
// //     editor.Blocks.add("section-cards", {
// //         label: "Cards row",
// //         category: "Page sections",
// //         content: `<div data-hc="row" style="display:flex;flex-wrap:wrap;gap:16px;margin:16px 0;">${card("Card 1")}${card("Card 2")}${card("Card 3")}</div>`,
// //     });
// //     editor.Blocks.add("section-faq", { label: "FAQ accordion", category: "Page sections", content: DEFAULT_FAQ });
// // }






// // GrapesJS: FAQ accordion, cards row, movable calculator placeholder and "move up / down" buttons.
// import { DEFAULT_FAQ, faqItemHtml } from "./estimatorSections";
// import { FAQ_CSS, GENERIC_FAQ } from "./faqPage";

// const hasAttr = (el, value) => el?.getAttribute?.("data-hc-block") === value;
// const hasClass = (el, name) => Boolean(el?.classList?.contains(name));
// const NEW_QUESTION = faqItemHtml("New question?", "Write the answer here.");

// const button = (command, label, title) => ({ command, label, attributes: { title } });
// const MOVE_UP = button("hc-move-up", "▲", "Move up");
// const MOVE_DOWN = button("hc-move-down", "▼", "Move down");
// const ADD_QUESTION = button("hc-faq-add", "+Q", "Add question");

// const move = (editor, step) => {
//     const component = editor.getSelected();
//     const list = component?.parent()?.components();
//     if (!list) return;
//     const from = list.indexOf(component);
//     const to = from + step;
//     if (to < 0 || to >= list.length) return;
//     list.remove(component, { temporary: true });
//     list.add(component, { at: to });
//     editor.select(component);
// };

// export function registerPageSections(editor, { faqOnly = false } = {}) {
//     const types = editor.Components;

//     types.addType("hc-calculator", {
//         isComponent: (el) => hasAttr(el, "calculator"),
//         model: {
//             defaults: {
//                 name: "Calculator",
//                 draggable: "[data-gjs-type=wrapper]", // top level only, so the page can be split around it
//                 droppable: false,
//                 removable: false,
//                 copyable: false,
//                 editable: false,
//                 stylable: false,
//                 attributes: { "data-hc-block": "calculator" },
//             },
//         },
//     });

//     types.addType("hc-faq", {
//         isComponent: (el) => hasAttr(el, "faq"),
//         model: { defaults: { name: "FAQ accordion" } },
//     });

//     types.addType("hc-faq-item", {
//         isComponent: (el) => hasClass(el, "hc-faq-item"),
//         model: {
//             defaults: { tagName: "details", name: "FAQ question", draggable: "[data-gjs-type=hc-faq]" },
//             init() {
//                 this.removeAttributes(["open", "name"]); // "name" would let only one question stay open while editing
//             },
//         },
//         view: {
//             // Always open while editing (view only: the saved page starts closed)
//             onRender({ el, model }) {
//                 const keepOpen = () => setTimeout(() => el.setAttribute("open", ""));
//                 keepOpen();
//                 this.listenTo(model, "change:attributes change:classes change:style", keepOpen);
//             },
//         },
//     });

//     types.addType("hc-faq-summary", {
//         isComponent: (el) => el?.tagName === "SUMMARY",
//         model: { defaults: { tagName: "summary", name: "Question row", droppable: false, draggable: false, removable: false, copyable: false } },
//         view: {
//             onRender({ el }) {
//                 el.addEventListener("click", (event) => event.preventDefault()); // no toggling in the editor
//                 // A space typed inside <summary> would toggle it instead of being written
//                 el.addEventListener("keydown", (event) => {
//                     if (event.key !== " " || !event.target.isContentEditable) return;
//                     event.preventDefault();
//                     el.ownerDocument.execCommand("insertText", false, " ");
//                 });
//                 el.addEventListener("keyup", (event) => event.key === " " && event.preventDefault());
//             },
//         },
//     });

//     types.addType("hc-faq-q", {
//         extend: "text",
//         isComponent: (el) => hasClass(el, "hc-faq-q"),
//         model: { defaults: { name: "Question text", draggable: false, removable: false, copyable: false } },
//     });

//     editor.Commands.add("hc-move-up", { run: (ed) => move(ed, -1) });
//     editor.Commands.add("hc-move-down", { run: (ed) => move(ed, 1) });
//     editor.Commands.add("hc-faq-add", {
//         run(ed) {
//             let component = ed.getSelected();
//             while (component && !component.is("hc-faq")) component = component.parent();
//             const [added] = component?.append(NEW_QUESTION) || [];
//             if (added) ed.select(added);
//         },
//     });

//     // Arrows on page sections and on each question; "+Q" on the accordion and its questions
//     editor.on("component:selected", (component) => {
//         const parent = component?.parent?.();
//         if (!parent) return;
//         const wanted = [];
//         if (component.is("hc-faq") || component.is("hc-faq-item")) wanted.push(ADD_QUESTION);
//         if ((!faqOnly && parent.is("wrapper")) || component.is("hc-faq-item")) wanted.push(MOVE_UP, MOVE_DOWN);
//         const toolbar = component.get("toolbar") || [];
//         const missing = wanted.filter((item) => !toolbar.some((t) => t.command === item.command));
//         if (missing.length) component.set("toolbar", [...missing, ...toolbar]);
//     });

//     // Accordion styles inside the editor canvas
//     const addCss = () => {
//         const head = editor.Canvas.getDocument?.()?.head;
//         if (!head || head.querySelector("style[data-hc-faq-canvas]")) return;
//         const style = head.ownerDocument.createElement("style");
//         style.setAttribute("data-hc-faq-canvas", "1");
//         style.textContent = FAQ_CSS;
//         head.appendChild(style);
//     };
//     editor.on("load canvas:frame:load", addCss);

//     editor.Blocks.add("section-faq", { label: "FAQ accordion", category: "Page sections", content: faqOnly ? GENERIC_FAQ : DEFAULT_FAQ });
//     if (faqOnly) return;

//     const card = (title) =>
//         `<div data-hc="col" style="flex:1 1 220px;min-width:0;padding:18px;border:1px solid #d9d9d9;border-radius:12px;text-align:center;"><h3>${title}</h3><p>Write a short description here.</p></div>`;

//     editor.Blocks.add("section-heading", {
//         label: "Heading + intro",
//         category: "Page sections",
//         content: '<section><h2 style="text-align:center">Section heading</h2><p style="text-align:center">Short introduction.</p></section>',
//     });
//     editor.Blocks.add("section-cards", {
//         label: "Cards row",
//         category: "Page sections",
//         content: `<div data-hc="row" style="display:flex;flex-wrap:wrap;gap:16px;margin:16px 0;">${card("Card 1")}${card("Card 2")}${card("Card 3")}</div>`,
//     });
// }





// GrapesJS: FAQ accordion, cards row, movable calculator placeholder and "move up / down" buttons.
import { DEFAULT_FAQ, faqItemHtml } from "./estimatorSections";
import { FAQ_CSS, GENERIC_FAQ } from "./faqPage";

const hasAttr = (el, value) => el?.getAttribute?.("data-hc-block") === value;
const hasClass = (el, name) => Boolean(el?.classList?.contains(name));
const NEW_QUESTION = faqItemHtml("New question?", "Write the answer here.");

const button = (command, label, title) => ({ command, label, attributes: { title } });
const MOVE_UP = button("hc-move-up", "▲", "Move up");
const MOVE_DOWN = button("hc-move-down", "▼", "Move down");
const ADD_QUESTION = button("hc-faq-add", "+Q", "Add a question and answer");
const DELETE_QUESTION = button("hc-faq-delete", "✕Q", "Delete this question and answer");

// The component itself or its nearest parent of this type
const closest = (component, type) => {
    let current = component;
    while (current && !current.is?.(type)) current = current.parent?.();
    return current;
};

const move = (editor, step) => {
    const selected = editor.getSelected();
    const component = closest(selected, "hc-faq-item") || selected; // move the whole question
    const list = component?.parent()?.components();
    if (!list) return;
    const from = list.indexOf(component);
    const to = from + step;
    if (to < 0 || to >= list.length) return;
    list.remove(component, { temporary: true });
    list.add(component, { at: to });
    editor.select(component);
};

export function registerPageSections(editor, { faqOnly = false } = {}) {
    const types = editor.Components;

    types.addType("hc-calculator", {
        isComponent: (el) => hasAttr(el, "calculator"),
        model: {
            defaults: {
                name: "Calculator",
                draggable: "[data-gjs-type=wrapper]", // top level only, so the page can be split around it
                droppable: false,
                removable: false,
                copyable: false,
                editable: false,
                stylable: false,
                attributes: { "data-hc-block": "calculator" },
            },
        },
    });

    types.addType("hc-faq", {
        isComponent: (el) => hasAttr(el, "faq"),
        model: { defaults: { name: "FAQ accordion" } },
    });

    types.addType("hc-faq-item", {
        isComponent: (el) => hasClass(el, "hc-faq-item"),
        model: {
            defaults: { tagName: "details", name: "FAQ question", draggable: "[data-gjs-type=hc-faq]" },
            init() {
                this.removeAttributes(["open", "name"]); // "name" would let only one question stay open while editing
            },
        },
        view: {
            // Always open while editing (view only: the saved page starts closed)
            onRender({ el, model }) {
                const keepOpen = () => setTimeout(() => el.setAttribute("open", ""));
                keepOpen();
                this.listenTo(model, "change:attributes change:classes change:style", keepOpen);
            },
        },
    });

    types.addType("hc-faq-summary", {
        isComponent: (el) => el?.tagName === "SUMMARY",
        model: { defaults: { tagName: "summary", name: "Question row", droppable: false, draggable: false, removable: false, copyable: false } },
        view: {
            onRender({ el }) {
                el.addEventListener("click", (event) => event.preventDefault()); // no toggling in the editor
                // A space typed inside <summary> would toggle it instead of being written
                el.addEventListener("keydown", (event) => {
                    if (event.key !== " " || !event.target.isContentEditable) return;
                    event.preventDefault();
                    el.ownerDocument.execCommand("insertText", false, " ");
                });
                el.addEventListener("keyup", (event) => event.key === " " && event.preventDefault());
            },
        },
    });

    types.addType("hc-faq-q", {
        extend: "text",
        isComponent: (el) => hasClass(el, "hc-faq-q"),
        model: { defaults: { name: "Question text", draggable: false, removable: false, copyable: false } },
    });

    editor.Commands.add("hc-move-up", { run: (ed) => move(ed, -1) });
    editor.Commands.add("hc-move-down", { run: (ed) => move(ed, 1) });
    // Adds one question after the selected one (or at the end of the accordion)
    const addQuestion = (accordion, after) => {
        const [added] = accordion.append(NEW_QUESTION, after ? { at: after.index() + 1 } : {});
        return added;
    };

    editor.Commands.add("hc-faq-add", {
        run(ed) {
            const item = closest(ed.getSelected(), "hc-faq-item");
            const accordion = closest(item || ed.getSelected(), "hc-faq");
            if (accordion) ed.select(addQuestion(accordion, item));
        },
    });
    editor.Commands.add("hc-faq-delete", {
        run(ed) {
            const item = closest(ed.getSelected(), "hc-faq-item");
            if (!item) return;
            const accordion = item.parent();
            ed.select(null);
            item.remove();
            // an accordion that was dropped inside an answer disappears with its last question
            if (accordion?.is("hc-faq") && !accordion.components().length && closest(accordion.parent(), "hc-faq")) {
                accordion.remove();
            }
        },
    });

    // Dropping the accordion block on a page that already has one adds a question to it
    editor.on("block:drag:stop", (dropped) => {
        const block = Array.isArray(dropped) ? dropped[0] : dropped;
        if (!block?.is?.("hc-faq")) return;
        let accordion = closest(block.parent(), "hc-faq"); // dropped inside an accordion
        const item = accordion ? closest(block.parent(), "hc-faq-item") : null;
        if (!accordion) accordion = editor.getWrapper().findType("hc-faq").find((other) => other !== block);
        if (!accordion) return; // first accordion on this page: keep it as it is
        block.remove();
        const added = addQuestion(accordion, item);
        setTimeout(() => editor.select(added));
    });

    // Colour, size, etc. change only the selected FAQ part, not every element with the same class
    const componentFirst = editor.Selectors.getComponentFirst();
    editor.on("component:selected", (component) => {
        editor.Selectors.setComponentFirst(Boolean(closest(component, "hc-faq")) || componentFirst);
    });

    // +Q / delete / arrows on every part of a question, so it can be managed from wherever you click
    editor.on("component:selected", (component) => {
        const parent = component?.parent?.();
        if (!parent) return;
        const wanted = [];
        if (closest(component, "hc-faq-item")) wanted.push(ADD_QUESTION, DELETE_QUESTION, MOVE_UP, MOVE_DOWN);
        else if (component.is("hc-faq")) wanted.push(ADD_QUESTION);
        if (!faqOnly && parent.is("wrapper")) wanted.push(MOVE_UP, MOVE_DOWN);
        const toolbar = component.get("toolbar") || [];
        const missing = wanted.filter((item) => !toolbar.some((t) => t.command === item.command));
        if (missing.length) component.set("toolbar", [...missing, ...toolbar]);
    });

    // Accordion styles inside the editor canvas
    const addCss = () => {
        const head = editor.Canvas.getDocument?.()?.head;
        if (!head || head.querySelector("style[data-hc-faq-canvas]")) return;
        const style = head.ownerDocument.createElement("style");
        style.setAttribute("data-hc-faq-canvas", "1");
        style.textContent = FAQ_CSS;
        head.appendChild(style);
    };
    editor.on("load canvas:frame:load", addCss);

    editor.Blocks.add("section-faq", { label: "FAQ accordion", category: "Page sections", content: faqOnly ? GENERIC_FAQ : DEFAULT_FAQ });
    if (faqOnly) return;

    const card = (title) =>
        `<div data-hc="col" style="flex:1 1 220px;min-width:0;padding:18px;border:1px solid #d9d9d9;border-radius:12px;text-align:center;"><h3>${title}</h3><p>Write a short description here.</p></div>`;

    editor.Blocks.add("section-heading", {
        label: "Heading + intro",
        category: "Page sections",
        content: '<section><h2 style="text-align:center">Section heading</h2><p style="text-align:center">Short introduction.</p></section>',
    });
    editor.Blocks.add("section-cards", {
        label: "Cards row",
        category: "Page sections",
        content: `<div data-hc="row" style="display:flex;flex-wrap:wrap;gap:16px;margin:16px 0;">${card("Card 1")}${card("Card 2")}${card("Card 3")}</div>`,
    });
}
