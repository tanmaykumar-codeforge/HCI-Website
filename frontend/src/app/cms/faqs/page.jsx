// // // "use client";
// // // import React, { useState, useEffect, useCallback } from "react";
// // // import { useSelector } from "react-redux";
// // // import AuthMainLayout from "../../layouts/auth/AuthMainLayout";
// // // import api from "@/utils/api";
// // // import { toast } from "react-toastify";
// // // import { getCmsAccess, getDeletePermissionMessage } from "@/utils/cmsAccess";
// // // import ManageSeoButton from "@/app/components/ManageSeoButton";



// // // const CmsHowItsWorks = () => {
// // //     const user = useSelector((state) => state.auth.user);
// // //     const authToken = useSelector((state) => state.auth.authToken);
// // //     const { canDelete } = getCmsAccess(user);
// // //     const [pagesList, setPagesList] = useState([]);
// // //     const [loading, setLoading] = useState(false);
// // //     const [formData, setFormData] = useState({
// // //         title: "",
// // //         description: "",
// // //         designation: "",
// // //         image: null,
// // //         item_index: null,
// // //     });
// // //     const [selectedId, setSelectedId] = useState(null);

// // //     const fetchContentManagerPages = useCallback(async () => {
// // //         try {
// // //             const response = await api.get('/cms-content/faqs', {
// // //                 headers: {
// // //                     Authorization: `Bearer ${authToken}`, // Send auth token
// // //                 },
// // //             });

// // //             if (response.data?.length > 0) {
// // //                 setPagesList(response.data);
// // //                 setLoading(false);
// // //             }


// // //         } catch (err) {
// // //             toast.error(err.message || "Failed to fetch data. Please try again.");
// // //             setLoading(false);
// // //         }
// // //     }, [authToken]);

// // //     useEffect(() => {
// // //         fetchContentManagerPages();
// // //     }, [fetchContentManagerPages]);

// // //     // Handle input change for text fields and image
// // //     const handleInputChange = (e) => {
// // //         const { name, value, files } = e.target;
// // //         if (name === "image" && files.length > 0) {
// // //             setFormData((prevData) => ({ ...prevData, [name]: files[0] }));
// // //         } else {
// // //             setFormData((prevData) => ({ ...prevData, [name]: value }));
// // //         }
// // //     };

// // //     // Handle form submission
// // //     const handleEditSubmit = async (e) => {
// // //         e.preventDefault();

// // //         const formDataToSend = new FormData();
// // //         formDataToSend.append("title", formData.title);
// // //         formDataToSend.append("description", formData.description);
// // //         formDataToSend.append("item_index", formData.item_index);
// // //         formDataToSend.append("designation", formData.designation);
// // //         if (formData.image) {
// // //             formDataToSend.append("json_content[mid_image]", formData.image);
// // //         }

// // //         try {
// // //             // Send POST request to save form data
// // //             const response = await api.patch(`/cms-content/update-with-image/${selectedId}`, formDataToSend, {
// // //                 headers: {
// // //                     "Content-Type": "multipart/form-data",
// // //                     Authorization: `Bearer ${authToken}`, // Send auth token
// // //                 },
// // //             });

// // //             // Handle success response
// // //             if (response.status === 200) {
// // //                 fetchContentManagerPages();
// // //                 toast.success("Form submitted successfully.");
// // //                 setFormData({
// // //                     title: "",
// // //                     description: "",
// // //                     designation: "",
// // //                     image: null,
// // //                 });

// // //                 // Close modal
// // //                 document.getElementById('editNewpageModalClose').click();

// // //             } else {
// // //                 toast.error("Error submitting form. Please try again.");
// // //             }
// // //         } catch (error) {
// // //             toast.error(error.message ?? "Error submitting form. Please try again.");
// // //             console.error("Error:", error);
// // //         }
// // //     };

// // //     const handleAddSubmit = async (e) => {
// // //         e.preventDefault();

// // //         const formDataToSend = new FormData();
// // //         formDataToSend.append("title", formData.title);
// // //         formDataToSend.append("description", formData.description);
// // //         formDataToSend.append("designation", formData.designation);
// // //         if (formData.image) {
// // //             formDataToSend.append("image", formData.image);
// // //         }

// // //         try {
// // //             // Send POST request to save form data
// // //             const response = await api.post(`/cms-content/faqs`, formDataToSend, {
// // //                 headers: {
// // //                     "Content-Type": "multipart/form-data",
// // //                     Authorization: `Bearer ${authToken}`, // Send auth token
// // //                 },
// // //             });

// // //             // Handle success response
// // //             if (response.status === 201) {
// // //                 fetchContentManagerPages();
// // //                 toast.success("Form submitted successfully.");
// // //                 setFormData({
// // //                     title: "",
// // //                     description: "",
// // //                     designation: "",
// // //                     image: null,
// // //                 });

// // //                 // Close modal
// // //                 document.getElementById('addNewpageModalClose').click();

// // //             } else {
// // //                 toast.error("Error submitting form. Please try again.");
// // //             }
// // //         } catch (error) {
// // //             toast.error(error.message ?? "Error submitting form. Please try again.");
// // //             console.error("Error:", error);
// // //         }
// // //     };

// // //     // Set form data when edit button is clicked
// // //     const handleEditClick = (item, index) => {
// // //         setSelectedId(item.id);
// // //         setFormData({
// // //             title: item?.json_content?.title,
// // //             description: item?.json_content?.description,
// // //             designation: item?.json_content?.designation,
// // //             image: null, // Reset image field
// // //             item_index: index,
// // //         });
// // //     };

