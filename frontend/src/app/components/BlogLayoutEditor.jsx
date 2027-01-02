// // // // // "use client";
// // // // // // Admin panel for the extra sections of a blog post: FAQ accordion, sidebar blocks (with heading tags)
// // // // // // and the drag-and-drop section order (desktop and mobile saved separately).
// // // // // // Same editors as the city / custom pages. Put at: src/app/components/BlogLayoutEditor.jsx
// // // // // //
// // // // // // value / onChange work with the state object from  blogSettingsToState()  (see "@/utils/blogSettings").
// // // // // import React, { useState } from "react";
// // // // // import SectionOrderManager from "@/app/components/SectionOrderManager";
// // // // // import { FaqsEditor, LinkRowsEditor } from "@/app/components/CityContentEditor";
// // // // // import { BLOG_SECTIONS, MAX_RELATED_BLOGS } from "@/utils/blogSettings";
// // // // // import { HEADING_TAG_OPTIONS } from "@/utils/cityContent";

// // // // // const TABS = [
// // // // //     { id: "faqs", label: "FAQs" },
// // // // //     { id: "sidebar", label: "Sidebar" },
// // // // //     { id: "order", label: "Section Order" },
// // // // // ];

// // // // // // blogsList: the published blogs that can be ticked for the sidebar "Related Articles"
// // // // // export default function BlogLayoutEditor({ value, onChange, blogsList = [] }) {
// // // // //     const [tab, setTab] = useState("faqs");
// // // // //     const set = (name, next) => onChange({ ...value, [name]: next });
// // // // //     const updateContent = (section, patch) =>
// // // // //         onChange({ ...value, content: { ...value.content, [section]: { ...value.content[section], ...patch } } });
// // // // //     const pane = (id) => (tab === id ? "" : "d-none");
// // // // //     const selectedBlogIds = Array.isArray(value.relatedBlogIds) ? value.relatedBlogIds.map(String) : [];
// // // // //     const toggleBlog = (blogId) => {
// // // // //         const id = String(blogId);
// // // // //         set(
// // // // //             "relatedBlogIds",
// // // // //             selectedBlogIds.includes(id)
// // // // //                 ? selectedBlogIds.filter((selected) => selected !== id)
// // // // //                 : (selectedBlogIds.length >= MAX_RELATED_BLOGS ? selectedBlogIds : [...selectedBlogIds, id])
// // // // //         );
// // // // //     };

// // // // //     return (
// // // // //         <div>
// // // // //             <ul className="nav nav-pills gap-2 mb-4 flex-wrap" role="tablist">
// // // // //                 {TABS.map((item) => (
// // // // //                     <li className="nav-item" key={item.id}>
// // // // //                         <button
// // // // //                             type="button"
// // // // //                             role="tab"
// // // // //                             aria-selected={tab === item.id}
// // // // //                             className={`nav-link border ${tab === item.id ? "active fw-bold" : "bg-white text-dark"}`}
// // // // //                             onClick={() => setTab(item.id)}
// // // // //                         >
// // // // //                             {item.label}
// // // // //                         </button>
// // // // //                     </li>
// // // // //                 ))}
// // // // //             </ul>

// // // // //             <div className={pane("faqs")}>
// // // // //                 <FaqsEditor
// // // // //                     value={value.content.faqs}
// // // // //                     onChange={updateContent}
// // // // //                     showAlign={false}
// // // // //                     subtitle="Shown as an accordion under the article. If you add no questions, nothing is shown."
// // // // //                 />
// // // // //             </div>

// // // // //             <div className={pane("sidebar")}>
// // // // //                 <div className="row">
// // // // //                     <div className="col-12">
// // // // //                         <div className="card mb-3">
// // // // //                             <div className="card-header bg-light">
// // // // //                                 <strong>Sidebar: Related Articles</strong>
// // // // //                                 <div className="small text-muted">Blogs listed in the sidebar. Tick up to {MAX_RELATED_BLOGS}; if none are ticked, the latest four blogs are shown.</div>
// // // // //                             </div>
// // // // //                             <div className="card-body">
// // // // //                                 <div className="row">
// // // // //                                     <div className="mb-0 col-md-9">
// // // // //                                         <label className="form-label">Section Heading</label>
// // // // //                                         <input className="form-control" maxLength={80} value={value.relatedTitle} onChange={(event) => set("relatedTitle", event.target.value)} />
// // // // //                                     </div>
// // // // //                                     <div className="mb-0 col-md-3">
// // // // //                                         <label className="form-label">Heading Tag</label>
// // // // //                                         <select className="form-select" value={value.relatedTitleTag} onChange={(event) => set("relatedTitleTag", event.target.value)}>
// // // // //                                             {HEADING_TAG_OPTIONS.map((tag) => (
// // // // //                                                 <option key={tag} value={tag}>{tag.toUpperCase()}</option>
// // // // //                                             ))}
// // // // //                                         </select>
// // // // //                                     </div>
// // // // //                                     <div className="col-12 mt-3">
// // // // //                                         <label className="form-label">Blogs to show ({selectedBlogIds.length}/{MAX_RELATED_BLOGS})</label>
// // // // //                                         {blogsList.length ? (
// // // // //                                             <div className="row border rounded p-3 mx-0" style={{ maxHeight: "260px", overflowY: "auto" }}>
// // // // //                                                 {blogsList.map((blog) => {
// // // // //                                                     const checked = selectedBlogIds.includes(String(blog.id));
// // // // //                                                     return (
// // // // //                                                         <div className="col-md-6 form-check mb-2" key={blog.id}>
// // // // //                                                             <input
// // // // //                                                                 className="form-check-input"
// // // // //                                                                 id={`related-blog-${blog.id}`}
// // // // //                                                                 type="checkbox"
// // // // //                                                                 checked={checked}
// // // // //                                                                 onChange={() => toggleBlog(blog.id)}
// // // // //                                                                 disabled={!checked && selectedBlogIds.length >= MAX_RELATED_BLOGS}
// // // // //                                                             />
// // // // //                                                             <label className="form-check-label" htmlFor={`related-blog-${blog.id}`}>{blog.title || `Blog #${blog.id}`}</label>
// // // // //                                                         </div>
// // // // //                                                     );
// // // // //                                                 })}
// // // // //                                             </div>
// // // // //                                         ) : <div className="alert alert-light border small mb-0">No published blogs found. The latest four blogs stay in the sidebar.</div>}
// // // // //                                         <small className="text-muted">Only published blogs are listed.</small>
// // // // //                                     </div>
// // // // //                                 </div>
// // // // //                             </div>
// // // // //                         </div>
// // // // //                     </div>

// // // // //                     <LinkRowsEditor
// // // // //                         title="Sidebar: Service Areas"
// // // // //                         subtitle="Links listed in the sidebar. Only internal paths that start with / are used."
// // // // //                         sectionTitle={value.serviceAreasTitle}
// // // // //                         onSectionTitle={(next) => set("serviceAreasTitle", next)}
// // // // //                         sectionTag={value.serviceAreasTitleTag}
// // // // //                         onSectionTag={(next) => set("serviceAreasTitleTag", next)}
// // // // //                         rows={value.serviceAreasList}
// // // // //                         onChange={(rows) => set("serviceAreasList", rows)}
// // // // //                         columns={[
// // // // //                             { key: "name", label: "City name", placeholder: "City name", flex: 1, maxLength: 80 },
// // // // //                             { key: "url", label: "URL", placeholder: "/interior-designers-in-noida", flex: 1.2, kind: "path", maxLength: 200 },
// // // // //                         ]}
// // // // //                         newRow={{ name: "", url: "" }}
// // // // //                         addLabel="Add Area"
// // // // //                         max={60}
// // // // //                         twoUp
// // // // //                         emptyHint="No rows: the blog shows its built-in list of cities."
// // // // //                     />
// // // // //                 </div>
// // // // //             </div>

// // // // //             <div className={pane("order")}>
// // // // //                 <SectionOrderManager value={value.sectionOrder} onChange={(next) => set("sectionOrder", next)} sections={BLOG_SECTIONS} />
// // // // //             </div>
// // // // //         </div>
// // // // //     );
// // // // // }




