const translations = {
  // NAV
  navHome: { en: "Home", fr: "Accueil" },
  navAbout: { en: "About", fr: "À propos" },
  navProjects: { en: "Projects", fr: "Projets" },
  navContact: { en: "Contact", fr: "Contact" },
  identityTag: { en: 'DATA ANALYST <span class="sep">×</span> APP CREATOR', fr: 'ANALYSTE DE DONNÉES <span class="sep">×</span> CRÉATRICE D\'APPS' },
  footerText: null, // set per page below

  // ===== INDEX =====
  heroEyebrow: { en: "Freelance · Manchester, UK · Available remotely worldwide", fr: "Freelance · Manchester, UK · Disponible à distance dans le monde entier" },
  heroH2: { en: "I turn numbers into <em>decisions</em> — and decisions into <em>products</em>.", fr: "Je transforme les chiffres en <em>décisions</em> — et les décisions en <em>produits</em>." },
  heroLede: { en: "I'm Essme: freelance Data Analyst and App Creator. I help businesses make sense of their data and build digital tools that actually ship. Power BI dashboards on one side, a live app on the other.", fr: "Je suis Essme : analyste de données freelance et créatrice d'applications. J'aide les entreprises à donner du sens à leurs données et je construis des outils numériques réellement livrés. Des dashboards Power BI d'un côté, une app en production de l'autre." },
  ctaHire: { en: "Hire me →", fr: "Me contacter →" },
  ctaTry: { en: "Try ThinkBefore →", fr: "Essayer ThinkBefore →" },
  ctaSeeWork: { en: "See my work", fr: "Voir mon travail" },
  hireStripText: { en: "<strong>Available for freelance projects</strong> — dashboards, apps, MVPs. Usually respond within 24h.", fr: "<strong>Disponible pour des projets freelance</strong> — dashboards, apps, MVP. Réponse généralement sous 24h." },
  hireStripLink: { en: "Let's talk →", fr: "Discutons →" },
  statLabel1: { en: "Live app shipped", fr: "App en production" },
  statLabel2: { en: "Data projects", fr: "Projets data" },
  statLabel3: { en: "Specialities, 1 hire", fr: "Spécialités, 1 recrutement" },
  svcH3: { en: "What I can do for you", fr: "Ce que je peux faire pour vous" },
  svcLede: { en: "Two freelance specialities, one point of contact.", fr: "Deux spécialités freelance, un seul interlocuteur." },
  svc1h: { en: "Data Analysis &amp; Dashboards", fr: "Analyse de données &amp; Dashboards" },
  svc1p: { en: "Power BI, SQL, Python — I turn raw data into clear, interactive dashboards that drive real decisions.", fr: "Power BI, SQL, Python — je transforme des données brutes en dashboards clairs et interactifs qui orientent de vraies décisions." },
  svc2h: { en: "Custom App Development", fr: "Développement d'applications sur-mesure" },
  svc2p: { en: "Web apps and mobile apps built from scratch — from concept to a live, shipped product your users can open today.", fr: "Applications web et mobiles construites de zéro — du concept à un produit livré et en production que vos utilisateurs peuvent ouvrir aujourd'hui." },
  svc3h: { en: "Data × App — Combined", fr: "Data × App — Combiné" },
  svc3p: { en: "I can analyse your data and build the tool that uses it — a rare, efficient combo under one roof.", fr: "Je peux analyser vos données et construire l'outil qui les exploite — une combinaison rare et efficace sous un même toit." },
  svc4h: { en: "MVP — Fast &amp; Focused", fr: "MVP — Rapide &amp; Ciblé" },
  svc4p: { en: "Got an idea? I scope, build and ship a lean MVP in weeks — so you validate before you invest big.", fr: "Une idée en tête ? Je cadre, construis et livre un MVP léger en quelques semaines — pour valider avant d'investir gros." },
  svcCtaP: { en: "Full service details, proof of work and why clients choose me →", fr: "Détails complets des services, preuves concrètes, et pourquoi les clients me choisissent →" },
  svcCtaBtn: { en: "About &amp; services", fr: "À propos &amp; services" },
  recentEyebrow: { en: "Recent work", fr: "Travaux récents" },
  recentH3: { en: "Two sides, one portfolio", fr: "Deux facettes, un seul portfolio" },
  dualTag1: { en: "Data Analysis", fr: "Analyse de données" },
  dualH1: { en: "Dashboards that drive decisions", fr: "Des dashboards qui orientent les décisions" },
  dualP1: { en: "Power BI, SQL and Python projects — from raw datasets to clear business recommendations. Apple revenue, inventory management, predictive analytics and more.", fr: "Projets Power BI, SQL et Python — de données brutes à des recommandations business claires. Revenus Apple, gestion de stock, analyse prédictive et plus encore." },
  dualTag2: { en: "App Development", fr: "Développement d'apps" },
  dualH2: { en: "ThinkBefore — spend with intention", fr: "ThinkBefore — dépenser avec intention" },
  dualP2: { en: "A live web app that converts any price into work hours. Built, shipped, Chrome extension published, launched on Product Hunt. A real product, for real users.", fr: "Une application web en production qui convertit n'importe quel prix en heures de travail. Construite, livrée, extension Chrome publiée, lancée sur Product Hunt. Un vrai produit, pour de vrais utilisateurs." },
  viewAllBtn: { en: "View all projects →", fr: "Voir tous les projets →" },

  // ===== ABOUT =====
  aboutH2: { en: "I analyse data.<br>I build apps.<br><em>I do both for your business.</em>", fr: "J'analyse les données.<br>Je construis des apps.<br><em>Je fais les deux pour votre entreprise.</em>" },
  aboutLede: { en: "I'm Essme — a freelance Data Analyst and App Creator based in Manchester. I help businesses and solo founders make sense of their data and ship digital products that actually work. My edge? I understand both sides: the numbers and the user.", fr: "Je suis Essme — analyste de données freelance et créatrice d'applications basée à Manchester. J'aide les entreprises et les fondateurs solo à donner du sens à leurs données et à livrer des produits numériques qui fonctionnent vraiment. Mon avantage ? Je comprends les deux côtés : les chiffres et l'utilisateur." },
  aboutCta: { en: "Work with me →", fr: "Travailler avec moi →" },
  svcH3b: { en: "What I can build for you", fr: "Ce que je peux construire pour vous" },
  svcLedeB: { en: "Two specialities, one freelancer — less briefing, more delivery.", fr: "Deux spécialités, une seule freelance — moins de briefing, plus de livraison." },
  svc1pb: { en: "I turn your raw data into clear, interactive dashboards that help you make faster, smarter decisions. No more spreadsheet chaos.", fr: "Je transforme vos données brutes en dashboards clairs et interactifs qui vous aident à décider plus vite et mieux. Fini le chaos des tableurs." },
  svc2pb: { en: "I design and build web apps tailored to your specific need — from MVP to a live, shipped product that real users can open today.", fr: "Je conçois et construis des applications web adaptées à votre besoin précis — du MVP à un produit livré et en production que de vrais utilisateurs peuvent ouvrir aujourd'hui." },
  svc3pb: { en: "Need both? I can analyse your data and build the tool that uses it — a dashboard inside your app, an automated report, or a data-driven product feature.", fr: "Besoin des deux ? Je peux analyser vos données et construire l'outil qui les exploite — un dashboard dans votre app, un rapport automatisé, ou une fonctionnalité pilotée par la donnée." },
  svc4pb: { en: "Got an idea but no budget for a big agency? I build lean, focused MVPs that validate your concept quickly and cleanly.", fr: "Une idée mais pas le budget d'une grande agence ? Je construis des MVP légers et ciblés qui valident votre concept rapidement et proprement." },
  svc1li1: { en: "Power BI interactive dashboards", fr: "Dashboards Power BI interactifs" },
  svc1li2: { en: "SQL data modelling &amp; cleaning", fr: "Modélisation &amp; nettoyage de données SQL" },
  svc1li3: { en: "Python data analysis &amp; reporting", fr: "Analyse de données &amp; reporting Python" },
  svc1li4: { en: "Business KPI tracking", fr: "Suivi des KPI business" },
  svc1li5: { en: "Presentation-ready insights", fr: "Analyses prêtes à présenter" },
  svc2li1: { en: "Web app — idea to launch", fr: "App web — de l'idée au lancement" },
  svc2li2: { en: "Flutter mobile apps", fr: "Apps mobiles Flutter" },
  svc2li3: { en: "Chrome extensions", fr: "Extensions Chrome" },
  svc2li4: { en: "UX-first product design", fr: "Design produit centré UX" },
  svc2li5: { en: "Product Hunt launch support", fr: "Accompagnement lancement Product Hunt" },
  svc3li1: { en: "Data-driven app features", fr: "Fonctionnalités d'app pilotées par la donnée" },
  svc3li2: { en: "Automated reporting tools", fr: "Outils de reporting automatisés" },
  svc3li3: { en: "Analytics integration", fr: "Intégration analytique" },
  svc4li1: { en: "Scoped to what matters first", fr: "Cadré sur l'essentiel en premier" },
  svc4li2: { en: "Shipped in weeks, not months", fr: "Livré en semaines, pas en mois" },
  svc4li3: { en: "Real users, real feedback", fr: "Vrais utilisateurs, vrais retours" },
  priceEyebrow: { en: "Fast-turnaround offer", fr: "Offre à livraison rapide" },
  priceH3: { en: "I don't just deliver charts — I deliver 3 decisions you can act on.", fr: "Je ne livre pas juste des graphiques — je livre 3 décisions concrètes et actionnables." },
  priceLede: { en: "Send me your raw spreadsheet (sales, HR, stock, finance — any domain). I clean it, build a clear Power BI/Excel dashboard, and hand you 3 concrete recommendations written in plain English. No jargon, no 40-tab report — just what to do next.", fr: "Envoyez-moi votre fichier brut (ventes, RH, stock, finance — n'importe quel domaine). Je le nettoie, je construis un dashboard Power BI/Excel clair, et je vous remets 3 recommandations concrètes rédigées simplement. Pas de jargon, pas de rapport à 40 onglets — juste ce qu'il faut faire ensuite." },
  tierN1: { en: "Starter", fr: "Essentiel" },
  tierD1: { en: "Delivered in 48h", fr: "Livré en 48h" },
  t1f1: { en: "1 spreadsheet, cleaned", fr: "1 fichier, nettoyé" },
  t1f2: { en: "3 key visuals", fr: "3 visuels clés" },
  t1f3: { en: "1 written recommendation", fr: "1 recommandation écrite" },
  tierN2: { en: "Standard", fr: "Standard" },
  avgLabel1: { en: " avg.", fr: " moy." },
  tierD2: { en: "Delivered in 3 days", fr: "Livré en 3 jours" },
  t2f1: { en: "Up to 3 linked spreadsheets", fr: "Jusqu'à 3 fichiers liés" },
  t2f2: { en: "5–6 visuals with cross-filters", fr: "5-6 visuels avec filtres croisés" },
  t2f3: { en: "3 written recommendations", fr: "3 recommandations écrites" },
  t2f4: { en: "1-page update guide (PDF)", fr: "Guide de mise à jour 1 page (PDF)" },
  tierN3: { en: "Premium", fr: "Premium" },
  avgLabel2: { en: " avg.", fr: " moy." },
  tierD3: { en: "Delivered in 5 days", fr: "Livré en 5 jours" },
  t3f1: { en: "Full dashboard build", fr: "Dashboard complet" },
  t3f2: { en: "One-click data refresh setup", fr: "Rafraîchissement des données en un clic" },
  t3f3: { en: "3 written recommendations", fr: "3 recommandations écrites" },
  t3f4: { en: "Written walkthrough guide", fr: "Guide explicatif écrit" },
  getStarted1: { en: "Get started →", fr: "Commencer →" },
  getStarted2: { en: "Get started →", fr: "Commencer →" },
  getStarted3: { en: "Get started →", fr: "Commencer →" },
  priceNote: { en: "<strong>Why this is different:</strong> most freelance dashboards stop at pretty charts. Every delivery here comes with a short, plain-English breakdown of what the numbers actually mean for your next decision.", fr: "<strong>Pourquoi c'est différent :</strong> la plupart des dashboards freelance s'arrêtent à de jolis graphiques. Chaque livraison ici inclut une explication courte et claire de ce que les chiffres signifient vraiment pour votre prochaine décision." },
  autoEyebrow: { en: "Fast-turnaround offer", fr: "Offre à livraison rapide" },
  autoH3: { en: "Stop doing the same spreadsheet task by hand, every single week.", fr: "Arrêtez de refaire la même tâche Excel à la main, chaque semaine." },
  autoLede: { en: "I automate the repetitive part of your spreadsheet work — VBA macros, Google Apps Script, scheduled triggers — so a task that takes you an hour every week takes one click instead. Different from a dashboard: this is about saving your time, not visualizing your data.",
              fr: "J'automatise la partie répétitive de votre travail sur tableur — macros VBA, Google Apps Script, déclencheurs programmés — pour qu'une tâche qui vous prend une heure chaque semaine tienne en un clic. Différent d'un dashboard : ici, l'objectif est de vous faire gagner du temps, pas de visualiser vos données." },
  autoTierN1: { en: "Quick Fix", fr: "Dépannage rapide" },
  autoTierD1: { en: "Delivered in 24h", fr: "Livré en 24h" },
  autoT1f1: { en: "1 task automated", fr: "1 tâche automatisée" },
  autoT1f2: { en: "Basic macro or script", fr: "Macro ou script de base" },
  autoT1f3: { en: "Short how-it-works note", fr: "Courte notice d'utilisation" },
  autoGetStarted1: { en: "Get started →", fr: "Commencer →" },
  autoTierN2: { en: "Standard", fr: "Standard" },
  autoAvgLabel1: { en: " avg.", fr: " moy." },
  autoTierD2: { en: "Delivered in 2 days", fr: "Livré en 2 jours" },
  autoT2f1: { en: "Up to 3 linked tasks", fr: "Jusqu'à 3 tâches liées" },
  autoT2f2: { en: "Error handling included", fr: "Gestion des erreurs incluse" },
  autoT2f3: { en: "Tested on your real file", fr: "Testé sur votre vrai fichier" },
  autoT2f4: { en: "Short walkthrough video", fr: "Courte vidéo explicative" },
  autoGetStarted2: { en: "Get started →", fr: "Commencer →" },
  autoTierN3: { en: "Full Workflow", fr: "Workflow complet" },
  autoAvgLabel2: { en: " avg.", fr: " moy." },
  autoTierD3: { en: "Delivered in 4 days", fr: "Livré en 4 jours" },
  autoT3f1: { en: "Complete automated workflow", fr: "Workflow entièrement automatisé" },
  autoT3f2: { en: "Scheduled triggers (time/event-based)", fr: "Déclencheurs programmés (temps/événement)" },
  autoT3f3: { en: "Full documentation", fr: "Documentation complète" },
  autoT3f4: { en: "Written handover notes", fr: "Notes de passation écrites" },
  autoGetStarted3: { en: "Get started →", fr: "Commencer →" },
  autoNote: { en: "<strong>Good fit if:</strong> you (or your team) copy-paste, reformat, or re-check the same spreadsheet by hand every day or every week. If it's repetitive and rule-based, it can almost always be automated.",
              fr: "<strong>Pertinent si :</strong> vous (ou votre équipe) copiez-collez, reformatez, ou revérifiez le même tableur à la main chaque jour ou chaque semaine. Si c'est répétitif et basé sur des règles, ça peut presque toujours être automatisé." },

  whyH3: { en: "Why work with me?", fr: "Pourquoi travailler avec moi ?" },
  whyT1: { en: "Analyst brain, builder hands", fr: "Cerveau d'analyste, mains de bâtisseuse" },
  whyP1: { en: "I don't just report findings — I can build the product that acts on them. Rare combination, real advantage for your project.", fr: "Je ne me contente pas de rapporter des résultats — je peux construire le produit qui agit dessus. Une combinaison rare, un vrai avantage pour votre projet." },
  whyT2: { en: "Proof of concept, live", fr: "Preuve de concept, en production" },
  whyP2: { en: "ThinkBefore is a live app, on the Chrome Web Store, launched on Product Hunt. I ship things. Not just mockups.", fr: "ThinkBefore est une app en production, sur le Chrome Web Store, lancée sur Product Hunt. Je livre des choses concrètes. Pas juste des maquettes." },
  whyT3: { en: "Solo = fast &amp; direct", fr: "Solo = rapide &amp; direct" },
  whyP3: { en: "No account manager, no handover delays. You work with me directly from brief to delivery — clear communication, fast turnaround.", fr: "Pas de chargé de compte, pas de délais de transmission. Vous travaillez directement avec moi du brief à la livraison — communication claire, délais rapides." },
  credH3: { en: "Background &amp; tools", fr: "Parcours &amp; outils" },
  credL1: { en: "Shipped", fr: "Livré" },
  credV1: { en: "ThinkBefore — live web app + Chrome extension", fr: "ThinkBefore — app web en production + extension Chrome" },
  credL2: { en: "Tools", fr: "Outils" },
  credV2: { en: "Power BI · SQL · Python · Flutter · Excel", fr: "Power BI · SQL · Python · Flutter · Excel" },
  credL3: { en: "Education", fr: "Formation" },
  credV3: { en: "Level 3 Data Analysis · BA Accounting · License Arabic &amp; Hebrew Lit.", fr: "Niveau 3 Analyse de données · Licence Comptabilité · Licence Lettres Arabe &amp; Hébreu" },
  credL4: { en: "Based in", fr: "Basée à" },
  credV4: { en: "Manchester, United Kingdom — available remotely worldwide", fr: "Manchester, Royaume-Uni — disponible à distance dans le monde entier" },
  ctaBannerH: { en: "Ready to start a project?", fr: "Prêt à démarrer un projet ?" },
  ctaBannerP: { en: "Tell me what you need — dashboard, app, or both. I'll get back within 24h.", fr: "Dites-moi ce dont vous avez besoin — dashboard, app, ou les deux. Réponse sous 24h." },
  ctaBannerBtn: { en: "Get in touch →", fr: "Me contacter →" },

  // ===== PROJECTS =====
  projH2: { en: "Featured Projects", fr: "Projets phares" },
  projLede: { en: "Dashboards that uncover insights, and an app that puts them to work.", fr: "Des dashboards qui révèlent des insights, et une app qui les met en action." },
  filterAll: { en: "All", fr: "Tous" },
  filterApp: { en: "App Development", fr: "Développement d'apps" },
  filterData: { en: "Data Analysis", fr: "Analyse de données" },
  p1tag1: { en: "App Development", fr: "Développement d'apps" },
  p1tag2: { en: "Live", fr: "En production" },
  p1h: { en: "📱 ThinkBefore — Spend with intention", fr: "📱 ThinkBefore — Dépenser avec intention" },
  p1p: { en: "A web app that fights impulse buying by converting any price into the number of work hours it actually costs you. Enter a price and your monthly income, and ThinkBefore shows the real cost in time — turning a quick purchase into a conscious decision.\n\nBuilt and shipped end-to-end: pricing tiers, a 48h wishlist to let urges fade, monthly spending charts, a goal tracker, CSV export, and a companion Chrome extension that surfaces the calculator while shopping online. Launched on Product Hunt and the Chrome Web Store.",
        fr: "Une application web qui lutte contre les achats impulsifs en convertissant n'importe quel prix en nombre d'heures de travail qu'il représente réellement. Entrez un prix et votre revenu mensuel, et ThinkBefore montre le vrai coût en temps — transformant un achat rapide en décision consciente.\n\nConstruite et livrée de bout en bout : paliers tarifaires, liste d'attente 48h pour laisser passer l'envie, graphiques de dépenses mensuels, suivi d'objectifs, export CSV, et une extension Chrome compagnon qui affiche le calculateur pendant les achats en ligne. Lancée sur Product Hunt et le Chrome Web Store." },
  p1l1: { en: "🌐 Try the app →", fr: "🌐 Essayer l'app →" },
  p1l2: { en: "🔌 Chrome extension →", fr: "🔌 Extension Chrome →" },
  p2tag1: { en: "Data Analysis", fr: "Analyse de données" },
  p2tag2: { en: "Power BI", fr: "Power BI" },
  p2h: { en: "📊 Power BI — Apple's Revenue Dashboard", fr: "📊 Power BI — Dashboard des revenus Apple" },
  p2p: { en: "Collected Apple's revenue dataset from bullfincher.io, cleaned and transformed it for consistency across regions and fiscal years, then designed an interactive dashboard visualising revenue distribution across the Americas, Europe, Greater China, Japan and Asia-Pacific for 2022–2024.\n\nKey findings: the Americas remain the largest market but show slight decline; Europe shows steady growth; Greater China shows a consistent decrease — leading to recommendations on marketing investment reallocation and regional growth forecasting.",
        fr: "Collecte du jeu de données des revenus Apple depuis bullfincher.io, nettoyage et transformation pour assurer la cohérence entre régions et années fiscales, puis conception d'un dashboard interactif visualisant la répartition des revenus entre Amériques, Europe, Grande Chine, Japon et Asie-Pacifique pour 2022-2024.\n\nPrincipaux résultats : les Amériques restent le plus grand marché mais montrent un léger déclin ; l'Europe montre une croissance stable ; la Grande Chine montre une baisse constante — menant à des recommandations sur la réallocation des investissements marketing et les prévisions de croissance régionale." },
  p2l1: { en: "View dashboard →", fr: "Voir le dashboard →" },
  p2l2: { en: "View map →", fr: "Voir la carte →" },
  p3tag1: { en: "Data Analysis", fr: "Analyse de données" },
  p3tag2: { en: "Power BI", fr: "Power BI" },
  p3h: { en: "📊 Power BI — Business Performance Dashboard", fr: "📊 Power BI — Dashboard de performance commerciale" },
  p3p: { en: "An interactive dashboard analysing product performance by flavour in the UK market, highlighting units sold, gross revenue and unit cost through clear, strategic visualisations. Designed to help a sales team identify top-performing SKUs and underperforming lines — turning complex sales data into actionable business decisions.",
        fr: "Un dashboard interactif analysant la performance produit par saveur sur le marché britannique, mettant en avant unités vendues, revenu brut et coût unitaire via des visualisations claires et stratégiques. Conçu pour aider une équipe commerciale à identifier les meilleurs et les moins bons produits — transformant des données de vente complexes en décisions business actionnables." },
  p3l1: { en: "View dashboard →", fr: "Voir le dashboard →" },
  p4tag1: { en: "Data Analysis", fr: "Analyse de données" },
  p4tag2: { en: "Power BI", fr: "Power BI" },
  p4h: { en: "📊 Battery Inventory Dashboard", fr: "📊 Dashboard de gestion de stock de piles" },
  p4p: { en: "An inventory dashboard visualising battery sales and stock levels in real time: total sales, available stock, quantity sold, and number of models tracked. Includes a pie chart of sales distribution by model (AA, C, D, 9V), and two line charts of monthly sales trends — overall and broken down by model — to help stock managers plan replenishment accurately.",
        fr: "Un dashboard de stock visualisant en temps réel les ventes et niveaux de stock de piles : ventes totales, stock disponible, quantité vendue, et nombre de modèles suivis. Inclut un graphique circulaire de répartition des ventes par modèle (AA, C, D, 9V), et deux graphiques linéaires des tendances de ventes mensuelles — globales et par modèle — pour aider les gestionnaires de stock à planifier le réapprovisionnement avec précision." },
  p5tag1: { en: "Data Analysis", fr: "Analyse de données" },
  p5tag2: { en: "Python", fr: "Python" },
  p5h: { en: "🐍 Python — Predictive Analytics", fr: "🐍 Python — Analyse prédictive" },
  p5p: { en: "End-to-end predictive analytics project in Python: loaded and explored a real dataset, handled missing values and outliers, applied supervised learning algorithms (including regression and classification), then evaluated model performance with accuracy scores and confusion matrices.\n\nGoal: demonstrate the full data science pipeline — from raw data to a model that makes reliable predictions — using pandas, scikit-learn and matplotlib.",
        fr: "Projet d'analyse prédictive de bout en bout en Python : chargement et exploration d'un vrai jeu de données, traitement des valeurs manquantes et aberrantes, application d'algorithmes d'apprentissage supervisé (régression et classification), puis évaluation de la performance du modèle avec scores de précision et matrices de confusion.\n\nObjectif : démontrer le pipeline complet de data science — des données brutes à un modèle qui fait des prédictions fiables — avec pandas, scikit-learn et matplotlib." },
  p6tag1: { en: "Data Analysis", fr: "Analyse de données" },
  p6tag2: { en: "SQL", fr: "SQL" },
  p6h: { en: "🗄️ SQL — StudentRecords Database", fr: "🗄️ SQL — Base de données StudentRecords" },
  p6p: { en: "Designed and built a relational database simulating a real-world academic management system. Includes a Student table (ID, name, address, age, gender, location) and a Course table, linked with primary and foreign key relationships.\n\nDemonstrates: schema design, data integrity constraints, SQL scripting and troubleshooting. Next phase: normalising the schema to 3NF, writing complex JOIN and aggregate queries, and connecting the database to a Power BI report for live academic reporting.",
        fr: "Conception et construction d'une base de données relationnelle simulant un système de gestion académique réel. Inclut une table Student (ID, nom, adresse, âge, genre, localisation) et une table Course, liées par des relations de clés primaires et étrangères.\n\nDémontre : conception de schéma, contraintes d'intégrité des données, scripting SQL et débogage. Prochaine étape : normalisation du schéma en 3NF, écriture de requêtes JOIN et d'agrégation complexes, et connexion de la base à un rapport Power BI pour du reporting académique en direct." },
  p6l1: { en: "View on GitHub →", fr: "Voir sur GitHub →" },
  p7tag1: { en: "App Development", fr: "Développement d'apps" },
  p7h: { en: "🌐 This portfolio", fr: "🌐 Ce portfolio" },
  p7p: { en: "Designed and hand-coded in HTML/CSS — no templates, no frameworks. Built around a dual identity (Data Analyst × App Creator) with a filterable project grid, a freelance services section, Open Graph social previews, and a fully responsive layout. Hosted on GitHub Pages.",
        fr: "Conçu et codé à la main en HTML/CSS — sans template, sans framework. Construit autour d'une double identité (Analyste de données × Créatrice d'apps) avec une grille de projets filtrable, une section de services freelance, des aperçus sociaux Open Graph, et une mise en page entièrement responsive. Hébergé sur GitHub Pages." },
  p7l1: { en: "View source on GitHub →", fr: "Voir le code sur GitHub →" },
  p8h: { en: "🎨 Power BI Theme Generator", fr: "🎨 Générateur de thème Power BI" },
  p8tag3: { en: "Live tool", fr: "Outil en ligne" },
  p8p: { en: 'A free browser-based tool that turns 3 brand colors into a ready-to-import Power BI <code>theme.json</code> — full 8-color palette, good/neutral/bad indicators, live chart preview. Built for BI consultants who reconfigure the same colors for every new client. No install, no signup, instant download.',
        fr: 'Un outil gratuit dans le navigateur qui transforme 3 couleurs de marque en un fichier <code>theme.json</code> Power BI prêt à importer — palette de 8 couleurs, indicateurs bon/neutre/mauvais, aperçu live des graphiques. Conçu pour les consultants BI qui reconfigurent les mêmes couleurs à chaque nouveau client. Sans installation, sans inscription, téléchargement instantané.' },
  p8l1: { en: "🌐 Try the tool →", fr: "🌐 Essayer l'outil →" },

  // ===== CONTACT =====
  contactH2: { en: "Let's work together", fr: "Travaillons ensemble" },
  contactLede: { en: "Looking for a freelance data analyst, an app developer, or both? Tell me about your project — I'll get back to you within 24 hours.", fr: "Vous cherchez une analyste de données freelance, une développeuse d'apps, ou les deux ? Parlez-moi de votre projet — je vous réponds sous 24 heures." },
  cLabel1: { en: "Email", fr: "Email" },
  cLabel2: { en: "LinkedIn", fr: "LinkedIn" },
  cLabel3: { en: "GitHub", fr: "GitHub" },
  cLabel4: { en: "ThinkBefore App", fr: "App ThinkBefore" },
  cLabel5: { en: "Location", fr: "Localisation" },
  cVal5: { en: "Manchester, UK — available remotely worldwide", fr: "Manchester, UK — disponible à distance dans le monde entier" },
  sendEmailBtn: { en: "Send an email →", fr: "Envoyer un email →" },
  linkedinBtn: { en: "💼 Connect on LinkedIn", fr: "💼 Se connecter sur LinkedIn" },
  howH3: { en: "How it works", fr: "Comment ça se passe" },
  howLede: { en: "Simple, direct process — no agency overhead.", fr: "Un processus simple et direct — sans les frais d'une agence." },
  step1: { en: "<strong>You reach out</strong> — email or LinkedIn, describe your project in a few lines.", fr: "<strong>Vous me contactez</strong> — email ou LinkedIn, décrivez votre projet en quelques lignes." },
  step2: { en: "<strong>Quick chat in writing</strong> — a few questions by email or LinkedIn to understand your needs, timeline and budget.", fr: "<strong>Échange rapide à l'écrit</strong> — quelques questions par email ou LinkedIn pour comprendre vos besoins, délais et budget." },
  step3: { en: "<strong>Proposal</strong> — I send a clear scope and quote within 48h.", fr: "<strong>Proposition</strong> — j'envoie un cadrage clair et un devis sous 48h." },
  step4: { en: "<strong>We build</strong> — regular updates, direct communication, no surprises.", fr: "<strong>On construit</strong> — mises à jour régulières, communication directe, pas de surprises." },
  step5: { en: "<strong>Delivery</strong> — you get the final files, dashboard, or live product.", fr: "<strong>Livraison</strong> — vous recevez les fichiers finaux, le dashboard, ou le produit en production." },
};