// // //     const deleteHandler = async (id) => {
// // //         if (!canDelete) {
// // //             toast.error(getDeletePermissionMessage("this FAQ"));
// // //             return;
// // //         }

// // //         if (window.confirm("Are you sure you want to delete this team?")) {
// // //             try {
// // //                 const response = await api.delete(`/cms-content/${id}`, {
// // //                     headers: {
// // //                         Authorization: `Bearer ${authToken}`, // Send auth token
// // //                     },
// // //                 });

// // //                 if (response.status === 200) {
// // //                     fetchContentManagerPages();
// // //                 } else {
// // //                     toast.error("Failed to delete team. Please try again.");
// // //                 }
// // //             } catch (error) {
// // //                 toast.error("Failed to delete team. Please try again.");
// // //                 console.error("Error:", error);
// // //             }
// // //         }
// // //     };


// // //     return (
// // //         <AuthMainLayout>
// // //             <div className="container my-5">
// // //                 <h1 className="mb-4 text-center">FAQS</h1>
// // //                 <div className="d-flex justify-content-end mb-3"><ManageSeoButton route="/faq" /></div>
// // //                 <div className="d-flex justify-content-end mb-3">
// // //                     <button
// // //                         onClick={() => setFormData({ title: "", description: "", writer_name: "", published_on: "", image: null })}
// // //                         type="button"
// // //                         className="btn btn-primary"
// // //                         data-bs-toggle="modal"
// // //                         data-bs-target="#addNewpageModal"
// // //                     >
// // //                         Add New
// // //                     </button>
// // //                 </div>
// // //                 {loading ? (
// // //                     <div className="text-center">Loading...</div>
// // //                 ) : (
// // //                     <div className="table-responsive">
// // //                         <table
// // //                             id="usersTable"
// // //                             className="table display table-striped table-bordered"
// // //                             style={{ width: "100%" }}
// // //                         >
// // //                             <thead>
// // //                                 <tr>
// // //                                     <th>SN</th>
// // //                                     <th>Question</th>
// // //                                     <th width="50%">Answer</th>
// // //                                      <th width="20%">Actions</th>
// // //                                 </tr>
// // //                             </thead>
// // //                             <tbody>
// // //                                 {pagesList && pagesList?.map((item, index) => (
// // //                                     <tr key={index}>
// // //                                         <td>{index + 1}</td>
// // //                                         <td>{item?.json_content?.title}</td>
// // //                                         <td>{item?.json_content?.description}</td>
                                        
// // //                                         <td>
// // //                                             <button onClick={() => handleEditClick(item, index)} type="button" className="read_morebtn" data-bs-toggle="modal" data-bs-target="#editNewpageModal">
// // //                                                 Edit
// // //                                             </button>
// // //                                             {canDelete && <button className="ms-2 btn btn-danger" onClick={() => deleteHandler(item.id)}>Delete</button>}
// // //                                         </td>
// // //                                     </tr>
// // //                                 ))}
// // //                             </tbody>
// // //                         </table>
// // //                     </div>
// // //                 )}
// // //             </div>

// // //             <div className="modal fade" id="addNewpageModal" tabIndex="-1" aria-labelledby="exampleModalLabel" aria-hidden="true">
// // //                 <div className="modal-dialog">
// // //                     <div className="modal-content">
// // //                         <div className="modal-header">
// // //                             <h1 className="modal-title fs-5" id="exampleModalLabel">Add New</h1>
// // //                             <button type="button" className="btn-close" id="addNewpageModalClose" data-bs-dismiss="modal" aria-label="Close"></button>
// // //                         </div>
// // //                         <form onSubmit={handleAddSubmit}>
// // //                             <div className="modal-body row">

// // //                                 <div className="mb-3 col-md-12">
// // //                                     <label className="form-label">Question</label>
// // //                                     <input
// // //                                         type="text"
// // //                                         className="form-control"
// // //                                         name="title"
// // //                                         placeholder="Title"
// // //                                         value={formData.title}
// // //                                         onChange={handleInputChange}
// // //                                         required
// // //                                     />
// // //                                 </div>
// // //                                 <div className="mb-3 col-md-12">
// // //                                     <label className="form-label">Answer</label>
// // //                                     <textarea
// // //                                         rows="5"
// // //                                         type="text"
// // //                                         className="form-control"
// // //                                         name="description"
// // //                                         placeholder="Description"
// // //                                         value={formData.description}
// // //                                         onChange={handleInputChange}
// // //                                         required
// // //                                     ></textarea>
// // //                                 </div>

// // //                                 {/* <div className="mb-3 col-md-12">
// // //                                     <label className="form-label">Designation</label>
// // //                                     <input
// // //                                         type="text"
// // //                                         className="form-control"
// // //                                         name="designation"
// // //                                         placeholder="Designation"
// // //                                         value={formData.designation}
// // //                                         onChange={handleInputChange}
// // //                                         required
// // //                                     />
// // //                                 </div> */}

// // //                                 {/* <div className="mb-3 col-md-12">
// // //                                     <label className="form-label">Image</label>
// // //                                     <input
// // //                                         type="file"
// // //                                         className="form-control"
// // //                                         name="image"
// // //                                         accept="image/*"
// // //                                         onChange={handleInputChange}
// // //                                     />
// // //                                 </div> */}

// // //                                 <div className="m-auto mt-2 col-12 d-flex justify-content-center">
// // //                                     <button className="px-5 read_morebtn" type="submit">
// // //                                         Save Changes
// // //                                     </button>
// // //                                 </div>
// // //                             </div>
// // //                         </form>
// // //                     </div>
// // //                 </div>
// // //             </div>