// // // // "use client";
// // // // // Admin panel for the extra sections of a blog post: FAQ accordion, sidebar blocks (with heading tags)
// // // // // and the drag-and-drop section order (desktop and mobile saved separately).
// // // // // Same editors as the city / custom pages. Put at: src/app/components/BlogLayoutEditor.jsx
// // // // //
// // // // // value / onChange work with the state object from  blogSettingsToState()  (see "@/utils/blogSettings").
// // // // import React, { useState } from "react";
// // // // import SectionBuilder from "@/app/components/SectionBuilder";
// // // // import { FaqsEditor, LinkRowsEditor } from "@/app/components/CityContentEditor";
// // // // import { BLOG_SECTIONS, MAX_RELATED_BLOGS } from "@/utils/blogSettings";
// // // // import { HEADING_TAG_OPTIONS } from "@/utils/cityContent";

// // // // const TABS = [
// // // //     { id: "faqs", label: "FAQs" },
// // // //     { id: "sidebar", label: "Sidebar" },
// // // //     { id: "order", label: "Section Builder" },
// // // // ];

// // // // // blogsList: the published blogs that can be ticked for the sidebar "Related Articles"
// // // // export default function BlogLayoutEditor({ value, onChange, blogsList = [], authToken }) {
// // // //     const [tab, setTab] = useState("faqs");
// // // //     const set = (name, next) => onChange({ ...value, [name]: next });
// // // //     const updateContent = (section, patch) =>
// // // //         onChange({ ...value, content: { ...value.content, [section]: { ...value.content[section], ...patch } } });
// // // //     const pane = (id) => (tab === id ? "" : "d-none");
// // // //     const selectedBlogIds = Array.isArray(value.relatedBlogIds) ? value.relatedBlogIds.map(String) : [];
// // // //     const toggleBlog = (blogId) => {
// // // //         const id = String(blogId);
// // // //         set(
// // // //             "relatedBlogIds",
// // // //             selectedBlogIds.includes(id)
// // // //                 ? selectedBlogIds.filter((selected) => selected !== id)
// // // //                 : (selectedBlogIds.length >= MAX_RELATED_BLOGS ? selectedBlogIds : [...selectedBlogIds, id])
// // // //         );
// // // //     };

// // // //     return (
// // // //         <div>
// // // //             <ul className="nav nav-pills gap-2 mb-4 flex-wrap" role="tablist">
// // // //                 {TABS.map((item) => (
// // // //                     <li className="nav-item" key={item.id}>
// // // //                         <button
// // // //                             type="button"
// // // //                             role="tab"
// // // //                             aria-selected={tab === item.id}
// // // //                             className={`nav-link border ${tab === item.id ? "active fw-bold" : "bg-white text-dark"}`}
// // // //                             onClick={() => setTab(item.id)}
// // // //                         >
// // // //                             {item.label}
// // // //                         </button>
// // // //                     </li>
// // // //                 ))}
// // // //             </ul>

// // // //             <div className={pane("faqs")}>
// // // //                 <FaqsEditor
// // // //                     value={value.content.faqs}
// // // //                     onChange={updateContent}
// // // //                     showAlign={false}
// // // //                     subtitle="Shown as an accordion under the article. If you add no questions, nothing is shown."
// // // //                 />
// // // //             </div>

// // // //             <div className={pane("sidebar")}>
// // // //                 <div className="row">
// // // //                     <div className="col-12">
// // // //                         <div className="card mb-3">
// // // //                             <div className="card-header bg-light">
// // // //                                 <strong>Sidebar: Related Articles</strong>
// // // //                                 <div className="small text-muted">Blogs listed in the sidebar. Tick up to {MAX_RELATED_BLOGS}; if none are ticked, the latest four blogs are shown.</div>
// // // //                             </div>
// // // //                             <div className="card-body">
// // // //                                 <div className="row">
// // // //                                     <div className="mb-0 col-md-9">
// // // //                                         <label className="form-label">Section Heading</label>
// // // //                                         <input className="form-control" maxLength={80} value={value.relatedTitle} onChange={(event) => set("relatedTitle", event.target.value)} />
// // // //                                     </div>
// // // //                                     <div className="mb-0 col-md-3">
// // // //                                         <label className="form-label">Heading Tag</label>
// // // //                                         <select className="form-select" value={value.relatedTitleTag} onChange={(event) => set("relatedTitleTag", event.target.value)}>
// // // //                                             {HEADING_TAG_OPTIONS.map((tag) => (
// // // //                                                 <option key={tag} value={tag}>{tag.toUpperCase()}</option>
// // // //                                             ))}
// // // //                                         </select>
// // // //                                     </div>
// // // //                                     <div className="col-12 mt-3">
// // // //                                         <label className="form-label">Blogs to show ({selectedBlogIds.length}/{MAX_RELATED_BLOGS})</label>
// // // //                                         {blogsList.length ? (
// // // //                                             <div className="row border rounded p-3 mx-0" style={{ maxHeight: "260px", overflowY: "auto" }}>
// // // //                                                 {blogsList.map((blog) => {
// // // //                                                     const checked = selectedBlogIds.includes(String(blog.id));
// // // //                                                     return (
// // // //                                                         <div className="col-md-6 form-check mb-2" key={blog.id}>
// // // //                                                             <input
// // // //                                                                 className="form-check-input"
// // // //                                                                 id={`related-blog-${blog.id}`}
// // // //                                                                 type="checkbox"
// // // //                                                                 checked={checked}
// // // //                                                                 onChange={() => toggleBlog(blog.id)}
// // // //                                                                 disabled={!checked && selectedBlogIds.length >= MAX_RELATED_BLOGS}
// // // //                                                             />
// // // //                                                             <label className="form-check-label" htmlFor={`related-blog-${blog.id}`}>{blog.title || `Blog #${blog.id}`}</label>
// // // //                                                         </div>
// // // //                                                     );
// // // //                                                 })}
// // // //                                             </div>
// // // //                                         ) : <div className="alert alert-light border small mb-0">No published blogs found. The latest four blogs stay in the sidebar.</div>}
// // // //                                         <small className="text-muted">Only published blogs are listed.</small>
// // // //                                     </div>
// // // //                                 </div>
// // // //                             </div>
// // // //                         </div>
// // // //                     </div>

// // // //                     <LinkRowsEditor
// // // //                         title="Sidebar: Service Areas"
// // // //                         subtitle="Links listed in the sidebar. Only internal paths that start with / are used."
// // // //                         sectionTitle={value.serviceAreasTitle}
// // // //                         onSectionTitle={(next) => set("serviceAreasTitle", next)}
// // // //                         sectionTag={value.serviceAreasTitleTag}
// // // //                         onSectionTag={(next) => set("serviceAreasTitleTag", next)}
// // // //                         rows={value.serviceAreasList}
// // // //                         onChange={(rows) => set("serviceAreasList", rows)}
// // // //                         columns={[
// // // //                             { key: "name", label: "City name", placeholder: "City name", flex: 1, maxLength: 80 },
// // // //                             { key: "url", label: "URL", placeholder: "/interior-designers-in-noida", flex: 1.2, kind: "path", maxLength: 200 },
// // // //                         ]}
// // // //                         newRow={{ name: "", url: "" }}
// // // //                         addLabel="Add Area"
// // // //                         max={60}
// // // //                         twoUp
// // // //                         emptyHint="No rows: the blog shows its built-in list of cities."
// // // //                     />
// // // //                 </div>
// // // //             </div>

// // // //             <div className={pane("order")}>
// // // //                 {/* Section Builder: add / duplicate / remove / hide custom sections, drag-and-drop order, layout templates */}
// // // //                 <SectionBuilder
// // // //                     customSections={value.customSections}
// // // //                     sectionOrder={value.sectionOrder}
// // // //                     onChange={(next) => onChange({ ...value, ...next })}
// // // //                     baseSections={BLOG_SECTIONS}
// // // //                     scope="blog"
// // // //                     allowBottom={false}
// // // //                     authToken={authToken}
// // // //                 />
// // // //             </div>
// // // //         </div>
// // // //     );
// // // // }




// // // // "use client";
// // // // // Admin panel for the extra sections of a blog post: FAQ accordion, sidebar blocks (with heading tags)
// // // // // and the drag-and-drop section order (desktop and mobile saved separately).
// // // // // Same editors as the city / custom pages. Put at: src/app/components/BlogLayoutEditor.jsx
// // // // //
// // // // // value / onChange work with the state object from  blogSettingsToState()  (see "@/utils/blogSettings").
// // // // import React, { useState } from "react";
// // // // import SectionOrderManager from "@/app/components/SectionOrderManager";
// // // // import { FaqsEditor, LinkRowsEditor } from "@/app/components/CityContentEditor";
// // // // import { BLOG_SECTIONS, MAX_RELATED_BLOGS } from "@/utils/blogSettings";
// // // // import { HEADING_TAG_OPTIONS } from "@/utils/cityContent";

