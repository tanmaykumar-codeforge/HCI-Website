// // "use client";

// // import React from "react";
// // import Link from "next/link";
// // import { FaArrowRightLong } from "react-icons/fa6";
// // import BackgroundImageWithHeading from "../components/BackgroundImageWithHeading";

// // export default function CareerClient({ pageData, jobPostList }) {
// //   // React requires dynamic tag names to be capitalized variables
// //   const BannerHeadingTag = pageData.bannerHeadingTag || "h1";

// //   return (
// //     <main>
// //       <BackgroundImageWithHeading
// //         sectionBgImages={"contact_wrapper career_page_banner"}
// //         sectionBgHeading={pageData.bgHeading}
// //         headingTag={pageData.bgHeadingTag}
// //         secBgHeadingClass="sec_bgheading_lass"
// //         sectionBgDescription=""
// //         secBgDesClass={"text-center bg-transparent"}
// //         bgImageUrl={pageData.bgImage}
// //                 bgImageAlt={pageData.bgImageAlt}
// //       />

// //       <section className="my-5">
// //         <div className="container">
// //           <div className="row g-4 justify-content-center mx-0">
// //             <center>
// //               <BannerHeadingTag
// //                 className="fw-bold mb-4"
// //                 style={{ fontSize: "2.5rem" }}
// //               >
// //                 {pageData.bannerHeading}
// //               </BannerHeadingTag>

// //               {/* Dynamic Description & Font Size */}
// //               <p
// //                 className="text-muted mx-auto"
// //                 style={{
// //                   fontSize: `${pageData.bannerDescFontSize}px`,
// //                   maxWidth: "1000px",
// //                   lineHeight: "1.8",
// //                 }}
// //               >
// //                 {pageData.bannerDescription}
// //               </p>
// //             </center>

// //             <div className="col-lg-10">
// //               <div className="row justify-content-center g-4 mx-0">
// //                 {pageData.sections.map((section, index) => {
// //                   const BlockHeadingTag = section.headingTag || "h3";
// //                   return (
// //                     <div
// //                       key={index}
// //                       className="col-12 col-md-6 col-lg-4 text-center mb-4 px-2"
// //                     >
// //                       {/* Dynamic Image & Resize */}
// //                       <div
// //                         className="mb-4 d-flex justify-content-center align-items-center w-100"
// //                         style={{ height: "80px" }}
// //                       >
// //                         <img
// //                           src={section.image || "/fallback-icon.png"}
// //                                                     alt={section.imageAlt || section.heading || "Career Icon"}
// //                           className="d-block mx-auto img-fluid"
// //                           style={{
// //                             width: `${section.imageSize || 100}%`,
// //                             maxWidth: "80px",
// //                             maxHeight: "80px",
// //                             objectFit: "contain",
// //                           }}
// //                         />
// //                       </div>

// //                       {/* Dynamic Heading & Tag */}
// //                       <BlockHeadingTag
// //                         className="fw-normal mb-3"
// //                         style={{ fontSize: "1.5rem" }}
// //                       >
// //                         {section.heading}
// //                       </BlockHeadingTag>

// //                       {/* Dynamic Description & Font Size */}
// //                       <p
// //                         className="text-muted mx-auto"
// //                         style={{
// //                           fontSize: `${section.descriptionFontSize || 14}px`,
// //                           lineHeight: "1.6",
// //                           maxWidth: "320px",
// //                         }}
// //                       >
// //                         {section.description}
// //                       </p>
// //                     </div>
// //                   );
// //                 })}
// //               </div>
// //             </div>
// //           </div>
// //         </div>
// //       </section>

// //       <style
// //         dangerouslySetInnerHTML={{
// //           __html: `
// //             .ckeditor-table-wrapper table tbody tr {
// //               transition: background-color 0.2s ease-in-out;
// //             }
            
// //             .ckeditor-table-wrapper table tbody tr:hover,
// //             .ckeditor-table-wrapper table tbody tr:hover td {
// //               background-color: #ebebeb !important; 
// //               cursor: pointer;
// //             }

// //             @media (max-width: 768px) {
// //               /* Center aligning the icons */
// //               .row {
// //                 margin-left: 0 !important;
// //                 margin-right: 0 !important;
// //               }

// //               /* Force clean centering on images */
// //               .col-12 img {
// //                 margin-left: auto !important;
// //                 margin-right: auto !important;
// //                 display: block !important;
// //               }

