// GrapesJS: FAQ accordion, cards row, movable calculator placeholder and "move up / down" buttons.
import { DEFAULT_FAQ, faqItemHtml } from "./estimatorSections";

const hasAttr = (el, value) => el?.getAttribute?.("data-hc-block") === value;
const hasClass = (el, name) => Boolean(el?.classList?.contains(name));
const NEW_QUESTION = faqItemHtml("New question?", "Write the answer here.");

const button = (command, label, title) => ({ command, label, attributes: { title } });
const MOVE_UP = button("hc-move-up", "▲", "Move up");
const MOVE_DOWN = button("hc-move-down", "▼", "Move down");
const ADD_QUESTION = button("hc-faq-add", "+Q", "Add question");

const move = (editor, step) => {
    const component = editor.getSelected();
    const list = component?.parent()?.components();
    if (!list) return;
    const from = list.indexOf(component);
    const to = from + step;
    if (to < 0 || to >= list.length) return;
    list.remove(component, { temporary: true });
    list.add(component, { at: to });
    editor.select(component);
};

export function registerPageSections(editor) {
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
        model: { defaults: { tagName: "details", name: "FAQ question", draggable: "[data-gjs-type=hc-faq]" } },
        view: {
            // Always open while editing (view only: the saved page starts closed)
            onRender({ el }) {
                el.setAttribute("open", "");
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
    editor.Commands.add("hc-faq-add", {
        run(ed) {
            let component = ed.getSelected();
            while (component && !component.is("hc-faq")) component = component.parent();
            const [added] = component?.append(NEW_QUESTION) || [];
            if (added) ed.select(added);
        },
    });

    // Arrows on page sections and on each question; "+Q" on the accordion and its questions
    editor.on("component:selected", (component) => {
        const parent = component?.parent?.();
        if (!parent) return;
        const wanted = [];
        if (component.is("hc-faq") || component.is("hc-faq-item")) wanted.push(ADD_QUESTION);
        if (parent.is("wrapper") || component.is("hc-faq-item")) wanted.push(MOVE_UP, MOVE_DOWN);
        const toolbar = component.get("toolbar") || [];
        const missing = wanted.filter((item) => !toolbar.some((t) => t.command === item.command));
        if (missing.length) component.set("toolbar", [...missing, ...toolbar]);
    });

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
    editor.Blocks.add("section-faq", { label: "FAQ accordion", category: "Page sections", content: DEFAULT_FAQ });
}