// // // // const TABS = [
// // // //     { id: "faqs", label: "FAQs" },
// // // //     { id: "sidebar", label: "Sidebar" },
// // // //     { id: "order", label: "Section Order" },
// // // // ];

// // // // // blogsList: the published blogs that can be ticked for the sidebar "Related Articles"
// // // // export default function BlogLayoutEditor({ value, onChange, blogsList = [] }) {
// // // //     const [tab, setTab] = useState("faqs");
// // // //     const set = (name, next) => onChange({ ...value, [name]: next });
// // // //     const updateContent = (section, patch) =>
// // // //         onChange({ ...value, content: { ...value.content, [section]: { ...value.content[section], ...patch } } });
// // // //     const pane = (id) => (tab === id ? "" : "d-none");
// // // //     const selectedBlogIds = Array.isArray(value.relatedBlogIds) ? value.relatedBlogIds.map(String) : [];
// // // //     const toggleBlog = (blogId) => {
// // // //         const id = String(blogId);
// // // //         set(
// // // //             "relatedBlogIds",
// // // //             selectedBlogIds.includes(id)
// // // //                 ? selectedBlogIds.filter((selected) => selected !== id)
// // // //                 : (selectedBlogIds.length >= MAX_RELATED_BLOGS ? selectedBlogIds : [...selectedBlogIds, id])
// // // //         );
// // // //     };

// // // //     return (
// // // //         <div>
// // // //             <ul className="nav nav-pills gap-2 mb-4 flex-wrap" role="tablist">
// // // //                 {TABS.map((item) => (
// // // //                     <li className="nav-item" key={item.id}>
// // // //                         <button
// // // //                             type="button"
// // // //                             role="tab"
// // // //                             aria-selected={tab === item.id}
// // // //                             className={`nav-link border ${tab === item.id ? "active fw-bold" : "bg-white text-dark"}`}
// // // //                             onClick={() => setTab(item.id)}
// // // //                         >
// // // //                             {item.label}
// // // //                         </button>
// // // //                     </li>
// // // //                 ))}
// // // //             </ul>

// // // //             <div className={pane("faqs")}>
// // // //                 <FaqsEditor
// // // //                     value={value.content.faqs}
// // // //                     onChange={updateContent}
// // // //                     showAlign={false}
// // // //                     subtitle="Shown as an accordion under the article. If you add no questions, nothing is shown."
// // // //                 />
// // // //             </div>

// // // //             <div className={pane("sidebar")}>
// // // //                 <div className="row">
// // // //                     <div className="col-12">
// // // //                         <div className="card mb-3">
// // // //                             <div className="card-header bg-light">
// // // //                                 <strong>Sidebar: Related Articles</strong>
// // // //                                 <div className="small text-muted">Blogs listed in the sidebar. Tick up to {MAX_RELATED_BLOGS}; if none are ticked, the latest four blogs are shown.</div>
// // // //                             </div>
// // // //                             <div className="card-body">
// // // //                                 <div className="row">
// // // //                                     <div className="mb-0 col-md-9">
// // // //                                         <label className="form-label">Section Heading</label>
// // // //                                         <input className="form-control" maxLength={80} value={value.relatedTitle} onChange={(event) => set("relatedTitle", event.target.value)} />
// // // //                                     </div>
// // // //                                     <div className="mb-0 col-md-3">
// // // //                                         <label className="form-label">Heading Tag</label>
// // // //                                         <select className="form-select" value={value.relatedTitleTag} onChange={(event) => set("relatedTitleTag", event.target.value)}>
// // // //                                             {HEADING_TAG_OPTIONS.map((tag) => (
// // // //                                                 <option key={tag} value={tag}>{tag.toUpperCase()}</option>
// // // //                                             ))}
// // // //                                         </select>
// // // //                                     </div>
// // // //                                     <div className="col-12 mt-3">
// // // //                                         <label className="form-label">Blogs to show ({selectedBlogIds.length}/{MAX_RELATED_BLOGS})</label>
// // // //                                         {blogsList.length ? (
// // // //                                             <div className="row border rounded p-3 mx-0" style={{ maxHeight: "260px", overflowY: "auto" }}>
// // // //                                                 {blogsList.map((blog) => {
// // // //                                                     const checked = selectedBlogIds.includes(String(blog.id));
// // // //                                                     return (
// // // //                                                         <div className="col-md-6 form-check mb-2" key={blog.id}>
// // // //                                                             <input
// // // //                                                                 className="form-check-input"
// // // //                                                                 id={`related-blog-${blog.id}`}
// // // //                                                                 type="checkbox"
// // // //                                                                 checked={checked}
// // // //                                                                 onChange={() => toggleBlog(blog.id)}
// // // //                                                                 disabled={!checked && selectedBlogIds.length >= MAX_RELATED_BLOGS}
// // // //                                                             />
// // // //                                                             <label className="form-check-label" htmlFor={`related-blog-${blog.id}`}>{blog.title || `Blog #${blog.id}`}</label>
// // // //                                                         </div>
// // // //                                                     );
// // // //                                                 })}
// // // //                                             </div>
// // // //                                         ) : <div className="alert alert-light border small mb-0">No published blogs found. The latest four blogs stay in the sidebar.</div>}
// // // //                                         <small className="text-muted">Only published blogs are listed.</small>
// // // //                                     </div>
// // // //                                 </div>
// // // //                             </div>
// // // //                         </div>
// // // //                     </div>

// // // //                     <LinkRowsEditor
// // // //                         title="Sidebar: Service Areas"
// // // //                         subtitle="Links listed in the sidebar. Only internal paths that start with / are used."
// // // //                         sectionTitle={value.serviceAreasTitle}
// // // //                         onSectionTitle={(next) => set("serviceAreasTitle", next)}
// // // //                         sectionTag={value.serviceAreasTitleTag}
// // // //                         onSectionTag={(next) => set("serviceAreasTitleTag", next)}
// // // //                         rows={value.serviceAreasList}
// // // //                         onChange={(rows) => set("serviceAreasList", rows)}
// // // //                         columns={[
// // // //                             { key: "name", label: "City name", placeholder: "City name", flex: 1, maxLength: 80 },
// // // //                             { key: "url", label: "URL", placeholder: "/interior-designers-in-noida", flex: 1.2, kind: "path", maxLength: 200 },
// // // //                         ]}
// // // //                         newRow={{ name: "", url: "" }}
// // // //                         addLabel="Add Area"
// // // //                         max={60}
// // // //                         twoUp
// // // //                         emptyHint="No rows: the blog shows its built-in list of cities."
// // // //                     />
// // // //                 </div>
// // // //             </div>

// // // //             <div className={pane("order")}>
// // // //                 <SectionOrderManager value={value.sectionOrder} onChange={(next) => set("sectionOrder", next)} sections={BLOG_SECTIONS} />
// // // //             </div>
// // // //         </div>
// // // //     );
// // // // }




// // // "use client";
// // // // Admin panel for the extra sections of a blog post: FAQ accordion, sidebar blocks (with heading tags)
// // // // and the drag-and-drop section order (desktop and mobile saved separately).
// // // // Same editors as the city / custom pages. Put at: src/app/components/BlogLayoutEditor.jsx
// // // //
// // // // value / onChange work with the state object from  blogSettingsToState()  (see "@/utils/blogSettings").
// // // import React, { useState } from "react";
// // // import SectionBuilder from "@/app/components/SectionBuilder";
// // // import DeviceVisibilityControls from "@/app/components/DeviceVisibilityControls";
// // // import { FaqsEditor, LinkRowsEditor } from "@/app/components/CityContentEditor";
// // // import { BLOG_SECTIONS, MAX_RELATED_BLOGS } from "@/utils/blogSettings";
// // // import { HEADING_TAG_OPTIONS } from "@/utils/cityContent";

// // // const TABS = [
// // //     { id: "faqs", label: "FAQs" },
// // //     { id: "sidebar", label: "Sidebar" },
// // //     { id: "visibility", label: "Device Visibility" },
// // //     { id: "order", label: "Section Builder" },
// // // ];

