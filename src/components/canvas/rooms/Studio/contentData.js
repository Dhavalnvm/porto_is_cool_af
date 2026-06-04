/**
 * Studio Content Data — Dhaval Smart's ACHIEVEMENTS
 *
 * Each item is a monitor in the Studio tower. Clicking opens the HUD overlay
 * with the title / description / link below.
 *
 *   'youtube' (TV shape)      -> HACKATHON wins
 *   'blog'    (monitor shape) -> RESEARCH papers
 *   'tiktok'  (phone shape)   -> HONORS: competitions & certifications
 *
 * NOTE: the monitor SCREEN artwork is still the template's hand-painted texture
 * (an image, not text), so it stays as-is. Titles, descriptions and links are real.
 */

export const PLATFORM_CONFIG = {
    youtube: {
        color: '#FFD700',
        accentColor: '#c9a700',
        icon: '🏆',
        label: 'Hackathon',
        shape: 'tv', // Wide CRT style
    },
    blog: {
        color: '#40E0D0',
        accentColor: '#2d9c93',
        icon: '📄',
        label: 'Research',
        shape: 'monitor', // Thin desktop monitor
    },
    tiktok: {
        color: '#7B2FBE',
        accentColor: '#5a1f8f',
        icon: '🎖️',
        label: 'Honor',
        shape: 'phone', // Vertical phone
    },
};

const RAW_CONTENT_DATA = [
    // ============ HACKATHON WINS (TV monitors) ============
    {
        id: 'hack-hackups',
        platform: 'youtube',
        title: 'HackUps — 1st Runner Up (₹75,000)',
        description: 'ShadowEcho — a dark web threat-intelligence platform with a 4-layer pipeline and 5 intelligence modules for actor fingerprinting and narrative reconstruction. Built with React, FastAPI, ChromaDB and Ollama.',
        frontTexture: '/textures/studio/tvfront_filmikprojektdlamultiego.webp',
        paintedFrontTexture: '/textures/studio/tvfront_filmikprojektdlamultiego_painted.webp',
        thumbnail: null,
        url: 'https://github.com/Dhavalnvm/Lost_From_LIght_ShadowEcho',
        date: '2025-09-01',
        views: '₹75,000 prize',
    },
    {
        id: 'hack-codebits',
        platform: 'youtube',
        title: 'CodeBits Hackathon — Winner (₹25,000)',
        description: 'Lexnova — an AI legal-document guidance system performing multi-agent, clause-level risk analysis and negotiation strategy with LLMs + RAG. Featured in newspaper coverage.',
        frontTexture: '/textures/studio/tvfront_filmikedytowaniezdjec.webp',
        paintedFrontTexture: '/textures/studio/tvfront_filmikedytowaniezdjec_painted.webp',
        thumbnail: null,
        url: 'https://github.com/Dhavalnvm/Lost_from_light_Lexnova',
        date: '2026-03-12',
        views: '₹25,000 prize',
    },
    {
        id: 'hack-enlightenment',
        platform: 'youtube',
        title: 'Enlightenment TechFest — Winner (₹15,000)',
        description: 'InfraPulse — NASA POWER predictive infrastructure maintenance using Prophet + LSTM with real-time weather risk thresholds across 8 infrastructure types.',
        thumbnail: null,
        url: 'https://github.com/Sr1ya/Infra-Pulse',
        date: '2024-11-01',
        views: '₹15,000 prize',
    },
    {
        id: 'hack-resilience',
        platform: 'youtube',
        title: 'Resilience TechMaster — 1st Place (₹7,000)',
        description: 'Winner of the inter-college project presentation at Resilience TechMaster (M.H. Saboo Siddik College of Engineering, IETE Student Forum).',
        thumbnail: null,
        url: '#',
        date: '2024-01-01',
        views: '₹7,000 prize',
    },

    // ============ RESEARCH PAPERS (Blog monitors) ============
    {
        id: 'paper-aether',
        platform: 'blog',
        title: 'Aether: Real-Time Space Weather Platform',
        description: 'A local-first space weather monitoring platform combining stream processing, ensemble ML and RAG-based conversational AI for real-time forecasting, anomaly detection and natural-language querying.',
        frontTexture: '/textures/studio/monitorfront_postnafbdoublewinner.webp',
        paintedFrontTexture: '/textures/studio/monitorfront_postnafbdoublewinner_painted.webp',
        thumbnail: null,
        url: 'https://irjiet.com/Volume-10/Issue-4-April-2026/Aether-A-Real-Time-Space-Weather-Intelligence-Platform-Combining-Stream-Processing-Ensemble-ML-and-RAG-Based-Conversational-AI/3158',
        date: 'IRJIET · Vol 10, Issue 4 · April 2026',
    },
    {
        id: 'paper-beatlens',
        platform: 'blog',
        title: 'BeatLens: Context-Aware Vision-to-Music',
        description: 'A novel framework combining YOLOv8 and CLIP for visual mood analysis to recommend music across 60+ languages based on image content.',
        thumbnail: null,
        url: 'https://irjiet.com/Volume-9/Issue-4-April-2025/BeatLens-A-Context-Aware-Vision-to-Music-Framework-for-Image-Based-Song-Recommendations/2636',
        date: 'IRJIET · Vol 9, Issue 4 · April 2025',
    },
    {
        id: 'paper-aqi',
        platform: 'blog',
        title: 'Robust Predictive Model for Air Quality Index',
        description: 'A robust ensemble machine-learning approach for accurate Air Quality Index forecasting using multi-source environmental data.',
        thumbnail: null,
        url: 'https://irjiet.com/Volume-8/Issue-4-April-2024/Robust-Predictive-Model-to-Forecast-Air-Quality-Index-Level/2172',
        date: 'IRJIET · Vol 8, Issue 4 · April 2024',
    },

    // ============ HONORS: competitions & certifications (Phone monitors) ============
    {
        id: 'comp-poster',
        platform: 'tiktok',
        title: '1st — National Poster Presentation',
        description: 'First place for research excellence at a national-level poster presentation. ₹2,000 prize.',
        frontTexture: '/textures/studio/phonefront_followmeontiktok.webp',
        paintedFrontTexture: '/textures/studio/phonefront_followmeontiktok_painted.webp',
        thumbnail: null,
        url: '#',
        date: 'Competition',
    },
    {
        id: 'comp-ideathon',
        platform: 'tiktok',
        title: '1st — Ideathon',
        description: 'First place in an innovation-challenge ideathon. ₹1,000 prize.',
        thumbnail: null,
        url: '#',
        date: 'Competition',
    },
    {
        id: 'comp-appdesign',
        platform: 'tiktok',
        title: '1st — App Design Challenge',
        description: 'First place for UI/UX excellence in a national app-design challenge. ₹1,000 prize.',
        thumbnail: null,
        url: '#',
        date: 'Competition',
    },
    {
        id: 'comp-national',
        platform: 'tiktok',
        title: 'Runner Up — National Project Presentation',
        description: 'Runner up for research excellence at a national project presentation. ₹2,000 prize.',
        thumbnail: null,
        url: '#',
        date: 'Competition',
    },
    {
        id: 'comp-enlight4x',
        platform: 'tiktok',
        title: '4× Winner — Enlightenment TechFest',
        description: 'Winner across multiple categories at Enlightenment TechFest.',
        thumbnail: null,
        url: '#',
        date: 'Competition',
    },
    {
        id: 'cert-oracle',
        platform: 'tiktok',
        title: 'Oracle OCI Generative AI Professional',
        description: 'Professional certification in Oracle Cloud Infrastructure Generative AI.',
        thumbnail: null,
        url: 'https://catalog-education.oracle.com/ords/certview/sharebadge?id=5240121A5A489B418380C6B7D48C5A536FF704FD61FF0C72DE1571CBBF8205C5',
        date: 'Certification · Oracle',
    },
    {
        id: 'cert-nvidia',
        platform: 'tiktok',
        title: 'NVIDIA Jetson Orin Nano AI',
        description: 'NVIDIA certification for building AI on the Jetson Orin Nano edge platform.',
        thumbnail: null,
        url: 'https://learn.nvidia.com/certificates?id=iYVPqXnVRf-s5trnLaZ9Fw',
        date: 'Certification · NVIDIA',
    },
    {
        id: 'cert-tata',
        platform: 'tiktok',
        title: 'Tata GenAI Powered Data Analysis',
        description: 'Tata / Forage job simulation in GenAI-powered data analysis.',
        thumbnail: null,
        url: 'https://www.theforage.com/simulations/tata/data-analytics-t3zr/completed',
        date: 'Certification · Tata',
    },
    {
        id: 'cert-ros2',
        platform: 'tiktok',
        title: 'ROS2 Robotics Operating System',
        description: 'Certification in the ROS2 robotics operating system.',
        thumbnail: null,
        url: 'https://www.udemy.com/certificate/UC-5e734908-ae38-43d7-b9d7-7e2fd4b486e1/',
        date: 'Certification · Udemy',
    },
];

