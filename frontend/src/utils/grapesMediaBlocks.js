// Put at: src/utils/grapesMediaBlocks.js
// 1) Text over image (banner) for any image in the page editor
// 2) Upload a video (MP4 / WebM, max 10 MB) from the page editor
import api from "@/utils/api";
import { validateVideoFile, VIDEO_ACCEPT, VIDEO_RULE_HINT } from "@/utils/videoUploadRules";

const esc = (value) =>
    String(value || "").replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

/* ---------------- banner markup ---------------- */
const bannerHtml = (src = "", alt = "") =>
    `<section data-hc-banner="1" class="hc-banner-nocopy" style="position:relative;display:flex;align-items:center;min-height:50vh;overflow:hidden;background-color:#2b2b2b;">` +
    `<img data-hc-banner-img="1"${src ? ` src="${esc(src)}"` : ""} alt="${esc(alt)}" style="position:absolute;top:0;left:0;width:100%;height:100%;object-fit:cover;margin:0;">` +
    `<div data-hc="banner-content" style="position:relative;width:100%;padding:48px 24px;color:#ffffff;text-align:left;text-shadow:2px 2px 4px rgba(0,0,0,0.8);">` +
    `<h2 style="font-size:clamp(28px, 6vw, 56px);margin:0 0 8px;">Your heading</h2>` +
    `<p style="font-size:18px;margin:0;">Write your text here</p>` +
    `</div></section>`;

// Editing canvas only (never saved)
const CANVAS_CSS = `
[data-hc-banner] > img[data-hc-banner-img] { display: block !important; position: absolute !important; top: 0; left: 0; width: 100% !important; height: 100% !important; margin: 0 !important; object-fit: cover; }
[data-hc-banner] > [data-hc="banner-content"] { pointer-events: none; }
[data-hc-banner] > [data-hc="banner-content"] * { pointer-events: auto; }
[data-hc-banner] :is(h1,h2,h3,h4,h5,h6,p,ul,ol,li) { color: inherit; }
[data-hc="video"] { min-height: 180px; }
[data-hc="video"] video { display: block; width: 100%; }
[data-hc="video"]:not(.gjs-selected) video { pointer-events: none; } /* first click selects the box, then the player works */
[data-hc="video"] video:not([src]) { display: none; }
[data-hc="video"]:has(video:not([src])) { display: flex; align-items: center; justify-content: center; background: #000; }
[data-hc="video"]:has(video:not([src]))::before { content: "Video - select this box, open Settings (gear icon) and click Upload video"; color: #fff; font-size: 14px; padding: 12px; text-align: center; }
`;

// Saved with the page: website paragraph / heading colours must not override the banner text colour.
// A colour chosen in the editor is inline !important, so it still wins.
const SAVED_BANNER_CSS = `<style data-hc-banner-css="1">[data-hc-banner] [data-hc="banner-content"] :is(h1,h2,h3,h4,h5,h6,p,ul,ol,li){color:inherit !important;}</style>`;

export const mediaBlocksCss = (html) => (/data-hc-banner=/.test(html) ? SAVED_BANNER_CSS : "");

export const stripMediaBlocksCss = (html) =>
    html.replace(/<style[^>]*data-hc-banner-css[^>]*>[\s\S]*?<\/style>/gi, "");

// Called while building the saved HTML
export const normalizeMediaBlocks = (doc) => {
    // The website forces "height:auto" etc. on content images; the banner image must beat that.
    doc.body.querySelectorAll("img[data-hc-banner-img]").forEach((img) => {
        const filter = img.style.getPropertyValue("filter");
        [
            ["position", "absolute"], ["top", "0px"], ["left", "0px"], ["display", "block"],
            ["width", "100%"], ["height", "100%"], ["max-width", "none"], ["margin", "0px"],
            ["border-radius", "0px"], ["object-fit", "cover"],
        ].forEach(([prop, value]) => img.style.setProperty(prop, value, "important"));
        // no image chosen yet: show the dark background on the website, not the grey placeholder
        if ((img.getAttribute("src") || "data:").startsWith("data:")) img.style.setProperty("display", "none", "important");
        if (filter) img.style.setProperty("filter", filter, "important");
    });

    // A video box without an uploaded video is not published
    doc.body.querySelectorAll('[data-hc="video"]').forEach((box) => {
        if (!box.querySelector("video[src]")) box.remove();
    });
};

/* ---------------- video upload ---------------- */
const uploadVideo = async (file, normalizeUrl) => {
    const problem = validateVideoFile(file);
    if (problem) throw new Error(problem);

    const formData = new FormData();
    formData.append("image", file, file.name); // same field as the image upload endpoint
    formData.append("alt_text", file.name.replace(/\.[^.]+$/, "").replace(/[-_]+/g, " ").trim() || "video");

    const response = await api.post("/cms-parent-child/upload-image", formData);
    const url = response?.data?.url || response?.data?.data?.url || "";
    if (!url) throw new Error("Video URL is missing from the upload response.");
    return normalizeUrl(url);
};