// //               /* Preventing the arrow column from collapsing in CKEditor table */
// //               .ckeditor-table-wrapper table tbody tr td:last-child {
// //                   min-width: 40px; 
// //                   width: 40px;
// //                   white-space: nowrap; 
// //                   text-align: center;
// //                   vertical-align: middle;
// //               }

// //               /* Allows the table to scroll horizontally */
// //               .ckeditor-table-wrapper {
// //                   overflow-x: auto;
// //                   display: block;
// //                   width: 100%;
// //               }
// //             }
// //           `,
// //         }}
// //       />

// //       <section className="pb-5">
// //         <div className="container">
// //           <div className="row justify-content-center mx-0">
// //             <div className="col-lg-10">
// //               <div className="table-responsive">
// //                 <table className="table table-hover">
// //                   <thead>
// //                     <tr>
// //                       <th>Job Posting</th>
// //                       <th>Experience</th>
// //                       <th>No of Opening</th>
// //                       <th>Location</th>
// //                       <th>Posted On</th>
// //                       <th></th>
// //                     </tr>
// //                   </thead>
// //                   <tbody>
// //                     {jobPostList && jobPostList.length > 0 ? (
// //                       jobPostList.map((job, index) => (
// //                         <tr key={index}>
// //                           <td>{job?.title ?? "-"}</td>
// //                           <td>{job?.experience_required ?? "-"}</td>
// //                           <td>{job?.job_opening ?? "-"}</td>
// //                           <td>{job?.location ?? "-"}</td>
// //                           <td>
// //                             {job?.created_at
// //                               ? new Date(job.created_at).toLocaleDateString(
// //                                   "en-GB"
// //                                 )
// //                               : "-"}
// //                           </td>
// //                           <td>
// //                             <Link
// //                               href={`/career/career-form?jobId=${job.id}`}
// //                               className="text-muted"
// //                             >
// //                               <FaArrowRightLong className="fs-4" />
// //                             </Link>
// //                           </td>
// //                         </tr>
// //                       ))
// //                     ) : (
// //                       <tr>
// //                         <td colSpan="6" className="text-center py-4">
// //                           No active job openings at the moment.
// //                         </td>
// //                       </tr>
// //                     )}
// //                   </tbody>
// //                 </table>
// //               </div>
// //             </div>
// //           </div>
// //         </div>
// //       </section>

// //       <hr className="pt-5" />
// //     </main>
// //   );
// // }



// "use client";
// import { SeoImg } from "@/app/components/SeoImg";

// import React from "react";
// import Link from "next/link";
// import { FaArrowRightLong } from "react-icons/fa6";
// import BackgroundImageWithHeading from "../components/BackgroundImageWithHeading";

// export default function CareerClient({ pageData, jobPostList }) {
//   // React requires dynamic tag names to be capitalized variables
//   const BannerHeadingTag = pageData.bannerHeadingTag || "h1";

//   return (
//     <main>
//       <BackgroundImageWithHeading
//         sectionBgImages={"contact_wrapper career_page_banner"}
//         sectionBgHeading={pageData.bgHeading}
//         headingTag={pageData.bgHeadingTag}
//         secBgHeadingClass="sec_bgheading_lass"
//         sectionBgDescription=""
//         secBgDesClass={"text-center bg-transparent"}
//         bgImageUrl={pageData.bgImage}
//                 bgImageAlt={pageData.bgImageAlt}
//       />

//       <section className="my-5">
//         <div className="container">
//           <div className="row g-4 justify-content-center mx-0">
//             <center>
//               <BannerHeadingTag
//                 className="fw-bold mb-4"
//                 style={{ fontSize: "2.5rem" }}
//               >
//                 {pageData.bannerHeading}
//               </BannerHeadingTag>

//               {/* Dynamic Description & Font Size */}
//               <p
//                 className="text-muted mx-auto"
//                 style={{
//                   fontSize: `${pageData.bannerDescFontSize}px`,
//                   maxWidth: "1000px",
//                   lineHeight: "1.8",
//                 }}
//               >
//                 {pageData.bannerDescription}
//               </p>
//             </center>

//             <div className="col-lg-10">
//               <div className="row justify-content-center g-4 mx-0">
//                 {pageData.sections.map((section, index) => {
//                   const BlockHeadingTag = section.headingTag || "h3";
//                   return (
//                     <div
//                       key={index}
//                       className="col-12 col-md-6 col-lg-4 text-center mb-4 px-2"
//                     >
//                       {/* Dynamic Image & Resize */}
//                       <div
//                         className="mb-4 d-flex justify-content-center align-items-center w-100"
//                         style={{ height: "80px" }}
//                       >
//                         <SeoImg
//                           src={section.image || "/fallback-icon.png"}
//                                                     alt={section.imageAlt || section.heading || "Career Icon"}
//                           className="d-block mx-auto img-fluid"
//                           style={{
//                             width: `${section.imageSize || 100}%`,
//                             maxWidth: "80px",
//                             maxHeight: "80px",
//                             objectFit: "contain",
//                           }}
//                         />
//                       </div>