// Per-page footer text (differs slightly between pages)
const footerVariants = {
  full: { en: "&copy; 2025 Essme El Hadjam — Freelance Data Analyst &amp; App Creator · Manchester, UK", fr: "&copy; 2025 Essme El Hadjam — Analyste de données freelance &amp; Créatrice d'apps · Manchester, UK" },
  short: { en: "&copy; 2025 Essme El Hadjam", fr: "&copy; 2025 Essme El Hadjam" },
};

function setLang(lang) {
  document.documentElement.lang = lang;

  // Apply main dictionary
  for (const id in translations) {
    const entry = translations[id];
    if (!entry) continue;
    const el = document.getElementById(id);
    if (el && entry[lang] !== undefined) el.innerHTML = entry[lang];
  }

  // Footer (variant fixed in HTML via data-variant)
  const footerEl = document.getElementById('footerText');
  if (footerEl) {
    const variant = footerEl.getAttribute('data-variant') || 'short';
    footerEl.innerHTML = footerVariants[variant][lang];
  }

  // Toggle button UI state
  const enBtn = document.getElementById('langEn');
  const frBtn = document.getElementById('langFr');
  if (enBtn && frBtn) {
    enBtn.classList.toggle('active', lang === 'en');
    frBtn.classList.toggle('active', lang === 'fr');
  }

  localStorage.setItem('portfolioLang', lang);
}

document.addEventListener('DOMContentLoaded', () => {
  const saved = localStorage.getItem('portfolioLang') || 'en';
  setLang(saved);
});
