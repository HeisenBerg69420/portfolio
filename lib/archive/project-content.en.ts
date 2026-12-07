import type { ArchiveFileId } from "./files";
import type { ProjectContent } from "./project-content";

export const projectContentEn: Record<ArchiveFileId, ProjectContent> = {
  physics: {
    summary:
      "AR-Physics brings interactive physics experiments to smartphones and iPads. Learners place virtual experimental setups in their own space, change parameters and immediately observe how the experiment responds.",
    facts: [
      { label: "Period", value: "2023–2026" },
      { label: "Team", value: "5 people" },
      { label: "Status", value: "Live in the App Store · Firebase backend" },
    ],
    sections: [
      {
        title: "Starting point and idea",
        text: "Many physical concepts become easier to understand when learners can investigate them themselves. In everyday teaching, however, real experiments depend on available equipment, space and class time. This led to the idea of making experiments accessible as interactive augmented-reality applications that combine observation, explanation and knowledge checks in one product.",
      },
      {
        title: "Product development as a team",
        text: "AR-Physics was created by a five-person team. Alongside the technical development, we built a business concept, presented the idea at competitions and tested the application in school settings. The app first launched in the App Store in September 2023 and grew from a single AR experiment into a production learning product with a Firebase backend and several ways to explore physics.",
      },
      {
        title: "Architecture and technology",
        text: "The Unity app combines three layers: AR places virtual experimental setups in the room, physics simulations respond to adjustable parameters, and learning features such as explanations and quizzes accompany the experiments. A Firebase backend provides the server-side connection. The application runs on iPhone and iPad and is distributed through the App Store.",
      },
    ],
    technologies: ["Unity", "Firebase", "Augmented Reality", "iOS / iPadOS"],
    media: [
      {
        kind: "image",
        src: "/ARP1.png",
        alt: "AR-Physics quiz generator on an iPad",
      },
      {
        kind: "image",
        src: "/ARP2.png",
        alt: "AR-Physics application displaying a virtual solar system in a room",
      },
    ],
      repositories: [
          { label: "Website AR-Physics", href: "https://arphysics.de" },
      ],
  },
  cad: {
    summary:
      "AR-CAD connects technical 3D models with the information required for assembly, service and training. Components, documents, media and step-by-step instructions are organized in one web application.",
    facts: [
      { label: "Period", value: "March–August 2026" },
      { label: "Team", value: "2 people" },
      { label: "Status", value: "Production deployment on the customer VPS" },
    ],
    sections: [
      {
        title: "From geometry to usable knowledge",
        text: "A CAD model describes the geometry of a system, but it does not automatically explain which document belongs to a component or how a task should be performed. AR-CAD prepares existing designs for practical information use and makes assemblies, documents and work instructions accessible together.",
      },
      {
        title: "Web editor and workflows",
        text: "A model library, structure tree and interactive 3D viewer bring assemblies, individual components and functional clusters together. Images, PDFs, videos and links can be assigned to the appropriate objects. Ordered instruction steps point directly to components or clusters, keeping technical information connected to the model.",
      },
      {
        title: "Architecture and access control",
        text: "Authentication is handled through Microsoft Entra ID and Auth.js. Global roles and model-specific permissions determine which content can be viewed or edited. Files and metadata are stored in SharePoint through Microsoft Graph; a local storage alternative supports development without changing the domain model used by the interface.",
      },
      {
        title: "3D asset processing",
        text: "The central import processes glTF models and their related assets. Server-side conversion to USDZ additionally prepares the 3D data for future use on iOS and AR devices. The project is therefore more than a viewer: it combines 3D presentation, domain structure, media management, workflows and authorization in one application.",
      },
    ],
    technologies: ["Next.js", "React", "TypeScript", "Three.js", "Auth.js", "Microsoft Graph", "SharePoint", "glTF / USDZ"],
    media: [
      {
        kind: "video",
        src: "/ARCAD1.mp4",
        label: "AR-CAD web editor and 3D model",
      },
      {
        kind: "video",
        src: "/ARCAD2.mp4",
        label: "AR-CAD workflow and instructions",
      },
    ],
  },
  povi: {
    summary:
      "Povi-Bot is a transparent desktop companion with sprite animations, native window interaction and local image classification. A TypeScript interface and a Rust backend are combined into a desktop application through Tauri.",
    facts: [
      { label: "Period", value: "June–July 2026" },
      { label: "Team", value: "1 person" },
      { label: "Status", value: "Release v0.1.0 · project inactive" },
    ],
    sections: [
      {
        title: "Desktop character and interaction",
        text: "The animated character lives in a transparent desktop window and responds to its environment. Declarative sequences control sprite frames and switch between animation states. Its gaze direction is calculated from the mouse position relative to the center of the window, making Povi feel like a small desktop companion instead of a simple looping animation.",
      },
      {
        title: "Local image processing",
        text: "Camera frames are passed to the native backend through Tauri commands and processed entirely on the device. The Rust backend loads PoviNet.onnx and its classes, prepares RGB frames for the model and averages predictions across five frames. A separate foreground detector uses image differences to highlight changes in the camera image.",
      },
      {
        title: "Division between TypeScript and Rust",
        text: "The interface handles presentation, animation and user interaction, while the Rust backend manages the model and processing state. This split enables native ONNX inference without shipping a complete Python environment with the desktop app. It also keeps visual states independent from the inference logic for testing and further development.",
      },
      {
        title: "Technical status",
        text: "The project includes the desktop interface, native ONNX integration, local frame processing and tests for animation, movement, spatial state and vision contracts. Temporal smoothing stabilizes single-frame classifications; it is deliberately not presented as a separately trained video action-recognition model.",
      },
    ],
    technologies: ["Tauri 2", "TypeScript", "Rust", "Vite", "ONNX Runtime / ort", "Vitest"],
    repositories: [
      { label: "GitHub · Povi-Bot", href: "https://github.com/HeisenBerg69420/Povi-Bot" },
    ],
    media: [
      {
        kind: "image",
        src: "/Povbot1.png",
        alt: "Povi-Bot with a dialog bubble inside a development environment",
      },
      {
        kind: "video",
        src: "/Povbot2.mp4",
        label: "Povi-Bot animation and desktop interaction",
      },
    ],
  },
  vision: {
    summary:
      "This computer-vision project covers the complete path from a custom camera image to a running ML application: record training data, train a CNN with PyTorch, export it to ONNX and classify new images live.",
    facts: [
      { label: "Period", value: "Since November 2026" },
      { label: "Status", value: "Application in active development" },
    ],
    sections: [
      {
        title: "A complete ML pipeline",
        text: "The focus is not only the trained model, but the interaction between every stage before and after it. A Tkinter interface captures RGB images and binary motion masks. Recording, data processing, training, export and live use are separated into dedicated modules, keeping the data flow and transitions between stages understandable.",
      },
      {
        title: "Training and export",
        text: "The dataset structure creates classes and reproducible training and validation splits. Training can use a compact project CNN, AlexNet or GoogLeNet with an adapted number of classes. AdamW, learning-rate scheduling and early stopping support training, while the best checkpoint is selected by validation loss. The model and class order are then exported together to ONNX.",
      },
      {
        title: "Live classification and tracking",
        text: "ONNX Runtime executes the exported model on new camera frames. OpenCV additionally calculates Farnebäck optical flow, groups moving pixels and assigns persistent tracking IDs to detected regions. This brings classification, movement and foreground analysis together in one debugging view.",
      },
      {
        title: "Result and context",
        text: "The repository contains the pipeline, model artifacts, training logs and visualizations. Consistent handling of input size, color channels, normalization and class order from training to live inference is a central concern. No general accuracy claim is made without an independent test set and a robust evaluation.",
      },
    ],
    technologies: ["Python", "PyTorch", "Torchvision", "OpenCV", "NumPy", "ONNX Runtime", "Tkinter", "Matplotlib"],
    repositories: [
      { label: "GitHub · Computer Vision", href: "https://github.com/HeisenBerg69420/NeuroInspiredcomputing" },
    ],
    media: [
      {
        kind: "image",
        src: "/CVTest1.jpg",
        alt: "Computer-vision debugging view with optical flow, motion mask, tracking and classification",
      },
      {
        kind: "video",
        src: "/CVTest2.mp4",
        label: "Live classification and motion analysis",
      },
    ],
  },
  hmi: {
    summary:
      "The HMI is an operator interface for industrial welding systems. Programs, weld points, machine states and process values are made accessible through one clearly structured interface.",
    facts: [
      { label: "Period", value: "Since August 2025" },
      { label: "Team", value: "2 people" },
      { label: "Status", value: "In production on multiple welding machines · active development" },
    ],
    sections: [
      {
        title: "Operating concept",
        text: "The main view brings together the information operators need during production. Users select programs and individual weld points, see the current machine mode and move directly to administration, results, system status or statistics. Navigation keeps the current work context visible instead of distributing information across disconnected screens.",
      },
      {
        title: "Programs and weld points",
        text: "Program and node management represent the structure of the welding process. Product information, node data and related component views remain connected to the selected weld point. Roles for operation, setup and service limit the available settings so that complex functions appear only in the appropriate usage context.",
      },
      {
        title: "Process visualization",
        text: "Status indicators show machine readiness and the result of the latest weld at a glance. Target and actual values, together with tolerance ranges, expose deviations in periods, indentation, current, charge and other process values. Color coding, state labels and charts support quick interpretation without hiding the underlying measurements.",
      },
      {
        title: "Purpose of the interface",
        text: "The application translates a complex industrial process into a consistent operating structure. Its focus is fast access to relevant information, unambiguous feedback about machine state and a traceable connection between program, weld point and result.",
      },
    ],
    media: [
      {
        kind: "image",
        src: "/HmiBild.png",
        alt: "HMI production view for an industrial welding system",
      },
      {
        kind: "placeholder",
        mediaKind: "video",
        label: "Operating workflow",
      },
    ],
  },
  backend: {
    summary:
      "A multi-tenant backend platform for collaborating with business customers. The ASP.NET Core API connects companies, users, projects, status updates, chats and documents in a secured system.",
    facts: [
      { label: "Period", value: "Since August 2026" },
      { label: "Team", value: "1 person" },
      { label: "Status", value: "Actively running on a dedicated VPS" },
    ],
    sections: [
      {
        title: "Backend for customer projects",
        text: "The API represents the complete lifecycle of a customer project. Companies and users are managed, projects receive structured updates, and every update can have its own chat with messages and read states. A document library with arbitrarily nested folders connects general project files and update-specific uploads. Public contact requests are protected by spam prevention and rate limits before being processed in a secured administration area.",
      },
      {
        title: "Identity and tenant isolation",
        text: "Zitadel manages authentication, passwords, organizations, roles and permissions. The API validates OAuth or bearer tokens and projects the required user and company data into the local model. Customers can access only their assigned projects, updates, documents and chats, while administrators can operate across tenants. A dedicated permission layer maps roles to more granular access rules for individual endpoints.",
      },
      {
        title: "Data model and integrations",
        text: "PostgreSQL stores companies, user projections, projects, updates, messages, document metadata and notification state. The schema is created idempotently at startup and accessed directly through Npgsql. New companies and customers can be provisioned together with their Zitadel organization, project grant and role. Events such as new messages, document uploads or blocked project updates can trigger notifications through the Hostinger Mail API, while a persistent cooldown prevents duplicate emails.",
      },
      {
        title: "Documentation and operations",
        text: "The versioned REST endpoints are documented and directly testable through an OpenAPI document and an interactive Scalar interface. Docker Compose starts the API and PostgreSQL together. In production, the container runs behind Traefik with automatic TLS certificates. Configuration and secrets remain outside the source code, while health and database endpoints make the application state observable.",
      },
      {
        title: "Quality assurance",
        text: "Integration tests cover health and database endpoints, OpenAPI documents, contact requests, permissions, tenant access, user self-service and email notifications. They verify not only individual services, but also the interaction between the HTTP layer, authentication, data access and domain-specific access rules.",
      },
    ],
    technologies: [".NET 10", "ASP.NET Core", "C#", "PostgreSQL", "Npgsql", "Zitadel", "OAuth 2.0 / OIDC", "OpenAPI / Scalar", "Docker Compose", "Traefik", "xUnit"],
    media: [
      {
        kind: "image",
        src: "/BackendAPI.png",
        alt: "Scalar documentation for the Company API with OAuth login and versioned endpoints",
      },
      {
        kind: "placeholder",
        mediaKind: "video",
        label: "Project and messaging workflow",
      },
    ],
  },
  awards: {
    summary:
      "AR-Physics led not only to a learning application, but also to a series of formative pitch, competition and stage experiences. The awards demonstrate the combination of technical product development, teamwork and clear communication.",
    sections: [
      {
        title: "Die Höhle der Löwen · 2026",
        text: "Together with Felix Lachtrup and Jost Reelsen, I presented AR-Physics to the investors on the German TV show ‘Die Höhle der Löwen’. We had to condense the technical idea, its value for learners and the business model into a focused television pitch. We received an offer of €225,000 but decided to decline it. The episode aired on VOX on March 2, 2026 and introduced the project to a broad audience.",
        link: { label: "TV appearance", href: "https://www.tecup.de/blog/2026/02/26/tv-auftritt-fuer-ar-physics/" },
      },
      {
        title: "STARTUP TEENS · 2024",
        text: "AR-Physics won the Education category of the national STARTUP TEENS Challenge on July 1, 2024. At the final in Berlin, we presented the application not only as a technical project, but as an education product with a target audience and business concept. The team received €10,000 in prize money for further development.",
        link: { label: "Result report", href: "https://www.startupteens.de/news/das-sind-die-challenge-gewinnerinnen-2024/" },
      },
      {
        title: "Westfalen Challenge · 2024",
        text: "AR-Physics won first place in the Westfalen Challenge on April 11, 2024. The final at the German Football Museum in Dortmund was one of the team's first major competition successes. It connected our technical product work with the challenge of explaining the problem, solution and value clearly to a jury.",
        link: { label: "Result report", href: "https://www.swi.nrw/2024/04/11/westfalen-challenge-2024-abgeschlossen-das-siegerteam-steht-fest/" },
      },
      {
        title: "Bundeswettbewerb Informatik · 2023",
        text: "In June 2023, I received a third prize in the semifinal of the German Federal Computer Science Competition. The award reflects my early work on algorithmic problems and forms a technical starting point for the later software, AR and machine-learning projects in this portfolio.",
        link: { label: "LinkedIn", href: "https://www.linkedin.com/in/philipp-siedhoff-085062284/" },
      },
    ],
    media: [
      {
        kind: "image",
        src: "/DHDL.jpeg",
        alt: "The AR-Physics team pitching on Die Höhle der Löwen",
      },
      {
        kind: "image",
        src: "/StartupTeens.jpeg",
        alt: "The AR-Physics team at the 2024 STARTUP TEENS award ceremony",
      },
    ],
  },
};
