// get the ninja-keys element
const ninja = document.querySelector('ninja-keys');

// add the home and posts menu items
ninja.data = [{
    id: "nav-home",
    title: "Home",
    section: "Navigation",
    handler: () => {
      window.location.href = "/";
    },
  },{id: "nav-blog",
          title: "blog",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/blog/";
          },
        },{id: "nav-publications",
          title: "publications",
          description: "For the latest publication list, please see Google Scholar.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/publications/";
          },
        },{id: "nav-projects",
          title: "projects",
          description: "Some interesting collection of my projects.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/projects/";
          },
        },{id: "nav-cv",
          title: "cv",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/cv/";
          },
        },{id: "post-self-learning-of-dft-section-4",
        
          title: "Self-learning of DFT: Section 4",
        
        description: "Record of my self-learning process of DFT",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2026/Self-Learning-4/";
          
        },
      },{id: "post-self-learning-of-dft-section-3",
        
          title: "Self-learning of DFT: Section 3",
        
        description: "Record of my self-learning process of DFT",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2026/Self-Learning-3/";
          
        },
      },{id: "post-self-learning-of-dft-section2-exercise-part-of-section-2",
        
          title: "Self-learning of DFT: Section2 - Exercise Part of Section 2",
        
        description: "Record of my self-learning process of DFT",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2026/Self-Learning-Exercise2/";
          
        },
      },{id: "post-self-learning-of-dft-section-2",
        
          title: "Self-learning of DFT: Section 2",
        
        description: "Record of my self-learning process of DFT",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2026/Self-Learning-2/";
          
        },
      },{id: "post-self-learning-of-dft-section-1",
        
          title: "Self-learning of DFT: Section 1",
        
        description: "Record of my self-learning process of DFT",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2026/Self-Learning-1/";
          
        },
      },{id: "post-some-rambling-about-my-phd-application",
        
          title: "Some rambling about my PhD application",
        
        description: "Some rambling and some thinking.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2025/PhD-Application/";
          
        },
      },{id: "news-my-first-review-paper-is-now-online-in-small-check-out-more-details-on-my-publications-page",
          title: 'My first review paper is now online in Small! Check out more details...',
          description: "",
          section: "News",},{id: "news-i-have-officially-received-my-master-s-degree-in-energy-and-power-engineering-from-shanghai-jiao-tong-university",
          title: 'I have officially received my Master’s degree in Energy and Power Engineering from...',
          description: "",
          section: "News",},{id: "news-i-am-currently-seeking-a-ph-d-position-to-continue-my-research-especially-in-materials-science-or-physics-i-would-be-happy-to-hear-from-you-via-email-at-any-time",
          title: 'I am currently seeking a Ph.D. position to continue my research, especially in...',
          description: "",
          section: "News",},{id: "news-my-research-on-accident-tolerant-fuel-with-nanodiamond-coatings-has-been-published-in-small-you-can-find-the-doi-and-abstract-on-my-publications-page",
          title: 'My research on accident tolerant fuel with nanodiamond coatings has been published in...',
          description: "",
          section: "News",},{id: "projects-ningk-dashboard",
          title: 'Ningk Dashboard',
          description: "Bringing project navigation and daily planning into Visual Studio Code.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/ningk-dashboard/";
            },},{id: "projects-ningk-theme",
          title: 'Ningk Theme',
          description: "A graphite dark theme and a warm, paper-like light theme for Visual Studio Code.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/ningk-theme/";
            },},{
        id: 'social-email',
        title: 'email',
        section: 'Socials',
        handler: () => {
          window.open("mailto:%79%6F%75@%65%78%61%6D%70%6C%65.%63%6F%6D", "_blank");
        },
      },{
        id: 'social-inspire',
        title: 'Inspire HEP',
        section: 'Socials',
        handler: () => {
          window.open("https://inspirehep.net/authors/1010907", "_blank");
        },
      },{
        id: 'social-rss',
        title: 'RSS Feed',
        section: 'Socials',
        handler: () => {
          window.open("/feed.xml", "_blank");
        },
      },{
        id: 'social-scholar',
        title: 'Google Scholar',
        section: 'Socials',
        handler: () => {
          window.open("https://scholar.google.com/citations?user=qc6CJjYAAAAJ", "_blank");
        },
      },{
        id: 'social-custom_social',
        title: 'Custom_social',
        section: 'Socials',
        handler: () => {
          window.open("https://www.alberteinstein.com/", "_blank");
        },
      },{
      id: 'light-theme',
      title: 'Change theme to light',
      description: 'Change the theme of the site to Light',
      section: 'Theme',
      handler: () => {
        setThemeSetting("light");
      },
    },
    {
      id: 'dark-theme',
      title: 'Change theme to dark',
      description: 'Change the theme of the site to Dark',
      section: 'Theme',
      handler: () => {
        setThemeSetting("dark");
      },
    },
    {
      id: 'system-theme',
      title: 'Use system default theme',
      description: 'Change the theme of the site to System Default',
      section: 'Theme',
      handler: () => {
        setThemeSetting("system");
      },
    },];