const ytTextures = ['/textures/studio/tvfront_filmikprojektdlamultiego.webp', '/textures/studio/tvfront_filmikedytowaniezdjec.webp'];
const ytPaintedTextures = ['/textures/studio/tvfront_filmikprojektdlamultiego_painted.webp', '/textures/studio/tvfront_filmikedytowaniezdjec_painted.webp'];
const blogTextures = ['/textures/studio/monitorfront_postnafbdoublewinner.webp'];
const blogPaintedTextures = ['/textures/studio/monitorfront_postnafbdoublewinner_painted.webp'];
const ttTextures = ['/textures/studio/phonefront_followmeontiktok.webp'];
const ttPaintedTextures = ['/textures/studio/phonefront_followmeontiktok_painted.webp'];

let ytIdx = 0, blogIdx = 0, ttIdx = 0;
let ytPIdx = 0, blogPIdx = 0, ttPIdx = 0;

export const CONTENT_DATA = RAW_CONTENT_DATA.map((item) => {
    return {
        ...item,
        frontTexture: item.frontTexture || (
            item.platform === 'youtube' ? ytTextures[ytIdx++ % ytTextures.length] :
                item.platform === 'blog' ? blogTextures[blogIdx++ % blogTextures.length] :
                    ttTextures[ttIdx++ % ttTextures.length]
        ),
        paintedFrontTexture: item.paintedFrontTexture || (
            item.platform === 'youtube' ? ytPaintedTextures[ytPIdx++ % ytPaintedTextures.length] :
                item.platform === 'blog' ? blogPaintedTextures[blogPIdx++ % blogPaintedTextures.length] :
                    ttPaintedTextures[ttPIdx++ % ttPaintedTextures.length]
        )
    };
});

// Helper to get content by platform
export const getContentByPlatform = (platform) => {
    if (platform === 'all') return CONTENT_DATA;
    return CONTENT_DATA.filter(item => item.platform === platform);
};

// Get latest content (for "On Air" indicator)
export const getLatestContent = () => {
    return [...CONTENT_DATA].sort((a, b) => new Date(b.date) - new Date(a.date))[0];
};