/* ---------------- registration ---------------- */
const options = (list) => list.map(([value, name]) => ({ id: value, value, name, label: name }));

// <section> is not allowed inside these, so the banner is placed after them
const NOT_A_CONTAINER = /^(a|p|h[1-6]|span|strong|b|em|i|u|font|figure|picture|label)$/i;

const openSettings = (editor) => editor.Panels.getButton("views", "open-tm")?.set("active", true);

const imageOf = (banner) => banner.components().find((c) => c.getAttributes()["data-hc-banner-img"]);

const lockBannerImage = (component) => {
    if (component?.getAttributes?.()["data-hc-banner-img"]) {
        component.set({ removable: false, draggable: false, copyable: false, resizable: false });
    }
};

const addTextOverImage = (editor, image) => {
    const src = String(image.get("src") || image.getAttributes().src || "");
    const alt = image.getAttributes().alt || "";

    let anchor = image;
    while (anchor.parent() && NOT_A_CONTAINER.test(anchor.parent().get("tagName") || "")) {
        anchor = anchor.parent();
    }

    const added = anchor.parent().append(bannerHtml(src, alt), { at: anchor.index() + 1 });
    const banner = Array.isArray(added) ? added[0] : added;
    image.remove();

    // remove the empty <p> / <figure> left behind
    if (anchor !== image && !anchor.find("img").length && !String(anchor.view?.el?.textContent || "").trim()) {
        anchor.remove();
    }
    editor.select(banner);
};

const removeTextFromImage = (editor, banner) => {
    const image = imageOf(banner);
    const src = String(image?.get("src") || image?.getAttributes().src || "");
    const alt = image?.getAttributes().alt || "";
    const added = banner.parent().append(
        { type: "image", ...(src ? { src } : {}), attributes: { alt } },
        { at: banner.index() }
    );
    banner.remove();
    editor.select(Array.isArray(added) ? added[0] : added);
};

const addToolbarButton = (component, id, label, title, command) => {
    const toolbar = component.get("toolbar") || [];
    if (toolbar.some((item) => item.id === id)) return;
    component.set("toolbar", [{ id, label, attributes: { title }, command }, ...toolbar]);
};