// // //             <div className="modal fade" id="editNewpageModal" tabIndex="-1" aria-labelledby="exampleModalLabel" aria-hidden="true">
// // //                 <div className="modal-dialog">
// // //                     <div className="modal-content">
// // //                         <div className="modal-header">
// // //                             <h1 className="modal-title fs-5" id="exampleModalLabel">Edit</h1>
// // //                             <button type="button" className="btn-close" id="editNewpageModalClose" data-bs-dismiss="modal" aria-label="Close"></button>
// // //                         </div>
// // //                         <form onSubmit={handleEditSubmit}>
// // //                             <div className="modal-body row">

// // //                                 <div className="mb-3 col-md-12">
// // //                                     <label className="form-label">Question</label>
// // //                                     <input
// // //                                         type="text"
// // //                                         className="form-control"
// // //                                         name="title"
// // //                                         placeholder="Title"
// // //                                         value={formData.title}
// // //                                         onChange={handleInputChange}
// // //                                         required
// // //                                     />
// // //                                 </div>
// // //                                 <div className="mb-3 col-md-12">
// // //                                     <label className="form-label">Answer</label>
// // //                                     <textarea
// // //                                     rows="5"
// // //                                         type="text"
// // //                                         className="form-control"
// // //                                         name="description"
// // //                                         placeholder="Description"
// // //                                         value={formData.description}
// // //                                         onChange={handleInputChange}
// // //                                         required
// // //                                     ></textarea>
// // //                                 </div>

// // //                                 {/* <div className="mb-3 col-md-12">
// // //                                     <label className="form-label">Designation</label>
// // //                                     <input
// // //                                         type="text"
// // //                                         className="form-control"
// // //                                         name="designation"
// // //                                         placeholder="Designation"
// // //                                         value={formData.designation}
// // //                                         onChange={handleInputChange}
// // //                                         required
// // //                                     />
// // //                                 </div> */}
// // // {/* 
// // //                                 <div className="mb-3 col-md-12">
// // //                                     <label className="form-label">Image</label>
// // //                                     <input
// // //                                         type="file"
// // //                                         className="form-control"
// // //                                         name="image"
// // //                                         accept="image/*"
// // //                                         onChange={handleInputChange}
// // //                                     />
// // //                                 </div> */}

// // //                                 <div className="m-auto mt-2 col-12 d-flex justify-content-center">
// // //                                     <button className="px-5 read_morebtn" type="submit">
// // //                                         Save Changes
// // //                                     </button>
// // //                                 </div>
// // //                             </div>
// // //                         </form>
// // //                     </div>
// // //                 </div>
// // //             </div>
// // //         </AuthMainLayout>
// // //     );
// // // };

// // // export default CmsHowItsWorks;




// // "use client";
// // import React, { useState, useEffect, useCallback } from "react";
// // import { useSelector } from "react-redux";
// // import AuthMainLayout from "../../layouts/auth/AuthMainLayout";
// // import api from "@/utils/api";
// // import { toast } from "react-toastify";
// // import { getCmsAccess, getDeletePermissionMessage } from "@/utils/cmsAccess";
// // import ManageSeoButton from "@/app/components/ManageSeoButton";
// // import dynamic from "next/dynamic";
// // import { DEFAULT_FAQ_HEADING, faqText, firstFaqRow, hasFaqContent, toEditorHtml, toFaqList } from "@/utils/faqHtml";

// // const GrapesEditorComponent = dynamic(() => import("@/app/components/GrapesEditorComponent"), { ssr: false });



// // const CmsHowItsWorks = () => {
// //     const user = useSelector((state) => state.auth.user);
// //     const authToken = useSelector((state) => state.auth.authToken);
// //     const { canDelete } = getCmsAccess(user);
// //     const [pagesList, setPagesList] = useState([]);
// //     const [loading, setLoading] = useState(false);
// //     const [formData, setFormData] = useState({
// //         title: "",
// //         description: "",
// //         designation: "",
// //         image: null,
// //         item_index: null,
// //     });
// //     const [selectedId, setSelectedId] = useState(null);

// //     // Page heading & intro text (saved as its own "faq" content row)
// //     const [headingId, setHeadingId] = useState(null);
// //     const [headingHtml, setHeadingHtml] = useState("");
// //     const [headingLoaded, setHeadingLoaded] = useState(false);
// //     const [savingHeading, setSavingHeading] = useState(false);

// //     const setAnswer = useCallback((html) => setFormData((prev) => ({ ...prev, description: html })), []);

// //     const fetchHeading = useCallback(async () => {
// //         try {
// //             const response = await api.get('/cms-content/faq', {
// //                 headers: { Authorization: `Bearer ${authToken}` },
// //             });
// //             const row = firstFaqRow(response.data);
// //             setHeadingId(row?.id ?? null);
// //             setHeadingHtml(row?.json_content?.heading_html ?? DEFAULT_FAQ_HEADING);
// //             setHeadingLoaded(true);
// //         } catch (err) {
// //             // editor stays closed, so saved content cannot be overwritten by the default
// //             toast.error("Could not load the page heading. Please reload.");
// //         }
// //     }, [authToken]);

// //     useEffect(() => {
// //         fetchHeading();
// //     }, [fetchHeading]);

// //     const saveHeading = async () => {
// //         setSavingHeading(true);
// //         const json_content = { heading_html: hasFaqContent(headingHtml) ? headingHtml : "" };
// //         const config = { headers: { Authorization: `Bearer ${authToken}` } };
// //         try {
// //             if (headingId) {
// //                 await api.patch(`/cms-content/${headingId}`, { json_content }, config);
// //             } else {
// //                 const response = await api.post('/cms-content/faq', json_content, config);
// //                 setHeadingId(response.data?.id ?? null);
// //             }
// //             toast.success("Heading & text saved.");
// //         } catch (error) {
// //             toast.error(error.response?.data?.message || "Could not save the heading & text.");
// //         } finally {
// //             setSavingHeading(false);
// //         }
// //     };