//                       {/* Dynamic Heading & Tag */}
//                       <BlockHeadingTag
//                         className="fw-normal mb-3"
//                         style={{ fontSize: "1.5rem" }}
//                       >
//                         {section.heading}
//                       </BlockHeadingTag>

//                       {/* Dynamic Description & Font Size */}
//                       <p
//                         className="text-muted mx-auto"
//                         style={{
//                           fontSize: `${section.descriptionFontSize || 14}px`,
//                           lineHeight: "1.6",
//                           maxWidth: "320px",
//                         }}
//                       >
//                         {section.description}
//                       </p>
//                     </div>
//                   );
//                 })}
//               </div>
//             </div>
//           </div>
//         </div>
//       </section>

//       <style
//         dangerouslySetInnerHTML={{
//           __html: `
//             .ckeditor-table-wrapper table tbody tr {
//               transition: background-color 0.2s ease-in-out;
//             }
            
//             .ckeditor-table-wrapper table tbody tr:hover,
//             .ckeditor-table-wrapper table tbody tr:hover td {
//               background-color: #ebebeb !important; 
//               cursor: pointer;
//             }

//             @media (max-width: 768px) {
//               /* Center aligning the icons */
//               .row {
//                 margin-left: 0 !important;
//                 margin-right: 0 !important;
//               }

//               /* Force clean centering on images */
//               .col-12 img {
//                 margin-left: auto !important;
//                 margin-right: auto !important;
//                 display: block !important;
//               }

//               /* Preventing the arrow column from collapsing in CKEditor table */
//               .ckeditor-table-wrapper table tbody tr td:last-child {
//                   min-width: 40px; 
//                   width: 40px;
//                   white-space: nowrap; 
//                   text-align: center;
//                   vertical-align: middle;
//               }

//               /* Allows the table to scroll horizontally */
//               .ckeditor-table-wrapper {
//                   overflow-x: auto;
//                   display: block;
//                   width: 100%;
//               }
//             }
//           `,
//         }}
//       />

//       <section className="pb-5">
//         <div className="container">
//           <div className="row justify-content-center mx-0">
//             <div className="col-lg-10">
//               <div className="table-responsive">
//                 <table className="table table-hover">
//                   <thead>
//                     <tr>
//                       <th>Job Posting</th>
//                       <th>Experience</th>
//                       <th>No of Opening</th>
//                       <th>Location</th>
//                       <th>Posted On</th>
//                       <th></th>
//                     </tr>
//                   </thead>
//                   <tbody>
//                     {jobPostList && jobPostList.length > 0 ? (
//                       jobPostList.map((job, index) => (
//                         <tr key={index}>
//                           <td>{job?.title ?? "-"}</td>
//                           <td>{job?.experience_required ?? "-"}</td>
//                           <td>{job?.job_opening ?? "-"}</td>
//                           <td>{job?.location ?? "-"}</td>
//                           <td>
//                             {job?.created_at
//                               ? new Date(job.created_at).toLocaleDateString(
//                                   "en-GB"
//                                 )
//                               : "-"}
//                           </td>
//                           <td>
//                             <Link
//                               href={`/career/career-form?jobId=${job.id}`}
//                               className="text-muted"
//                             >
//                               <FaArrowRightLong className="fs-4" />
//                             </Link>
//                           </td>
//                         </tr>
//                       ))
//                     ) : (
//                       <tr>
//                         <td colSpan="6" className="text-center py-4">
//                           No active job openings at the moment.
//                         </td>
//                       </tr>
//                     )}
//                   </tbody>
//                 </table>
//               </div>
//             </div>
//           </div>
//         </div>
//       </section>

//       <hr className="pt-5" />
//     </main>
//   );
// }





"use client";
import { SeoImg } from "@/app/components/SeoImg";

import React from "react";
import Link from "next/link";
import BackgroundImageWithHeading from "../components/BackgroundImageWithHeading";

// Turns any email address inside CMS text (e.g. the HR Hiring Desk block) into a mailto link
const EMAIL_SPLIT = /([A-Za-z0-9._%+-]+@[A-Za-z0-9-]+(?:\.[A-Za-z0-9-]+)+)/g;

