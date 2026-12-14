// updates.js
// 在这里记录你网站的大板块更新。最新的写在最上面。
// 格式：{ date: "YYYY-MM-DD", text: "更新内容" }

const siteUpdates = [
   {
        date: "2026-12-14",
        text: "Added solution notes for Exercises 4.1.1 and 4.1.2 of Finite Fields and Their Applications (Feng & Liao) on the Homework page, counting affine lines in F2^2 and through the origin in F2^3. Reorganized notes/ into homework/ and note/ subfolders, grouping exercise solutions and study notes separately; all links and the File Migration Log were updated to the new paths.",
   },
   {
        date: "2026-12-13",
        text: "Added solution notes for Exercise 3.2.4 of Finite Fields and Their Applications (Feng & Liao) on the Homework page, factoring x^22 + 1 into irreducible polynomials in F2[x]. Also expanded the Partial Differential Equations course notes to a 32-page edition, adding eigenvalue problems for the harmonic equation and a chapter on the classification of second-order linear PDEs; the Notes and PDE course pages now describe the full contents.",
   },
   {
        date: "2026-12-09",
        text: "Added a Solutions page under Study Materials, with worked solutions to Numerical Analysis homework on Newton's method and direct methods for linear systems.",
   },
   {
        date: "2026-12-08",
        text: "Updated the Brezis and Evans reading notes to a 22-page edition, with a reorganized chapter structure and a new chapter on basic definitions and properties.",
   },
   {
        date: "2026-12-06",
        text: "Added the 高等数学知识库 (Pkmer-Math) entry to Academic Sites, and posted reading notes on Brezis and Evans — an introduction to functional analysis, PDEs and variational calculus — on the Notes page.",
   },
   {
        date: "2026-12-05",
        text: "Updated the Partial Differential Equations course notes to the December 5 edition, with expanded heat-equation well-posedness sections. The Notes page and PDE course page now point to the updated PDF.",
   },
   {
        date: "2026-12-04",
        text: "Added the December 2026 edition of my Partial Differential Equations course notes to the Notes page and the PDE course page. The notes cover the heat equation and the harmonic equation, with separation of variables, Fourier transforms, maximum principles and Green's functions. The PDF is also compressed to 0.5 MB for faster loading.",
   },
   {
        date: "2026-12-03",
        text: "Replaced the on-the-fly CV generator pages with a single static bilingual PDF. About now links directly to the PDF, and the old CV pages redirect to it. Added a Peeling an Apple entry with a picture link to the Handmade page, and a German motto to Study Materials.",
   },
   {
        date: "2026-11-26",
        text: "Added a new award (The 18th Chinese Mathematics Competitions, Category A — Provincial 3rd Prize, Jiangsu) to the Awards & Honors section on the About page, which feeds both the About page and the CV generator.",
    },
   {
        date: "2026-11-25",
        text: "Merged the two Lean 4 setup guides (lean4_download_guide.txt and lean4_download_guide2.txt) into a single document: core的认知, version selection, mirror install, path reuse, dependency and disk clean-up sections. The HTML guide page in study/lean4study/ has been rewritten accordingly. Added a Water Absorption Test entry to the Handmade page, with the experiment report and raw lab data spreadsheet, both now in notes/.",
    },
   {
        date: "2026-11-22",
        text: "Added a Lean page to Study Materials (study/lean4study/my_lean4_file.html), with a Lean 4 setup guide (lean4_download_guide.html) as a right-top link and an empty lean4_file/ folder for future code.",
    },
   {
        date: "2026-11-18",
        text: "Added a Traffic page (traffic.html) with a live visitor feed and a world map of the last 24 hours, moved from the home page. The home page now links to Traffic in place of the File Migration Log link; the tracking pixel stays to keep visit data accumulating. Refreshed the Now page with current study and teaching notes, whose inline links open the linked homework notes. Updated Research Directions references, added two books on functional analysis and finite fields to Books, and replaced the Chapter 2 Exercise 6 finite fields solution notes PDF.",
    },
   {
        date: "2026-11-16",
        text: "Added solution notes for Chapter 2, Exercise 6 of Finite Fields and Their Applications (Feng & Liao) as a new entry on the Homework page, alongside the existing Chapter 1 exercises.",
    },
   {
        date: "2026-11-13",
        text: "Replaced six large PNG images on the Games and Cartoons pages with compressed JPEG versions (from ~18 MB to 564 KB, same resolutions), so images now appear directly on the page with no Open image buttons. Clicking any picture opens its full-resolution original in a quiet viewer, fetched only on demand. Also added a Tools section to Academic Sites with an online Image Compressor for shrinking images before upload. Added a Last Resort (空晓界限) chapter page under Punishing: Gray Raven with two CG images and collected reflections.",
    },
   {
        date: "2026-11-11",
        text: "Added Games page (gamesrelate/gamesrelate_00.html) with Punishing: Gray Raven entry, plus a low-key \"plot\" link under About Beyond Mathematics; removed the \"Games\" capsule entry. Also added a Theatre entry for Fan Letters. Combined all shared styling into one site.css. The link checker validates responsive image paths and width descriptors. Added reveal.js: large images load only on click, reducing first-screen payload. Fixed its Open image button, which had shown an empty broken placeholder instead of fetching the file.",
    },
   {
        date: "2026-11-04",
        text: "Refactored the Now page (nownow/now.html) into a data-driven layout: the five modules (Learning & Grinding, Tinkering, Random Thoughts, Recent Events, Current Status) now live in nownow/data/now-data.js as the single source of truth, and now.html renders them at runtime without touching HTML. Added a Node validator (.workbuddy/check-now-data.js) that checks structure, ordering, encoding and emptiness before rendering. Also added a Handmade page (handmade.html) to the About Beyond Mathematics section, with a Tracking Vehicle entry describing a labour-education course car project and a link to the project report (notes/labour_edu.pdf). The report file moved from the root to notes/ and the site-wide update dates were refreshed.",
    },
   {
        date: "2026-10-29",
        text: "Added a Competition page (study/competition.html, 2026 CUMCM Problem A) linked from Study Materials, and a Now page with five CET4 modules (Study, Tools, Thoughts, Events, Status) rendered from nownow/data/2026autumn.js. Added a Code row to Materials and a Partial Differential Equations course page (study/pde_course.html) linked from the About Core Coursework tag list. Added a 'Book a guided tour' link to the About Docent entry and unlinked the SVM essay from the Course Essays page. Fixed a garbled-code preview by re-encoding four GBK C++ files to UTF-8 and adding an encoding gate to the push script. Updated the File Migration Log to record PDF files only.",
    },
   {
        date: "2026-10-27",
        text: "Added a Stock Photo Sites section (Pexels, Unsplash) to the Academic Sites page, both free high-quality photo resources, sourcing from Topbook-知乎. Updated the Academic Sites footer date.",
    },
   {
        date: "2026-10-23",
        text: "Added a Cartoons page (cartoons.html), a light-hearted 'Beyond Mathematics' slot on the About page, featuring the anime Yuanqi Star Soul: The Divine Dragon Rescue Team, its theme song Meteora (with a 163.com player and a local .mp3 backup), and credits for the Yaoyuetu (耀乐团) trio. A Cartoons link is added to the About page's Beyond Mathematics section. Updated dates across the site.",
    },
   {
        date: "2026-10-22",
        text: "Added a Code page (code/index.html) listing source files, rendered via code-data.js with a local UTF-8 syntax-highlighted viewer; linked from Study Materials and home page. Now page renders a five-module card (Study, Tools, Thoughts, Events, Status) driven by data/2026autumn.js. Switched data registration from unsafe window.SEMESTER_DATA[id] = data to a guarded SemesterRegistry: validated ids, frozen read-only data, no prototype pollution, clear() cleanup. Updated all pages' hyperlink hover style (deep red #8B0000 with skewX(-10deg) tilt, 0.2s ease), keeping 'Back to ...' links intact; registered in style-guide.txt.",
    },
   {
        date: "2026-10-21",
        text: "Added a site-wide Aleph (א) favicon set — ICO, SVG, and PNG at 16/32/192/512 plus the 180×180 Apple touch icon — stored in picture/ and linked from every page. Also moved the File Migration Log link out of the Materials list to the bottom of the page, widened the log page to 960px with a fixed-layout table so long paths wrap, and rebuilt the Academic Sites page as a data-driven list (study/sites.js) with five new entries grouped by category.",
    },
   {
        date: "2026-10-20",
        text: "Added a Theatre page (drama.html) listing plays and musicals I have watched, with a Theatre link in the About page's Beyond Mathematics section. Also added a Theatre Reviews page (drama_repo.html) as a placeholder for future thoughts.",
    },

   {
        date: "2026-10-18",
        text: "Refreshed the site: renamed 11 published PDFs to lowercase-with-underscores and synced every page link; reorganized code into code/c and code/cpp, archived superseded notes, fixed a misspelled talk file, and moved CV process docs out of the published tree. Added a Competitions page (2026 CUMCM Problem A, anonymized, team-approved). Launched a data-driven File Migration Log (migrations.html) mapping old→new paths that auto-updates from migrations-data.js, linked from the 404 page and site nav. Old URLs now 404 and point visitors to the log.",
    },
   {
        date: "2026-10-17",
        text: "Refactored the About page Research Interests and Awards & Honors sections into a data-driven format. Content now lives in about-data.js (single source of truth) and is rendered by a small inline script on About; the CV generator (cv-generator.js) also reads about-data.js so the page and the CV stay in sync. Editing about-data.js updates both the page and the CV.",
    },
   {
        date: "2026-10-17",
        text: "Added a Research Directions page, a published Style Guide, and picture rules with an aleph placeholder system. Rebuilt the Books page with a full catalog and a study-use notice, added a bilingual CV generator, and posted Finite Fields Chapter 1 exercise notes on the Homework page. Applied the design review: centered the index hero with a short rule line, split Core Coursework into its own About section, flattened the CV chooser cards, and added focus-visible plus reduced-motion rules across every page.",
    },
   {
        date: "2026-10-16",
        text: "Added Talks &amp; Reports with a Tuza-theorem talk summary, unified the materials pages into a compact click-to-open style, added Finite Fields notes and the Feng &amp; Liao textbook with reorganized homework, added a Statement page and a C++ data-structure code section, reorganized the site into study/ and research/, refreshed update dates, and removed obsolete, duplicate, and misplaced files.",
    },
   { 
        date: "2026-09-25", 
        text: "Added a 'Now' page with a semester-based archive and on-demand loading of current and past semesters, redesigned the About page with a warm color theme, a sticky sidebar, and a green Aleph avatar, and polished the personal bio while adding department experience and volunteer work." 
    },
   { 
    date: "2026-09-23", 
    text: "Summary of recent updates: added myteachers page, refreshed research logs, and uploaded math modeling resources" 
    },
    { 
        date: "2026-09-20", 
        text: "Revamped the research log format and updated several entries" 
    },
    { 
        date: "2026-09-19", 
        text: "Uploaded files related to Mathematical Modeling" 
    },
    { 
        date: "2026-09-15", 
        text: "Updated About page with new research interests" 
    },
    { 
        date: "2026-09-01", 
        text: "Initial website launch" 
    }
];