// //     const fetchContentManagerPages = useCallback(async () => {
// //         try {
// //             const response = await api.get('/cms-content/faqs', {
// //                 headers: {
// //                     Authorization: `Bearer ${authToken}`, // Send auth token
// //                 },
// //             });

// //             setPagesList(toFaqList(response.data));
// //             setLoading(false);

// //         } catch (err) {
// //             toast.error(err.message || "Failed to fetch data. Please try again.");
// //             setLoading(false);
// //         }
// //     }, [authToken]);

// //     useEffect(() => {
// //         fetchContentManagerPages();
// //     }, [fetchContentManagerPages]);

// //     // Handle input change for text fields and image
// //     const handleInputChange = (e) => {
// //         const { name, value, files } = e.target;
// //         if (name === "image" && files.length > 0) {
// //             setFormData((prevData) => ({ ...prevData, [name]: files[0] }));
// //         } else {
// //             setFormData((prevData) => ({ ...prevData, [name]: value }));
// //         }
// //     };

// //     // Handle form submission
// //     const handleEditSubmit = async (e) => {
// //         e.preventDefault();
// //         if (!hasFaqContent(formData.description)) {
// //             toast.error("Please enter the answer.");
// //             return;
// //         }

// //         const formDataToSend = new FormData();
// //         formDataToSend.append("title", formData.title);
// //         formDataToSend.append("description", formData.description);
// //         formDataToSend.append("item_index", formData.item_index);
// //         formDataToSend.append("designation", formData.designation);
// //         if (formData.image) {
// //             formDataToSend.append("json_content[mid_image]", formData.image);
// //         }

// //         try {
// //             // Send POST request to save form data
// //             const response = await api.patch(`/cms-content/update-with-image/${selectedId}`, formDataToSend, {
// //                 headers: {
// //                     "Content-Type": "multipart/form-data",
// //                     Authorization: `Bearer ${authToken}`, // Send auth token
// //                 },
// //             });

// //             // Handle success response
// //             if (response.status === 200) {
// //                 fetchContentManagerPages();
// //                 toast.success("Form submitted successfully.");
// //                 setFormData({
// //                     title: "",
// //                     description: "",
// //                     designation: "",
// //                     image: null,
// //                 });

// //                 // Close modal
// //                 document.getElementById('editNewpageModalClose').click();

// //             } else {
// //                 toast.error("Error submitting form. Please try again.");
// //             }
// //         } catch (error) {
// //             toast.error(error.message ?? "Error submitting form. Please try again.");
// //             console.error("Error:", error);
// //         }
// //     };

// //     const handleAddSubmit = async (e) => {
// //         e.preventDefault();
// //         if (!hasFaqContent(formData.description)) {
// //             toast.error("Please enter the answer.");
// //             return;
// //         }

// //         const formDataToSend = new FormData();
// //         formDataToSend.append("title", formData.title);
// //         formDataToSend.append("description", formData.description);
// //         formDataToSend.append("designation", formData.designation);
// //         if (formData.image) {
// //             formDataToSend.append("image", formData.image);
// //         }

// //         try {
// //             // Send POST request to save form data
// //             const response = await api.post(`/cms-content/faqs`, formDataToSend, {
// //                 headers: {
// //                     "Content-Type": "multipart/form-data",
// //                     Authorization: `Bearer ${authToken}`, // Send auth token
// //                 },
// //             });

// //             // Handle success response
// //             if (response.status === 201) {
// //                 fetchContentManagerPages();
// //                 toast.success("Form submitted successfully.");
// //                 setFormData({
// //                     title: "",
// //                     description: "",
// //                     designation: "",
// //                     image: null,
// //                 });

// //                 // Close modal
// //                 document.getElementById('addNewpageModalClose').click();

// //             } else {
// //                 toast.error("Error submitting form. Please try again.");
// //             }
// //         } catch (error) {
// //             toast.error(error.message ?? "Error submitting form. Please try again.");
// //             console.error("Error:", error);
// //         }
// //     };

// //     // Set form data when edit button is clicked
// //     const handleEditClick = (item, index) => {
// //         setSelectedId(item.id);
// //         setFormData({
// //             title: item?.json_content?.title,
// //             description: toEditorHtml(item?.json_content?.description),
// //             designation: item?.json_content?.designation,
// //             image: null, // Reset image field
// //             item_index: index,
// //         });
// //     };

// //     const deleteHandler = async (id) => {
// //         if (!canDelete) {
// //             toast.error(getDeletePermissionMessage("this FAQ"));
// //             return;
// //         }

// //         if (window.confirm("Are you sure you want to delete this FAQ?")) {
// //             try {
// //                 const response = await api.delete(`/cms-content/${id}`, {
// //                     headers: {
// //                         Authorization: `Bearer ${authToken}`, // Send auth token
// //                     },
// //                 });

// //                 if (response.status === 200) {
// //                     fetchContentManagerPages();
// //                 } else {
// //                     toast.error("Failed to delete FAQ. Please try again.");
// //                 }
// //             } catch (error) {
// //                 toast.error("Failed to delete FAQ. Please try again.");
// //                 console.error("Error:", error);
// //             }
// //         }
// //     };


