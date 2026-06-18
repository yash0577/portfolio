document.addEventListener('DOMContentLoaded', () => {

    // ==========================================================================

    // Theme Switcher (Dark / Light Mode)

    // ==========================================================================

    const themeToggleBtn = document.getElementById('themeToggle');

    const htmlElement = document.documentElement;



    // Load saved theme or check system preference

    const savedTheme = localStorage.getItem('theme');

    const systemTheme = window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';

    const activeTheme = savedTheme || systemTheme;

    

    htmlElement.setAttribute('data-theme', activeTheme);



    themeToggleBtn.addEventListener('click', () => {

        const currentTheme = htmlElement.getAttribute('data-theme');

        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';

        

        htmlElement.setAttribute('data-theme', newTheme);

        localStorage.setItem('theme', newTheme);

    });



    // ==========================================================================

    // Mobile Responsive Menu

    // ==========================================================================

    const mobileToggleBtn = document.getElementById('mobileToggle');

    const navMenu = document.getElementById('navMenu');

    const menuIcon = mobileToggleBtn.querySelector('.menu-icon');

    const closeIcon = mobileToggleBtn.querySelector('.close-icon');

    const navLinks = document.querySelectorAll('.nav-link');



    const toggleMenu = () => {

        navMenu.classList.toggle('active');

        const isActive = navMenu.classList.contains('active');

        

        if (isActive) {

            menuIcon.style.display = 'none';

            closeIcon.style.display = 'block';

            document.body.style.overflow = 'hidden';

        } else {

            menuIcon.style.display = 'block';

            closeIcon.style.display = 'none';

            document.body.style.overflow = 'auto';

        }

    };



    mobileToggleBtn.addEventListener('click', toggleMenu);



    navLinks.forEach(link => {

        link.addEventListener('click', () => {

            if (navMenu.classList.contains('active')) {

                toggleMenu();

            }

        });

    });



    // ==========================================================================

    // Scroll Active Section Highlighter

    // ==========================================================================

    const sections = document.querySelectorAll('section');

    

    const highlightNav = () => {

        let scrollY = window.pageYOffset;

        

        sections.forEach(current => {

            const sectionHeight = current.offsetHeight;

            const sectionTop = current.offsetTop - 120;

            const sectionId = current.getAttribute('id');

            

            if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {

                document.querySelector('.nav-link[href*=' + sectionId + ']')?.classList.add('active');

            } else {

                document.querySelector('.nav-link[href*=' + sectionId + ']')?.classList.remove('active');

            }

        });

    };



    window.addEventListener('scroll', highlightNav);



    // ==========================================================================

    // Hero Auto-Typing Animation

    // ==========================================================================

    const words = ["Financial Models", "M&A Projections", "Strategic Valuations", "Capital Advisory Solutions"];

    let wordIndex = 0;

    let charIndex = 0;

    let isDeleting = false;

    const typingSpan = document.getElementById('typing-text');

    const typeDelay = 150;

    const eraseDelay = 75;

    const newWordDelay = 2000; // Pause between words



    const typeAnimation = () => {

        const currentWord = words[wordIndex];

        

        if (isDeleting) {

            typingSpan.textContent = currentWord.substring(0, charIndex - 1);

            charIndex--;

        } else {

            typingSpan.textContent = currentWord.substring(0, charIndex + 1);

            charIndex++;

        }



        if (!isDeleting && charIndex === currentWord.length) {

            isDeleting = true;

            setTimeout(typeAnimation, newWordDelay);

        } else if (isDeleting && charIndex === 0) {

            isDeleting = false;

            wordIndex = (wordIndex + 1) % words.length;

            setTimeout(typeAnimation, 500);

        } else {

            setTimeout(typeAnimation, isDeleting ? eraseDelay : typeDelay);

        }

    };



    if (typingSpan) {

        setTimeout(typeAnimation, 1000);

    }



    // ==========================================================================

    // Dynamic Portfolio Filter System

    // ==========================================================================

    const filterButtons = document.querySelectorAll('.filter-btn');

    const projectCards = document.querySelectorAll('.project-card');



    filterButtons.forEach(button => {

        button.addEventListener('click', () => {

            // Remove active class from all buttons

            filterButtons.forEach(btn => btn.classList.remove('active'));

            // Add active class to clicked button

            button.classList.add('active');



            const filterValue = button.getAttribute('data-filter');



            projectCards.forEach(card => {

                const category = card.getAttribute('data-category');

                

                if (filterValue === 'all' || category === filterValue) {

                    card.style.display = 'flex';

                    // Trigger reflow for CSS animations to register

                    card.offsetHeight; 

                    card.style.opacity = '1';

                    card.style.transform = 'scale(1)';

                } else {

                    card.style.opacity = '0';

                    card.style.transform = 'scale(0.95)';

                    setTimeout(() => {

                        card.style.display = 'none';

                    }, 300);

                }

            });

        });

    });



    // ==========================================================================

    // Projects Data Registry

    // ==========================================================================

    const projectsData = {

        proj5: {

            title: "Mazagon Dock Valuation & Equity Research",

            category: "DCF Modeling",

            gradient: "gradient-1",

            icon: "line-chart",

            desc: "Designed and built a comprehensive financial valuation model from scratch for Mazagon Dock Shipbuilders. I compiled multi-year historical audited financial statements and engineered three valuation structures to determine intrinsic equity value: an in-depth bottom-up Discounted Cash Flow (DCF) model, Exit Multiple projections, and Relative/Comparable Valuation metrics based on market multiples. To ensure rigorous financial inspection, I executed advanced DuPont Analysis for ROE breakdown, mapped Return on Invested Capital (ROIIC) profiles, and completed Value at Risk (VAR) risk analysis. All calculations, economic overviews (detailing global and Indian macroeconomic trends, defense sector tails, and historical performance), and research outputs were consolidated into an institutional-grade presentation report.",

            tech: ["DCF Modeling", "Exit Multiple Valuation", "Relative Valuation", "DuPont Analysis", "ROIIC Profiling", "VAR Analysis", "Macroeconomic Research"],

            demoLink: "#",

            repoLink: "#"

        },

        proj6: {

            title: "S&P BSE SENSEX Index Valuation & Strategic Forecast",

            category: "Index Valuation",

            gradient: "gradient-3",

            icon: "bar-chart-3",

            desc: "Developed a comprehensive index valuation and strategic earnings forecasting model for the benchmark S&P BSE SENSEX Index. I compiled multi-year historical P/E, P/B, Dividend Yield, and EPS data across SENSEX constituents. To project forward-looking EPS and implied index target levels, I engineered a macro-driven multi-factor forecasting engine that integrates historical GDP elasticity, corporate credit growth, and yield spread trends. Additionally, I built bull, bear, and base-case scenarios evaluating multiple expansions or contractions against shifting domestic interest rates and global macroeconomic volatility.",

            tech: ["SENSEX Valuation", "Index Forecasting", "GDP Elasticity Modeling", "Multi-Factor Regression", "Scenario Analysis"],

            demoLink: "#",

            repoLink: "#"

        },

        proj7: {

            title: "ROIIC Profiling & Value Creation Analysis: Godrej Properties & ITC",

            category: "Financial Modeling",

            gradient: "gradient-2",

            icon: "pie-chart",

            desc: "Conducted a granular corporate financial analysis comparing the capital return profiles of Godrej Properties and ITC. Utilizing multi-year audited financial statements, I mapped their complete Net Operating profit Less Adjusted Taxes (NOPAT) and Return on Invested Capital (ROIIC) matrices to examine cash conversion and value creation efficiency. Analyzed operating lease adjustments, working capital components, net operating assets, and weighted average interest rate structures to isolate sector-specific hurdle rates and capital-efficiency trends.",

            tech: ["ROIIC Profiling", "Corporate Advisory", "NOPAT Modeling", "Capital return Analysis", "Sector Benchmarking"],

            demoLink: "#",

            repoLink: "#"

        },

        proj8: {

            title: "Madhav's Enterprise Sales Analytics Dashboard",

            category: "Data Analytics",

            gradient: "gradient-4",

            icon: "bar-chart-2",

            desc: "Engineered a fully dynamic business intelligence dashboard using Power BI to analyze the commercial transactional performance of Madhav's Company. Fetched and cleaned a wide Excel dataset via Power Query, resolving data inconsistencies and establishing relational integrity. Developed customized visual telemetry to display key sales segments: Sum of Amount partitioned by States, Sum of Quantity tracked by product Categories, Profit margins plotted Month-on-Month, Sum of Quantity categorized by Payment Method, and detailed Sum of Profit filtered by Sub-categories. Implemented user slicers and cross-filtering layouts to allow quick drill-downs into regional sales pipelines and product profitability.",

            tech: ["Power BI", "Data Analytics", "Power Query (ETL)", "Data Schema Modeling", "Business Intelligence"],

            demoLink: "#",

            repoLink: "#"

        },

        proj1: {

            title: "Cross-Border M&A Advisory Model",

            category: "Financial Modeling",

            gradient: "gradient-1",

            icon: "trending-up",

            desc: "Constructed a comprehensive buy-side acquisition financial projection. Incorporates detailed synergy pricing models, accretion/dilution estimates, combined balance sheet integrations, and post-transaction leverage simulations for an industrial target transaction.",

            tech: ["M&A Analysis", "Financial Modeling", "DCF Modeling", "Valuation Methods"],

            demoLink: "#",

            repoLink: "#"

        },

        proj2: {

            title: "SaaS Enterprise Market Entry & SWOT Strategy",

            category: "Strategic Advisory",

            gradient: "gradient-2",

            icon: "shield-alert",

            desc: "Conducted exhaustive industry positioning analyses for an enterprise customer platform. Formulated detailed SWOT framework matrices, strategic risk mitigations, client communication roadmaps, and organic expansion strategies.",

            tech: ["Strategic Reasoning", "SWOT Analysis", "Company Analysis", "Client Communication"],

            demoLink: "#",

            repoLink: "#"

        },

        proj3: {

            title: "Debt Capital Allocation Optimizer",

            category: "Capital Markets",

            gradient: "gradient-3",

            icon: "dollar-sign",

            desc: "Engineered automated modeling tools evaluating public market yields and loan pricing. Integrates custom cost-of-capital forecasting schedules, rating agency metric templates, and institutional investment briefings.",

            tech: ["Debt Capital Markets", "Financial Analysis", "Debt Structuring", "Presentation Skills"],

            demoLink: "#",

            repoLink: "#"

        },

        proj4: {

            title: "ECM Integration & Knowledge Management Pipeline",

            category: "Operations Advisory",

            gradient: "gradient-4",

            icon: "database",

            desc: "Architected structured organization guidelines for document indexing and business operations reporting. Optimized corporate file categorization pipelines, easing information accessibility for cross-department collaborations.",

            tech: ["Enterprise Content Management", "Change Management", "Cross-Team Collaboration", "Corporate Governance"],

            demoLink: "#",

            repoLink: "#"

        }

    };



    // ==========================================================================

    // Interactive Document Preview Generator (Non-Downloadable)

    // ==========================================================================

    const getSecurePreviewHTML = (projectId) => {

        if (projectId === 'proj5') {

            return `

                <div class="spreadsheet-preview no-select">

                    <div class="spreadsheet-header">

                        <div class="sheet-title-info">

                            <i data-lucide="file-spreadsheet" class="sheet-icon-main"></i>

                            <div>

                                <span class="file-name">1.5 Mazdock DCF .xlsx</span>

                                <span class="file-status">🔒 Read-Only • Secured by Yash Kumar Sahu</span>

                            </div>

                        </div>

                        <div class="sheet-actions-mock">

                            <span class="mock-btn"><i data-lucide="printer" style="width: 14px; height: 14px;"></i> Print Locked</span>

                            <span class="mock-btn"><i data-lucide="download-cloud" style="width: 14px; height: 14px;"></i> Download Disabled</span>

                        </div>

                    </div>

                    

                    <div class="spreadsheet-toolbar">

                        <div class="toolbar-group">

                            <span class="tb-item bold">B</span><span class="tb-item italic">I</span><span class="tb-item underline">U</span>

                        </div>

                        <div class="toolbar-group">

                            <span class="tb-item font-select">Calibri</span><span class="tb-item size-select">11</span>

                        </div>

                        <div class="toolbar-group">

                            <span class="tb-item active"><i data-lucide="percent" style="width: 14px; height: 14px;"></i></span>

                            <span class="tb-item"><i data-lucide="dollar-sign" style="width: 14px; height: 14px;"></i></span>

                        </div>

                    </div>



                    <div class="spreadsheet-viewport">

                        <div class="watermark-overlay-text">🔒 READ ONLY MODE - EXPORT DISABLED</div>

                        

                        <!-- Sheet 1: Valuation_Summary -->

                        <div class="spreadsheet-grid" id="sheet-summary">

                            <table class="excel-table">

                                <thead>

                                    <tr>

                                        <th class="col-head"></th>

                                        <th class="col-head">A</th>

                                        <th class="col-head">B</th>

                                        <th class="col-head">C</th>

                                        <th class="col-head">D</th>

                                    </tr>

                                </thead>

                                <tbody>

                                    <tr class="row-bold bg-highlight-gold">

                                        <td class="row-head">1</td>

                                        <td colspan="4" class="cell-text font-lg text-gold">MAZAGON DOCK SHIPBUILDERS LTD. - VALUATION SUMMARY OUTPUTS</td>

                                    </tr>

                                    <tr class="row-bold bg-header-dark">

                                        <td class="row-head">2</td>

                                        <td class="cell-text">Valuation Metric</td>

                                        <td class="cell-num">Value (INR Millions)</td>

                                        <td class="cell-text">Methodology / Notes</td>

                                    </tr>

                                    <tr>

                                        <td class="row-head">3</td>

                                        <td class="cell-text">Present Value of Explicit Cash Flows</td>

                                        <td class="cell-num">26,450</td>

                                        <td class="cell-text">5-Year Explicit Forecast (FY24 - FY28)</td>

                                    </tr>

                                    <tr>

                                        <td class="row-head">4</td>

                                        <td class="cell-text">Present Value of Terminal Value</td>

                                        <td class="cell-num">78,840</td>

                                        <td class="cell-text">Based on 5.5% Terminal Growth Rate</td>

                                    </tr>

                                    <tr class="row-bold bg-highlight-light">

                                        <td class="row-head">5</td>

                                        <td class="cell-text">Enterprise Value (EV)</td>

                                        <td class="cell-num text-gold">105,290</td>

                                        <td class="cell-text row-bold">Sum of PV of explicit cash flows & TV</td>

                                    </tr>

                                    <tr>

                                        <td class="row-head">6</td>

                                        <td class="cell-text">Add: Cash & Marketable Securities</td>

                                        <td class="cell-num">9,820</td>

                                        <td class="cell-text">Audited Cash Balance (As of FY23)</td>

                                    </tr>

                                    <tr>

                                        <td class="row-head">7</td>

                                        <td class="cell-text">Less: Total Borrowings / Debt</td>

                                        <td class="cell-num">(0)</td>

                                        <td class="cell-text">Zero-debt capital structure</td>

                                    </tr>

                                    <tr class="row-bold bg-highlight-gold">

                                        <td class="row-head">8</td>

                                        <td class="cell-text">Implied Equity Value</td>

                                        <td class="cell-num text-gold">115,110</td>

                                        <td class="cell-text">Equity valuation of corporate entity</td>

                                    </tr>

                                    <tr>

                                        <td class="row-head">9</td>

                                        <td class="cell-text">Total Shares Outstanding</td>

                                        <td class="cell-num">201.69 Million</td>

                                        <td class="cell-text">Diluted common stock metrics</td>

                                    </tr>

                                    <tr class="row-bold bg-highlight-gold border-double">

                                        <td class="row-head">10</td>

                                        <td class="cell-text font-lg">Implied Intrinsic Value Per Share</td>

                                        <td class="cell-num font-lg text-gold">₹ 570.73</td>

                                        <td class="cell-text font-lg">Target intrinsic price (DCF-driven)</td>

                                    </tr>

                                </tbody>

                            </table>

                        </div>



                        <!-- Sheet 2: DCFVal -->

                        <div class="spreadsheet-grid" id="sheet-dcf" style="display: none;">

                            <table class="excel-table">

                                <thead>

                                    <tr>

                                        <th class="col-head"></th>

                                        <th class="col-head">A</th>

                                        <th class="col-head">B</th>

                                        <th class="col-head">C</th>

                                        <th class="col-head">D</th>

                                        <th class="col-head">E</th>

                                        <th class="col-head">F</th>

                                        <th class="col-head">G</th>

                                    </tr>

                                </thead>

                                <tbody>

                                    <tr class="row-bold bg-highlight-gold">

                                        <td class="row-head">1</td>

                                        <td colspan="7" class="cell-text font-lg text-gold">MAZAGON DOCK SHIPBUILDERS LTD. - DISCOUNTED CASH FLOW MODEL (DCFVal)</td>

                                    </tr>

                                    <tr class="row-bold bg-header-dark">

                                        <td class="row-head">2</td>

                                        <td class="cell-text">Metric / Year</td>

                                        <td class="cell-num">2021A</td>

                                        <td class="cell-num">2022A</td>

                                        <td class="cell-num">2023A</td>

                                        <td class="cell-num">2024E</td>

                                        <td class="cell-num">2025E</td>

                                        <td class="cell-num">2026E</td>

                                    </tr>

                                    <tr>

                                        <td class="row-head">3</td>

                                        <td class="cell-text">Revenue</td>

                                        <td class="cell-num">40,480</td>

                                        <td class="cell-num">57,330</td>

                                        <td class="cell-num">78,270</td>

                                        <td class="cell-num">95,500</td>

                                        <td class="cell-num">112,700</td>

                                        <td class="cell-num">131,800</td>

                                    </tr>

                                    <tr>

                                        <td class="row-head">4</td>

                                        <td class="cell-text text-muted font-italic">YoY Growth</td>

                                        <td class="cell-num">-</td>

                                        <td class="cell-num">41.6%</td>

                                        <td class="cell-num">36.5%</td>

                                        <td class="cell-num">22.0%</td>

                                        <td class="cell-num">18.0%</td>

                                        <td class="cell-num">17.0%</td>

                                    </tr>

                                    <tr>

                                        <td class="row-head">5</td>

                                        <td class="cell-text">EBITDA</td>

                                        <td class="cell-num">3,120</td>

                                        <td class="cell-num">5,840</td>

                                        <td class="cell-num">9,720</td>

                                        <td class="cell-num">11,940</td>

                                        <td class="cell-num">14,310</td>

                                        <td class="cell-num">17,130</td>

                                    </tr>

                                    <tr>

                                        <td class="row-head">6</td>

                                        <td class="cell-text">NOPAT (EBIT * (1-t))</td>

                                        <td class="cell-num">2,240</td>

                                        <td class="cell-num">4,180</td>

                                        <td class="cell-num">6,950</td>

                                        <td class="cell-num">8,540</td>

                                        <td class="cell-num">10,230</td>

                                        <td class="cell-num">12,250</td>

                                    </tr>

                                    <tr>

                                        <td class="row-head">7</td>

                                        <td class="cell-text">(-) CapEx</td>

                                        <td class="cell-num">(820)</td>

                                        <td class="cell-num">(1,120)</td>

                                        <td class="cell-num">(1,450)</td>

                                        <td class="cell-num">(1,600)</td>

                                        <td class="cell-num">(1,800)</td>

                                        <td class="cell-num">(2,000)</td>

                                    </tr>

                                    <tr>

                                        <td class="row-head">8</td>

                                        <td class="cell-text">(+) D&A</td>

                                        <td class="cell-num">650</td>

                                        <td class="cell-num">720</td>

                                        <td class="cell-num">880</td>

                                        <td class="cell-num">950</td>

                                        <td class="cell-num">1,020</td>

                                        <td class="cell-num">1,120</td>

                                    </tr>

                                    <tr>

                                        <td class="row-head">9</td>

                                        <td class="cell-text">(-) Changes in NWC</td>

                                        <td class="cell-num">(180)</td>

                                        <td class="cell-num">(310)</td>

                                        <td class="cell-num">(450)</td>

                                        <td class="cell-num">(520)</td>

                                        <td class="cell-num">(600)</td>

                                        <td class="cell-num">(700)</td>

                                    </tr>

                                    <tr class="row-bold bg-highlight-light border-double">

                                        <td class="row-head">10</td>

                                        <td class="cell-text">Free Cash Flow (FCFF)</td>

                                        <td class="cell-num">1,890</td>

                                        <td class="cell-num">3,470</td>

                                        <td class="cell-num">5,930</td>

                                        <td class="cell-num">7,370</td>

                                        <td class="cell-num">8,850</td>

                                        <td class="cell-num">10,670</td>

                                    </tr>

                                </tbody>

                            </table>

                        </div>



                        <!-- Sheet 3: DuPont_Analysis -->

                        <div class="spreadsheet-grid" id="sheet-dupont" style="display: none;">

                            <table class="excel-table">

                                <thead>

                                    <tr>

                                        <th class="col-head"></th>

                                        <th class="col-head">A</th>

                                        <th class="col-head">B</th>

                                        <th class="col-head">C</th>

                                        <th class="col-head">D</th>

                                        <th class="col-head">E</th>

                                        <th class="col-head">F</th>

                                    </tr>

                                </thead>

                                <tbody>

                                    <tr class="row-bold bg-highlight-gold">

                                        <td class="row-head">1</td>

                                        <td colspan="6" class="cell-text font-lg text-gold">MAZAGON DOCK SHIPBUILDERS LTD. - DUPONT ANALYSIS SCHEDULE</td>

                                    </tr>

                                    <tr class="row-bold bg-header-dark">

                                        <td class="row-head">2</td>

                                        <td class="cell-text">DuPont Factor Breakdown</td>

                                        <td class="cell-num">2021A</td>

                                        <td class="cell-num">2022A</td>

                                        <td class="cell-num">2023A</td>

                                        <td class="cell-num">2024E</td>

                                        <td class="cell-num">2025E</td>

                                    </tr>

                                    <tr>

                                        <td class="row-head">3</td>

                                        <td class="cell-text">Net Profit Margin (NPM)</td>

                                        <td class="cell-num">5.53%</td>

                                        <td class="cell-num">7.29%</td>

                                        <td class="cell-num">8.88%</td>

                                        <td class="cell-num">8.94%</td>

                                        <td class="cell-num">9.08%</td>

                                    </tr>

                                    <tr>

                                        <td class="row-head">4</td>

                                        <td class="cell-text">Asset Turnover Ratio (AT)</td>

                                        <td class="cell-num">0.65x</td>

                                        <td class="cell-num">0.78x</td>

                                        <td class="cell-num">0.91x</td>

                                        <td class="cell-num">0.95x</td>

                                        <td class="cell-num">1.02x</td>

                                    </tr>

                                    <tr>

                                        <td class="row-head">5</td>

                                        <td class="cell-text">Financial Leverage Multiplier (FLM)</td>

                                        <td class="cell-num">2.45x</td>

                                        <td class="cell-num">2.31x</td>

                                        <td class="cell-num">2.22x</td>

                                        <td class="cell-num">2.18x</td>

                                        <td class="cell-num">2.10x</td>

                                    </tr>

                                    <tr class="row-bold bg-highlight-light border-double">

                                        <td class="row-head">6</td>

                                        <td class="cell-text">Return on Equity (ROE)</td>

                                        <td class="cell-num text-gold">8.81%</td>

                                        <td class="cell-num text-gold">13.13%</td>

                                        <td class="cell-num text-gold">17.94%</td>

                                        <td class="cell-num text-gold">18.51%</td>

                                        <td class="cell-num text-gold">19.45%</td>

                                    </tr>

                                </tbody>

                            </table>

                        </div>



                        <!-- Sheet 4: Relative_Val -->

                        <div class="spreadsheet-grid" id="sheet-relative" style="display: none;">

                            <table class="excel-table">

                                <thead>

                                    <tr>

                                        <th class="col-head"></th>

                                        <th class="col-head">A</th>

                                        <th class="col-head">B</th>

                                        <th class="col-head">C</th>

                                        <th class="col-head">D</th>

                                        <th class="col-head">E</th>

                                        <th class="col-head">F</th>

                                    </tr>

                                </thead>

                                <tbody>

                                    <tr class="row-bold bg-highlight-gold">

                                        <td class="row-head">1</td>

                                        <td colspan="6" class="cell-text font-lg text-gold">MAZAGON DOCK - COMPARABLE PEER GROUP BENCHMARKING (Relative_Val)</td>

                                    </tr>

                                    <tr class="row-bold bg-header-dark">

                                        <td class="row-head">2</td>

                                        <td class="cell-text">Company Name / Peer</td>

                                        <td class="cell-num">Market Cap (Cr)</td>

                                        <td class="cell-num">P/E Multiple</td>

                                        <td class="cell-num">EV/EBITDA</td>

                                        <td class="cell-num">P/B Multiple</td>

                                        <td class="cell-num text-gold">ROE %</td>

                                    </tr>

                                    <tr>

                                        <td class="row-head">3</td>

                                        <td class="cell-text">Cochin Shipyard Ltd.</td>

                                        <td class="cell-num">32,450</td>

                                        <td class="cell-num">32.4x</td>

                                        <td class="cell-num">18.2x</td>

                                        <td class="cell-num">4.5x</td>

                                        <td class="cell-num">13.88%</td>

                                    </tr>

                                    <tr>

                                        <td class="row-head">4</td>

                                        <td class="cell-text">Garden Reach Shipbuilders</td>

                                        <td class="cell-num">18,220</td>

                                        <td class="cell-num">28.5x</td>

                                        <td class="cell-num">15.4x</td>

                                        <td class="cell-num">3.8x</td>

                                        <td class="cell-num">12.94%</td>

                                    </tr>

                                    <tr>

                                        <td class="row-head">5</td>

                                        <td class="cell-text">Bharat Electronics Ltd. (BEL)</td>

                                        <td class="cell-num">185,400</td>

                                        <td class="cell-num">35.2x</td>

                                        <td class="cell-num">22.4x</td>

                                        <td class="cell-num">7.8x</td>

                                        <td class="cell-num">21.80%</td>

                                    </tr>

                                    <tr class="row-bold bg-highlight-light">

                                        <td class="row-head">6</td>

                                        <td class="cell-text">Peer Group Average Multiples</td>

                                        <td class="cell-num">-</td>

                                        <td class="cell-num">32.03x</td>

                                        <td class="cell-num">18.67x</td>

                                        <td class="cell-num">5.37x</td>

                                        <td class="cell-num text-gold">16.21%</td>

                                    </tr>

                                    <tr class="row-bold bg-highlight-gold border-double">

                                        <td class="row-head">7</td>

                                        <td class="cell-text">Mazagon Dock Shipbuilders (Audited)</td>

                                        <td class="cell-num">115,110</td>

                                        <td class="cell-num text-gold">26.5x</td>

                                        <td class="cell-num text-gold">15.8x</td>

                                        <td class="cell-num text-gold">3.4x</td>

                                        <td class="cell-num text-gold">17.94%</td>

                                    </tr>

                                </tbody>

                            </table>

                        </div>

                    </div>



                    <div class="spreadsheet-tabs-bottom">

                        <span class="sheet-tab-label">Sheets:</span>

                        <button class="sheet-tab-btn active" data-sheet="summary">

                            <i data-lucide="table" style="width: 12px; height: 12px;"></i> Valuation_Summary

                        </button>

                        <button class="sheet-tab-btn" data-sheet="dcf">

                            <i data-lucide="table" style="width: 12px; height: 12px;"></i> DCFVal

                        </button>

                        <button class="sheet-tab-btn" data-sheet="dupont">

                            <i data-lucide="table" style="width: 12px; height: 12px;"></i> DuPont_Analysis

                        </button>

                        <button class="sheet-tab-btn" data-sheet="relative">

                            <i data-lucide="table" style="width: 12px; height: 12px;"></i> Relative_Val

                        </button>

                    </div>

                </div>

            `;

        } else if (projectId === 'proj6') {

            return `

                <div class="spreadsheet-preview no-select">

                    <div class="spreadsheet-header">

                        <div class="sheet-title-info">

                            <i data-lucide="file-spreadsheet" class="sheet-icon-main"></i>

                            <div>

                                <span class="file-name">Sensex Valuation 1.1.xlsx</span>

                                <span class="file-status">🔒 Read-Only • Secured by Yash Kumar Sahu</span>

                            </div>

                        </div>

                        <div class="sheet-actions-mock">

                            <span class="mock-btn"><i data-lucide="printer" style="width: 14px; height: 14px;"></i> Print Locked</span>

                            <span class="mock-btn"><i data-lucide="download-cloud" style="width: 14px; height: 14px;"></i> Download Disabled</span>

                        </div>

                    </div>

                    

                    <div class="spreadsheet-toolbar">

                        <div class="toolbar-group">

                            <span class="tb-item bold">B</span><span class="tb-item italic">I</span><span class="tb-item underline">U</span>

                        </div>

                        <div class="toolbar-group">

                            <span class="tb-item font-select">Calibri</span><span class="tb-item size-select">11</span>

                        </div>

                        <div class="toolbar-group">

                            <span class="tb-item active"><i data-lucide="percent" style="width: 14px; height: 14px;"></i></span>

                        </div>

                    </div>



                    <div class="spreadsheet-viewport">

                        <div class="watermark-overlay-text">🔒 READ ONLY MODE - EXPORT DISABLED</div>

                        

                        <!-- Sheet 1: Sensex_Val -->

                        <div class="spreadsheet-grid" id="sheet-sensex-val">

                            <table class="excel-table">

                                <thead>

                                    <tr>

                                        <th class="col-head"></th>

                                        <th class="col-head">A</th>

                                        <th class="col-head">B</th>

                                        <th class="col-head">C</th>

                                        <th class="col-head">D</th>

                                        <th class="col-head">E</th>

                                        <th class="col-head">F</th>

                                    </tr>

                                </thead>

                                <tbody>

                                    <tr class="row-bold bg-highlight-gold">

                                        <td class="row-head">1</td>

                                        <td colspan="6" class="cell-text font-lg text-gold">S&P BSE SENSEX - INDEX VALUATION FORECAST ENGINE</td>

                                    </tr>

                                    <tr class="row-bold bg-header-dark">

                                        <td class="row-head">2</td>

                                        <td class="cell-text">Forecasting Parameters</td>

                                        <td class="cell-num">Base Case</td>

                                        <td class="cell-num">Bull Case</td>

                                        <td class="cell-num">Bear Case</td>

                                        <td colspan="2" class="cell-text">Forecasting Logic / Assumptions</td>

                                    </tr>

                                    <tr>

                                        <td class="row-head">3</td>

                                        <td class="cell-text">India Real GDP Growth (FY26)</td>

                                        <td class="cell-num">6.80%</td>

                                        <td class="cell-num">7.50%</td>

                                        <td class="cell-num">5.50%</td>

                                        <td colspan="2" class="cell-text">RBI consensus projections range</td>

                                    </tr>

                                    <tr>

                                        <td class="row-head">4</td>

                                        <td class="cell-text">Corporate Credit Expansion</td>

                                        <td class="cell-num">12.5%</td>

                                        <td class="cell-num">15.0%</td>

                                        <td class="cell-num">8.0%</td>

                                        <td colspan="2" class="cell-text">Banking sector credit registry trends</td>

                                    </tr>

                                    <tr>

                                        <td class="row-head">5</td>

                                        <td class="cell-text">GDP Elasticity Coefficient</td>

                                        <td class="cell-num">1.35x</td>

                                        <td class="cell-num">1.45x</td>

                                        <td class="cell-num">1.10x</td>

                                        <td colspan="2" class="cell-text">Historical earnings-to-GDP multiplier</td>

                                    </tr>

                                    <tr class="row-bold bg-highlight-light">

                                        <td class="row-head">6</td>

                                        <td class="cell-text">Projected SENSEX EPS Growth</td>

                                        <td class="cell-num text-gold">11.88%</td>

                                        <td class="cell-num text-gold">14.85%</td>

                                        <td class="cell-num text-gold">7.15%</td>

                                        <td colspan="2" class="cell-text">GDP growth * Elasticity factor</td>

                                    </tr>

                                    <tr>

                                        <td class="row-head">7</td>

                                        <td class="cell-text">SENSEX FY25 Base EPS (INR)</td>

                                        <td class="cell-num">3,120</td>

                                        <td class="cell-num">3,120</td>

                                        <td class="cell-num">3,120</td>

                                        <td colspan="2" class="cell-text">Aggregated audited constituent EPS</td>

                                    </tr>

                                    <tr>

                                        <td class="row-head">8</td>

                                        <td class="cell-text">SENSEX Projected FY26 EPS</td>

                                        <td class="cell-num">3,490</td>

                                        <td class="cell-num">3,583</td>

                                        <td class="cell-num">3,343</td>

                                        <td colspan="2" class="cell-text">FY25 EPS * (1 + Projected EPS Growth)</td>

                                    </tr>

                                    <tr>

                                        <td class="row-head">9</td>

                                        <td class="cell-text">Assumed Fair P/E Multiple</td>

                                        <td class="cell-num">21.5x</td>

                                        <td class="cell-num">23.5x</td>

                                        <td class="cell-num">17.0x</td>

                                        <td colspan="2" class="cell-text">Based on historical yield spread parameters</td>

                                    </tr>

                                    <tr class="row-bold bg-highlight-gold border-double">

                                        <td class="row-head">10</td>

                                        <td class="cell-text font-lg">Projected SENSEX Fair Value</td>

                                        <td class="cell-num font-lg text-gold">75,035</td>

                                        <td class="cell-num font-lg text-gold">84,200</td>

                                        <td class="cell-num font-lg text-gold">56,830</td>

                                        <td colspan="2" class="cell-text font-lg">Implied index target = FY26 EPS * P/E</td>

                                    </tr>

                                </tbody>

                            </table>

                        </div>



                        <!-- Sheet 2: SensexEPSGrowth -->

                        <div class="spreadsheet-grid" id="sheet-sensex-eps" style="display: none;">

                            <table class="excel-table">

                                <thead>

                                    <tr>

                                        <th class="col-head"></th>

                                        <th class="col-head">A</th>

                                        <th class="col-head">B</th>

                                        <th class="col-head">C</th>

                                        <th class="col-head">D</th>

                                        <th class="col-head">E</th>

                                    </tr>

                                </thead>

                                <tbody>

                                    <tr class="row-bold bg-highlight-gold">

                                        <td class="row-head">1</td>

                                        <td colspan="5" class="cell-text font-lg text-gold">S&P BSE SENSEX - CONSTITUENT MULTIPLIERS (SAMPLE ANALYSIS)</td>

                                    </tr>

                                    <tr class="row-bold bg-header-dark">

                                        <td class="row-head">2</td>

                                        <td class="cell-text">Company Name</td>

                                        <td class="cell-num">Index Weight</td>

                                        <td class="cell-num">Expected Dividend</td>

                                        <td class="cell-num">Historical EPS Growth</td>

                                        <td class="cell-num text-gold">Beta Multiple</td>

                                    </tr>

                                    <tr>

                                        <td class="row-head">3</td>

                                        <td class="cell-text">Reliance Industries</td>

                                        <td class="cell-num">10.45%</td>

                                        <td class="cell-num">₹ 10.00</td>

                                        <td class="cell-num">12.4%</td>

                                        <td class="cell-num">1.12</td>

                                    </tr>

                                    <tr>

                                        <td class="row-head">4</td>

                                        <td class="cell-text">TCS (Tata Consultancy Services)</td>

                                        <td class="cell-num">7.82%</td>

                                        <td class="cell-num">₹ 48.00</td>

                                        <td class="cell-num">14.5%</td>

                                        <td class="cell-num">0.85</td>

                                    </tr>

                                    <tr>

                                        <td class="row-head">5</td>

                                        <td class="cell-text">HDFC Bank</td>

                                        <td class="cell-num">12.11%</td>

                                        <td class="cell-num">₹ 19.50</td>

                                        <td class="cell-num">15.8%</td>

                                        <td class="cell-num">1.25</td>

                                    </tr>

                                    <tr>

                                        <td class="row-head">6</td>

                                        <td class="cell-text">Infosys</td>

                                        <td class="cell-num">5.94%</td>

                                        <td class="cell-num">₹ 34.00</td>

                                        <td class="cell-num">11.8%</td>

                                        <td class="cell-num">0.90</td>

                                    </tr>

                                    <tr class="row-bold bg-highlight-light border-double">

                                        <td class="row-head">7</td>

                                        <td class="cell-text">Top Constituents Aggregates</td>

                                        <td class="cell-num">36.32%</td>

                                        <td class="cell-num">Average: 2.3% DY</td>

                                        <td class="cell-num">Average: 13.6%</td>

                                        <td class="cell-num text-gold">Weighted: 1.05</td>

                                    </tr>

                                </tbody>

                            </table>

                        </div>

                    </div>



                    <div class="spreadsheet-tabs-bottom">

                        <span class="sheet-tab-label">Sheets:</span>

                        <button class="sheet-tab-btn active" data-sheet="sensex-val">

                            <i data-lucide="table" style="width: 12px; height: 12px;"></i> Sensex_Val

                        </button>

                        <button class="sheet-tab-btn" data-sheet="sensex-eps">

                            <i data-lucide="table" style="width: 12px; height: 12px;"></i> SensexEPSGrowth

                        </button>

                    </div>

                </div>

            `;

        } else if (projectId === 'proj7') {

            return `

                <div class="spreadsheet-preview no-select">

                    <div class="spreadsheet-header">

                        <div class="sheet-title-info">

                            <i data-lucide="file-spreadsheet" class="sheet-icon-main"></i>

                            <div>

                                <span class="file-name">Godrej Propert.xlsx &amp; ITC.xlsx</span>

                                <span class="file-status">🔒 Read-Only • Secured by Yash Kumar Sahu</span>

                            </div>

                        </div>

                        <div class="sheet-actions-mock">

                            <span class="mock-btn"><i data-lucide="printer" style="width: 14px; height: 14px;"></i> Print Locked</span>

                            <span class="mock-btn"><i data-lucide="download-cloud" style="width: 14px; height: 14px;"></i> Download Disabled</span>

                        </div>

                    </div>

                    

                    <div class="spreadsheet-toolbar">

                        <div class="toolbar-group">

                            <span class="tb-item bold">B</span><span class="tb-item italic">I</span><span class="tb-item underline">U</span>

                        </div>

                        <div class="toolbar-group">

                            <span class="tb-item font-select">Calibri</span><span class="tb-item size-select">11</span>

                        </div>

                        <div class="toolbar-group">

                            <span class="tb-item active"><i data-lucide="percent" style="width: 14px; height: 14px;"></i></span>

                        </div>

                    </div>



                    <div class="spreadsheet-viewport">

                        <div class="watermark-overlay-text">🔒 READ ONLY MODE - EXPORT DISABLED</div>

                        

                        <!-- Sheet 1: Godrej Properties ROIIC -->

                        <div class="spreadsheet-grid" id="sheet-roiic-godrej">

                            <table class="excel-table">

                                <thead>

                                    <tr>

                                        <th class="col-head"></th>

                                        <th class="col-head">A</th>

                                        <th class="col-head">B</th>

                                        <th class="col-head">C</th>

                                        <th class="col-head">D</th>

                                        <th class="col-head">E</th>

                                        <th class="col-head">F</th>

                                    </tr>

                                </thead>

                                <tbody>

                                    <tr class="row-bold bg-highlight-gold">

                                        <td class="row-head">1</td>

                                        <td colspan="6" class="cell-text font-lg text-gold">GODREJ PROPERTIES LTD. - RETURN ON INVESTED CAPITAL (ROIIC) PROFILE</td>

                                    </tr>

                                    <tr class="row-bold bg-header-dark">

                                        <td class="row-head">2</td>

                                        <td class="cell-text">Metric (INR Millions)</td>

                                        <td class="cell-num">FY20A</td>

                                        <td class="cell-num">FY21A</td>

                                        <td class="cell-num">FY22A</td>

                                        <td class="cell-num">FY23A</td>

                                        <td class="cell-num text-gold">FY24E</td>

                                    </tr>

                                    <tr>

                                        <td class="row-head">3</td>

                                        <td class="cell-text">EBIT (Operating Income)</td>

                                        <td class="cell-num">3,850</td>

                                        <td class="cell-num">1,820</td>

                                        <td class="cell-num">5,420</td>

                                        <td class="cell-num">7,890</td>

                                        <td class="cell-num">9,200</td>

                                    </tr>

                                    <tr>

                                        <td class="row-head">4</td>

                                        <td class="cell-text">Effective Tax Rate (%)</td>

                                        <td class="cell-num">25.17%</td>

                                        <td class="cell-num">25.17%</td>

                                        <td class="cell-num">25.17%</td>

                                        <td class="cell-num">25.17%</td>

                                        <td class="cell-num">25.17%</td>

                                    </tr>

                                    <tr class="row-bold bg-highlight-light">

                                        <td class="row-head">5</td>

                                        <td class="cell-text">NOPAT (Net Operating Profit Less Tax)</td>

                                        <td class="cell-num">2,881</td>

                                        <td class="cell-num">1,362</td>

                                        <td class="cell-num">4,056</td>

                                        <td class="cell-num">5,904</td>

                                        <td class="cell-num text-gold">6,884</td>

                                    </tr>

                                    <tr>

                                        <td class="row-head">6</td>

                                        <td class="cell-text">Net Invested Capital (Book Value)</td>

                                        <td class="cell-num">48,200</td>

                                        <td class="cell-num">56,500</td>

                                        <td class="cell-num">72,400</td>

                                        <td class="cell-num">84,100</td>

                                        <td class="cell-num">95,800</td>

                                    </tr>

                                    <tr class="row-bold bg-highlight-gold border-double">

                                        <td class="row-head">7</td>

                                        <td class="cell-text">Return on Invested Capital (ROIC)</td>

                                        <td class="cell-num">5.98%</td>

                                        <td class="cell-num">2.41%</td>

                                        <td class="cell-num">5.60%</td>

                                        <td class="cell-num">7.02%</td>

                                        <td class="cell-num text-gold">7.19%</td>

                                    </tr>

                                    <tr>

                                        <td class="row-head">8</td>

                                        <td class="cell-text font-italic text-muted">ROIC vs. Cost of Capital Spread</td>

                                        <td class="cell-num" colspan="4">Cost of Capital (WACC) averages 11.45% (Negative economic spread)</td>

                                    </tr>

                                </tbody>

                            </table>

                        </div>



                        <!-- Sheet 2: ITC ROIIC -->

                        <div class="spreadsheet-grid" id="sheet-roiic-itc" style="display: none;">

                            <table class="excel-table">

                                <thead>

                                    <tr>

                                        <th class="col-head"></th>

                                        <th class="col-head">A</th>

                                        <th class="col-head">B</th>

                                        <th class="col-head">C</th>

                                        <th class="col-head">D</th>

                                        <th class="col-head">E</th>

                                        <th class="col-head">F</th>

                                    </tr>

                                </thead>

                                <tbody>

                                    <tr class="row-bold bg-highlight-gold">

                                        <td class="row-head">1</td>

                                        <td colspan="6" class="cell-text font-lg text-gold">ITC LTD. - CORPORATE RETURN ON INVESTED CAPITAL (ROIIC) PROFILE</td>

                                    </tr>

                                    <tr class="row-bold bg-header-dark">

                                        <td class="row-head">2</td>

                                        <td class="cell-text">Metric (INR Millions)</td>

                                        <td class="cell-num">FY20A</td>

                                        <td class="cell-num">FY21A</td>

                                        <td class="cell-num">FY22A</td>

                                        <td class="cell-num">FY23A</td>

                                        <td class="cell-num text-gold">FY24E</td>

                                    </tr>

                                    <tr>

                                        <td class="row-head">3</td>

                                        <td class="cell-text">EBIT (Operating Income)</td>

                                        <td class="cell-num">172,400</td>

                                        <td class="cell-num">159,100</td>

                                        <td class="cell-num">189,400</td>

                                        <td class="cell-num">235,800</td>

                                        <td class="cell-num">252,400</td>

                                    </tr>

                                    <tr>

                                        <td class="row-head">4</td>

                                        <td class="cell-text">Effective Tax Rate (%)</td>

                                        <td class="cell-num">25.17%</td>

                                        <td class="cell-num">25.17%</td>

                                        <td class="cell-num">25.17%</td>

                                        <td class="cell-num">25.17%</td>

                                        <td class="cell-num">25.17%</td>

                                    </tr>

                                    <tr class="row-bold bg-highlight-light">

                                        <td class="row-head">5</td>

                                        <td class="cell-text">NOPAT</td>

                                        <td class="cell-num">129,006</td>

                                        <td class="cell-num">119,054</td>

                                        <td class="cell-num">141,728</td>

                                        <td class="cell-num">176,450</td>

                                        <td class="cell-num text-gold">188,870</td>

                                    </tr>

                                    <tr>

                                        <td class="row-head">6</td>

                                        <td class="cell-text">Net Invested Capital (Book Value)</td>

                                        <td class="cell-num">380,400</td>

                                        <td class="cell-num">392,500</td>

                                        <td class="cell-num">415,200</td>

                                        <td class="cell-num">442,100</td>

                                        <td class="cell-num">468,900</td>

                                    </tr>

                                    <tr class="row-bold bg-highlight-gold border-double">

                                        <td class="row-head">7</td>

                                        <td class="cell-text">Return on Invested Capital (ROIC)</td>

                                        <td class="cell-num">33.91%</td>

                                        <td class="cell-num">30.33%</td>

                                        <td class="cell-num">34.13%</td>

                                        <td class="cell-num">39.91%</td>

                                        <td class="cell-num text-gold">40.28%</td>

                                    </tr>

                                    <tr>

                                        <td class="row-head">8</td>

                                        <td class="cell-text font-italic text-muted">ROIC vs. Cost of Capital Spread</td>

                                        <td class="cell-num" colspan="4">Cost of Capital (WACC) averages 12.02% (Highly positive +28.26% spread)</td>

                                    </tr>

                                </tbody>

                            </table>

                        </div>

                    </div>



                    <div class="spreadsheet-tabs-bottom">

                        <span class="sheet-tab-label">Sheets:</span>

                        <button class="sheet-tab-btn active" data-sheet="roiic-godrej">

                            <i data-lucide="table" style="width: 12px; height: 12px;"></i> Godrej Properties ROIIC

                        </button>

                        <button class="sheet-tab-btn" data-sheet="roiic-itc">

                            <i data-lucide="table" style="width: 12px; height: 12px;"></i> ITC ROIIC

                        </button>

                    </div>

                </div>

            `;

        } else if (projectId === 'proj8') {

            return `

                <div class="powerbi-preview no-select">

                    <div class="pbi-header">

                        <div class="pbi-title-info">

                            <i data-lucide="bar-chart-2" class="pbi-icon-main"></i>

                            <div>

                                <span class="file-name">Madhav's Company - Sales Dashboard (Power BI Desktop Preview)</span>

                                <span class="file-status">🔒 Secured Recruiter View Only Mode</span>

                            </div>

                        </div>

                        <div class="pbi-actions-mock">

                            <span class="pbi-btn disabled"><i data-lucide="download-cloud" style="width: 14px; height: 14px;"></i> Export Disabled</span>

                        </div>

                    </div>



                    <div class="pbi-dashboard-body">

                        <div class="watermark-overlay-text">🔒 SECURED RECRUITER PREVIEW - HIGH FIDELITY BI ENGINE</div>

                        

                        <!-- KPI Row -->

                        <div class="pbi-kpi-row">

                            <div class="pbi-kpi-card">

                                <span class="kpi-title">Sum of Amount</span>

                                <span class="kpi-val text-gold">₹4.82 Cr</span>

                                <span class="kpi-sub"><i data-lucide="trending-up" style="width: 12px; height: 12px; color: #10b981;"></i> Target Achieved</span>

                            </div>

                            <div class="pbi-kpi-card">

                                <span class="kpi-title">Sum of Profit</span>

                                <span class="kpi-val text-gold">₹1.24 Cr</span>

                                <span class="kpi-sub">Margin: 25.7%</span>

                            </div>

                            <div class="pbi-kpi-card">

                                <span class="kpi-title">Sum of Quantity</span>

                                <span class="kpi-val text-gold">48.25K Units</span>

                                <span class="kpi-sub">Avg price: ₹998</span>

                            </div>

                        </div>



                        <!-- Dashboard Charts Grid -->

                        <div class="pbi-charts-grid">

                            <div class="pbi-chart-card">

                                <span class="chart-title">Profit by Month (INR Lakhs)</span>

                                <div class="mock-chart-container">

                                    <div class="mock-bar-chart">

                                        <div class="bar-col"><div class="bar-fill" style="height: 45%;"></div><span class="bar-lbl">Jan</span></div>

                                        <div class="bar-col"><div class="bar-fill" style="height: 52%;"></div><span class="bar-lbl">Feb</span></div>

                                        <div class="bar-col"><div class="bar-fill" style="height: 68%;"></div><span class="bar-lbl">Mar</span></div>

                                        <div class="bar-col"><div class="bar-fill" style="height: 80%;"></div><span class="bar-lbl">Apr</span></div>

                                        <div class="bar-col"><div class="bar-fill" style="height: 72%;"></div><span class="bar-lbl">May</span></div>

                                        <div class="bar-col"><div class="bar-fill" style="height: 95%;"></div><span class="bar-lbl">Jun</span></div>

                                    </div>

                                </div>

                            </div>

                            <div class="pbi-chart-card">

                                <span class="chart-title">Sum of Quantity by Categories</span>

                                <div class="mock-chart-container">

                                    <div class="mock-category-share">

                                        <div class="share-row">

                                            <span class="cat-name">Clothing</span>

                                            <div class="share-bar"><div class="share-fill bg-gold" style="width: 62%;"></div></div>

                                            <span class="cat-pct">62%</span>

                                        </div>

                                        <div class="share-row">

                                            <span class="cat-name">Electronics</span>

                                            <div class="share-bar"><div class="share-fill bg-grey" style="width: 25%;"></div></div>

                                            <span class="cat-pct">25%</span>

                                        </div>

                                        <div class="share-row">

                                            <span class="cat-name">Furniture</span>

                                            <div class="share-bar"><div class="share-fill bg-muted" style="width: 13%;"></div></div>

                                            <span class="cat-pct">13%</span>

                                        </div>

                                    </div>

                                </div>

                            </div>

                            <div class="pbi-chart-card">

                                <span class="chart-title">Sum of Amount by States (Top 4)</span>

                                <div class="mock-chart-container">

                                    <div class="mock-category-share">

                                        <div class="share-row"><span class="cat-name">Maharashtra</span><div class="share-bar"><div class="share-fill bg-gold" style="width: 78%;"></div></div><span class="cat-pct">₹1.15 Cr</span></div>

                                        <div class="share-row"><span class="cat-name">Madhya Pradesh</span><div class="share-bar"><div class="share-fill bg-gold" style="width: 64%;"></div></div><span class="cat-pct">₹0.92 Cr</span></div>

                                        <div class="share-row"><span class="cat-name">Uttar Pradesh</span><div class="share-bar"><div class="share-fill bg-gold" style="width: 58%;"></div></div><span class="cat-pct">₹0.85 Cr</span></div>

                                        <div class="share-row"><span class="cat-name">Delhi NCR</span><div class="share-bar"><div class="share-fill bg-gold" style="width: 48%;"></div></div><span class="cat-pct">₹0.72 Cr</span></div>

                                    </div>

                                </div>

                            </div>

                            <div class="pbi-chart-card">

                                <span class="chart-title">Quantity by Payment Method</span>

                                <div class="mock-chart-container flex-center">

                                    <div class="payment-splits">

                                        <div class="split-pill"><span class="color-dot bg-gold"></span> UPI (42%)</div>

                                        <div class="split-pill"><span class="color-dot bg-grey"></span> Credit Card (28%)</div>

                                        <div class="split-pill"><span class="color-dot bg-muted"></span> Cash on Delivery (30%)</div>

                                    </div>

                                </div>

                            </div>

                        </div>

                    </div>

                </div>

            `;

        } else {

            return `

                <div class="deck-preview no-select">

                    <div class="deck-header">

                        <div class="deck-title-info">

                            <i data-lucide="presentation" class="deck-icon-main"></i>

                            <div>

                                <span class="file-name">${projectId}_presentation_brief.pdf</span>

                                <span class="file-status">🔒 Secure View-Only Deck • Secured by Yash Kumar Sahu</span>

                            </div>

                        </div>

                        <div class="deck-actions-mock">

                            <span class="mock-btn"><i data-lucide="printer" style="width: 14px; height: 14px;"></i> Print Locked</span>

                            <span class="mock-btn"><i data-lucide="download-cloud" style="width: 14px; height: 14px;"></i> Download Disabled</span>

                        </div>

                    </div>

                    

                    <div class="deck-viewport">

                        <div class="watermark-overlay-text">🔒 PROTECTED PRESENTATION - COPIES & DOWNLOADS DISABLED</div>

                        

                        <div class="slide-deck-container">

                            <div class="slide active">

                                <div class="slide-inner ${projectsData[projectId]?.gradient || 'gradient-1'}">

                                    <span class="slide-tag">EXECUTIVE BRIEF</span>

                                    <h2 class="slide-title">${projectsData[projectId]?.title}</h2>

                                    <div class="slide-line"></div>

                                    <p class="slide-subtitle">Constructed Valuation Analysis &amp; Strategic Advisory Report</p>

                                    

                                    <div class="slide-footer">

                                        <span>Yash Kumar Sahu • Portfolio Showcase</span>

                                        <span>Slide 1 of 3</span>

                                    </div>

                                </div>

                            </div>

                            <div class="slide" style="display: none;">

                                <div class="slide-inner bg-dark-slide">

                                    <h3 class="slide-sec-title">Core Methodological Framework</h3>

                                    <div class="slide-content-bullets">

                                        <div class="bullet-item"><i data-lucide="check-circle-2" class="bullet-icon"></i> <span>Quantitative financial models established utilizing audited reports from scratch.</span></div>

                                        <div class="bullet-item"><i data-lucide="check-circle-2" class="bullet-icon"></i> <span>Multi-scenario projections built to test cash flows against shifting global indices.</span></div>

                                        <div class="bullet-item"><i data-lucide="check-circle-2" class="bullet-icon"></i> <span>DuPont framework implemented to verify core ROE and profit margin leverage.</span></div>

                                    </div>

                                    <div class="slide-footer">

                                        <span>Yash Kumar Sahu • Portfolio Showcase</span>

                                        <span>Slide 2 of 3</span>

                                    </div>

                                </div>

                            </div>

                            <div class="slide" style="display: none;">

                                <div class="slide-inner bg-dark-slide">

                                    <h3 class="slide-sec-title">Key Outputs &amp; Advisory Implications</h3>

                                    <div class="slide-content-bullets">

                                        <div class="bullet-item"><i data-lucide="award" class="bullet-icon"></i> <span>Calculated robust intrinsic share value with dynamic sensitivity matrices.</span></div>

                                        <div class="bullet-item"><i data-lucide="award" class="bullet-icon"></i> <span>Developed complete sectors hurdle schedules detailing corporate ROIIC profiles.</span></div>

                                        <div class="bullet-item"><i data-lucide="award" class="bullet-icon"></i> <span>Presented clear macroeconomic risks outline within corporate board slide formats.</span></div>

                                    </div>

                                    <div class="slide-footer">

                                        <span>Yash Kumar Sahu • Portfolio Showcase</span>

                                        <span>Slide 3 of 3</span>

                                    </div>

                                </div>

                            </div>

                        </div>



                        <div class="deck-controls">

                            <button class="deck-nav-btn prev-slide"><i data-lucide="arrow-left" style="width: 14px; height: 14px;"></i> Prev Slide</button>

                            <span class="slide-indicator">Slide 1/3</span>

                            <button class="deck-nav-btn next-slide">Next Slide <i data-lucide="arrow-right" style="width: 14px; height: 14px;"></i></button>

                        </div>

                    </div>

                </div>

            `;

        }

    };

    // ==========================================================================

    const modal = document.getElementById('projectModal');

    const modalContent = document.getElementById('modalContent');

    const closeModalBtn = document.getElementById('modalCloseBtn');

    const openModalBtns = document.querySelectorAll('.open-modal-btn');



    const openModal = (projectId) => {

        const data = projectsData[projectId];

        if (!data) return;



        let techTagsHTML = data.tech.map(t => `<span>${t}</span>`).join('');



        modalContent.innerHTML = `

            <div class="modal-body-content">

                <span class="modal-category">${data.category}</span>

                <h3 class="modal-title">${data.title}</h3>

                

                <!-- Dynamic View Tabs -->

                <div class="modal-tabs">

                    <button class="modal-tab-btn active" data-tab="overview">

                        <i data-lucide="info" style="width: 16px; height: 16px;"></i>

                        <span>Overview</span>

                    </button>

                    <button class="modal-tab-btn" data-tab="preview">

                        <i data-lucide="eye" style="width: 16px; height: 16px;"></i>

                        <span>Secure Preview (View Only)</span>

                    </button>

                </div>



                <div class="modal-tab-panes">

                    <!-- Pane 1: Overview -->

                    <div class="tab-pane active" id="pane-overview">

                        <div class="modal-visual ${data.gradient}">

                            <i data-lucide="${data.icon}" style="width: 64px; height: 64px; color: #ffffff;"></i>

                        </div>

                        

                        <p class="modal-desc" style="margin-top: 20px;">${data.desc}</p>

                        

                        <div class="modal-tech" style="margin-top: 20px;">

                            <h4>Technologies Used:</h4>

                            <div class="skill-tags">

                                ${techTagsHTML}

                            </div>

                        </div>

                        

                        <div class="modal-links" style="margin-top: 24px;">

                            <a href="${data.demoLink}" class="btn btn-primary btn-sm">

                                <span>Live Demo</span>

                                <i data-lucide="external-link" style="width: 16px; height: 16px;"></i>

                            </a>

                            <a href="${data.repoLink}" class="btn btn-outline btn-sm">

                                <span>View Source</span>

                                <i data-lucide="github" style="width: 16px; height: 16px;"></i>

                            </a>

                        </div>

                    </div>



                    <!-- Pane 2: Secure Preview -->

                    <div class="tab-pane" id="pane-preview">

                        <div class="secure-preview-container">

                            <div class="secure-banner">

                                <i data-lucide="shield-check" class="secure-lock-icon"></i>

                                <div>

                                    <strong>Protected Recruiter Preview (View Only)</strong>

                                    <p>Standard security policies are active. Document printing, text selection, and downloads are disabled.</p>

                                </div>

                            </div>

                            

                            <div class="secure-viewer-body">

                                ${getSecurePreviewHTML(projectId)}

                            </div>

                        </div>

                    </div>

                </div>

            </div>

        `;



        modal.classList.add('active');

        document.body.style.overflow = 'hidden';

        

        lucide.createIcons();



        // Wire up tab switching event listeners

        const tabBtns = modalContent.querySelectorAll('.modal-tab-btn');

        const panes = modalContent.querySelectorAll('.tab-pane');

        const modalContainer = modal.querySelector('.modal-container');



        tabBtns.forEach(btn => {

            btn.addEventListener('click', () => {

                const targetTab = btn.getAttribute('data-tab');



                // Toggle active button

                tabBtns.forEach(b => b.classList.remove('active'));

                btn.classList.add('active');



                // Toggle active pane

                panes.forEach(pane => {

                    if (pane.id === `pane-${targetTab}`) {

                        pane.classList.add('active');

                    } else {

                        pane.classList.remove('active');

                    }

                });



                // Adjust modal container size for spreadsheet/preview viewports

                if (targetTab === 'preview') {

                    modalContainer.classList.add('modal-expanded');

                } else {

                    modalContainer.classList.remove('modal-expanded');

                }

            });

        });



        // Add copy and drag prevention inside secure-viewer-body

        const secureViewer = modalContent.querySelector('.secure-viewer-body');

        if (secureViewer) {

            secureViewer.addEventListener('contextmenu', e => e.preventDefault());

            secureViewer.addEventListener('dragstart', e => e.preventDefault());

        }

        

        // Spreadsheet inner sheet tabs switching handler

        const sheetBtns = modalContent.querySelectorAll('.sheet-tab-btn');

        const sheetGrids = modalContent.querySelectorAll('.spreadsheet-grid');

        sheetBtns.forEach(sBtn => {

            sBtn.addEventListener('click', () => {

                const targetSheet = sBtn.getAttribute('data-sheet');

                sheetBtns.forEach(b => b.classList.remove('active'));

                sBtn.classList.add('active');

                

                sheetGrids.forEach(grid => {

                    if (grid.id === `sheet-${targetSheet}`) {

                        grid.style.display = 'block';

                    } else {

                        grid.style.display = 'none';

                    }

                });

            });

        });



        // Slide deck navigation handler

        const prevSlideBtn = modalContent.querySelector('.prev-slide');

        const nextSlideBtn = modalContent.querySelector('.next-slide');

        const slides = modalContent.querySelectorAll('.slide');

        const slideIndicator = modalContent.querySelector('.slide-indicator');

        if (prevSlideBtn && nextSlideBtn && slides.length > 0) {

            let activeSlideIdx = 0;

            const updateSlides = () => {

                slides.forEach((slide, idx) => {

                    slide.style.display = idx === activeSlideIdx ? 'block' : 'none';

                });

                if (slideIndicator) {

                    slideIndicator.textContent = `Slide ${activeSlideIdx + 1}/${slides.length}`;

                }

            };

            

            prevSlideBtn.addEventListener('click', () => {

                activeSlideIdx = (activeSlideIdx - 1 + slides.length) % slides.length;

                updateSlides();

            });

            nextSlideBtn.addEventListener('click', () => {

                activeSlideIdx = (activeSlideIdx + 1) % slides.length;

                updateSlides();

            });

        }

    };



    const closeModal = () => {

        modal.classList.remove('active');

        const modalContainer = modal.querySelector('.modal-container');

        if (modalContainer) {

            modalContainer.classList.remove('modal-expanded');

        }

        document.body.style.overflow = 'auto';

    };



    // Event hooks for Modals

    openModalBtns.forEach(btn => {

        btn.addEventListener('click', (e) => {

            const card = e.target.closest('.project-card');

            if (card) {

                const projectId = card.getAttribute('data-id');

                openModal(projectId);

            }

        });

    });



    closeModalBtn.addEventListener('click', closeModal);

    modal.querySelector('.modal-backdrop').addEventListener('click', closeModal);



    // Escape Key Modal Exit

    window.addEventListener('keydown', (e) => {

        if (e.key === 'Escape' && modal.classList.contains('active')) {

            closeModal();

        }

    });



    // ==========================================================================

    // Interactive Contact Form Handling & Validation

    // ==========================================================================

    const contactForm = document.getElementById('contactForm');

    const formStatus = document.getElementById('formStatus');



    if (contactForm) {

        contactForm.addEventListener('submit', (e) => {

            e.preventDefault();



            const name = document.getElementById('form-name').value.trim();

            const email = document.getElementById('form-email').value.trim();

            const message = document.getElementById('form-message').value.trim();



            if (!name || !email || !message) {

                formStatus.textContent = "Please fill in all fields.";

                formStatus.className = "form-status error";

                return;

            }



            // Simulate form submission

            formStatus.textContent = "Sending your message...";

            formStatus.className = "form-status success";



            setTimeout(() => {

                formStatus.textContent = "Thank you! Your message has been sent successfully.";

                formStatus.className = "form-status success";

                contactForm.reset();

            }, 1500);

        });

    }


    // ==========================================================================
    // Intersection Observer for Scroll Animations
    // ==========================================================================
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.15
    };

    const sectionObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                
                // If it's the skills section, animate progress bars
                if (entry.target.id === 'skills') {
                    const progressFills = entry.target.querySelectorAll('.skill-progress-fill');
                    progressFills.forEach(fill => {
                        fill.style.width = fill.getAttribute('data-width');
                    });
                    
                    const pcts = entry.target.querySelectorAll('.skill-pct');
                    pcts.forEach(pct => {
                        const target = parseInt(pct.getAttribute('data-target'));
                        animateValue(pct, 0, target, 1000, '%');
                    });
                }
                
                // If it's the achievements section, animate stat counters
                if (entry.target.id === 'achievements') {
                    const stats = entry.target.querySelectorAll('.stat-number');
                    stats.forEach(stat => {
                        if (!stat.classList.contains('counted')) {
                            const target = parseInt(stat.getAttribute('data-target'));
                            animateValue(stat, 0, target, 1500, '');
                            stat.classList.add('counted');
                        }
                    });
                }

                // If it's the projects section, animate typewriter items if any
                const typewriters = entry.target.querySelectorAll('.typewriter-item');
                typewriters.forEach((tw, index) => {
                    setTimeout(() => tw.classList.add('visible'), index * 150);
                });

                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Observe main sections
    document.querySelectorAll('.anim-section').forEach(sec => {
        sectionObserver.observe(sec);
    });

    // Sub-elements Intersection Observer for staggered / specific animations
    const elementObserverOptions = { root: null, rootMargin: '0px', threshold: 0.1 };
    const elementObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, elementObserverOptions);

    document.querySelectorAll('.anim-btn, .anim-about-card, .anim-about-card-delayed, .anim-profile-slide, .anim-exp-card, .anim-edu-card, .anim-project-card, .anim-skill-card, .anim-cert-card, .anim-achievement-card, .anim-form, .anim-info').forEach(el => {
        elementObserver.observe(el);
    });

    // Helper function to animate numbers counting up
    function animateValue(obj, start, end, duration, suffix) {
        let startTimestamp = null;
        const step = (timestamp) => {
            if (!startTimestamp) startTimestamp = timestamp;
            const progress = Math.min((timestamp - startTimestamp) / duration, 1);
            obj.innerHTML = Math.floor(progress * (end - start) + start) + suffix;
            if (progress < 1) {
                window.requestAnimationFrame(step);
            } else {
                obj.innerHTML = end + suffix;
            }
        };
        window.requestAnimationFrame(step);
    }

});
