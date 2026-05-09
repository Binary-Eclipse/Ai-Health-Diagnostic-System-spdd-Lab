# AI Health Diagnostic System - UML Diagrams

Based on the [AI Health Diagnostic System Proposal](./proposal.txt), here are the requested diagrams representing the system's architecture, workflows, and logical structure.

## 1. Use Case Diagram
This diagram outlines the primary interactions between the different actors (Patient, Doctor, Admin) and the core AI system.

```mermaid
flowchart LR
    %% Actors
    Patient([Patient])
    Doctor([Doctor/Specialist])
    Admin([Administrator])
    AI_System{{AI System}}

    %% Patient Use Cases
    UC1(Enter Symptoms/Upload Images)
    UC2(Voice Input - Bengali)
    UC3(View Triage & Recommendations)
    UC4(View Medicine Price Predictor)

    %% Doctor Use Cases
    UC5(Manage Appointments & OPD Queue)
    UC6(Review Patient Diagnostic Reports)

    %% Admin Use Cases
    UC7(Monitor Public Health Dashboard)

    %% Core System Actions
    UC8(Perform AI Triage Classification)
    UC9(Match Doctor & Hospital)

    %% Relationships
    Patient --> UC1
    Patient --> UC2
    Patient --> UC3
    Patient --> UC4
    
    Doctor --> UC5
    Doctor --> UC6
    
    Admin --> UC7
    
    UC1 -.-> |Input to| AI_System
    UC2 -.-> |Input to| AI_System
    
    AI_System --> UC8
    AI_System --> UC9
    
    UC8 -.-> |Outputs to| UC3
    UC9 -.-> |Outputs to| UC3
    UC8 -.-> |Data flows to| UC7
```

## 2. Activity Diagram
Visualizes the flow from "User Input" to "Diagnosis/Hospital Suggestion."

```mermaid
stateDiagram-v2
    [*] --> UserInput
    UserInput --> TextSymptoms: Enters Text
    UserInput --> ImageUpload: Uploads X-ray/Scan
    UserInput --> VoiceInput: Speaks in Bengali
    
    TextSymptoms --> DataFusion
    ImageUpload --> DataFusion
    VoiceInput --> SpeechToText
    SpeechToText --> DataFusion
    
    DataFusion --> AITriage
    
    AITriage --> Classification
    
    Classification --> Stable: Risk Low
    Classification --> Urgent: Risk Medium
    Classification --> Emergency: Risk High
    
    Stable --> RecommendMedicines
    Urgent --> RecommendSpecialists
    Emergency --> RecommendNearestHospital
    
    RecommendMedicines --> DisplayResults
    RecommendSpecialists --> DisplayResults
    RecommendNearestHospital --> DisplayResults
    
    DisplayResults --> [*]
```

## 3. Class Diagram
Details the system's backend entity structure: User, Report, Model, Doctor, Medicine, and Diagnostic Request.

```mermaid
classDiagram
    class User {
        +UUID id
        +String name
        +String phone
        +String role
        +login()
        +logout()
    }
    
    class Patient {
        +int age
        +String gender
        +String location
        +String medicalHistory
        +submitRequest()
        +viewHistory()
    }
    
    class Doctor {
        +String specialization
        +String licenseNumber
        +String hospitalAffiliation
        +updateAvailability()
        +reviewCases()
    }
    
    class Admin {
        +String department
        +viewDashboard()
        +manageUsers()
    }
    
    User <|-- Patient
    User <|-- Doctor
    User <|-- Admin

    class DiagnosticRequest {
        +UUID requestId
        +DateTime timestamp
        +String status
        +String triageLevel
        +processRequest()
        +updateStatus()
    }
    
    class Report {
        +UUID reportId
        +String symptomsText
        +String voiceTranscript
        +String imageUrl
        +String aiAssessment
        +generatePDF()
    }
    
    class Model {
        +String modelName
        +String version
        +float accuracy
        +predict(data)
        +train()
    }
    
    class Medicine {
        +String medicineName
        +float currentPrice
        +float predictedPrice
        +predictPriceFluctuation()
    }

    Patient "1" --> "*" DiagnosticRequest : makes
    DiagnosticRequest "1" *-- "1" Report : generates
    DiagnosticRequest "*" --> "1" Model : analyzed by
    Doctor "1" --> "*" DiagnosticRequest : consults on
    Medicine "*" --> "1" DiagnosticRequest : suggested in
```

## 4. State Chart
Tracks the lifecycle of a patient's "Diagnostic Request".

```mermaid
stateDiagram-v2
    [*] --> Pending : Request Submitted
    Pending --> Processing : Sent to ML/AI Models
    Processing --> AwaitingReview : Manual Doctor Review Required
    Processing --> Completed : AI Triage Successful
    AwaitingReview --> Completed : Doctor Finalized Triage
    Completed --> [*]
```

## 5. Sequence Diagram
Illustrates the step-by-step API calls between the Frontend, API Gateway, ML Server, and Database during a request diagnosis process.

```mermaid
sequenceDiagram
    actor Patient
    participant Frontend
    participant API_Gateway
    participant ML_Server
    participant Database

    Note over Patient,Database: Patient Diagnostic Submission Flow

    Patient->>Frontend: Submit Symptoms / Voice / Upload Image
    Frontend->>API_Gateway: POST /api/v1/diagnose (Payload)
    
    API_Gateway->>Database: Save Initial Request (Status: Pending)
    Database-->>API_Gateway: Return Request ID
    
    API_Gateway->>ML_Server: Forward Data (Text/Image/Audio)
    
    Note over ML_Server: Execute Data Fusion
    Note over ML_Server: Distribute to CNN / NLP Models
    Note over ML_Server: Generate Triage Level Classification
    
    ML_Server-->>API_Gateway: AI Assessment & Recommendations
    
    API_Gateway->>Database: Update Request (Status: Completed, Result attached)
    Database-->>API_Gateway: Success
    
    API_Gateway-->>Frontend: Diagnosis Result JSON
    Frontend-->>Patient: Display Triage Level, Hospitals & Doctor Matches
```
