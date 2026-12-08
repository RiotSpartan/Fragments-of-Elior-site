
/* ========================================
   Fragments of Elior - Universal Footer
======================================== */

(() => {

    const siteRoot = new URL("./", document.currentScript.src);

    const siteUrl = (path) => new URL(path, siteRoot).href;

    function loadFooter() {

        const footer = document.getElementById("site-footer");

        if (!footer) return;

        footer.innerHTML = `

            <footer class="site-footer">

                <div class="footer-container">

                    <div class="footer-grid">

                        <!-- Project Identity -->

                        <div class="footer-brand">

                            <a href="${siteUrl("index.html#hero")}"
                               class="footer-logo">

                                <img
                                    src="${siteUrl("images/logo.png")}"
                                    alt="Fragments of Elior Logo"
                                    loading="lazy"
                                >

                            </a>

                            <h2>Fragments of Elior</h2>

                            <p class="footer-tagline">
                                An Investigative Psychological Horror Game
                            </p>

                            <p class="footer-description">
                                An independent game currently in
                                development. Explore the history,
                                uncover the fragments, and discover
                                what remains within Blackthorn Manor.
                            </p>

                        </div>

                        <!-- World Navigation -->

                        <div class="footer-navigation">

                            <h3>Explore the World</h3>

                            <ul>

                                <li>
                                    <a href="${siteUrl("index.html#story")}">
                                        The Story
                                    </a>
                                </li>

                                <li>
                                    <a href="${siteUrl("index.html#property")}">
                                        Property Archive
                                    </a>
                                </li>

                                <li>
                                    <a href="${siteUrl("official-record.html")}">
                                        Official Record
                                    </a>
                                </li>

                                <li>
                                    <a href="${siteUrl("unofficial-record.html")}">
                                        Unofficial Record
                                    </a>
                                </li>

                                <li>
                                    <a href="${siteUrl("characters.html")}">
                                        Character Archive
                                    </a>
                                </li>

                                <li>
                                    <a href="${siteUrl("mansion.html")}">
                                        Blackthorn Manor
                                    </a>
                                </li>

                                <li>
                                    <a href="${siteUrl("index.html#objects")}">
                                        Fragment Registry
                                    </a>
                                </li>

                            </ul>

                        </div>

                        <!-- Project Navigation -->

                        <div class="footer-navigation">

                            <h3>The Project</h3>

                            <ul>

                                <li>
                                    <a href="${siteUrl("devlog.html")}">
                                        Development Log
                                    </a>
                                </li>

                                <li>
                                    <a href="${siteUrl("developer-record.html")}">
                                        Developer Record
                                    </a>
                                </li>

                                <li>
                                    <a href="${siteUrl("index.html#contact")}">
                                        Contact
                                    </a>
                                </li>

                            </ul>

                            <div class="footer-socials">

                                <h3>Follow Development</h3>

                                <a href="https://github.com/RiotSpartan"
                                   target="_blank"
                                   rel="noopener noreferrer"
                                   class="footer-social-link">

                                    <svg viewBox="0 0 24 24"
                                         fill="currentColor"
                                         aria-hidden="true">

                                        <path d="M12 .75a11.25 11.25 0 0 0-3.56
                                        21.92c.56.1.77-.24.77-.54v-2.1c-3.13.68-3.79-1.33-3.79-1.33-.51-1.3-1.25-1.65-1.25-1.65-1.02-.7.08-.69.08-.69
                                        1.13.08 1.72 1.16 1.72 1.16 1.01 1.72
                                        2.64 1.22 3.28.93.1-.73.39-1.22.71-1.5-2.5-.28-5.13-1.25-5.13-5.56
                                        0-1.23.44-2.23 1.16-3.02-.12-.28-.5-1.43.11-2.98
                                        0 0 .95-.3 3.09 1.15a10.75 10.75 0 0 1 5.63
                                        0c2.14-1.45 3.09-1.15 3.09-1.15.61 1.55.23
                                        2.7.11 2.98.72.79 1.16 1.79 1.16 3.02
                                        0 4.32-2.64 5.27-5.15 5.55.4.35.76
                                        1.03.76 2.08v3.11c0 .3.2.65.77.54A11.25
                                        11.25 0 0 0 12 .75Z"/>

                                    </svg>

                                    <span>GitHub</span>

                                </a>

                            </div>

                        </div>

                    </div>

                    <!-- Footer Legal Information -->

                    <div class="footer-bottom">

                        <p class="footer-disclaimer">
                            Fragments of Elior is a fictional work.
                            The characters, locations, investigative
                            records, and events depicted within this
                            website are fictional.
                        </p>

                        <p class="footer-copyright">
                            &copy; 2026 Fragments of Elior.
                            All rights reserved.
                        </p>

                    </div>

                </div>

            </footer>

        `;

    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", loadFooter);
    } else {
        loadFooter();
    }

})();