// //     return (
// //         <AuthMainLayout>
// //             <div className="container my-5">
// //                 <h1 className="mb-4 text-center">FAQS</h1>
// //                 <div className="d-flex justify-content-end mb-3"><ManageSeoButton route="/faq" /></div>
// //                 <div className="border rounded p-3 mb-4">
// //                     <h2 className="h6 fw-bold mb-3">Page heading &amp; text</h2>
// //                     {headingLoaded ? (
// //                         <GrapesEditorComponent pageData={headingHtml} setPageData={setHeadingHtml} liveSync />
// //                     ) : (
// //                         <div className="text-muted small">Loading editor...</div>
// //                     )}
// //                     <button type="button" className="btn btn-primary mt-3" disabled={!headingLoaded || savingHeading} onClick={saveHeading}>
// //                         {savingHeading ? "Saving..." : "Save heading & text"}
// //                     </button>
// //                 </div>

// //                 <div className="d-flex justify-content-end mb-3">
// //                     <button
// //                         onClick={() => setFormData({ title: "", description: "", writer_name: "", published_on: "", image: null })}
// //                         type="button"
// //                         className="btn btn-primary"
// //                         data-bs-toggle="modal"
// //                         data-bs-target="#addNewpageModal"
// //                     >
// //                         Add New
// //                     </button>
// //                 </div>
// //                 {loading ? (
// //                     <div className="text-center">Loading...</div>
// //                 ) : (
// //                     <div className="table-responsive">
// //                         <table
// //                             id="usersTable"
// //                             className="table display table-striped table-bordered"
// //                             style={{ width: "100%" }}
// //                         >
// //                             <thead>
// //                                 <tr>
// //                                     <th>SN</th>
// //                                     <th>Question</th>
// //                                     <th width="50%">Answer</th>
// //                                      <th width="20%">Actions</th>
// //                                 </tr>
// //                             </thead>
// //                             <tbody>
// //                                 {pagesList && pagesList?.map((item, index) => (
// //                                     <tr key={index}>
// //                                         <td>{index + 1}</td>
// //                                         <td>{item?.json_content?.title}</td>
// //                                         <td>{faqText(item?.json_content?.description)}</td>
                                        
// //                                         <td>
// //                                             <button onClick={() => handleEditClick(item, index)} type="button" className="read_morebtn" data-bs-toggle="modal" data-bs-target="#editNewpageModal">
// //                                                 Edit
// //                                             </button>
// //                                             {canDelete && <button className="ms-2 btn btn-danger" onClick={() => deleteHandler(item.id)}>Delete</button>}
// //                                         </td>
// //                                     </tr>
// //                                 ))}
// //                             </tbody>
// //                         </table>
// //                     </div>
// //                 )}
// //             </div>

// //             <div className="modal fade" id="addNewpageModal" data-bs-focus="false" tabIndex="-1" aria-labelledby="exampleModalLabel" aria-hidden="true">
// //                 <div className="modal-dialog modal-fullscreen">
// //                     <div className="modal-content">
// //                         <div className="modal-header">
// //                             <h1 className="modal-title fs-5" id="exampleModalLabel">Add New</h1>
// //                             <button type="button" className="btn-close" id="addNewpageModalClose" data-bs-dismiss="modal" aria-label="Close"></button>
// //                         </div>
// //                         <form onSubmit={handleAddSubmit}>
// //                             <div className="modal-body row">

// //                                 <div className="mb-3 col-md-12">
// //                                     <label className="form-label">Question</label>
// //                                     <input
// //                                         type="text"
// //                                         className="form-control"
// //                                         name="title"
// //                                         placeholder="Title"
// //                                         value={formData.title}
// //                                         onChange={handleInputChange}
// //                                         required
// //                                     />
// //                                 </div>
// //                                 <div className="mb-3 col-md-12">
// //                                     <label className="form-label">Answer</label>
// //                                     <GrapesEditorComponent pageData={formData.description} setPageData={setAnswer} liveSync />
// //                                 </div>

// //                                 {/* <div className="mb-3 col-md-12">
// //                                     <label className="form-label">Designation</label>
// //                                     <input
// //                                         type="text"
// //                                         className="form-control"
// //                                         name="designation"
// //                                         placeholder="Designation"
// //                                         value={formData.designation}
// //                                         onChange={handleInputChange}
// //                                         required
// //                                     />
// //                                 </div> */}

// //                                 {/* <div className="mb-3 col-md-12">
// //                                     <label className="form-label">Image</label>
// //                                     <input
// //                                         type="file"
// //                                         className="form-control"
// //                                         name="image"
// //                                         accept="image/*"
// //                                         onChange={handleInputChange}
// //                                     />
// //                                 </div> */}

// //                                 <div className="m-auto mt-2 col-12 d-flex justify-content-center">
// //                                     <button className="px-5 read_morebtn" type="submit">
// //                                         Save Changes
// //                                     </button>
// //                                 </div>
// //                             </div>
// //                         </form>
// //                     </div>
// //                 </div>
// //             </div>

// //             <div className="modal fade" id="editNewpageModal" data-bs-focus="false" tabIndex="-1" aria-labelledby="exampleModalLabel" aria-hidden="true">
// //                 <div className="modal-dialog modal-fullscreen">
// //                     <div className="modal-content">
// //                         <div className="modal-header">
// //                             <h1 className="modal-title fs-5" id="exampleModalLabel">Edit</h1>
// //                             <button type="button" className="btn-close" id="editNewpageModalClose" data-bs-dismiss="modal" aria-label="Close"></button>
// //                         </div>
// //                         <form onSubmit={handleEditSubmit}>
// //                             <div className="modal-body row">