// // // // blogsList: the published blogs that can be ticked for the sidebar "Related Articles"
// // // export default function BlogLayoutEditor({ value, onChange, blogsList = [], authToken }) {
// // //     const [tab, setTab] = useState("faqs");
// // //     const set = (name, next) => onChange({ ...value, [name]: next });
// // //     const updateContent = (section, patch) =>
// // //         onChange({ ...value, content: { ...value.content, [section]: { ...value.content[section], ...patch } } });
// // //     const pane = (id) => (tab === id ? "" : "d-none");
// // //     const sectionVisibility = value.sectionVisibility || {};
// // //     const updateVisibility = (key, visibleOn) => set("sectionVisibility", { ...sectionVisibility, [key]: visibleOn });
// // //     const selectedBlogIds = Array.isArray(value.relatedBlogIds) ? value.relatedBlogIds.map(String) : [];
// // //     const toggleBlog = (blogId) => {
// // //         const id = String(blogId);
// // //         set(
// // //             "relatedBlogIds",
// // //             selectedBlogIds.includes(id)
// // //                 ? selectedBlogIds.filter((selected) => selected !== id)
// // //                 : (selectedBlogIds.length >= MAX_RELATED_BLOGS ? selectedBlogIds : [...selectedBlogIds, id])
// // //         );
// // //     };

// // //     return (
// // //         <div>
// // //             <ul className="nav nav-pills gap-2 mb-4 flex-wrap" role="tablist">
// // //                 {TABS.map((item) => (
// // //                     <li className="nav-item" key={item.id}>
// // //                         <button
// // //                             type="button"
// // //                             role="tab"
// // //                             aria-selected={tab === item.id}
// // //                             className={`nav-link border ${tab === item.id ? "active fw-bold" : "bg-white text-dark"}`}
// // //                             onClick={() => setTab(item.id)}
// // //                         >
// // //                             {item.label}
// // //                         </button>
// // //                     </li>
// // //                 ))}
// // //             </ul>

// // //             <div className={pane("faqs")}>
// // //                 <FaqsEditor
// // //                     value={value.content.faqs}
// // //                     onChange={updateContent}
// // //                     showAlign={false}
// // //                     subtitle="Shown as an accordion under the article. If you add no questions, nothing is shown."
// // //                 />
// // //             </div>

// // //             <div className={pane("sidebar")}>
// // //                 <div className="row">
// // //                     <div className="col-12">
// // //                         <div className="card mb-3">
// // //                             <div className="card-header bg-light">
// // //                                 <strong>Sidebar: Related Articles</strong>
// // //                                 <div className="small text-muted">Blogs listed in the sidebar. Tick up to {MAX_RELATED_BLOGS}; if none are ticked, the latest four blogs are shown.</div>
// // //                             </div>
// // //                             <div className="card-body">
// // //                                 <div className="row">
// // //                                     <div className="mb-0 col-md-9">
// // //                                         <label className="form-label">Section Heading</label>
// // //                                         <input className="form-control" maxLength={80} value={value.relatedTitle} onChange={(event) => set("relatedTitle", event.target.value)} />
// // //                                     </div>
// // //                                     <div className="mb-0 col-md-3">
// // //                                         <label className="form-label">Heading Tag</label>
// // //                                         <select className="form-select" value={value.relatedTitleTag} onChange={(event) => set("relatedTitleTag", event.target.value)}>
// // //                                             {HEADING_TAG_OPTIONS.map((tag) => (
// // //                                                 <option key={tag} value={tag}>{tag.toUpperCase()}</option>
// // //                                             ))}
// // //                                         </select>
// // //                                     </div>
// // //                                     <div className="col-12 mt-3">
// // //                                         <label className="form-label">Blogs to show ({selectedBlogIds.length}/{MAX_RELATED_BLOGS})</label>
// // //                                         {blogsList.length ? (
// // //                                             <div className="row border rounded p-3 mx-0" style={{ maxHeight: "260px", overflowY: "auto" }}>
// // //                                                 {blogsList.map((blog) => {
// // //                                                     const checked = selectedBlogIds.includes(String(blog.id));
// // //                                                     return (
// // //                                                         <div className="col-md-6 form-check mb-2" key={blog.id}>
// // //                                                             <input
// // //                                                                 className="form-check-input"
// // //                                                                 id={`related-blog-${blog.id}`}
// // //                                                                 type="checkbox"
// // //                                                                 checked={checked}
// // //                                                                 onChange={() => toggleBlog(blog.id)}
// // //                                                                 disabled={!checked && selectedBlogIds.length >= MAX_RELATED_BLOGS}
// // //                                                             />
// // //                                                             <label className="form-check-label" htmlFor={`related-blog-${blog.id}`}>{blog.title || `Blog #${blog.id}`}</label>
// // //                                                         </div>
// // //                                                     );
// // //                                                 })}
// // //                                             </div>
// // //                                         ) : <div className="alert alert-light border small mb-0">No published blogs found. The latest four blogs stay in the sidebar.</div>}
// // //                                         <small className="text-muted">Only published blogs are listed.</small>
// // //                                     </div>
// // //                                 </div>
// // //                             </div>
// // //                         </div>
// // //                     </div>

// // //                     <LinkRowsEditor
// // //                         title="Sidebar: Service Areas"
// // //                         subtitle="Links listed in the sidebar. Only internal paths that start with / are used."
// // //                         sectionTitle={value.serviceAreasTitle}
// // //                         onSectionTitle={(next) => set("serviceAreasTitle", next)}
// // //                         sectionTag={value.serviceAreasTitleTag}
// // //                         onSectionTag={(next) => set("serviceAreasTitleTag", next)}
// // //                         rows={value.serviceAreasList}
// // //                         onChange={(rows) => set("serviceAreasList", rows)}
// // //                         columns={[
// // //                             { key: "name", label: "City name", placeholder: "City name", flex: 1, maxLength: 80 },
// // //                             { key: "url", label: "URL", placeholder: "/interior-designers-in-noida", flex: 1.2, kind: "path", maxLength: 200 },
// // //                         ]}
// // //                         newRow={{ name: "", url: "" }}
// // //                         addLabel="Add Area"
// // //                         max={60}
// // //                         twoUp
// // //                         emptyHint="No rows: the blog shows its built-in list of cities."
// // //                     />
// // //                 </div>
// // //             </div>

// // //             <div className={pane("visibility")}>
// // //                 <div className="alert alert-info py-2 small">Choose whether each built-in blog section and the article image is shown on desktop, tablet and/or mobile. Existing blogs remain visible on all devices until changed.</div>
// // //                 <div className="row g-3">
// // //                     <div className="col-12 col-lg-6">
// // //                         <div className="border rounded p-3 h-100">
// // //                             <strong className="d-block mb-2">Article featured image</strong>
// // //                             <DeviceVisibilityControls value={value.featuredImageVisibleOn} onChange={(visibleOn) => set("featuredImageVisibleOn", visibleOn)} label="Show featured image on devices" />
// // //                         </div>
// // //                     </div>
// // //                     {BLOG_SECTIONS.map((section) => (
// // //                         <div className="col-12 col-lg-6" key={section.key}>
// // //                             <div className="border rounded p-3 h-100">
// // //                                 <strong className="d-block mb-2">{section.label}</strong>
// // //                                 <DeviceVisibilityControls value={sectionVisibility[section.key]} onChange={(visibleOn) => updateVisibility(section.key, visibleOn)} label="Show section on devices" />
// // //                             </div>
// // //                         </div>
// // //                     ))}
// // //                 </div>
// // //             </div>

// // //             <div className={pane("order")}>
// // //                 {/* Section Builder: add / duplicate / remove / hide custom sections, drag-and-drop order, layout templates */}
// // //                 <SectionBuilder
// // //                     customSections={value.customSections}
// // //                     sectionOrder={value.sectionOrder}
// // //                     onChange={(next) => onChange({ ...value, ...next })}
// // //                     baseSections={BLOG_SECTIONS}
// // //                     scope="blog"
// // //                     allowBottom={false}
// // //                     authToken={authToken}
// // //                 />
// // //             </div>
// // //         </div>
// // //     );
// // // }




