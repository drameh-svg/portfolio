/* Shared project data for the homepage, featured page,
   full projects deck, and individual project pages. */
(function (root) {
    function shot(folder, file, alt) {
        return { src: "img/" + folder + "/" + file, alt: alt };
    }

    var categories = [
        { id: "data-ml", label: "Data & ML" },
        { id: "marketing-comms", label: "Marketing & Comms" }
    ];

    var categoryLabels = {
        "data-ml": "Data & ML",
        "marketing-comms": "Marketing & Comms"
    };

    var projects = [
        /* ---------- DATA & ML ---------- */
        {
            id: "yousra",
            title: "Yousra",
            order: 0,
            categories: ["data-ml"],
            year: "2026",
            summary: "AI-powered modest fashion discovery and shopping platform.",
            blurb: "Modest fashion discovery and shopping platform built with SigLIP2, Serper, Gemini, Next.js, and Supabase.",
            lede: "AI-powered modest fashion discovery and shopping platform.",
            cover: "img/yousra/cover.jpg",
            coverAlt: "Yousra modest fashion platform",
            tags: ["SigLIP2", "Serper", "Gemini", "Next.js", "Supabase"],
            links: [],
            sections: [
                {
                    label: "Overview",
                    paragraphs: [
                        "Modest fashion discovery and shopping platform filtering items by coverage, style, and budget using SigLIP2, Serper, Gemini, Next.js, and Supabase."
                    ]
                }
            ]
        },
        {
            id: "spotify",
            title: "Spotify Data Analysis",
            order: 1,
            categories: ["data-ml"],
            year: "2026",
            summary: "Genre-specific rollout analysis of how release size, duration, and artist following relate to streams.",
            blurb: "Regression and data analysis in R examining release size, track duration, and artist followers across genres.",
            lede: "Genre-specific rollout analysis of how release size, duration, and artist following relate to Spotify streams.",
            cover: "img/spotify/cover.jpg",
            coverAlt: "Spotify data analysis",
            tags: ["R", "tidyverse", "moderndive", "Regression", "Data Visualization"],
            links: [
                { label: "GitHub repository", href: "https://github.com/drameh-svg/spotify_data_analysis" }
            ],
            sections: [
                {
                    label: "Overview",
                    paragraphs: [
                        "Analysis in R evaluating how release size, track duration, and artist followers relate to streaming performance across genres."
                    ]
                }
            ]
        },
        {
            id: "arkadium",
            title: "Arkadium",
            order: 2,
            categories: ["data-ml"],
            year: "2026",
            summary: "Research scoring 115 gameplay episodes across 5 games and 3 frontier models.",
            blurb: "Evaluation of frontier models across structured gameplay episodes and rule-following benchmarks.",
            lede: "Evaluating LLM reasoning and rule adherence across structured gameplay episodes.",
            cover: "img/arkadium/1.jpg",
            coverAlt: "Arkadium LLM evaluation",
            tags: ["LLM Evaluation", "Research", "Python", "Data Analysis"],
            links: [],
            sections: [
                {
                    label: "Overview",
                    paragraphs: [
                        "Evaluated model performance across structured gameplay episodes, tracking rule adherence, strategic choices, and session trends."
                    ]
                }
            ]
        },
        {
            id: "shadegap",
            title: "Shade Gap",
            order: 3,
            categories: ["data-ml"],
            year: "2025",
            summary: "Data visualization, geospatial research, and policy analysis of shade inequality.",
            blurb: "Spatial and quantitative analysis comparing canopy coverage, heat exposure, and policy context.",
            lede: "Data and spatial analysis of shade inequality and heat exposure.",
            cover: "img/projects/project7.jpg",
            coverAlt: "Shade Gap",
            tags: ["Data Visualization", "Geospatial Analysis", "Policy Research"],
            links: [],
            sections: [
                {
                    label: "Overview",
                    paragraphs: [
                        "Mapped canopy coverage against heat levels and policy context to highlight disparities and mitigation strategies."
                    ]
                }
            ]
        },
        {
            id: "clothing",
            title: "Clothing Classifier",
            order: 4,
            categories: ["data-ml"],
            year: "2026",
            summary: "Image classification model trained on clothing categories.",
            blurb: "Machine learning image classification pipeline for apparel categories.",
            lede: "Image classification model for apparel categories.",
            cover: "img/clothing/cover.jpg",
            coverAlt: "Clothing classifier",
            tags: ["Python", "Machine Learning", "Image Classification"],
            links: [
                { label: "View on GitHub", href: "https://github.com/drameh-svg/MLProjects/tree/main/Clothing_Categorization" }
            ],
            sections: [
                {
                    label: "Overview",
                    paragraphs: [
                        "Trained and evaluated a classification model to categorize apparel images across distinct garment classes."
                    ]
                }
            ]
        },
        {
            id: "shift",
            title: "Shift SC Website",
            order: 5,
            categories: ["data-ml"],
            year: "2026",
            summary: "Website for Shift SC public policy and technology initiatives.",
            blurb: "Web presence for Shift SC showcasing public policy and technology research.",
            lede: "Official website for Shift SC.",
            cover: "",
            coverAlt: "Shift SC Website",
            placeholder: "Shift SC",
            tags: ["Web", "Public Policy", "Tech"],
            links: [
                { label: "Visit Shift SC Website", href: "https://shift-public-policy.vercel.app/" }
            ],
            sections: [
                {
                    label: "Overview",
                    paragraphs: [
                        "Web presence for Shift SC public policy and technology initiatives at https://shift-public-policy.vercel.app/."
                    ]
                }
            ]
        },
        {
            id: "covid-sentiment",
            title: "COVID-19 Sentiment Analysis",
            order: 6,
            categories: ["data-ml"],
            year: "2026",
            summary: "Sentiment and emotion analysis across Reddit posts and subreddits.",
            blurb: "Large-scale text and sentiment analysis across Reddit posts using NLP models.",
            lede: "Sentiment and emotion analysis of COVID-19 discussions on Reddit.",
            cover: "img/covid-sentiment/cover.jpg",
            coverAlt: "COVID-19 Sentiment Analysis",
            tags: ["NLP", "Sentiment Analysis", "Python", "Data Science"],
            links: [],
            sections: [
                {
                    label: "Overview",
                    paragraphs: [
                        "Analyzed polarity and emotion shifts across Reddit posts and subreddits during the pandemic."
                    ]
                }
            ]
        },

        /* ---------- MARKETING & COMMS ---------- */
        {
            id: "orbit",
            title: "Orbit",
            order: 7,
            categories: ["marketing-comms"],
            year: "2026",
            page: "orbit.html",
            summary: "Product positioning, Meta ads, and launch messaging for Orbit by Glow Gadget.",
            blurb: "Product positioning, Meta ads, and campaign execution for Orbit.",
            lede: "Marketing and launch strategy for Orbit.",
            cover: "img/orbit/hero-hand.jpg",
            coverAlt: "Orbit",
            tags: ["Meta Ads", "Brand", "Marketing", "Launch"],
            links: [
                { label: "Live landing page", href: "https://tryglowgadget.vercel.app/" },
                { label: "Full case study", href: "orbit.html" }
            ],
            sections: []
        },
        {
            id: "estera",
            title: "Estera",
            order: 8,
            categories: ["marketing-comms"],
            year: "2025",
            summary: "Brand identity, campaign language, and launch communications for Estera.",
            blurb: "Brand system, campaign messaging, and visual communications for Estera.",
            lede: "Brand and communications work for Estera.",
            cover: "img/projects/project5.jpg",
            coverAlt: "Estera",
            tags: ["Brand Identity", "Campaign", "Communications"],
            links: [],
            sections: [
                {
                    label: "Overview",
                    paragraphs: [
                        "Developed brand messaging, visual identity, and launch communications for Estera."
                    ]
                }
            ]
        },
        {
            id: "moca",
            title: "MOCA",
            order: 9,
            categories: ["marketing-comms"],
            year: "2024–2025",
            summary: "Posters, merch, and social communications for a citywide Teen Night of 500+ guests.",
            blurb: "Communications and outreach for the Museum of Contemporary Art Teen Night.",
            lede: "Communications and event promotion for MOCA.",
            cover: "img/projects/project1.jpg",
            coverAlt: "MOCA",
            tags: ["Communications", "Poster Design", "Social Media", "Event Marketing"],
            links: [],
            sections: [
                {
                    label: "Overview",
                    paragraphs: [
                        "Created posters, merchandise, and social content for a citywide Teen Night reaching 500+ attendees."
                    ]
                }
            ]
        },
        {
            id: "swimuphill",
            title: "SwimUpHill",
            order: 10,
            categories: ["marketing-comms"],
            year: "2026",
            summary: "Event posters and Whiskware activation slides for SwimUpHill.",
            blurb: "Campaign posters and Whiskware activation slides for SwimUpHill partnerships and events.",
            lede: "Event posters and Whiskware activation slides for SwimUpHill.",
            cover: "img/swimuphill/poster-cream.jpg",
            coverAlt: "SwimUpHill poster",
            tags: ["Posters", "Activation Slides", "Whiskware", "Partnerships", "Comms"],
            links: [],
            sections: [
                {
                    label: "Posters",
                    paragraphs: [
                        "Designed event posters supporting SwimUpHill initiatives and community partnerships."
                    ],
                    images: [
                        shot("swimuphill", "poster-cream.jpg", "SwimUpHill cream poster"),
                        shot("swimuphill", "poster-blue.jpg", "SwimUpHill blue poster")
                    ]
                },
                {
                    label: "Whiskware Activation Slides",
                    paragraphs: [
                        "Created activation slides pairing Whiskware with SwimUpHill event activations."
                    ],
                    images: [
                        shot("whiskware", "1.jpg", "Whiskware activation slide 1"),
                        shot("whiskware", "2.jpg", "Whiskware activation slide 2"),
                        shot("whiskware", "3.jpg", "Whiskware activation slide 3"),
                        shot("whiskware", "4.jpg", "Whiskware activation slide 4")
                    ]
                }
            ]
        }
    ];

    root.PORTFOLIO = {
        categories: categories,
        categoryLabels: categoryLabels,
        projects: projects,
        byId: function (id) {
            for (var i = 0; i < projects.length; i++) {
                if (projects[i].id === id) return projects[i];
            }
            return null;
        },
        sorted: function () {
            return projects.slice().sort(function (a, b) { return a.order - b.order; });
        },
        inCategory: function (filter) {
            return this.sorted().filter(function (project) {
                if (filter === "all") return true;
                return project.categories.indexOf(filter) !== -1;
            });
        },
        labelFor: function (id) {
            return categoryLabels[id] || id;
        },
        labelsFor: function (project) {
            var self = this;
            return project.categories.map(function (id) { return self.labelFor(id); });
        }
    };
})(typeof globalThis !== "undefined" ? globalThis : this);