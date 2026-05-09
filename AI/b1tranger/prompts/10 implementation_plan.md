# UI Persistence & Feature Additions Plan

This implementation plan details the steps required to address the UI bugs, add PDF export functionality, implement popups for Recent Scans, and resolve navigation issues. 

## Open Questions & RAG Explanation

### How does RAG work alongside the Gemini API in this project?
RAG (Retrieval-Augmented Generation) is a technique that gives the AI model (Gemini) access to a specific database of knowledge outside its original training data. 
- **Currently in this project:** The `rag.service.js` file simulates RAG by feeding a hardcoded string (`BANGLADESH_MEDICAL_PROTOCOLS`) to Gemini alongside the user's symptoms. Gemini uses this specific medical protocol to assess the symptoms.
- **In Production (The `data/` folder):** The `data/vector_scripts/embed_knowledge.py` script is designed to take actual PDF/Markdown medical protocol files from `data/medical_protocols/`, chunk them into pieces, convert them into mathematical vectors (embeddings), and store them in a PostgreSQL database (`pgvector`). When a user submits symptoms, the system converts their symptoms into a vector, searches the database for the most similar medical protocols, and feeds *only* the relevant paragraphs to Gemini.

## Proposed Changes

### Dashboard Layout & Sidebar Persistence
The left sidebar scrolls out of view because its parent wrapper allows the entire body to scroll.
#### [MODIFY] `Final/ai-health-system/client/src/app/(DashOption)/layout.js`
- Change the main wrapper from `min-h-screen bg-gray-50` to `h-screen overflow-hidden bg-gray-50`. This will lock the main browser scrollbar. The `main` content area already has `overflow-y-auto`, so only the page content will scroll, keeping the sidebar fixed on the left.

### Sidebar Logout Button
#### [MODIFY] `Final/ai-health-system/client/src/app/Components/Dashboard/sidebar.jsx`
- Add an `onClick` handler to the logout button.
- Implement `authClient.signOut()` and `router.push('/')` to redirect the user to the home page and clear their session.

### "Get Report" PDF Export
#### [MODIFY] `Final/ai-health-system/client/src/app/Components/Dashboard/Score.jsx`
- Add an `onClick` event to the "Get Report" button that triggers `window.print()`.
- We will rely on CSS `@media print` rules (which we will add to `globals.css`) to hide the sidebar, header, and format the dashboard layout into a clean PDF printable document when the user clicks the button.

#### [MODIFY] `Final/ai-health-system/client/src/app/globals.css`
- Add `@media print` directives to hide `.sidebar`, `.header`, and adjust page margins for PDF formatting.

### Recent Scans Popups
#### [MODIFY] `Final/ai-health-system/client/src/app/Components/Dashboard/Recentscan.jsx`
- Refactor the "View All" button to toggle a full-screen Modal (`<dialog>` or fixed absolute div) containing the full list of medical reports, instead of just expanding the DOM list.
- Add an `onClick` handler to the individual list items inside both the main view and the "View All" modal.
- Create a secondary Modal component that opens when an item is clicked, displaying the detailed `diagnosis`, `triage_level`, `date`, and `cnn_analysis` of that specific report.

### Home Screen Top Bar Persistence
#### [MODIFY] `Final/ai-health-system/client/src/app/Components/Home/Header/Header.jsx`
- Change the outermost `<div>` classes from `relative z-10 w-full top-0` to `fixed top-0 w-full z-50 bg-white/80 backdrop-blur-md shadow-sm`. This will keep it sticky at the top while scrolling.

#### [MODIFY] `Final/ai-health-system/client/src/app/page.js`
- Add `pt-24` (padding-top) to the main `header` wrapper so that the fixed header does not overlap the top content.

### Footer Link and Colors
#### [MODIFY] `Final/ai-health-system/client/src/app/Components/Home/Footer/Foot.jsx`
- Update the text color classes to use darker shades (e.g., `text-slate-900` instead of lighter grays).
- Wrap the "About" link with a Next.js `<Link href="https://github.com/Binary-Eclipse/Ai-Health-Diagnostic-System-spdd-Lab" target="_blank">`.

## Verification Plan

### Manual Verification
1. Log in and verify the sidebar stays static while scrolling down the dashboard.
2. Click the "Logout" button and verify it redirects to `/`.
3. Scroll down the Home screen and verify the top navigation bar remains sticky.
4. Check the footer to ensure the text is darker and the "About" link goes to GitHub.
5. Click "Get Report" to verify the browser print dialog opens with a clean layout.
6. Click "View All" in Recent Scans to verify the list modal opens. Click an individual record to verify the details modal opens.