// // "use client";
// // // Admin panel for the extra sections of a blog post: FAQ accordion, sidebar blocks (with heading tags)
// // // and the drag-and-drop section order (desktop and mobile saved separately).
// // // Same editors as the city / custom pages. Put at: src/app/components/BlogLayoutEditor.jsx
// // //
// // // value / onChange work with the state object from  blogSettingsToState()  (see "@/utils/blogSettings").
// // import React, { useState } from "react";
// // import SectionBuilder from "@/app/components/SectionBuilder";
// // import DeviceVisibilityControls from "@/app/components/DeviceVisibilityControls";
// // import { FaqsEditor, LinkRowsEditor } from "@/app/components/CityContentEditor";
// // import { BLOG_SECTIONS, MAX_RELATED_BLOGS } from "@/utils/blogSettings";
// // import { HEADING_TAG_OPTIONS } from "@/utils/cityContent";

// // const TABS = [
// //     { id: "faqs", label: "FAQs" },
// //     { id: "sidebar", label: "Sidebar" },
// //     { id: "visibility", label: "Device Visibility" },
// //     { id: "order", label: "Section Builder" },
// // ];

// // // blogsList: the published blogs that can be ticked for the sidebar "Related Articles"
// // export default function BlogLayoutEditor({ value, onChange, blogsList = [], authToken }) {
// //     const [tab, setTab] = useState("faqs");
// //     const set = (name, next) => onChange({ ...value, [name]: next });
// //     const updateContent = (section, patch) =>
// //         onChange({ ...value, content: { ...value.content, [section]: { ...value.content[section], ...patch } } });
// //     const pane = (id) => (tab === id ? "" : "d-none");
// //     const sectionVisibility = value.sectionVisibility || {};
// //     const updateVisibility = (key, visibleOn) => set("sectionVisibility", { ...sectionVisibility, [key]: visibleOn });
// //     const selectedBlogIds = Array.isArray(value.relatedBlogIds) ? value.relatedBlogIds.map(String) : [];
// //     const toggleBlog = (blogId) => {
// //         const id = String(blogId);
// //         set(
// //             "relatedBlogIds",
// //             selectedBlogIds.includes(id)
// //                 ? selectedBlogIds.filter((selected) => selected !== id)
// //                 : (selectedBlogIds.length >= MAX_RELATED_BLOGS ? selectedBlogIds : [...selectedBlogIds, id])
// //         );
// //     };

// //     return (
// //         <div>
// //             <ul className="nav nav-pills gap-2 mb-4 flex-wrap" role="tablist">
// //                 {TABS.map((item) => (
// //                     <li className="nav-item" key={item.id}>
// //                         <button
// //                             type="button"
// //                             role="tab"
// //                             aria-selected={tab === item.id}
// //                             className={`nav-link border ${tab === item.id ? "active fw-bold" : "bg-white text-dark"}`}
// //                             onClick={() => setTab(item.id)}
// //                         >
// //                             {item.label}
// //                         </button>
// //                     </li>
// //                 ))}
// //             </ul>

// //             <div className={pane("faqs")}>
// //                 <FaqsEditor
// //                     value={value.content.faqs}
// //                     onChange={updateContent}
// //                     showAlign={false}
// //                     richText
// //                     subtitle="Shown as an accordion under the article. If you add no questions, nothing is shown."
// //                 />
// //             </div>

// //             <div className={pane("sidebar")}>
// //                 <div className="row">
// //                     <div className="col-12">
// //                         <div className="card mb-3">
// //                             <div className="card-header bg-light">
// //                                 <strong>Sidebar: Related Articles</strong>
// //                                 <div className="small text-muted">Blogs listed in the sidebar. Tick up to {MAX_RELATED_BLOGS}; if none are ticked, the latest blogs from the same category are shown (from all blogs when this blog has no category).</div>
// //                             </div>
// //                             <div className="card-body">
// //                                 <div className="row">
// //                                     <div className="mb-0 col-md-9">
// //                                         <label className="form-label">Section Heading</label>
// //                                         <input className="form-control" maxLength={80} value={value.relatedTitle} onChange={(event) => set("relatedTitle", event.target.value)} />
// //                                     </div>
// //                                     <div className="mb-0 col-md-3">
// //                                         <label className="form-label">Heading Tag</label>
// //                                         <select className="form-select" value={value.relatedTitleTag} onChange={(event) => set("relatedTitleTag", event.target.value)}>
// //                                             {HEADING_TAG_OPTIONS.map((tag) => (
// //                                                 <option key={tag} value={tag}>{tag.toUpperCase()}</option>
// //                                             ))}
// //                                         </select>
// //                                     </div>
// //                                     <div className="col-12 mt-3">
// //                                         <label className="form-label">Blogs to show ({selectedBlogIds.length}/{MAX_RELATED_BLOGS})</label>
// //                                         {blogsList.length ? (
// //                                             <div className="row border rounded p-3 mx-0" style={{ maxHeight: "260px", overflowY: "auto" }}>
// //                                                 {blogsList.map((blog) => {
// //                                                     const checked = selectedBlogIds.includes(String(blog.id));
// //                                                     return (
// //                                                         <div className="col-md-6 form-check mb-2" key={blog.id}>
// //                                                             <input
// //                                                                 className="form-check-input"
// //                                                                 id={`related-blog-${blog.id}`}
// //                                                                 type="checkbox"
// //                                                                 checked={checked}
// //                                                                 onChange={() => toggleBlog(blog.id)}
// //                                                                 disabled={!checked && selectedBlogIds.length >= MAX_RELATED_BLOGS}
// //                                                             />
// //                                                             <label className="form-check-label" htmlFor={`related-blog-${blog.id}`}>{blog.title || `Blog #${blog.id}`}</label>
// //                                                         </div>
// //                                                     );
// //                                                 })}
// //                                             </div>
// //                                         ) : <div className="alert alert-light border small mb-0">No published blogs found. The sidebar picks related blogs automatically.</div>}
// //                                         <small className="text-muted">Only published blogs are listed.</small>
// //                                     </div>
// //                                 </div>
// //                             </div>
// //                         </div>
// //                     </div>

// //                     <LinkRowsEditor
// //                         title="Sidebar: Service Areas"
// //                         subtitle="Links listed in the sidebar. Only internal paths that start with / are used."
// //                         sectionTitle={value.serviceAreasTitle}
// //                         onSectionTitle={(next) => set("serviceAreasTitle", next)}
// //                         sectionTag={value.serviceAreasTitleTag}
// //                         onSectionTag={(next) => set("serviceAreasTitleTag", next)}
// //                         rows={value.serviceAreasList}
// //                         onChange={(rows) => set("serviceAreasList", rows)}
// //                         columns={[
// //                             { key: "name", label: "City name", placeholder: "City name", flex: 1, maxLength: 80 },
// //                             { key: "url", label: "URL", placeholder: "/interior-designers-in-noida", flex: 1.2, kind: "path", maxLength: 200 },
// //                         ]}
// //                         newRow={{ name: "", url: "" }}
// //                         addLabel="Add Area"
// //                         max={60}
// //                         twoUp
// //                         emptyHint="No rows: the blog shows its built-in list of cities."
// //                     />
// //                 </div>
// //             </div>

// //             <div className={pane("visibility")}>
// //                 <div className="alert alert-info py-2 small">Choose whether each built-in blog section and the article image is shown on desktop, tablet and/or mobile. Existing blogs remain visible on all devices until changed.</div>
// //                 <div className="row g-3">
// //                     <div className="col-12 col-lg-6">
// //                         <div className="border rounded p-3 h-100">
// //                             <strong className="d-block mb-2">Article featured image</strong>
// //                             <DeviceVisibilityControls value={value.featuredImageVisibleOn} onChange={(visibleOn) => set("featuredImageVisibleOn", visibleOn)} label="Show featured image on devices" />
// //                         </div>
// //                     </div>
// //                     {BLOG_SECTIONS.map((section) => (
// //                         <div className="col-12 col-lg-6" key={section.key}>
// //                             <div className="border rounded p-3 h-100">
// //                                 <strong className="d-block mb-2">{section.label}</strong>
// //                                 <DeviceVisibilityControls value={sectionVisibility[section.key]} onChange={(visibleOn) => updateVisibility(section.key, visibleOn)} label="Show section on devices" />
// //                             </div>
// //                         </div>
// //                     ))}
// //                 </div>
// //             </div>

