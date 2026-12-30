/* Shared project data for the homepage, featured page,
   full projects deck, and individual project pages. */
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
      cover: "img/yousra/Yousra Pitch (1)_Page_02.jpg",
      coverAlt: "Yousra modest fashion platform",
      tags: ["SigLIP2", "Serper", "Gemini", "Next.js", "Supabase"],
      links: [],
      sections: [
        {
          label: "Overview",
          paragraphs: [
            "Modest fashion discovery and shopping platform filtering items by coverage, style, and budget using SigLIP2, Serper, Gemini, Next.js, and Supabase."
          ]
        },
        {
          label: "Pitch Deck",
          paragraphs: [
            "Key slides from the Yousra product and go-to-market deck."
          ],
          images: [
            shot("yousra", "Yousra Pitch (1)_Page_02.jpg", "Yousra pitch slide 2"),
            shot("yousra", "Yousra Pitch (1)_Page_03.jpg", "Yousra pitch slide 3"),
            shot("yousra", "Yousra Pitch (1)_Page_04.jpg", "Yousra pitch slide 4"),
            shot("yousra", "Yousra Pitch (1)_Page_05.jpg", "Yousra pitch slide 5"),
            shot("yousra", "Yousra Pitch (1)_Page_06.jpg", "Yousra pitch slide 6"),
            shot("yousra", "Yousra Pitch (1)_Page_07.jpg", "Yousra pitch slide 7"),
            shot("yousra", "Yousra Pitch (1)_Page_08.jpg", "Yousra pitch slide 8"),
            shot("yousra", "Yousra Pitch (1)_Page_09.jpg", "Yousra pitch slide 9"),
            shot("yousra", "Yousra Pitch (1)_Page_10.jpg", "Yousra pitch slide 10"),
            shot("yousra", "Yousra Pitch (1)_Page_12.jpg", "Yousra pitch slide 12"),
            shot("yousra", "Yousra Pitch (1)_Page_13.jpg", "Yousra pitch slide 13"),
            shot("yousra", "Yousra Pitch (1)_Page_14.jpg", "Yousra pitch slide 14"),
            shot("yousra", "Yousra Pitch (1)_Page_18.jpg", "Yousra pitch slide 18"),
            shot("yousra", "Yousra Pitch (1)_Page_19.jpg", "Yousra pitch slide 19"),
            shot("yousra", "Yousra Pitch (1)_Page_21.jpg", "Yousra pitch slide 21"),
            shot("yousra", "Yousra Pitch (1)_Page_22.jpg", "Yousra pitch slide 22"),
            shot("yousra", "Yousra Pitch (1)_Page_24.jpg", "Yousra pitch slide 24"),
            shot("yousra", "Yousra Pitch (1)_Page_25.jpg", "Yousra pitch slide 25"),
            shot("yousra", "Yousra Pitch (1)_Page_28.jpg", "Yousra pitch slide 28")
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
        },
        {
          label: "Analysis & Findings",
          paragraphs: [
            "Charts covering dataset screening, model comparisons, diagnostics, and genre-level rollout recommendations."
          ],
          images: [
            shot("spotify", "cover.jpg", "UMG genre rollout strategy cover"),
            shot("spotify", "dataset.jpg", "Dataset overview"),
            shot("spotify", "skew.jpg", "Raw vs log stream distributions"),
            shot("spotify", "duration-followers.jpg", "Duration and artist followers by genre"),
            shot("spotify", "release-size.jpg", "Median streams by release size"),
            shot("spotify", "model-comparison.jpg", "Model comparison across rollout models"),
            shot("spotify", "diagnostics.jpg", "Model reliability and diagnostics"),
            shot("spotify", "hiphop.jpg", "Hip-Hop/Rap artist follower findings"),
            shot("spotify", "pop.jpg", "Pop release size findings"),
            shot("spotify", "latin.jpg", "Latin track duration findings"),
            shot("spotify", "latin-residuals.jpg", "Latin residual analysis"),
            shot("spotify", "recommendations.jpg", "Actionable rollout recommendations")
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
        },
        {
          label: "Evaluation Slides",
          paragraphs: [
            "Methodology, prompt architecture, and model performance across games and turns."
          ],
          images: [
            shot("arkadium", "1.jpg", "Arkadium x USC IYA title slide"),
            shot("arkadium", "2.jpg", "Arkadium evaluation overview slide 2"),
            shot("arkadium", "3.jpg", "Evaluation games and models overview"),
            shot("arkadium", "4.jpg", "Methodology evaluation rubric"),
            shot("arkadium", "5.jpg", "Prompt architecture"),
            shot("arkadium", "6.jpg", "Spatial reasoning vs logical deduction"),
            shot("arkadium", "7.jpg", "Performance across session turns"),
            shot("arkadium", "8.jpg", "Illegal move rates by model"),
            shot("arkadium", "9.jpg", "Overall gameplay move breakdown")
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
      cover: "img/shade-gap/LA28 Weath-Shade Inequality Presentation (Copy)_Page_01.jpg",
      coverAlt: "Shade Gap",
      tags: ["Data Visualization", "Geospatial Analysis", "Policy Research"],
      links: [],
      sections: [
        {
          label: "Overview",
          paragraphs: [
            "Mapped canopy coverage against heat levels and policy context to highlight disparities and mitigation strategies."
          ]
        },
        {
          label: "Presentation Slides",
          paragraphs: [
            "Los Angeles tree canopy equity, heat exposure, and policy findings."
          ],
          images: [
            shot("shade-gap", "LA28 Weath-Shade Inequality Presentation (Copy)_Page_01.jpg", "Shade Gap slide 1"),
            shot("shade-gap", "LA28 Weath-Shade Inequality Presentation (Copy)_Page_02.jpg", "Shade Gap slide 2"),
            shot("shade-gap", "LA28 Weath-Shade Inequality Presentation (Copy)_Page_03.jpg", "Tree canopy coverage across vulnerability deciles"),
            shot("shade-gap", "LA28 Weath-Shade Inequality Presentation (Copy)_Page_04.jpg", "Tree canopy vs asthma and poverty rates"),
            shot("shade-gap", "LA28 Weath-Shade Inequality Presentation (Copy)_Page_05.jpg", "Shade inequality map"),
            shot("shade-gap", "LA28 Weath-Shade Inequality Presentation (Copy)_Page_07.jpg", "Shade Gap slide 7"),
            shot("shade-gap", "LA28 Weath-Shade Inequality Presentation (Copy)_Page_08.jpg", "ShadeLA initiative overview"),
            shot("shade-gap", "LA28 Weath-Shade Inequality Presentation (Copy)_Page_09.jpg", "Shade Gap slide 9"),
            shot("shade-gap", "LA28 Weath-Shade Inequality Presentation (Copy)_Page_10.jpg", "LA tree spacing guidelines"),
            shot("shade-gap", "LA28 Weath-Shade Inequality Presentation (Copy)_Page_11.jpg", "Looser planting rules analysis"),
            shot("shade-gap", "LA28 Weath-Shade Inequality Presentation (Copy)_Page_12.jpg", "Supplementary shade solutions"),
            shot("shade-gap", "LA28 Weath-Shade Inequality Presentation (Copy)_Page_13.jpg", "Shade Gap slide 13"),
            shot("shade-gap", "LA28 Weath-Shade Inequality Presentation (Copy)_Page_15.jpg", "Shade Gap slide 15"),
            shot("shade-gap", "LA28 Weath-Shade Inequality Presentation (Copy)_Page_17.jpg", "Shade Gap slide 17"),
            shot("shade-gap", "LA28 Weath-Shade Inequality Presentation (Copy)_Page_18.jpg", "Shade Gap slide 18"),
            shot("shade-gap", "LA28 Weath-Shade Inequality Presentation (Copy)_Page_19.jpg", "Appendix datasets"),
            shot("shade-gap", "LA28 Weath-Shade Inequality Presentation (Copy)_Page_20.jpg", "LA County shade inequality dashboard"),
            shot("shade-gap", "LA28 Weath-Shade Inequality Presentation (Copy)_Page_21.jpg", "LA County inequality maps"),
            shot("shade-gap", "LA28 Weath-Shade Inequality Presentation (Copy)_Page_22.jpg", "Research summary"),
            shot("shade-gap", "LA28 Weath-Shade Inequality Presentation (Copy)_Page_23.jpg", "Further actions")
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
      cover: "img/estera/1.jpg",
      coverAlt: "Estera",
      tags: ["Brand Identity", "Campaign", "Communications"],
      links: [],
      sections: [
        {
          label: "Overview",
          paragraphs: [
            "Developed brand messaging, visual identity, and launch communications for Estera."
          ]
        },
        {
          label: "Brand & Campaign Slides",
          paragraphs: [
            "Visual identity, sourcing story, and campaign highlights for Estera."
          ],
          images: [
            shot("estera", "1.jpg", "Estera slide 1"),
            shot("estera", "2.jpg", "Estera European slow fashion intro"),
            shot("estera", "3.jpg", "Estera quality first"),
            shot("estera", "4.jpg", "Estera ethical labor"),
            shot("estera", "5.jpg", "Estera sustainable choice"),
            shot("estera", "6.jpg", "Estera collection preview"),
            shot("estera", "7.jpg", "Estera milestones and social reach"),
            shot("estera", "9.jpg", "Estera collection sign-up"),
            shot("estera", "10.jpg", "Estera craftsmanship details"),
            shot("estera", "11.jpg", "Estera artisan partners"),
            shot("estera", "12.jpg", "Estera natural fibers overview")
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
      cover: "img/moca/1.jpg",
      coverAlt: "MOCA",
      tags: ["Communications", "Poster Design", "Social Media", "Event Marketing"],
      links: [],
      sections: [
        {
          label: "Overview",
          paragraphs: [
            "Created posters, merchandise, and social content for a citywide Teen Night reaching 500+ attendees."
          ]
        },
        {
          label: "Teen Night Graphics & Event Visuals",
          paragraphs: [
            "Event posters, promotional graphics, and Teen Night visuals."
          ],
          images: [
            shot("moca", "1.jpg", "Reflect Teen Night 2025 poster"),
            shot("moca", "2.jpg", "MOCA Teens present Teen Night lineup poster"),
            shot("moca", "6.jpg", "What is Teen Night event overview"),
            shot("moca", "8.jpg", "MOCA Teen Night visual 8"),
            shot("moca", "9.jpg", "Teen Night activities graphic"),
            shot("moca", "1.jpeg", "MOCA Teen Night poster variant"),
            shot("moca", "4.jpeg", "MOCA Teen Night visual 4"),
            shot("moca", "5.jpeg", "MOCA Teens present Teen Night graphic"),
            shot("moca", "7.jpeg", "MOCA Teen Night visual 7"),
            shot("moca", "IMG_0015.jpeg", "MOCA Teen Night collage graphic")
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
            shot("whiskware", "4.jpg", "Whiskware activation slide 4"),
            shot("whiskware", "5.jpg", "Whiskware activation slide 5"),
            shot("whiskware", "6.jpg", "Whiskware activation slide 6"),
            shot("whiskware", "7.jpg", "Whiskware activation slide 7"),
            shot("whiskware", "8.jpg", "Whiskware activation slide 8")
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
``` [cite: 1-H5xR4NAe1-JGen8ii3lkKJbMTYIQObv, 1WfnYgIvhjTr2vgDPNaNPfZGNumHY9ezc, 1WbhNH6einBa6kbuy8DL1txU85KVMAI3n, 146l7rBBBPPSJU40LzuIHgdCDx1jO8pnU, 1W0yred1I7a39us2iKy2JOhQezc-uwRfs, 1ZdkSHA6uceI5HM4ld0YPMOn4wSfoOS9n, 1uPQ3iUOMY_ogVeavjoRLRqVqzeUXSARv, 1yoyn3CYyX0eTC9egtAJpdt2-i54BfJQZ, 1eqfcom_mOnHqVSPlKoWfkpaKNrjNImsA]

