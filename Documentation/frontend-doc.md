# Frontend Documentation: AI Health Diagnostic System

This document provides a technical overview and guide for the frontend project files of the AI Health Diagnostic System.

## 1. User Workflow & Activity Diagram

The system follows a multi-modal diagnostic workflow as illustrated in the project's activity diagram.

### Workflow Paths
- **Input Entry**:
    - **Text Input**: Users manually enter symptoms (TextSymptoms).
    - **Image Upload**: Users upload medical scans or X-rays (ImageUpload).
    - **Bengali Voice Input**: Users speak their symptoms in Bengali, which is processed via VoiceInput and SpeechToText.
- **Processing Layer**:
    - **Data Fusion**: Merges data from all input sources into a unified health profile.
    - **AI Triage**: Prioritizes cases based on the urgency detected in the fused data.
    - **Classification**: Categorizes the case into three risk levels:
        - **Risk Low**: Leads to "Stable" status and "Recommend Medicines".
        - **Risk Medium**: Leads to "Urgent" status and "Recommend Specialists".
        - **Risk High**: Leads to "Emergency" status and "Recommend Nearest Hospital".
- **Output**: Results are displayed to the user via the "DisplayResults" interface.

### Implementation Status
Currently, the frontend project (`Front-End/Joy/code`) primarily implements the **Landing Page** and the **DisplayResults (Dashboard)** components. 

| Feature | Status | Location / Note |
| :--- | :--- | :--- |
| Landing Page | **Implemented** | `App.jsx`, `componenets/Home/` |
| Dashboard UI | **Implemented** | `componenets/dashboard_sec/dashboard/` |
| Text/Image Input | **Mocked/UI Only** | Basic structures in Dashboard. |
| Bengali Voice Input | **Pending** | Requires integration with Speech-to-Text APIs. |
| Data Fusion & AI Triage| **Pending** | Logical processing layer (usually Backend). |

### Conceptual Logic Demos (Pending Sections)
Below are abstract representations of how the core logic for the pending sections should be structured:

#### **Speech-to-Text (Bengali)**
```javascript
/**
 * Abstract function for processing Bengali voice input
 */
async function processVoiceToText(audioBlob) {
    // 1. Capture audio data from user
    // 2. POST to Speech-to-Text service with 'bn-BD' language code
    // 3. Return the transcribed symptom string
}
```

#### **Data Fusion & AI Triage**
```javascript
/**
 * Merges multi-modal inputs for classification
 */
function performDataFusion(textData, imageData, voiceData) {
    return {
        unifiedContext: "Combined insights from text, scans, and transcripts",
        timestamp: Date.now()
    };
}

/**
 * Prioritizes the case based on fused data
 */
function runAITriage(fusedContext) {
    // Logic to determine processing priority
}
```

---

## 2. Project Files Overview

| File / Directory | Description |
| :--- | :--- |
| `src/main.jsx` | The application entry point that mounts the React app. |
| `src/App.jsx` | Main layout and routing controller (Landing vs Dashboard). |
| `src/index.css` | Global styles, including Tailwind CSS directives. |
| `src/App.css` | Specific styles for the App component. |
| `src/componenets/` | Directory containing all React components (Note: Folder name contains a typo). |
| `src/assets/` | Static assets like images and icons. |
| `package.json` | Project dependencies and scripts. |
| `vite.config.js` | Vite build tool configuration. |

> [!NOTE]
> *Other files that need detailed guide*: Components inside `Home/`, `sidebar/`, and individual utility hooks.

---

## 3. In-Depth File Analysis: `App.jsx`

`App.jsx` serves as the primary controller for the user interface state. It manages the transition between the landing page and the functional dashboard.

- **State Management**: Uses a `getstarted` boolean state to toggle between the landing page view and the main application dashboard.
- **Conditional Rendering**:
    - If `getstarted` is `false`: Renders the `Header`, and various `Card` sections (`Card`, `Card_2`, `Card_3`) which explain how the system works and supported diagnostics.
    - If `getstarted` is `true`: Renders the `Sidebar`, which likely contains the navigation to the Dashboard.