const linkifyEmails = (text) =>
  typeof text === "string"
    ? text.split(EMAIL_SPLIT).map((part, i) =>
        i % 2 === 1 ? (
          <a key={i} href={`mailto:${part}`} className="hc-career-mail">
            {part}
          </a>
        ) : (
          part
        )
      )
    : text;

export default function CareerClient({ pageData, jobPostList }) {
  return (
    <main>
      {pageData.headerStyles && (
        <div hidden dangerouslySetInnerHTML={{ __html: pageData.headerStyles }} />
      )}

      <BackgroundImageWithHeading
        sectionBgImages={"contact_wrapper career_page_banner"}
        sectionBgHeading=""
        sectionBgDescription=""
        bgImageUrl={pageData.bgImage}
        bgImageAlt={pageData.bgImageAlt}
      >
        <div
          className="hc-career-hero-content rich-text-content"
          dangerouslySetInnerHTML={{ __html: pageData.bannerHtml }}
        />
      </BackgroundImageWithHeading>

      <section className="my-5">
        <div className="container">
          <div className="row g-4 justify-content-center mx-0">
            <div
              className="col-lg-10 hc-career-intro rich-text-content"
              dangerouslySetInnerHTML={{ __html: pageData.introHtml }}
            />

            <div className="col-lg-10">
              <div className="row justify-content-center g-4 mx-0">
                {pageData.sections.map((section, index) => {
                  const BlockHeadingTag = section.headingTag || "h3";
                  return (
                    <div
                      key={index}
                      className="col-12 col-md-6 col-lg-4 text-center mb-4 px-2"
                    >
                      {/* Dynamic Image & Resize */}
                      <div
                        className="mb-4 d-flex justify-content-center align-items-center w-100"
                        style={{ height: "80px" }}
                      >
                        <SeoImg
                          src={section.image || "/fallback-icon.png"}
                                                    alt={section.imageAlt || section.heading || "Career Icon"}
                          className="d-block mx-auto img-fluid"
                          style={{
                            width: `${section.imageSize || 100}%`,
                            maxWidth: "80px",
                            maxHeight: "80px",
                            objectFit: "contain",
                          }}
                        />
                      </div>

                      {/* Dynamic Heading & Tag */}
                      <BlockHeadingTag
                        className="fw-normal mb-3"
                        style={{ fontSize: "1.5rem" }}
                      >
                        {linkifyEmails(section.heading)}
                      </BlockHeadingTag>

                      {/* Dynamic Description & Font Size */}
                      <p
                        className="text-muted mx-auto"
                        style={{
                          fontSize: `${section.descriptionFontSize || 14}px`,
                          lineHeight: "1.6",
                          maxWidth: "320px",
                        }}
                      >
                        {linkifyEmails(section.description)}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      <style
        dangerouslySetInnerHTML={{
          __html: `
            .career_page_banner {
              text-align: center;
            }
            .hc-career-hero-content {
              padding: 24px 0;
              color: #fff;
              text-shadow: 0 2px 8px rgba(0,0,0,0.5);
            }
            /* White on the photo unless a colour is chosen in the editor */
            .career_page_banner .hc-career-hero-content :is(h1,h2,h3,h4,h5,h6,p,li,div,span) {
              color: #fff;
            }
            .hc-career-hero-content a.hc-btn {
              text-shadow: none;
            }
            .hc-career-hero-content > :last-child,
            .hc-career-intro > :last-child {
              margin-bottom: 0;
            }
            .hc-career-intro img,
            .hc-career-intro iframe,
            .hc-career-hero-content img,
            .hc-career-hero-content iframe {
              max-width: 100%;
            }
            .hc-career-hero-content a.hc-btn,
            .hc-career-apply {
              display: inline-flex;
              align-items: center;
              justify-content: center;
              min-height: 44px;
            }
            .hc-career-apply {
              white-space: nowrap;
            }
            .hc-career-mail {
              display: inline-block;
              padding: 6px 0;
              color: inherit;
              text-decoration: underline;
              overflow-wrap: anywhere;
              -webkit-user-select: text;
              user-select: text;
            }
            #open-roles {
              scroll-margin-top: 100px;
            }
            .hc-jobs th,
            .hc-jobs td {
              font-size: 14px !important;
              vertical-align: middle;
            }

            @media (max-width: 767.98px) {
              /* Shorter hero so the headline, button and next section fit on the first screen */
              .career_page_banner {
                height: auto !important;
                min-height: 320px !important;
                display: flex;
                flex-direction: column;
                justify-content: center;
              }
              .career_page_banner > .container {
                width: 100%;
              }

              /* One card per job */
              .hc-jobs,
              .hc-jobs tbody,
              .hc-jobs tr,
              .hc-jobs td {
                display: block;
                width: 100%;
              }
              .hc-jobs thead {
                display: none;
              }
              .hc-jobs tr {
                border: 1px solid #e5e5e5;
                border-radius: 10px;
                padding: 14px 16px;
                margin-bottom: 14px;
                background: #fff;
              }
              .hc-jobs td {
                display: flex;
                justify-content: space-between;
                gap: 16px;
                padding: 5px 0;
                border: 0 !important;
                outline: 0 !important;
                box-shadow: none !important;
                text-align: right;
                overflow-wrap: anywhere;
              }
              .hc-jobs td[data-label]::before {
                content: attr(data-label);
                color: #6c757d;
                text-align: left;
                flex-shrink: 0;
              }
              .hc-jobs td.hc-job-title {
                display: block;
                text-align: left;
                font-size: 17px !important;
                font-weight: 600;
              }
              .hc-jobs td.hc-job-action {
                justify-content: center;
                padding-top: 10px;
              }
              /* Compact button; the invisible ::after keeps a 44px tap area */
              .hc-jobs .hc-job-action a.hc-career-apply {
                position: relative;
                width: auto;
                min-height: 36px;
                padding: 6px 22px !important;
                font-size: 13px !important;
              }
              .hc-jobs .hc-job-action a.hc-career-apply::after {
                content: "";
                position: absolute;
                inset: -4px 0;
              }
              .hc-jobs td.hc-job-empty {
                display: block;
                text-align: center;
              }
            }

            .ckeditor-table-wrapper table tbody tr {
              transition: background-color 0.2s ease-in-out;
            }
            
            .ckeditor-table-wrapper table tbody tr:hover,
            .ckeditor-table-wrapper table tbody tr:hover td {
              background-color: #ebebeb !important; 
              cursor: pointer;
            }

            @media (max-width: 768px) {
              /* Center aligning the icons */
              .row {
                margin-left: 0 !important;
                margin-right: 0 !important;
              }

              /* Force clean centering on images */
              .col-12 img {
                margin-left: auto !important;
                margin-right: auto !important;
                display: block !important;
              }

              /* Preventing the arrow column from collapsing in CKEditor table */
              .ckeditor-table-wrapper table tbody tr td:last-child {
                  min-width: 40px; 
                  width: 40px;
                  white-space: nowrap; 
                  text-align: center;
                  vertical-align: middle;
              }

              /* Allows the table to scroll horizontally */
              .ckeditor-table-wrapper {
                  overflow-x: auto;
                  display: block;
                  width: 100%;
              }
            }
          `,
        }}
      />

      <section className="pb-5" id="open-roles">
        <div className="container">
          <div className="row justify-content-center mx-0">
            <div className="col-lg-10">
              <div className="table-responsive">
                <table className="table table-hover hc-jobs">
                  <thead>
                    <tr>
                      <th>Job Posting</th>
                      <th>Experience</th>
                      <th>No of Opening</th>
                      <th>Location</th>
                      <th>Last Date</th>
                      <th>
                        <span className="visually-hidden">Apply</span>
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {jobPostList && jobPostList.length > 0 ? (
                      jobPostList.map((job, index) => (
                        <tr key={index}>
                          <td className="hc-job-title">{job?.title ?? "-"}</td>
                          <td data-label="Experience">{job?.experience_required ?? "-"}</td>
                          <td data-label="No of Opening">{job?.job_opening ?? "-"}</td>
                          <td data-label="Location">{job?.location ?? "-"}</td>
                          <td data-label="Last Date">
                            {job?.last_date
                              ? new Date(job.last_date).toLocaleDateString(
                                  "en-GB",
                                  { timeZone: "Asia/Kolkata" }
                                )
                              : "-"}
                          </td>
                          <td className="hc-job-action">
                            <Link
                              href={`/career/career-form?jobId=${job.id}`}
                              className="hc-btn hc-btn-primary hc-career-apply"
                              aria-label={`Apply Now for ${job?.title ?? "this role"}`}
                            >
                              Apply Now
                            </Link>
                          </td>
                        </tr>
                      ))
                    ) : (
                      <tr>
                        <td colSpan="6" className="text-center py-4 hc-job-empty">
                          No active job openings at the moment.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </section>

      <hr className="pt-5" />
    </main>
  );
}