// //             <div className={pane("order")}>
// //                 {/* Section Builder: add / duplicate / remove / hide custom sections, drag-and-drop order, layout templates */}
// //                 <SectionBuilder
// //                     customSections={value.customSections}
// //                     sectionOrder={value.sectionOrder}
// //                     onChange={(next) => onChange({ ...value, ...next })}
// //                     baseSections={BLOG_SECTIONS}
// //                     scope="blog"
// //                     allowBottom={false}
// //                     authToken={authToken}
// //                 />
// //             </div>
// //         </div>
// //     );
// // }



// "use client";
// // Admin panel for the extra sections of a blog post: FAQ accordion, sidebar blocks (with heading tags)
// // and the drag-and-drop section order (desktop and mobile saved separately).
// // Same editors as the city / custom pages. Put at: src/app/components/BlogLayoutEditor.jsx
// //
// // value / onChange work with the state object from  blogSettingsToState()  (see "@/utils/blogSettings").
// import React, { useState } from "react";
// import SectionBuilder from "@/app/components/SectionBuilder";
// import DeviceVisibilityControls from "@/app/components/DeviceVisibilityControls";
// import { FaqsEditor, LinkRowsEditor } from "@/app/components/CityContentEditor";
// import { BLOG_SECTIONS, MAX_RELATED_BLOGS, BLOG_HEADER_BLOCKS, BLOG_META_ITEMS, normalizeBlogHeader, getBlogSections, metaSectionKey } from "@/utils/blogSettings";
// import { HEADING_TAG_OPTIONS } from "@/utils/cityContent";

// const TABS = [
//     { id: "header", label: "Title, Author & Social" },
//     { id: "faqs", label: "FAQs" },
//     { id: "sidebar", label: "Sidebar" },
//     { id: "visibility", label: "Device Visibility" },
//     { id: "order", label: "Section Builder" },
// ];

// // blogsList: the published blogs that can be ticked for the sidebar "Related Articles"
// export default function BlogLayoutEditor({ value, onChange, blogsList = [], authToken }) {
//     const [tab, setTab] = useState("faqs");
//     const set = (name, next) => onChange({ ...value, [name]: next });
//     const updateContent = (section, patch) =>
//         onChange({ ...value, content: { ...value.content, [section]: { ...value.content[section], ...patch } } });
//     const pane = (id) => (tab === id ? "" : "d-none");
//     const header = normalizeBlogHeader(value.header);
//     const setHeader = (patch) => set("header", { ...header, ...patch });
//     const orderList = (name, items, extra) => header[name].map((key, index) => {
//         const label = items.find((item) => item.key === key)?.label;
//         const move = (step) => {
//             const next = [...header[name]];
//             [next[index], next[index + step]] = [next[index + step], next[index]];
//             setHeader({ [name]: next });
//         };
//         return (
//             <div className="d-flex align-items-center justify-content-between gap-2 border rounded px-3 py-2 mb-2" key={key}>
//                 <span>{label}</span>
//                 <span className="d-flex align-items-center gap-1">
//                     {extra?.(key)}
//                     <button type="button" className="btn btn-sm btn-outline-secondary" aria-label={`Move ${label} up`} disabled={index === 0} onClick={() => move(-1)}>↑</button>
//                     <button type="button" className="btn btn-sm btn-outline-secondary" aria-label={`Move ${label} down`} disabled={index === header[name].length - 1} onClick={() => move(1)}>↓</button>
//                 </span>
//             </div>
//         );
//     });
//     // a newly moved item starts just above the article; drag it from there
//     const setPlacement = (key, place) => {
//         const id = metaSectionKey(key);
//         const insert = (order = []) => {
//             const rest = order.filter((item) => item !== id);
//             if (place !== "header") rest.splice(Math.max(0, rest.indexOf("main")), 0, id);
//             return rest;
//         };
//         onChange({
//             ...value,
//             header: { ...header, placement: { ...header.placement, [key]: place } },
//             sectionOrder: { desktop: insert(value.sectionOrder?.desktop), mobile: insert(value.sectionOrder?.mobile) },
//         });
//     };
//     const sectionVisibility = value.sectionVisibility || {};
//     const updateVisibility = (key, visibleOn) => set("sectionVisibility", { ...sectionVisibility, [key]: visibleOn });
//     const selectedBlogIds = Array.isArray(value.relatedBlogIds) ? value.relatedBlogIds.map(String) : [];
//     const toggleBlog = (blogId) => {
//         const id = String(blogId);
//         set(
//             "relatedBlogIds",
//             selectedBlogIds.includes(id)
//                 ? selectedBlogIds.filter((selected) => selected !== id)
//                 : (selectedBlogIds.length >= MAX_RELATED_BLOGS ? selectedBlogIds : [...selectedBlogIds, id])
//         );
//     };

//     return (
//         <div>
//             <ul className="nav nav-pills gap-2 mb-4 flex-wrap" role="tablist">
//                 {TABS.map((item) => (
//                     <li className="nav-item" key={item.id}>
//                         <button
//                             type="button"
//                             role="tab"
//                             aria-selected={tab === item.id}
//                             className={`nav-link border ${tab === item.id ? "active fw-bold" : "bg-white text-dark"}`}
//                             onClick={() => setTab(item.id)}
//                         >
//                             {item.label}
//                         </button>
//                     </li>
//                 ))}
//             </ul>

//             <div className={pane("header")}>
//                 <label className="form-label">Order, top to bottom</label>
//                 {orderList("order", BLOG_HEADER_BLOCKS)}

//                 <label className="form-label mt-3">Order of author, date and social icons</label>
//                 {orderList("metaOrder", BLOG_META_ITEMS)}
//                 <div className="small text-muted mb-2">In one row, top of the list is on the left. When stacked, it is on top.</div>

//                 <div className="d-flex flex-wrap gap-4">
//                     {BLOG_META_ITEMS.map((item) => (
//                         <label className="form-check" key={item.key}>
//                             <input type="checkbox" className="form-check-input" checked={header[item.showKey]} onChange={(event) => setHeader({ [item.showKey]: event.target.checked })} />
//                             <span className="form-check-label">Show {item.label.toLowerCase()}</span>
//                         </label>
//                     ))}
//                     <label className="form-check">
//                         <input type="checkbox" className="form-check-input" checked={header.metaStacked} onChange={(event) => setHeader({ metaStacked: event.target.checked })} />
//                         <span className="form-check-label">Stack them on separate lines</span>
//                     </label>
//                 </div>
//             </div>
//             <div className={pane("faqs")}>
//                 <FaqsEditor
//                     value={value.content.faqs}
//                     onChange={updateContent}
//                     showAlign={false}
//                     richText
//                     subtitle="Shown as an accordion under the article. If you add no questions, nothing is shown."
//                 />
//             </div>

//             <div className={pane("sidebar")}>
//                 <div className="row">
//                     <div className="col-12">
//                         <div className="card mb-3">
//                             <div className="card-header bg-light">
//                                 <strong>Sidebar: Related Articles</strong>
//                                 <div className="small text-muted">Blogs listed in the sidebar. Tick up to {MAX_RELATED_BLOGS}; if none are ticked, the latest blogs from the same category are shown (from all blogs when this blog has no category).</div>
//                             </div>
//                             <div className="card-body">
//                                 <div className="row">
//                                     <div className="mb-0 col-md-9">
//                                         <label className="form-label">Section Heading</label>
//                                         <input className="form-control" maxLength={80} value={value.relatedTitle} onChange={(event) => set("relatedTitle", event.target.value)} />
//                                     </div>
//                                     <div className="mb-0 col-md-3">
//                                         <label className="form-label">Heading Tag</label>
//                                         <select className="form-select" value={value.relatedTitleTag} onChange={(event) => set("relatedTitleTag", event.target.value)}>
//                                             {HEADING_TAG_OPTIONS.map((tag) => (
//                                                 <option key={tag} value={tag}>{tag.toUpperCase()}</option>
//                                             ))}
//                                         </select>
//                                     </div>
//                                     <div className="col-12 mt-3">
//                                         <label className="form-label">Blogs to show ({selectedBlogIds.length}/{MAX_RELATED_BLOGS})</label>
//                                         {blogsList.length ? (
//                                             <div className="row border rounded p-3 mx-0" style={{ maxHeight: "260px", overflowY: "auto" }}>
//                                                 {blogsList.map((blog) => {
//                                                     const checked = selectedBlogIds.includes(String(blog.id));
//                                                     return (
//                                                         <div className="col-md-6 form-check mb-2" key={blog.id}>
//                                                             <input
//                                                                 className="form-check-input"
//                                                                 id={`related-blog-${blog.id}`}
//                                                                 type="checkbox"
//                                                                 checked={checked}
//                                                                 onChange={() => toggleBlog(blog.id)}
//                                                                 disabled={!checked && selectedBlogIds.length >= MAX_RELATED_BLOGS}
//                                                             />
//                                                             <label className="form-check-label" htmlFor={`related-blog-${blog.id}`}>{blog.title || `Blog #${blog.id}`}</label>
//                                                         </div>
//                                                     );
//                                                 })}
//                                             </div>
//                                         ) : <div className="alert alert-light border small mb-0">No published blogs found. The sidebar picks related blogs automatically.</div>}
//                                         <small className="text-muted">Only published blogs are listed.</small>
//                                     </div>
//                                 </div>
//                             </div>
//                         </div>
//                     </div>