// //                                 <div className="mb-3 col-md-12">
// //                                     <label className="form-label">Question</label>
// //                                     <input
// //                                         type="text"
// //                                         className="form-control"
// //                                         name="title"
// //                                         placeholder="Title"
// //                                         value={formData.title}
// //                                         onChange={handleInputChange}
// //                                         required
// //                                     />
// //                                 </div>
// //                                 <div className="mb-3 col-md-12">
// //                                     <label className="form-label">Answer</label>
// //                                     <GrapesEditorComponent pageData={formData.description} setPageData={setAnswer} liveSync />
// //                                 </div>

// //                                 {/* <div className="mb-3 col-md-12">
// //                                     <label className="form-label">Designation</label>
// //                                     <input
// //                                         type="text"
// //                                         className="form-control"
// //                                         name="designation"
// //                                         placeholder="Designation"
// //                                         value={formData.designation}
// //                                         onChange={handleInputChange}
// //                                         required
// //                                     />
// //                                 </div> */}
// // {/* 
// //                                 <div className="mb-3 col-md-12">
// //                                     <label className="form-label">Image</label>
// //                                     <input
// //                                         type="file"
// //                                         className="form-control"
// //                                         name="image"
// //                                         accept="image/*"
// //                                         onChange={handleInputChange}
// //                                     />
// //                                 </div> */}

// //                                 <div className="m-auto mt-2 col-12 d-flex justify-content-center">
// //                                     <button className="px-5 read_morebtn" type="submit">
// //                                         Save Changes
// //                                     </button>
// //                                 </div>
// //                             </div>
// //                         </form>
// //                     </div>
// //                 </div>
// //             </div>
// //         </AuthMainLayout>
// //     );
// // };

// // export default CmsHowItsWorks;





// "use client";
// import React, { useState, useEffect, useCallback } from "react";
// import { useSelector } from "react-redux";
// import AuthMainLayout from "../../layouts/auth/AuthMainLayout";
// import api from "@/utils/api";
// import { toast } from "react-toastify";
// import { getCmsAccess, getDeletePermissionMessage } from "@/utils/cmsAccess";
// import ManageSeoButton from "@/app/components/ManageSeoButton";
// import dynamic from "next/dynamic";
// import { DEFAULT_FAQ_HEADING, faqText, firstFaqRow, hasFaqContent, toEditorHtml, toFaqList } from "@/utils/faqHtml";

// import FaqPageEditor from "@/app/components/FaqPageEditor";

// const GrapesEditorComponent = dynamic(() => import("@/app/components/GrapesEditorComponent"), { ssr: false });



// const CmsHowItsWorks = () => {
//     const user = useSelector((state) => state.auth.user);
//     const authToken = useSelector((state) => state.auth.authToken);
//     const { canDelete } = getCmsAccess(user);
//     const [pagesList, setPagesList] = useState([]);
//     const [loading, setLoading] = useState(false);
//     const [formData, setFormData] = useState({
//         title: "",
//         description: "",
//         designation: "",
//         image: null,
//         item_index: null,
//     });
//     const [selectedId, setSelectedId] = useState(null);

//     // Page heading & intro text (saved as its own "faq" content row)
//     const [headingId, setHeadingId] = useState(null);
//     const [headingHtml, setHeadingHtml] = useState("");
//     const [headingLoaded, setHeadingLoaded] = useState(false);
//     const [savingHeading, setSavingHeading] = useState(false);

//     const setAnswer = useCallback((html) => setFormData((prev) => ({ ...prev, description: html })), []);

//     const fetchHeading = useCallback(async () => {
//         try {
//             const response = await api.get('/cms-content/faq', {
//                 headers: { Authorization: `Bearer ${authToken}` },
//             });
//             const row = firstFaqRow(response.data);
//             setHeadingId(row?.id ?? null);
//             setHeadingHtml(row?.json_content?.heading_html ?? DEFAULT_FAQ_HEADING);
//             setHeadingLoaded(true);
//         } catch (err) {
//             // editor stays closed, so saved content cannot be overwritten by the default
//             toast.error("Could not load the page heading. Please reload.");
//         }
//     }, [authToken]);

//     useEffect(() => {
//         fetchHeading();
//     }, [fetchHeading]);

//     const saveHeading = async () => {
//         setSavingHeading(true);
//         const json_content = { heading_html: hasFaqContent(headingHtml) ? headingHtml : "" };
//         const config = { headers: { Authorization: `Bearer ${authToken}` } };
//         try {
//             if (headingId) {
//                 await api.patch(`/cms-content/${headingId}`, { json_content }, config);
//             } else {
//                 const response = await api.post('/cms-content/faq', json_content, config);
//                 setHeadingId(response.data?.id ?? null);
//             }
//             toast.success("Heading & text saved.");
//         } catch (error) {
//             toast.error(error.response?.data?.message || "Could not save the heading & text.");
//         } finally {
//             setSavingHeading(false);
//         }
//     };

//     const fetchContentManagerPages = useCallback(async () => {
//         try {
//             const response = await api.get('/cms-content/faqs', {
//                 headers: {
//                     Authorization: `Bearer ${authToken}`, // Send auth token
//                 },
//             });

//             setPagesList(toFaqList(response.data));
//             setLoading(false);

//         } catch (err) {
//             toast.error(err.message || "Failed to fetch data. Please try again.");
//             setLoading(false);
//         }
//     }, [authToken]);

//     useEffect(() => {
//         fetchContentManagerPages();
//     }, [fetchContentManagerPages]);