export function registerMediaBlocks(editor, { normalizeUrl, onError }) {
    const report = (error) => {
        console.error("[GrapesJS media]", error);
        window.alert(error?.response?.data?.message || error?.message || "Upload failed.");
        onError?.(error);
    };

    editor.Components.addType("hc-banner", {
        isComponent: (el) => el?.getAttribute?.("data-hc-banner") === "1",
        model: {
            defaults: {
                tagName: "section",
                traits: [
                    { type: "select", name: "hcHeight", label: "Banner height", changeProp: true,
                      options: options([["", "Choose..."], ["30vh", "Small"], ["50vh", "Medium"], ["70vh", "Large"], ["90vh", "Full screen"]]) },
                    { type: "select", name: "hcVertical", label: "Text position (up / down)", changeProp: true,
                      options: options([["", "Choose..."], ["flex-start", "Top"], ["center", "Middle"], ["flex-end", "Bottom"]]) },
                    { type: "select", name: "hcHorizontal", label: "Text position (left / right)", changeProp: true,
                      options: options([["", "Choose..."], ["left", "Left"], ["center", "Center"], ["right", "Right"]]) },
                    { type: "select", name: "hcDark", label: "Darken image", changeProp: true,
                      options: options([["", "Choose..."], ["1", "None"], ["0.8", "Light"], ["0.6", "Medium"], ["0.4", "Strong"]]) },
                    { type: "button", name: "hcRemoveText", label: false, full: true, text: "Remove text (keep image)",
                      command: (ed) => removeTextFromImage(ed, ed.getSelected()) },
                ],
            },
            init() {
                this.on("change:hcHeight", () => this.get("hcHeight") && this.addStyle({ "min-height": this.get("hcHeight") }));
                this.on("change:hcVertical", () => this.get("hcVertical") && this.addStyle({ "align-items": this.get("hcVertical") }));
                this.on("change:hcHorizontal", () => {
                    const content = this.components().find((c) => c.getAttributes()["data-hc"] === "banner-content");
                    const align = this.get("hcHorizontal");
                    if (!content || !align) return;
                    content.addStyle({ "text-align": align });
                    content.components().forEach((child) => child.removeStyle("text-align"));
                });
                this.on("change:hcDark", () => {
                    const value = this.get("hcDark");
                    if (value) imageOf(this)?.addStyle({ filter: `brightness(${value})` });
                });
                this.components().forEach(lockBannerImage);
            },
        },
    });

    editor.TraitManager.addType("hc-video-upload", {
        createInput() {
            const box = document.createElement("div");
            box.innerHTML = `<input type="file" accept="${VIDEO_ACCEPT}" style="width:100%"><div data-status style="font-size:12px;margin-top:4px">${VIDEO_RULE_HINT}</div>`;
            const input = box.querySelector("input");
            const status = box.querySelector("[data-status]");

            input.addEventListener("change", async (event) => {
                event.stopPropagation();
                const file = input.files?.[0];
                const target = editor.getSelected(); // remember: the selection may change while uploading
                if (!file || !target?.is("hc-video")) return;
                input.disabled = true;
                status.textContent = "Uploading...";
                try {
                    target.set("videoUrl", await uploadVideo(file, normalizeUrl));
                    status.textContent = "Uploaded.";
                } catch (error) {
                    status.textContent = VIDEO_RULE_HINT;
                    report(error);
                } finally {
                    input.value = "";
                    input.disabled = false;
                }
            });
            return box;
        },
        onEvent() {},
        onUpdate() {},
    });

    // Own type for the player, so a re-opened page keeps the saved attributes exactly
    editor.Components.addType("hc-video-player", {
        isComponent: (el) => el?.tagName === "VIDEO" && el.parentElement?.getAttribute("data-hc") === "video",
        model: { defaults: { tagName: "video", selectable: false, hoverable: false } },
    });

    editor.Components.addType("hc-video", {
        isComponent: (el) => el?.getAttribute?.("data-hc") === "video",
        model: {
            defaults: {
                tagName: "div",
                droppable: false,
                attributes: { "data-hc": "video" },
                style: { width: "100%", margin: "16px 0" },
                traits: [
                    { type: "hc-video-upload", name: "hcFile", label: "Upload video" },
                    { type: "text", name: "videoUrl", label: "Video URL", changeProp: true },
                    { type: "checkbox", name: "videoAuto", label: "Autoplay (muted, repeats)", changeProp: true },
                ],
                components: [{
                    type: "hc-video-player",
                    tagName: "video",
                    selectable: false,
                    hoverable: false,
                    attributes: { controls: "controls", playsinline: "playsinline", preload: "metadata" },
                    style: { display: "block", width: "100%", height: "auto" },
                }],
            },
            init() {
                const video = this.getVideo();
                const attrs = video?.getAttributes() || {};
                if (attrs.src) this.set("videoUrl", attrs.src, { silent: true });
                if ("autoplay" in attrs) this.set("videoAuto", true, { silent: true });

                this.on("change:videoUrl", () => {
                    const url = String(this.get("videoUrl") || "").trim();
                    if (url) this.getVideo()?.addAttributes({ src: url });
                    else this.getVideo()?.removeAttributes("src");
                });
                this.on("change:videoAuto", () => {
                    const player = this.getVideo();
                    if (this.get("videoAuto")) {
                        player?.addAttributes({ autoplay: "autoplay", muted: "muted", loop: "loop" });
                    } else {
                        player?.removeAttributes(["autoplay", "muted", "loop"]);
                    }
                });
            },
            getVideo() {
                return this.components().find((c) => c.get("tagName") === "video");
            },
        },
    });

    editor.Blocks.add("media-banner", { label: "Image + Text (Banner)", category: "Media", content: bannerHtml() });
    editor.Blocks.add("media-video-upload", { label: "Video (Upload)", category: "Media", content: { type: "hc-video" } });

    editor.on("component:add", lockBannerImage);

    editor.on("component:selected", (component) => {
        if (!component) return;
        lockBannerImage(component);

        if (component.is("hc-banner")) {
            addToolbarButton(component, "hc-remove-text", "✕T", "Remove text (keep image)", (ed) => removeTextFromImage(ed, component));
        }
        if (component.is("hc-video")) openSettings(editor);

        // every normal image (not icons, not an existing banner image)
        const attrs = component.getAttributes();
        const src = String(component.get("src") || "");
        const inBanner = attrs["data-hc-banner-img"] || attrs["data-about-banner-img"];
        const isIcon = src.startsWith("data:") && /icon/i.test(attrs.alt || "");
        if (!component.is("image") || inBanner || isIcon) return;

        const run = (ed) => addTextOverImage(ed, component);
        addToolbarButton(component, "hc-add-text", "T+", "Add text over image", run);
        if (!component.getTrait("hcAddText")) {
            component.addTrait({ type: "button", name: "hcAddText", label: false, full: true, text: "Add text over image", command: run });
        }
    });

    // Dropped a new banner block: ask for the image straight away
    editor.on("block:drag:stop", (component) => {
        const dropped = Array.isArray(component) ? component[0] : component;
        if (!dropped?.is?.("hc-banner")) return;
        const image = imageOf(dropped);
        if (!image) return;
        editor.select(image);
        editor.runCommand("core:open-assets", { target: image });
    });

    editor.on("load", () => {
        const head = editor.Canvas.getDocument?.()?.head;
        if (!head) return;
        const style = head.ownerDocument.createElement("style");
        style.textContent = CANVAS_CSS;
        head.appendChild(style);
    });
}