//                     <LinkRowsEditor
//                         title="Sidebar: Service Areas"
//                         subtitle="Links listed in the sidebar. Only internal paths that start with / are used."
//                         sectionTitle={value.serviceAreasTitle}
//                         onSectionTitle={(next) => set("serviceAreasTitle", next)}
//                         sectionTag={value.serviceAreasTitleTag}
//                         onSectionTag={(next) => set("serviceAreasTitleTag", next)}
//                         rows={value.serviceAreasList}
//                         onChange={(rows) => set("serviceAreasList", rows)}
//                         columns={[
//                             { key: "name", label: "City name", placeholder: "City name", flex: 1, maxLength: 80 },
//                             { key: "url", label: "URL", placeholder: "/interior-designers-in-noida", flex: 1.2, kind: "path", maxLength: 200 },
//                         ]}
//                         newRow={{ name: "", url: "" }}
//                         addLabel="Add Area"
//                         max={60}
//                         twoUp
//                         emptyHint="No rows: the blog shows its built-in list of cities."
//                     />
//                 </div>
//             </div>

//             <div className={pane("visibility")}>
//                 <div className="alert alert-info py-2 small">Choose whether each built-in blog section and the article image is shown on desktop, tablet and/or mobile. Existing blogs remain visible on all devices until changed.</div>
//                 <div className="row g-3">
//                     <div className="col-12 col-lg-6">
//                         <div className="border rounded p-3 h-100">
//                             <strong className="d-block mb-2">Article featured image</strong>
//                             <DeviceVisibilityControls value={value.featuredImageVisibleOn} onChange={(visibleOn) => set("featuredImageVisibleOn", visibleOn)} label="Show featured image on devices" />
//                         </div>
//                     </div>
//                     {BLOG_SECTIONS.map((section) => (
//                         <div className="col-12 col-lg-6" key={section.key}>
//                             <div className="border rounded p-3 h-100">
//                                 <strong className="d-block mb-2">{section.label}</strong>
//                                 <DeviceVisibilityControls value={sectionVisibility[section.key]} onChange={(visibleOn) => updateVisibility(section.key, visibleOn)} label="Show section on devices" />
//                             </div>
//                         </div>
//                     ))}
//                 </div>
//             </div>

//             <div className={pane("order")}>
//                 {/* Section Builder: add / duplicate / remove / hide custom sections, drag-and-drop order, layout templates */}
//                 <div className="border rounded p-3 mb-3">
//                     <strong className="d-block mb-2">Where to show author, date and social icons</strong>
//                     <div className="row g-2">
//                         {BLOG_META_ITEMS.map((item) => (
//                             <div className="col-md-4" key={item.key}>
//                                 <label className="form-label">{item.label}</label>
//                                 <select className="form-select" value={header.placement[item.key]} onChange={(event) => setPlacement(item.key, event.target.value)}>
//                                     <option value="header">Under the title (default)</option>
//                                     <option value="main">Own section: main column</option>
//                                     <option value="sidebar">Own section: sidebar</option>
//                                 </select>
//                             </div>
//                         ))}
//                     </div>
//                     <div className="small text-muted mt-2">An item set to its own section appears in the list below. Drag it to any position in that column.</div>
//                 </div>
//                 <SectionBuilder
//                     customSections={value.customSections}
//                     sectionOrder={value.sectionOrder}
//                     onChange={(next) => onChange({ ...value, ...next })}
//                     baseSections={getBlogSections(header)}
//                     scope="blog"
//                     allowBottom={false}
//                     authToken={authToken}
//                 />
//             </div>
//         </div>
//     );
// }






"use client";
// Admin panel for the extra sections of a blog post: FAQ accordion, sidebar blocks (with heading tags)
// and the drag-and-drop section order (desktop and mobile saved separately).
// Same editors as the city / custom pages. Put at: src/app/components/BlogLayoutEditor.jsx
//
// value / onChange work with the state object from  blogSettingsToState()  (see "@/utils/blogSettings").
import React, { useState } from "react";
import SectionBuilder from "@/app/components/SectionBuilder";
import DeviceVisibilityControls from "@/app/components/DeviceVisibilityControls";
import { FaqsEditor, LinkRowsEditor } from "@/app/components/CityContentEditor";
import { BLOG_SECTIONS, MAX_RELATED_BLOGS, BLOG_HEADER_BLOCKS, BLOG_META_ITEMS, normalizeBlogHeader, getBlogSections, metaSectionKey, BANNER_SECTION_KEY } from "@/utils/blogSettings";
import { HEADING_TAG_OPTIONS } from "@/utils/cityContent";

const TABS = [
    { id: "header", label: "Title, Author & Social" },
    { id: "faqs", label: "FAQs" },
    { id: "sidebar", label: "Sidebar" },
    { id: "visibility", label: "Device Visibility" },
    { id: "order", label: "Section Builder" },
];