//     // Handle input change for text fields and image
//     const handleInputChange = (e) => {
//         const { name, value, files } = e.target;
//         if (name === "image" && files.length > 0) {
//             setFormData((prevData) => ({ ...prevData, [name]: files[0] }));
//         } else {
//             setFormData((prevData) => ({ ...prevData, [name]: value }));
//         }
//     };

//     // Handle form submission
//     const handleEditSubmit = async (e) => {
//         e.preventDefault();
//         if (!hasFaqContent(formData.description)) {
//             toast.error("Please enter the answer.");
//             return;
//         }

//         const formDataToSend = new FormData();
//         formDataToSend.append("title", formData.title);
//         formDataToSend.append("description", formData.description);
//         formDataToSend.append("item_index", formData.item_index);
//         formDataToSend.append("designation", formData.designation);
//         if (formData.image) {
//             formDataToSend.append("json_content[mid_image]", formData.image);
//         }

//         try {
//             // Send POST request to save form data
//             const response = await api.patch(`/cms-content/update-with-image/${selectedId}`, formDataToSend, {
//                 headers: {
//                     "Content-Type": "multipart/form-data",
//                     Authorization: `Bearer ${authToken}`, // Send auth token
//                 },
//             });

//             // Handle success response
//             if (response.status === 200) {
//                 fetchContentManagerPages();
//                 toast.success("Form submitted successfully.");
//                 setFormData({
//                     title: "",
//                     description: "",
//                     designation: "",
//                     image: null,
//                 });

//                 // Close modal
//                 document.getElementById('editNewpageModalClose').click();

//             } else {
//                 toast.error("Error submitting form. Please try again.");
//             }
//         } catch (error) {
//             toast.error(error.message ?? "Error submitting form. Please try again.");
//             console.error("Error:", error);
//         }
//     };

//     const handleAddSubmit = async (e) => {
//         e.preventDefault();
//         if (!hasFaqContent(formData.description)) {
//             toast.error("Please enter the answer.");
//             return;
//         }

//         const formDataToSend = new FormData();
//         formDataToSend.append("title", formData.title);
//         formDataToSend.append("description", formData.description);
//         formDataToSend.append("designation", formData.designation);
//         if (formData.image) {
//             formDataToSend.append("image", formData.image);
//         }

//         try {
//             // Send POST request to save form data
//             const response = await api.post(`/cms-content/faqs`, formDataToSend, {
//                 headers: {
//                     "Content-Type": "multipart/form-data",
//                     Authorization: `Bearer ${authToken}`, // Send auth token
//                 },
//             });

//             // Handle success response
//             if (response.status === 201) {
//                 fetchContentManagerPages();
//                 toast.success("Form submitted successfully.");
//                 setFormData({
//                     title: "",
//                     description: "",
//                     designation: "",
//                     image: null,
//                 });

//                 // Close modal
//                 document.getElementById('addNewpageModalClose').click();

//             } else {
//                 toast.error("Error submitting form. Please try again.");
//             }
//         } catch (error) {
//             toast.error(error.message ?? "Error submitting form. Please try again.");
//             console.error("Error:", error);
//         }
//     };

//     // Set form data when edit button is clicked
//     const handleEditClick = (item, index) => {
//         setSelectedId(item.id);
//         setFormData({
//             title: item?.json_content?.title,
//             description: toEditorHtml(item?.json_content?.description),
//             designation: item?.json_content?.designation,
//             image: null, // Reset image field
//             item_index: index,
//         });
//     };

//     const deleteHandler = async (id) => {
//         if (!canDelete) {
//             toast.error(getDeletePermissionMessage("this FAQ"));
//             return;
//         }

//         if (window.confirm("Are you sure you want to delete this FAQ?")) {
//             try {
//                 const response = await api.delete(`/cms-content/${id}`, {
//                     headers: {
//                         Authorization: `Bearer ${authToken}`, // Send auth token
//                     },
//                 });

//                 if (response.status === 200) {
//                     fetchContentManagerPages();
//                 } else {
//                     toast.error("Failed to delete FAQ. Please try again.");
//                 }
//             } catch (error) {
//                 toast.error("Failed to delete FAQ. Please try again.");
//                 console.error("Error:", error);
//             }
//         }
//     };


//     return (
//         <AuthMainLayout>
//             <div className="container my-5">
//                 <h1 className="mb-4 text-center">FAQS</h1>
//                 <div className="d-flex justify-content-end mb-3"><ManageSeoButton route="/faq" /></div>
//                 <FaqPageEditor />

//                 <details className="mb-4">
//                 <summary className="fw-bold mb-3">Old FAQ list (still used by the landing page /creating-the-home-of-your-dreams)</summary>

//                 <div className="d-flex justify-content-end mb-3">
//                     <button
//                         onClick={() => setFormData({ title: "", description: "", writer_name: "", published_on: "", image: null })}
//                         type="button"
//                         className="btn btn-primary"
//                         data-bs-toggle="modal"
//                         data-bs-target="#addNewpageModal"
//                     >
//                         Add New
//                     </button>
//                 </div>
//                 {loading ? (
//                     <div className="text-center">Loading...</div>
//                 ) : (
//                     <div className="table-responsive">
//                         <table
//                             id="usersTable"
//                             className="table display table-striped table-bordered"
//                             style={{ width: "100%" }}
//                         >
//                             <thead>
//                                 <tr>
//                                     <th>SN</th>
//                                     <th>Question</th>
//                                     <th width="50%">Answer</th>
//                                      <th width="20%">Actions</th>
//                                 </tr>
//                             </thead>
//                             <tbody>
//                                 {pagesList && pagesList?.map((item, index) => (
//                                     <tr key={index}>
//                                         <td>{index + 1}</td>
//                                         <td>{item?.json_content?.title}</td>
//                                         <td>{faqText(item?.json_content?.description)}</td>
                                        