- **Suspense Integration**: Utilizes React's `Suspense` with a loading spinner to handle asynchronous data fetching for the landing page cards (fetching from `.json` files).
- **Key Components Imported**:
    - `Header`: Navigation and CTA for starting the diagnosis.
    - `Card`, `Card_2`, `Card_3`: Informational sections for the landing page.
    - `Sidebar`: The main navigation shell for the authenticated/active user experience.

---

## 4. In-Depth File Analysis: `dashboard_sec`

The `dashboard_sec` directory (located at `src/componenets/dashboard_sec/dashboard`) contains the core components for the "DisplayResults" part of the workflow.

- **Dashboard.jsx**:
    - Acts as the main container for the user's health overview.
    - Fetches dashboard data and maps it to `Cards` components.
    - Orchestrates the layout of graphs and recent scan history.
- **Recentscan.jsx**:
    - A complex table component that displays historical diagnostic data.
    - **Fields**: Type, Date, Diagnosis, Confidence Score (with progress bar), and Status.
    - **Functionality**: Includes an "Expand/Collapse" feature to toggle between a summary view and a detailed view with download actions.
- **Graph.jsx & Barchart.jsx**:
    - Leverages **Recharts** to provide visual analytics of health trends.
- **Cards.jsx**:
    - Reusable UI component for displaying individual metric highlights (e.g., Heart Rate, Active Minutes).
- **Score.jsx**:
    - Displays specialized health scores or summary metrics using visual gauges or indicators.

---

## 5. Technology Stack

- **Framework**: [React 19](https://react.dev/)
- **Build Tool**: [Vite](https://vitejs.dev/)
- **Styling**: 
    - [Tailwind CSS v4](https://tailwindcss.com/)
    - [daisyUI v5](https://daisyui.com/) (Component library for Tailwind)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Charts**: [Recharts](https://recharts.org/)

---

## 6. Final Project Merge Guide

When merging these frontend files into the `Final` project directory, follow this structural integration guide.

### File Structure Integration
To maintain project cleanliness and ensure the build system works correctly, relocate files as follows:

1.  **Source Code (`src`)**: 
    - Move all contents of `Front-End/Joy/code/src` to `Final/src`.
    - Ensure the `componenets` directory is moved intact (you may <mark>consider renaming it to `components`</mark> during the merge, but <mark>ensure all import paths are updated accordingly</mark>).
2.  **Configuration Files**:
    - Move `package.json`, `vite.config.js`, and `tailwind.config.js` (if present) to the `Final` root.
    - **Merge Dependencies**: If `Final` already has a `package.json`, manually merge the `dependencies` and `devDependencies` from the frontend to avoid overwriting existing backend or shared libraries.
3.  **Public Assets**:
    - Move the contents of `Front-End/Joy/code/public` (e.g., `.json` data files like `home_card_1.json`) to `Final/public`.
4.  **Index Entry**:
    - Ensure `index.html` from the frontend is placed in the `Final` root or merged if an existing entry point exists.

> [!IMPORTANT]
> **Path Resolution**: After moving files, verify that all import statements (especially those using relative paths like `../../componenets/...`) still resolve correctly. It is recommended to run `npm install` and `npm run dev` immediately after the merge to identify broken paths.

---

## 7. How to Run the Frontend Code

Follow these steps to run the frontend project locally during development:

### Prerequisites
- **Node.js**: Ensure you have Node.js installed (LTS version recommended).
- **Package Manager**: npm (comes with Node.js) or Yarn.

### Setup Instructions
1.  **Navigate to the Project Directory**:
    Open your terminal and change the directory to the frontend code location:
    ```bash
    cd "Front-End/Joy/code"
    ```
2.  **Install Dependencies**:
    Install the required libraries and packages listed in `package.json`:
    ```bash
    npm install
    ```
3.  **Start the Development Server**:
    Launch the Vite development server with Hot Module Replacement (HMR):
    ```bash
    npm run dev
    ```
4.  **Access the Application**:
    Once the server starts, it will provide a local URL (typically `http://localhost:5173`). Open this URL in your web browser to view the application.

### Other Commands
- **Build for Production**: `npm run build` (Generates optimized files in the `dist` folder).
- **Preview Production Build**: `npm run preview` (Runs the built application locally).
- **Linting**: `npm run lint` (Checks the code for style and syntax errors).