// blogsList: the published blogs that can be ticked for the sidebar "Related Articles"
export default function BlogLayoutEditor({ value, onChange, blogsList = [], authToken }) {
    const [tab, setTab] = useState("faqs");
    const set = (name, next) => onChange({ ...value, [name]: next });
    const updateContent = (section, patch) =>
        onChange({ ...value, content: { ...value.content, [section]: { ...value.content[section], ...patch } } });
    const pane = (id) => (tab === id ? "" : "d-none");
    const header = normalizeBlogHeader(value.header);
    const setHeader = (patch) => set("header", { ...header, ...patch });
    const orderList = (name, items, extra) => header[name].map((key, index) => {
        const label = items.find((item) => item.key === key)?.label;
        const move = (step) => {
            const next = [...header[name]];
            [next[index], next[index + step]] = [next[index + step], next[index]];
            setHeader({ [name]: next });
        };
        return (
            <div className="d-flex align-items-center justify-content-between gap-2 border rounded px-3 py-2 mb-2" key={key}>
                <span>{label}</span>
                <span className="d-flex align-items-center gap-1">
                    {extra?.(key)}
                    <button type="button" className="btn btn-sm btn-outline-secondary" aria-label={`Move ${label} up`} disabled={index === 0} onClick={() => move(-1)}>↑</button>
                    <button type="button" className="btn btn-sm btn-outline-secondary" aria-label={`Move ${label} down`} disabled={index === header[name].length - 1} onClick={() => move(1)}>↓</button>
                </span>
            </div>
        );
    });
    // a newly moved item starts just above the article; drag it from there
    const setPlacement = (key, place) => {
        const id = key === BANNER_SECTION_KEY ? BANNER_SECTION_KEY : metaSectionKey(key);
        const insert = (order = []) => {
            const rest = order.filter((item) => item !== id);
            if (place !== "header") rest.splice(Math.max(0, rest.indexOf("main")), 0, id);
            return rest;
        };
        onChange({
            ...value,
            header: { ...header, placement: { ...header.placement, [key]: place } },
            sectionOrder: { desktop: insert(value.sectionOrder?.desktop), mobile: insert(value.sectionOrder?.mobile) },
        });
    };
    const sectionVisibility = value.sectionVisibility || {};
    const updateVisibility = (key, visibleOn) => set("sectionVisibility", { ...sectionVisibility, [key]: visibleOn });
    const selectedBlogIds = Array.isArray(value.relatedBlogIds) ? value.relatedBlogIds.map(String) : [];
    const toggleBlog = (blogId) => {
        const id = String(blogId);
        set(
            "relatedBlogIds",
            selectedBlogIds.includes(id)
                ? selectedBlogIds.filter((selected) => selected !== id)
                : (selectedBlogIds.length >= MAX_RELATED_BLOGS ? selectedBlogIds : [...selectedBlogIds, id])
        );
    };

    return (
        <div>
            <ul className="nav nav-pills gap-2 mb-4 flex-wrap" role="tablist">
                {TABS.map((item) => (
                    <li className="nav-item" key={item.id}>
                        <button
                            type="button"
                            role="tab"
                            aria-selected={tab === item.id}
                            className={`nav-link border ${tab === item.id ? "active fw-bold" : "bg-white text-dark"}`}
                            onClick={() => setTab(item.id)}
                        >
                            {item.label}
                        </button>
                    </li>
                ))}
            </ul>

            <div className={pane("header")}>
                <label className="form-label">Order, top to bottom</label>
                {orderList("order", BLOG_HEADER_BLOCKS)}

                <label className="form-label mt-3">Order of author, date and social icons</label>
                {orderList("metaOrder", BLOG_META_ITEMS)}
                <div className="small text-muted mb-2">In one row, top of the list is on the left. When stacked, it is on top.</div>

                <div className="d-flex flex-wrap gap-4">
                    {BLOG_META_ITEMS.map((item) => (
                        <label className="form-check" key={item.key}>
                            <input type="checkbox" className="form-check-input" checked={header[item.showKey]} onChange={(event) => setHeader({ [item.showKey]: event.target.checked })} />
                            <span className="form-check-label">Show {item.label.toLowerCase()}</span>
                        </label>
                    ))}
                    <label className="form-check">
                        <input type="checkbox" className="form-check-input" checked={header.metaStacked} onChange={(event) => setHeader({ metaStacked: event.target.checked })} />
                        <span className="form-check-label">Stack them on separate lines</span>
                    </label>
                </div>
            </div>
            <div className={pane("faqs")}>
                <FaqsEditor
                    value={value.content.faqs}
                    onChange={updateContent}
                    showAlign={false}
                    richText
                    subtitle="Shown as an accordion under the article. If you add no questions, nothing is shown."
                />
            </div>

            <div className={pane("sidebar")}>
                <div className="row">
                    <div className="col-12">
                        <div className="card mb-3">
                            <div className="card-header bg-light">
                                <strong>Sidebar: Related Articles</strong>
                                <div className="small text-muted">Blogs listed in the sidebar. Tick up to {MAX_RELATED_BLOGS}; if none are ticked, the latest blogs from the same category are shown (from all blogs when this blog has no category).</div>
                            </div>
                            <div className="card-body">
                                <div className="row">
                                    <div className="mb-0 col-md-9">
                                        <label className="form-label">Section Heading</label>
                                        <input className="form-control" maxLength={80} value={value.relatedTitle} onChange={(event) => set("relatedTitle", event.target.value)} />
                                    </div>
                                    <div className="mb-0 col-md-3">
                                        <label className="form-label">Heading Tag</label>
                                        <select className="form-select" value={value.relatedTitleTag} onChange={(event) => set("relatedTitleTag", event.target.value)}>
                                            {HEADING_TAG_OPTIONS.map((tag) => (
                                                <option key={tag} value={tag}>{tag.toUpperCase()}</option>
                                            ))}
                                        </select>
                                    </div>
                                    <div className="col-12 mt-3">
                                        <label className="form-label">Blogs to show ({selectedBlogIds.length}/{MAX_RELATED_BLOGS})</label>
                                        {blogsList.length ? (
                                            <div className="row border rounded p-3 mx-0" style={{ maxHeight: "260px", overflowY: "auto" }}>
                                                {blogsList.map((blog) => {
                                                    const checked = selectedBlogIds.includes(String(blog.id));
                                                    return (
                                                        <div className="col-md-6 form-check mb-2" key={blog.id}>
                                                            <input
                                                                className="form-check-input"
                                                                id={`related-blog-${blog.id}`}
                                                                type="checkbox"
                                                                checked={checked}
                                                                onChange={() => toggleBlog(blog.id)}
                                                                disabled={!checked && selectedBlogIds.length >= MAX_RELATED_BLOGS}
                                                            />
                                                            <label className="form-check-label" htmlFor={`related-blog-${blog.id}`}>{blog.title || `Blog #${blog.id}`}</label>
                                                        </div>
                                                    );
                                                })}
                                            </div>
                                        ) : <div className="alert alert-light border small mb-0">No published blogs found. The sidebar picks related blogs automatically.</div>}
                                        <small className="text-muted">Only published blogs are listed.</small>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <LinkRowsEditor
                        title="Sidebar: Service Areas"
                        subtitle="Links listed in the sidebar. Only internal paths that start with / are used."
                        sectionTitle={value.serviceAreasTitle}
                        onSectionTitle={(next) => set("serviceAreasTitle", next)}
                        sectionTag={value.serviceAreasTitleTag}
                        onSectionTag={(next) => set("serviceAreasTitleTag", next)}
                        rows={value.serviceAreasList}
                        onChange={(rows) => set("serviceAreasList", rows)}
                        columns={[
                            { key: "name", label: "City name", placeholder: "City name", flex: 1, maxLength: 80 },
                            { key: "url", label: "URL", placeholder: "/interior-designers-in-noida", flex: 1.2, kind: "path", maxLength: 200 },
                        ]}
                        newRow={{ name: "", url: "" }}
                        addLabel="Add Area"
                        max={60}
                        twoUp
                        emptyHint="No rows: the blog shows its built-in list of cities."
                    />
                </div>
            </div>

            <div className={pane("visibility")}>
                <div className="alert alert-info py-2 small">Choose whether each built-in blog section and the article image is shown on desktop, tablet and/or mobile. Existing blogs remain visible on all devices until changed.</div>
                <div className="row g-3">
                    <div className="col-12 col-lg-6">
                        <div className="border rounded p-3 h-100">
                            <strong className="d-block mb-2">Article featured image</strong>
                            <DeviceVisibilityControls value={value.featuredImageVisibleOn} onChange={(visibleOn) => set("featuredImageVisibleOn", visibleOn)} label="Show featured image on devices" />
                        </div>
                    </div>
                    {BLOG_SECTIONS.map((section) => (
                        <div className="col-12 col-lg-6" key={section.key}>
                            <div className="border rounded p-3 h-100">
                                <strong className="d-block mb-2">{section.label}</strong>
                                <DeviceVisibilityControls value={sectionVisibility[section.key]} onChange={(visibleOn) => updateVisibility(section.key, visibleOn)} label="Show section on devices" />
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            <div className={pane("order")}>
                {/* Section Builder: add / duplicate / remove / hide custom sections, drag-and-drop order, layout templates */}
                <div className="border rounded p-3 mb-3">
                    <strong className="d-block mb-2">Where to show the banner, author, date and social icons</strong>
                    <div className="row g-2">
                        <div className="col-md-3">
                            <label className="form-label">Banner / featured image</label>
                            <select className="form-select" value={header.placement[BANNER_SECTION_KEY]} onChange={(event) => setPlacement(BANNER_SECTION_KEY, event.target.value)}>
                                <option value="header">Inside the article (default)</option>
                                <option value="main">Own section: main column</option>
                                <option value="sidebar">Own section: sidebar</option>
                            </select>
                        </div>
                        {BLOG_META_ITEMS.map((item) => (
                            <div className="col-md-3" key={item.key}>
                                <label className="form-label">{item.label}</label>
                                <select className="form-select" value={header.placement[item.key]} onChange={(event) => setPlacement(item.key, event.target.value)}>
                                    <option value="header">Under the title (default)</option>
                                    <option value="main">Own section: main column</option>
                                    <option value="sidebar">Own section: sidebar</option>
                                </select>
                            </div>
                        ))}
                    </div>
                    <div className="small text-muted mt-2">An item set to its own section appears in the list below. Drag it to any position in that column.</div>
                </div>
                <SectionBuilder
                    customSections={value.customSections}
                    sectionOrder={value.sectionOrder}
                    onChange={(next) => onChange({ ...value, ...next })}
                    baseSections={getBlogSections(header)}
                    scope="blog"
                    allowBottom={false}
                    authToken={authToken}
                />
            </div>
        </div>
    );
}