//                                         <td>
//                                             <button onClick={() => handleEditClick(item, index)} type="button" className="read_morebtn" data-bs-toggle="modal" data-bs-target="#editNewpageModal">
//                                                 Edit
//                                             </button>
//                                             {canDelete && <button className="ms-2 btn btn-danger" onClick={() => deleteHandler(item.id)}>Delete</button>}
//                                         </td>
//                                     </tr>
//                                 ))}
//                             </tbody>
//                         </table>
//                     </div>
//                 )}
//                 </details>
//             </div>

//             <div className="modal fade" id="addNewpageModal" data-bs-focus="false" tabIndex="-1" aria-labelledby="exampleModalLabel" aria-hidden="true">
//                 <div className="modal-dialog modal-fullscreen">
//                     <div className="modal-content">
//                         <div className="modal-header">
//                             <h1 className="modal-title fs-5" id="exampleModalLabel">Add New</h1>
//                             <button type="button" className="btn-close" id="addNewpageModalClose" data-bs-dismiss="modal" aria-label="Close"></button>
//                         </div>
//                         <form onSubmit={handleAddSubmit}>
//                             <div className="modal-body row">

//                                 <div className="mb-3 col-md-12">
//                                     <label className="form-label">Question</label>
//                                     <input
//                                         type="text"
//                                         className="form-control"
//                                         name="title"
//                                         placeholder="Title"
//                                         value={formData.title}
//                                         onChange={handleInputChange}
//                                         required
//                                     />
//                                 </div>
//                                 <div className="mb-3 col-md-12">
//                                     <label className="form-label">Answer</label>
//                                     <GrapesEditorComponent pageData={formData.description} setPageData={setAnswer} liveSync />
//                                 </div>

//                                 {/* <div className="mb-3 col-md-12">
//                                     <label className="form-label">Designation</label>
//                                     <input
//                                         type="text"
//                                         className="form-control"
//                                         name="designation"
//                                         placeholder="Designation"
//                                         value={formData.designation}
//                                         onChange={handleInputChange}
//                                         required
//                                     />
//                                 </div> */}

//                                 {/* <div className="mb-3 col-md-12">
//                                     <label className="form-label">Image</label>
//                                     <input
//                                         type="file"
//                                         className="form-control"
//                                         name="image"
//                                         accept="image/*"
//                                         onChange={handleInputChange}
//                                     />
//                                 </div> */}

//                                 <div className="m-auto mt-2 col-12 d-flex justify-content-center">
//                                     <button className="px-5 read_morebtn" type="submit">
//                                         Save Changes
//                                     </button>
//                                 </div>
//                             </div>
//                         </form>
//                     </div>
//                 </div>
//             </div>

//             <div className="modal fade" id="editNewpageModal" data-bs-focus="false" tabIndex="-1" aria-labelledby="exampleModalLabel" aria-hidden="true">
//                 <div className="modal-dialog modal-fullscreen">
//                     <div className="modal-content">
//                         <div className="modal-header">
//                             <h1 className="modal-title fs-5" id="exampleModalLabel">Edit</h1>
//                             <button type="button" className="btn-close" id="editNewpageModalClose" data-bs-dismiss="modal" aria-label="Close"></button>
//                         </div>
//                         <form onSubmit={handleEditSubmit}>
//                             <div className="modal-body row">

//                                 <div className="mb-3 col-md-12">
//                                     <label className="form-label">Question</label>
//                                     <input
//                                         type="text"
//                                         className="form-control"
//                                         name="title"
//                                         placeholder="Title"
//                                         value={formData.title}
//                                         onChange={handleInputChange}
//                                         required
//                                     />
//                                 </div>
//                                 <div className="mb-3 col-md-12">
//                                     <label className="form-label">Answer</label>
//                                     <GrapesEditorComponent pageData={formData.description} setPageData={setAnswer} liveSync />
//                                 </div>

//                                 {/* <div className="mb-3 col-md-12">
//                                     <label className="form-label">Designation</label>
//                                     <input
//                                         type="text"
//                                         className="form-control"
//                                         name="designation"
//                                         placeholder="Designation"
//                                         value={formData.designation}
//                                         onChange={handleInputChange}
//                                         required
//                                     />
//                                 </div> */}
// {/* 
//                                 <div className="mb-3 col-md-12">
//                                     <label className="form-label">Image</label>
//                                     <input
//                                         type="file"
//                                         className="form-control"
//                                         name="image"
//                                         accept="image/*"
//                                         onChange={handleInputChange}
//                                     />
//                                 </div> */}

//                                 <div className="m-auto mt-2 col-12 d-flex justify-content-center">
//                                     <button className="px-5 read_morebtn" type="submit">
//                                         Save Changes
//                                     </button>
//                                 </div>
//                             </div>
//                         </form>
//                     </div>
//                 </div>
//             </div>
//         </AuthMainLayout>
//     );
// };

// export default CmsHowItsWorks;




"use client";
import AuthMainLayout from "../../layouts/auth/AuthMainLayout";
import ManageSeoButton from "@/app/components/ManageSeoButton";
import FaqPageEditor from "@/app/components/FaqPageEditor";

// The whole /faq page (and the FAQs shown on the landing page) is edited here
export default function CmsFaqs() {
    return (
        <AuthMainLayout>
            <div className="container my-5">
                <h1 className="mb-4 text-center">FAQS</h1>
                <div className="d-flex justify-content-end mb-3"><ManageSeoButton route="/faq" /></div>
                <FaqPageEditor />
            </div>
        </AuthMainLayout>
    );
}
