/**
 * Portfolio BTS SIO SLAM - JavaScript Principal
 * =============================================
 * 100% Vanilla JS - Fonctionne offline sans librairies
 * 
 * Fonctionnalités :
 * - Toggle mode sombre avec localStorage
 * - Menu mobile responsive
 * - Filtres tableau compétences
 * - Génération dynamique des contenus
 * - Bouton retour en haut
 * - Accessibilité (focus trap, aria)
 */

(function() {
    'use strict';

    // ===================================
    // CONFIGURATION
    // ===================================
    const CONFIG = {
        scrollTopThreshold: 300,
        debounceDelay: 150,
        storageKeys: {
            theme: 'portfolio-theme'
        }
    };

    // ===================================
    // UTILITAIRES
    // ===================================
    const Utils = {
        /**
         * Debounce une fonction
         */
        debounce(func, wait) {
            let timeout;
            return function executedFunction(...args) {
                const later = () => {
                    clearTimeout(timeout);
                    func(...args);
                };
                clearTimeout(timeout);
                timeout = setTimeout(later, wait);
            };
        },

        /**
         * Escape HTML pour éviter XSS
         */
        escapeHTML(str) {
            if (!str) return '';
            const div = document.createElement('div');
            div.textContent = str;
            return div.innerHTML;
        },

        /**
         * Normalise le texte pour la recherche (supprime accents)
         */
        normalizeText(str) {
            if (!str) return '';
            return str.toLowerCase()
                .normalize('NFD')
                .replace(/[\u0300-\u036f]/g, '');
        },

        /**
         * Obtient le nom de la page courante
         */
        getCurrentPage() {
            const path = window.location.pathname;
            const page = path.split('/').pop() || 'index.html';
            return page;
        },

        /**
         * Vérifie si on est sur une page spécifique
         */
        isPage(pageName) {
            return this.getCurrentPage().includes(pageName);
        }
    };

    // ===================================
    // 1. THEME TOGGLE (MODE SOMBRE)
    // ===================================
    const ThemeManager = {
        init() {
            this.loadTheme();
            this.bindEvents();
        },

        /**
         * Charge le thème depuis localStorage ou préférence système
         */
        loadTheme() {
            const savedTheme = localStorage.getItem(CONFIG.storageKeys.theme);
            
            if (savedTheme) {
                this.setTheme(savedTheme);
            } else {
                // Détecter la préférence système
                const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
                this.setTheme(prefersDark ? 'dark' : 'light');
            }
        },

        /**
         * Définit le thème
         */
        setTheme(theme) {
            document.documentElement.setAttribute('data-theme', theme);
            localStorage.setItem(CONFIG.storageKeys.theme, theme);
            
            // Mettre à jour l'attribut aria
            const toggleBtn = document.querySelector('.theme-toggle');
            if (toggleBtn) {
                const isDark = theme === 'dark';
                toggleBtn.setAttribute('aria-pressed', isDark);
                toggleBtn.setAttribute('aria-label', isDark ? 'Activer le mode clair' : 'Activer le mode sombre');
            }
        },

        /**
         * Bascule le thème
         */
        toggleTheme() {
            const currentTheme = document.documentElement.getAttribute('data-theme') || 'light';
            const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
            this.setTheme(newTheme);
        },

        /**
         * Bindage des événements
         */
        bindEvents() {
            const toggleBtn = document.querySelector('.theme-toggle');
            
            if (toggleBtn) {
                toggleBtn.addEventListener('click', () => {
                    this.toggleTheme();
                });
            }

            // Écouter les changements de préférence système
            window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
                if (!localStorage.getItem(CONFIG.storageKeys.theme)) {
                    this.setTheme(e.matches ? 'dark' : 'light');
                }
            });
        }
    };

    // ===================================
    // 2. MENU MOBILE BURGER
    // ===================================
    const MobileMenu = {
        menuToggle: null,
        navLinks: null,
        isOpen: false,
        focusableElements: null,
        firstFocusable: null,
        lastFocusable: null,

        init() {
            this.menuToggle = document.querySelector('.menu-toggle');
            this.navLinks = document.querySelector('.nav-links');

            if (!this.menuToggle || !this.navLinks) return;

            this.bindEvents();
        },

        bindEvents() {
            // Toggle menu au clic
            this.menuToggle.addEventListener('click', (e) => {
                e.stopPropagation();
                this.toggle();
            });

            // Fermer si clic en dehors
            document.addEventListener('click', (e) => {
                if (this.isOpen && 
                    !this.menuToggle.contains(e.target) && 
                    !this.navLinks.contains(e.target)) {
                    this.close();
                }
            });

            // Fermer sur Escape
            document.addEventListener('keydown', (e) => {
                if (e.key === 'Escape' && this.isOpen) {
                    this.close();
                    this.menuToggle.focus();
                }
            });

            // Fermer sur clic de lien
            this.navLinks.querySelectorAll('a').forEach(link => {
                link.addEventListener('click', () => {
                    this.close();
                });
            });

            // Gérer le redimensionnement
            window.addEventListener('resize', Utils.debounce(() => {
                if (window.innerWidth > 768 && this.isOpen) {
                    this.close();
                }
            }, CONFIG.debounceDelay));
        },

        toggle() {
            this.isOpen ? this.close() : this.open();
        },

        open() {
            this.isOpen = true;
            this.menuToggle.classList.add('active');
            this.navLinks.classList.add('active');
            this.menuToggle.setAttribute('aria-expanded', 'true');
            document.body.style.overflow = 'hidden';
            
            // Focus trap
            this.setupFocusTrap();
        },

        close() {
            this.isOpen = false;
            this.menuToggle.classList.remove('active');
            this.navLinks.classList.remove('active');
            this.menuToggle.setAttribute('aria-expanded', 'false');
            document.body.style.overflow = '';
        },

        setupFocusTrap() {
            this.focusableElements = this.navLinks.querySelectorAll('a[href], button');
            if (this.focusableElements.length === 0) return;
            
            this.firstFocusable = this.focusableElements[0];
            this.lastFocusable = this.focusableElements[this.focusableElements.length - 1];
            
            // Focus sur le premier élément
            this.firstFocusable.focus();
        }
    };

    // ===================================
    // 3. HIGHLIGHT LIEN ACTIF NAVBAR
    // ===================================
    const ActiveNavLink = {
        init() {
            const currentPage = Utils.getCurrentPage();
            const navLinks = document.querySelectorAll('.nav-links a');

            navLinks.forEach(link => {
                const href = link.getAttribute('href');
                if (!href) return;

                const linkPage = href.split('/').pop();
                
                // Retirer la classe active
                link.classList.remove('active');

                // Comparer les pages
                if (linkPage === currentPage || 
                    (currentPage === '' && linkPage === 'index.html') ||
                    (currentPage === 'index.html' && href === 'index.html')) {
                    link.classList.add('active');
                }

                // Cas des pages situation-XX.html -> activer "Situations"
                if (currentPage.startsWith('situation-') && linkPage === 'situations.html') {
                    link.classList.add('active');
                }
            });
        }
    };

    // ===================================
    // 4. BOUTON RETOUR EN HAUT
    // ===================================
    const ScrollToTop = {
        button: null,

        init() {
            this.createButton();
            this.bindEvents();
        },

        createButton() {
            if (document.getElementById('scrollToTop')) {
                this.button = document.getElementById('scrollToTop');
                return;
            }

            this.button = document.createElement('button');
            this.button.id = 'scrollToTop';
            this.button.className = 'scroll-to-top';
            this.button.setAttribute('aria-label', 'Retour en haut de page');
            this.button.innerHTML = `
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
                    <polyline points="18 15 12 9 6 15"></polyline>
                </svg>
            `;
            document.body.appendChild(this.button);
        },

        bindEvents() {
            window.addEventListener('scroll', Utils.debounce(() => {
                this.toggleVisibility();
            }, 50));

            this.button.addEventListener('click', () => {
                this.scrollToTop();
            });

            this.toggleVisibility();
        },

        toggleVisibility() {
            if (window.scrollY > CONFIG.scrollTopThreshold) {
                this.button.classList.add('visible');
            } else {
                this.button.classList.remove('visible');
            }
        },

        scrollToTop() {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        }
    };

    // ===================================
    // 5. FILTRES COMPÉTENCES BTS
    // ===================================
    const CompetencesFilter = {
        container: null,
        tableContainer: null,
        searchInput: null,
        blocFilter: null,
        contexteFilter: null,
        rows: [],

        init() {
            // Vérifier si on est sur la page compétences
            if (!Utils.isPage('competences-bts')) return;

            this.container = document.getElementById('competencesContainer');
            this.tableContainer = document.getElementById('competencesTableContainer');
            
            if (!this.container && !this.tableContainer) return;

            this.createFilters();
            this.renderCompetences();
            this.bindEvents();
        },

        createFilters() {
            const existingFilters = document.getElementById('competencesFilters');
            if (existingFilters) {
                this.searchInput = document.getElementById('searchCompetence');
                this.competenceFilter = document.getElementById('filterCompetence');
                this.contexteFilter = document.getElementById('filterContexte');
                return;
            }

            const filtersHTML = `
                <div id="competencesFilters" class="filters-container">
                    <div class="filters-row">
                        <div class="filter-group">
                            <label for="searchCompetence">🔍 Recherche</label>
                            <input type="text" id="searchCompetence" placeholder="Code, intitulé, mission...">
                        </div>
                        <div class="filter-group">
                            <label for="filterCompetence">📋 Compétence</label>
                            <select id="filterCompetence">
                                <option value="">Toutes les compétences</option>
                                <option value="B1.1">B1.1 - Gérer le patrimoine informatique</option>
                                <option value="B1.2">B1.2 - Répondre aux incidents</option>
                                <option value="B1.3">B1.3 - Développer la présence en ligne</option>
                                <option value="B1.4">B1.4 - Travailler en mode projet</option>
                                <option value="B1.5">B1.5 - Mettre à disposition un service</option>
                                <option value="B1.6">B1.6 - Organiser son développement</option>
                                <option value="B2.1">B2.1 - Concevoir et développer</option>
                                <option value="B2.2">B2.2 - Assurer la maintenance</option>
                                <option value="B2.3">B2.3 - Gérer les données</option>
                                <option value="B3.1">B3.1 - Protéger les données</option>
                                <option value="B3.2">B3.2 - Préserver l'identité numérique</option>
                                <option value="B3.3">B3.3 - Sécuriser les équipements</option>
                                <option value="B3.4">B3.4 - Garantir disponibilité, intégrité</option>
                                <option value="B3.5">B3.5 - Assurer la cybersécurité</option>
                            </select>
                        </div>
                        <div class="filter-group">
                            <label for="filterContexte">📍 Contexte</label>
                            <select id="filterContexte">
                                <option value="">Tous les contextes</option>
                                <option value="Formation">Formation</option>
                                <option value="Stage">Stage</option>
                                <option value="Projet">Projet</option>
                            </select>
                        </div>
                    </div>
                    <div class="filters-info">
                        <span id="competencesCount">0 compétence(s)</span>
                        <button type="button" id="resetFilters" class="btn btn-sm btn-secondary">Réinitialiser</button>
                    </div>
                </div>
            `;

            // Insérer avant le container
            const target = this.container || this.tableContainer;
            target.insertAdjacentHTML('beforebegin', filtersHTML);

            this.searchInput = document.getElementById('searchCompetence');
            this.competenceFilter = document.getElementById('filterCompetence');
            this.contexteFilter = document.getElementById('filterContexte');
        },

        renderCompetences() {
            if (typeof portfolioData === 'undefined' || !portfolioData.competencesEntries) {
                if (this.container) {
                    this.container.innerHTML = '<p class="no-results">Aucune compétence configurée dans data.js</p>';
                }
                return;
            }

            const competences = portfolioData.competencesEntries;
            
            // Générer le tableau
            if (this.tableContainer) {
                let tableHTML = `
                    <div class="table-container">
                        <table class="table-striped table-competences">
                            <thead>
                                <tr>
                                    <th>Compétence BTS</th>
                                    <th>Mission</th>
                                    <th>Contexte</th>
                                    <th>Outils</th>
                                    <th>Preuves</th>
                                    <th>Résultat</th>
                                </tr>
                            </thead>
                            <tbody id="competencesTableBody">
                `;

                competences.forEach(comp => {
                    const bloc = this.getBloc(comp.code);
                    const outils = (comp.outils || []).join(', ');
                    const preuves = (comp.preuves || []).join(', ');
                    const searchData = Utils.normalizeText(
                        `${comp.code} ${comp.intitule} ${comp.mission} ${comp.contexte} ${outils} ${preuves} ${comp.resultats || ''}`
                    );

                    tableHTML += `
                        <tr data-bloc="${Utils.escapeHTML(bloc)}" 
                            data-contexte="${Utils.escapeHTML(comp.contexte)}"
                            data-code="${Utils.escapeHTML(comp.code)}"
                            data-search="${searchData}">
                            <td>
                                <span class="tag tag--primary">${Utils.escapeHTML(comp.code)}</span><br>
                                <strong>${Utils.escapeHTML(comp.intitule)}</strong>
                            </td>
                            <td>${Utils.escapeHTML(comp.mission)}</td>
                            <td>${Utils.escapeHTML(comp.contexte)}</td>
                            <td><small>${Utils.escapeHTML(outils || 'Non renseigne')}</small></td>
                            <td><small>${Utils.escapeHTML(preuves || 'Non renseigne')}</small></td>
                            <td><small>${Utils.escapeHTML(comp.resultats || 'Non renseigne')}</small></td>
                        </tr>
                    `;
                });

                tableHTML += '</tbody></table></div>';
                this.tableContainer.innerHTML = tableHTML;
                this.rows = this.tableContainer.querySelectorAll('tbody tr');
            }

            this.updateCount();
        },

        getBloc(code) {
            if (code.startsWith('B1')) return 'Bloc 1';
            if (code.startsWith('B2')) return 'Bloc 2';
            if (code.startsWith('B3')) return 'Bloc 3';
            return '';
        },

        bindEvents() {
            if (this.searchInput) {
                this.searchInput.addEventListener('input', Utils.debounce(() => {
                    this.applyFilters();
                }, CONFIG.debounceDelay));
            }

            if (this.competenceFilter) {
                this.competenceFilter.addEventListener('change', () => this.applyFilters());
            }

            if (this.contexteFilter) {
                this.contexteFilter.addEventListener('change', () => this.applyFilters());
            }

            // Bouton imprimer
            const printBtn = document.getElementById('printTable');
            if (printBtn) {
                printBtn.addEventListener('click', () => this.printTable());
            }

            const resetBtn = document.getElementById('resetFilters');
            if (resetBtn) {
                resetBtn.addEventListener('click', () => this.resetFilters());
            }
        },

        applyFilters() {
            const searchTerm = Utils.normalizeText(this.searchInput?.value || '');
            const competenceValue = this.competenceFilter?.value || '';
            const contexteValue = this.contexteFilter?.value || '';

            this.rows.forEach(row => {
                const matchSearch = !searchTerm || 
                    row.dataset.search.includes(searchTerm);
                const matchCompetence = !competenceValue || 
                    row.dataset.code === competenceValue;
                const matchContexte = !contexteValue || 
                    row.dataset.contexte === contexteValue;

                if (matchSearch && matchCompetence && matchContexte) {
                    row.style.display = '';
                } else {
                    row.style.display = 'none';
                }
            });

            this.updateCount();
        },

        resetFilters() {
            if (this.searchInput) this.searchInput.value = '';
            if (this.competenceFilter) this.competenceFilter.value = '';
            if (this.contexteFilter) this.contexteFilter.value = '';
            this.applyFilters();
        },

        printTable() {
            window.print();
        },

        updateCount() {
            const visibleCount = Array.from(this.rows).filter(r => r.style.display !== 'none').length;
            const total = this.rows.length;
            const countEl = document.getElementById('competencesCount');
            if (countEl) {
                countEl.textContent = `${visibleCount} / ${total} compétence(s)`;
            }
        }
    };

    // ===================================
    // 6. BRANDING (navbar, footer, accueil, contact depuis data.js)
    // ===================================
    const SiteBranding = {
        init() {
            if (typeof portfolioData === 'undefined' || !portfolioData.profil) return;
            this.updateNavbar();
            this.updateFooter();
            this.renderHomeHero();
            this.renderHomeIntro();
            this.renderContactInfo();
        },

        nomComplet() {
            const p = portfolioData.profil;
            return `${p.prenom || ''} ${p.nom || ''}`.trim();
        },

        updateNavbar() {
            const nom = this.nomComplet();
            if (!nom) return;
            document.querySelectorAll('.navbar .logo a').forEach(a => {
                a.textContent = `${nom} - Portfolio`;
            });
        },

        updateFooter() {
            const p = portfolioData.profil;
            const nom = this.nomComplet();
            const year = 2026;
            const line = `© ${year} ${nom} - Portfolio BTS SIO`;

            document.querySelectorAll('footer .footer-content').forEach(fc => {
                const firstP = fc.querySelector('p.footer-copyright') || fc.querySelector('p');
                if (firstP && /Portfolio BTS SIO/i.test(firstP.textContent)) {
                    firstP.textContent = line;
                }
                fc.querySelectorAll('a').forEach(a => {
                    const t = a.textContent.trim().toLowerCase();
                    if (t === 'github' && p.reseaux?.github) {
                        a.href = p.reseaux.github;
                    }
                    if (t === 'linkedin' && p.reseaux?.linkedin) {
                        a.href = p.reseaux.linkedin;
                    }
                    if (a.getAttribute('href')?.startsWith('mailto:') && p.email) {
                        a.href = `mailto:${p.email}`;
                    }
                    if (a.getAttribute('href')?.startsWith('tel:') && p.telephone) {
                        const tel = String(p.telephone).replace(/\s/g, '');
                        a.href = `tel:${tel}`;
                    }
                });
            });
        },

        renderHomeHero() {
            const hero = document.querySelector('.hero--minimal .hero-content');
            if (!hero || typeof portfolioData === 'undefined') return;
            const p = portfolioData.profil;
            if (!p) return;

            const nameEl = hero.querySelector('.hero-name');
            if (nameEl) nameEl.textContent = this.nomComplet();

            const titreEl = hero.querySelector('.hero-formation');
            if (titreEl && p.titrePrincipal) titreEl.textContent = p.titrePrincipal;

            const presEl = hero.querySelector('.hero-presentation');
            if (presEl && p.presentationAccueil) presEl.textContent = p.presentationAccueil;

            const objLabel = hero.querySelector('.hero-objective-label');
            if (objLabel) objLabel.textContent = 'Objectif professionnel :';

            const objText = hero.querySelector('.hero-objective-text');
            if (objText && p.objectifProfessionnel) objText.textContent = p.objectifProfessionnel;
        },

        renderHomeIntro() {
            const el = document.getElementById('homeIntro');
            if (!el || typeof portfolioData === 'undefined') return;
            const p = portfolioData.profil;
            if (!p?.resumeParagraphes?.length) return;

            let html = p.resumeParagraphes
                .map(t => `<p>${Utils.escapeHTML(t)}</p>`)
                .join('');
            if (p.veilleLien?.href && p.veilleLien?.label) {
                html += `<p class="intro-text__veille"><a href="${Utils.escapeHTML(p.veilleLien.href)}">${Utils.escapeHTML(p.veilleLien.label)}</a></p>`;
            }
            el.innerHTML = html;
        },

        renderContactInfo() {
            const root = document.querySelector('.contact-info');
            if (!root || typeof portfolioData === 'undefined') return;
            const p = portfolioData.profil;

            const emailA = root.querySelector('.contact-list li:nth-child(2) a');
            if (emailA && p.email) {
                emailA.href = `mailto:${p.email}`;
                emailA.textContent = p.email;
            }

            const phoneP = root.querySelector('.contact-list li:nth-child(3) p');
            if (phoneP && p.telephone) {
                const tel = String(p.telephone).replace(/\s/g, '');
                phoneP.innerHTML = `<a href="tel:${Utils.escapeHTML(tel)}">${Utils.escapeHTML(p.telephone)}</a>`;
            }

            const locP = root.querySelector('.contact-list li:nth-child(4) p');
            if (locP && (p.ville || p.localisation)) {
                locP.textContent = p.localisation || p.ville;
            }

            root.querySelectorAll('.social-links a').forEach(a => {
                const t = a.textContent.trim().toLowerCase();
                if (t === 'linkedin' && p.reseaux?.linkedin) a.href = p.reseaux.linkedin;
                if (t === 'github' && p.reseaux?.github) a.href = p.reseaux.github;
            });

            document.querySelectorAll('.about-contact__buttons a').forEach(a => {
                const t = a.textContent.trim().toLowerCase();
                if (t === 'linkedin' && p.reseaux?.linkedin) a.href = p.reseaux.linkedin;
                if (t === 'github' && p.reseaux?.github) a.href = p.reseaux.github;
            });
        }
    };

    // ===================================
    // 7. GÉNÉRATION DYNAMIQUE DES LISTES
    // ===================================
    const DynamicLists = {
        init() {
            this.renderSituationsHome();
            this.renderSituationsPage();
            this.renderStages();
            this.renderFormations();
            this.renderProfil();
            this.renderCompetencesTechniques();
        },

        /**
         * Niveau → classe CSS pour le badge (Débutant, Intermédiaire, Bon)
         */
        niveauToClass(niveau) {
            const n = (niveau || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
            if (n.includes('debutant')) return 'skill-niveau--debutant';
            if (n.includes('intermediaire')) return 'skill-niveau--intermediaire';
            if (n.includes('bon')) return 'skill-niveau--bon';
            return '';
        },

        /**
         * Compétences techniques (page Compétences)
         */
        renderCompetencesTechniques() {
            const container = document.getElementById('competencesTechniquesContainer');
            if (!container || typeof portfolioData === 'undefined') return;

            const ct = portfolioData.competencesTechniques;
            if (!ct) {
                container.innerHTML = '';
                return;
            }

            const renderLangOrFw = (items, isFramework) => {
                if (!items || !items.length) return '';
                return items.map(it => {
                    const niveauClass = this.niveauToClass(it.niveau);
                    const line2 = isFramework
                        ? `${Utils.escapeHTML(it.utilisation)} — ${Utils.escapeHTML(it.projets)}`
                        : `${Utils.escapeHTML(it.contexte)} — Projets : ${Utils.escapeHTML(it.projets)}`;
                    return `
                        <li class="skill-tech-item">
                            <div class="skill-tech-item__header">
                                <span class="skill-tech-item__name">${Utils.escapeHTML(it.nom)}</span>
                                <span class="skill-niveau ${niveauClass}" title="Niveau estimé">${Utils.escapeHTML(it.niveau)}</span>
                            </div>
                            <p class="skill-tech-item__detail">${line2}</p>
                        </li>`;
                }).join('');
            };

            let html = '<div class="skills-grid">';

            // Langages
            if (ct.langages && ct.langages.length) {
                html += `
                    <article class="skill-category">
                        <h3>Langages</h3>
                        <ul class="skill-tech-list">${renderLangOrFw(ct.langages, false)}</ul>
                    </article>`;
            }

            // Frameworks / outils
            if (ct.frameworks && ct.frameworks.length) {
                html += `
                    <article class="skill-category">
                        <h3>Frameworks / outils</h3>
                        <ul class="skill-tech-list">${renderLangOrFw(ct.frameworks, true)}</ul>
                    </article>`;
            }

            html += '</div>';

            // Bases de données
            if (ct.basesDonnees) {
                const bd = ct.basesDonnees;
                const ops = (bd.operations || [])
                    .map(o => `<li>${Utils.escapeHTML(o)}</li>`)
                    .join('');
                html += `
                    <div class="competence-bloc bases-donnees-bloc">
                        <h2>Bases de données</h2>
                        <p><strong>SGBD utilisé :</strong> ${Utils.escapeHTML(bd.sgdb)}</p>
                        <p><strong>Contexte :</strong> ${Utils.escapeHTML(bd.contexte)}</p>
                        <p><strong>Opérations maîtrisées :</strong></p>
                        <ul class="competences-list">${ops}</ul>
                        <p><strong>Projets :</strong> ${Utils.escapeHTML(bd.projets)}</p>
                    </div>`;
            }

            // Outils de développement
            if (ct.outilsDev && ct.outilsDev.length) {
                const toolsList = ct.outilsDev
                    .map(o => `<li><strong>${Utils.escapeHTML(o.nom)}</strong> — ${Utils.escapeHTML(o.usage)}</li>`)
                    .join('');
                html += `
                    <div class="competence-bloc outils-dev-bloc">
                        <h2>Outils de développement</h2>
                        <ul class="competences-list">${toolsList}</ul>
                    </div>`;
            }

            // Méthodes / pratiques
            if (ct.methodes && ct.methodes.length) {
                const methList = ct.methodes
                    .map(m => `<li><strong>${Utils.escapeHTML(m.titre)}</strong> — ${Utils.escapeHTML(m.description)}</li>`)
                    .join('');
                html += `
                    <div class="competence-bloc methodes-bloc">
                        <h2>Méthodes et pratiques</h2>
                        <ul class="competences-list">${methList}</ul>
                    </div>`;
            }

            container.innerHTML = html;
        },

        /**
         * Situations sur la page d'accueil (format épuré)
         */
        renderSituationsHome() {
            const container = document.getElementById('situationsHomeContainer');
            if (!container || typeof portfolioData === 'undefined') return;

            const situations = (portfolioData.situations || []).filter(sit =>
                sit && sit.id && sit.titre && sit.lienPage
            );
            if (situations.length === 0) return;

            let html = '';

            situations.forEach(sit => {
                const techTags = (sit.technos || [])
                    .slice(0, 3)
                    .map(t => `<span class="tag tag--secondary">${Utils.escapeHTML(t)}</span>`)
                    .join('');

                html += `
                    <a href="pages/${Utils.escapeHTML(sit.lienPage)}" class="situation-card situation-card--clickable">
                        <span class="situation-card__number">${Utils.escapeHTML(sit.id)}</span>
                        <h3>${Utils.escapeHTML(sit.titre)}</h3>
                        <p class="situation-card__context">${Utils.escapeHTML(sit.contexte)} — ${Utils.escapeHTML(sit.periode)}</p>
                        <p class="situation-card__summary">${Utils.escapeHTML(sit.resume)}</p>
                        <div class="situation-card__tags">
                            ${techTags}
                        </div>
                    </a>
                `;
            });

            container.innerHTML = html;
        },

        /**
         * Situations sur la page dédiée
         */
        renderSituationsPage() {
            const container = document.getElementById('situationsContainer');
            if (!container || typeof portfolioData === 'undefined') return;

            const situations = (portfolioData.situations || []).filter(sit =>
                sit && sit.id && sit.titre && sit.lienPage
            );
            if (situations.length === 0) {
                container.innerHTML = '<p class="no-results">Aucune situation professionnelle configurée.</p>';
                return;
            }

            let html = '<div class="situations-grid">';

            situations.forEach(sit => {
                const techTags = (sit.technos || [])
                    .map(t => `<span class="tag">${Utils.escapeHTML(t)}</span>`)
                    .join('');
                
                const compTags = (sit.competences || [])
                    .map(c => `<span class="tag tag--primary">${Utils.escapeHTML(c)}</span>`)
                    .join('');

                html += `
                    <article class="situation-card">
                        <h3>${Utils.escapeHTML(sit.id)} - ${Utils.escapeHTML(sit.titre)}</h3>
                        <p class="situation-context">${Utils.escapeHTML(sit.contexte)} — ${Utils.escapeHTML(sit.periode)}</p>
                        <p>${Utils.escapeHTML(sit.resume)}</p>
                        <div class="situation-tags">
                            ${compTags}
                            ${techTags}
                        </div>
                        <a href="${Utils.escapeHTML(sit.lienPage)}" class="btn btn-secondary btn-sm">Voir le détail →</a>
                    </article>
                `;
            });

            html += '</div>';
            container.innerHTML = html;
        },

        /**
         * Stages
         */
        renderStages() {
            const container = document.getElementById('stagesContainer');
            if (!container || typeof portfolioData === 'undefined') return;

            const stages = portfolioData.stages || [];
            if (stages.length === 0) {
                container.innerHTML = '<p class="no-results">Aucun stage configuré.</p>';
                return;
            }

            // Récupérer les situations pour créer les liens
            const situations = portfolioData.situations || [];
            
            let html = '';

            stages.forEach(stage => {
                const missions = (stage.missions || [])
                    .map(m => `<li>${Utils.escapeHTML(m)}</li>`)
                    .join('');
                
                const techTags = (stage.technos || [])
                    .map(t => `<span class="tag tag--primary">${Utils.escapeHTML(t)}</span>`)
                    .join('');

                // Trouver les situations associées (contexte = "Stage" et même entreprise ou période similaire)
                const situationsAssociees = situations.filter(sit => 
                    sit.contexte && sit.contexte.toLowerCase().includes('stage')
                );

                let situationsLinks = '';
                if (situationsAssociees.length > 0) {
                    situationsLinks = situationsAssociees
                        .slice(0, 3) // Limiter à 3 situations
                        .map(sit => 
                            `<a href="${Utils.escapeHTML(sit.lienPage)}" class="stage-link">${Utils.escapeHTML(sit.id)} - ${Utils.escapeHTML(sit.titre)}</a>`
                        )
                        .join('');
                } else {
                    situationsLinks = '<p class="text-muted" style="font-size: 0.85rem;">Aucune situation associée pour le moment.</p>';
                }

                const badgeClass = stage.annee === 1 ? 'stage-card__badge--year1' : 'stage-card__badge--year2';
                const anneeText = stage.annee === 1 ? '1ère' : '2ème';

                html += `
                    <article class="stage-card">
                        <div class="stage-card__header">
                            <span class="stage-card__badge ${badgeClass}">Stage ${anneeText} année</span>
                            <span class="stage-card__period">${Utils.escapeHTML(stage.periode)}</span>
                        </div>
                        <h2 class="stage-card__title">${Utils.escapeHTML(stage.entreprise)}</h2>
                        <div class="stage-card__info">
                            <p><strong>📍 Localisation :</strong> ${Utils.escapeHTML(stage.localisation)}</p>
                            <p><strong>🏢 Secteur :</strong> ${Utils.escapeHTML(stage.secteur)}</p>
                            <p><strong>⏱ Durée :</strong> ${Utils.escapeHTML(stage.duree)}</p>
                            <p><strong>👤 Tuteur :</strong> ${Utils.escapeHTML(stage.tuteur)}</p>
                            <p><strong>💼 Poste :</strong> ${Utils.escapeHTML(stage.poste || 'Non renseigne')}</p>
                        </div>
                        <div class="stage-card__section">
                            <h3>📋 Missions réalisées</h3>
                            <ul class="stage-card__list">${missions}</ul>
                        </div>
                        <div class="stage-card__section">
                            <h3>🛠️ Outils et technologies</h3>
                            <div class="stage-card__tags">${techTags}</div>
                        </div>
                        <div class="stage-card__section">
                            <h3>✅ Résultats</h3>
                            <p>${Utils.escapeHTML(stage.bilan || 'Bilan non renseigne')}</p>
                        </div>
                        <div class="stage-card__section">
                            <h3>🔗 Situations associées</h3>
                            <div class="stage-card__links">${situationsLinks}</div>
                        </div>
                    </article>
                `;
            });

            container.innerHTML = html;
        },

        /**
         * Formations
         */
        renderFormations() {
            const container = document.getElementById('formationsContainer');
            if (!container || typeof portfolioData === 'undefined') return;

            const formations = portfolioData.formations || [];
            if (formations.length === 0) {
                container.innerHTML = '<p class="no-results">Aucune formation configurée.</p>';
                return;
            }

            let html = '<div class="timeline">';

            formations.forEach(formation => {
                html += `
                    <article class="timeline-item formation-item">
                        <span class="date">${Utils.escapeHTML(formation.periode)}</span>
                        <h3>${Utils.escapeHTML(formation.diplome)}</h3>
                        <p class="etablissement">${Utils.escapeHTML(formation.etablissement)}</p>
                        <p>${Utils.escapeHTML(formation.description)}</p>
                    </article>
                `;
            });

            html += '</div>';
            container.innerHTML = html;
        },

        /**
         * Profil sur la page À propos
         */
        renderProfil() {
            const container = document.getElementById('profilContainer');
            if (!container || typeof portfolioData === 'undefined') return;

            const profil = portfolioData.profil;
            if (!profil) return;

            const techTags = (profil.technos || [])
                .map(t => `<span class="tag">${Utils.escapeHTML(t)}</span>`)
                .join(' ');

            const photoSvg = `<span class="placeholder-photo__icon" aria-hidden="true"><svg xmlns="http://www.w3.org/2000/svg" width="56" height="56" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg></span>`;
            const photoBlock = profil.photo
                ? `<img src="${Utils.escapeHTML(profil.photo)}" alt="Photo de ${Utils.escapeHTML(profil.prenom)}">`
                : photoSvg;

            container.innerHTML = `
                <div class="profile">
                    <div class="placeholder-photo">${photoBlock}</div>
                    <div class="profile-info">
                        <h2>${Utils.escapeHTML(profil.prenom)} ${Utils.escapeHTML(profil.nom)}</h2>
                        <p class="role">BTS SIO Option ${Utils.escapeHTML(profil.option)} — ${Utils.escapeHTML(profil.annee)}</p>
                        <p>${Utils.escapeHTML(profil.objectif)}</p>
                        <div class="tech-tags mt-md">${techTags}</div>
                    </div>
                </div>
            `;
        }
    };

    // ===================================
    // 6a. VEILLE VR — Révélations au scroll (pages/veille-technologique.html)
    // ===================================
    const VeilleScrollReveal = {
        init() {
            if (!Utils.isPage('veille-technologique')) return;

            const targets = [];
            const vrReveal = document.querySelectorAll('main .vr-reveal');
            if (vrReveal.length > 0) {
                vrReveal.forEach(el => targets.push(el));
            } else {
                const header = document.querySelector('main .page-header');
                const blocks = document.querySelectorAll('main .veille-block');
                if (header) targets.push(header);
                blocks.forEach(b => targets.push(b));
            }

            if (targets.length === 0) return;

            const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

            if (reduceMotion) {
                targets.forEach(el => {
                    el.classList.add('veille-reveal', 'veille-reveal--visible');
                });
                return;
            }

            targets.forEach(el => el.classList.add('veille-reveal'));

            const io = new IntersectionObserver((entries, observer) => {
                entries.forEach(entry => {
                    if (!entry.isIntersecting) return;
                    entry.target.classList.add('veille-reveal--visible');
                    observer.unobserve(entry.target);
                });
            }, {
                root: null,
                rootMargin: '0px 0px -6% 0px',
                threshold: 0.06
            });

            targets.forEach(el => io.observe(el));
        }
    };

    // ===================================
    // 6b. STAGES — Galerie captures + lightbox (pages/stages.html)
    // ===================================
    const StageScreenshots = {
        lightbox: null,
        lightboxImg: null,
        lightboxClose: null,
        lightboxPrev: null,
        lightboxNext: null,
        lightboxCounter: null,
        backdrop: null,
        activeGallery: null,
        activeIndex: 0,
        lastFocus: null,
        onKeyDownBound: null,

        init() {
            if (!Utils.isPage('stages')) return;
            if (typeof portfolioData === 'undefined') return;

            this.createLightbox();
            this.mountGalleries();
            this.bindGalleryClicks();
            this.bindLightboxControls();
            this.onKeyDownBound = (e) => this.onKeyDown(e);
        },

        shotUrl(folder, file) {
            return `../assets/images/${folder}/${encodeURIComponent(file)}`;
        },

        mountGalleries() {
            const configs = portfolioData.stageScreenshots || [];

            document.querySelectorAll('[data-stage-gallery]').forEach(mount => {
                const id = parseInt(mount.getAttribute('data-stage-gallery'), 10);
                const gallery = configs.find(c => c.galleryId === id);
                mount.removeAttribute('aria-busy');

                if (!gallery || !gallery.images || gallery.images.length === 0) {
                    mount.innerHTML = '<p class="stage-gallery-empty text-muted">Aucune capture configurée pour ce stage.</p>';
                    return;
                }

                const folder = gallery.folder;
                const total = gallery.images.length;
                const items = gallery.images.map((shot, idx) => {
                    const src = this.shotUrl(folder, shot.file);
                    const alt = Utils.escapeHTML(shot.alt);
                    const label = Utils.escapeHTML(`Agrandir la capture ${idx + 1} sur ${total}`);
                    return `
                        <li class="stage-gallery-grid__cell">
                            <button type="button" class="stage-gallery__trigger"
                                data-gallery-id="${id}" data-shot-index="${idx}"
                                aria-label="${label}">
                                <span class="stage-gallery__thumb">
                                    <img src="${src}" alt="${alt}" loading="lazy" decoding="async" width="480" height="300">
                                </span>
                                <span class="stage-gallery__caption" aria-hidden="true">Agrandir</span>
                            </button>
                        </li>`;
                }).join('');

                mount.innerHTML = `<ul class="stage-gallery-grid">${items}</ul>`;
            });
        },

        bindGalleryClicks() {
            const main = document.querySelector('main');
            if (!main) return;

            main.addEventListener('click', (e) => {
                const trigger = e.target.closest('.stage-gallery__trigger');
                if (!trigger) return;

                const galleryId = parseInt(trigger.getAttribute('data-gallery-id'), 10);
                const shotIndex = parseInt(trigger.getAttribute('data-shot-index'), 10);
                if (Number.isNaN(galleryId) || Number.isNaN(shotIndex)) return;

                this.lastFocus = trigger;
                this.openLightbox(galleryId, shotIndex);
            });
        },

        createLightbox() {
            if (document.getElementById('stageLightbox')) {
                this.lightbox = document.getElementById('stageLightbox');
                this.lightboxImg = this.lightbox.querySelector('.stage-lightbox__img');
                this.lightboxClose = this.lightbox.querySelector('.stage-lightbox__close');
                this.lightboxPrev = this.lightbox.querySelector('.stage-lightbox__prev');
                this.lightboxNext = this.lightbox.querySelector('.stage-lightbox__next');
                this.lightboxCounter = this.lightbox.querySelector('.stage-lightbox__counter');
                this.backdrop = this.lightbox.querySelector('.stage-lightbox__backdrop');
                return;
            }

            const html = `
                <div id="stageLightbox" class="stage-lightbox" role="dialog" aria-modal="true" aria-label="Visionneuse de captures d'écran" hidden>
                    <div class="stage-lightbox__backdrop" tabindex="-1"></div>
                    <button type="button" class="stage-lightbox__close" aria-label="Fermer la visionneuse">
                        <span aria-hidden="true">&times;</span>
                    </button>
                    <div class="stage-lightbox__panel">
                        <button type="button" class="stage-lightbox__nav stage-lightbox__prev" aria-label="Image précédente">
                            <span aria-hidden="true">&#8249;</span>
                        </button>
                        <figure class="stage-lightbox__figure">
                            <img class="stage-lightbox__img" src="" alt="">
                            <figcaption class="stage-lightbox__counter"></figcaption>
                        </figure>
                        <button type="button" class="stage-lightbox__nav stage-lightbox__next" aria-label="Image suivante">
                            <span aria-hidden="true">&#8250;</span>
                        </button>
                    </div>
                </div>`;

            document.body.insertAdjacentHTML('beforeend', html);
            this.lightbox = document.getElementById('stageLightbox');
            this.lightboxImg = this.lightbox.querySelector('.stage-lightbox__img');
            this.lightboxClose = this.lightbox.querySelector('.stage-lightbox__close');
            this.lightboxPrev = this.lightbox.querySelector('.stage-lightbox__prev');
            this.lightboxNext = this.lightbox.querySelector('.stage-lightbox__next');
            this.lightboxCounter = this.lightbox.querySelector('.stage-lightbox__counter');
            this.backdrop = this.lightbox.querySelector('.stage-lightbox__backdrop');
        },

        bindLightboxControls() {
            if (!this.lightbox) return;

            this.lightboxClose.addEventListener('click', () => this.closeLightbox());
            this.backdrop.addEventListener('click', () => this.closeLightbox());
            this.lightboxPrev.addEventListener('click', () => this.stepShot(-1));
            this.lightboxNext.addEventListener('click', () => this.stepShot(1));
        },

        onKeyDown(e) {
            if (!this.lightbox || this.lightbox.hidden) return;
            if (e.key === 'Escape') {
                e.preventDefault();
                this.closeLightbox();
            } else if (e.key === 'ArrowLeft') {
                e.preventDefault();
                this.stepShot(-1);
            } else if (e.key === 'ArrowRight') {
                e.preventDefault();
                this.stepShot(1);
            }
        },

        openLightbox(galleryId, shotIndex) {
            const configs = portfolioData.stageScreenshots || [];
            const gallery = configs.find(c => c.galleryId === galleryId);
            if (!gallery || !gallery.images || !gallery.images.length) return;

            this.activeGallery = gallery;
            this.activeIndex = Math.max(0, Math.min(shotIndex, gallery.images.length - 1));

            this.renderLightboxFrame();
            this.lightbox.hidden = false;
            document.body.style.overflow = 'hidden';
            document.addEventListener('keydown', this.onKeyDownBound);

            requestAnimationFrame(() => {
                this.lightboxClose.focus();
            });
        },

        renderLightboxFrame() {
            const g = this.activeGallery;
            const shot = g.images[this.activeIndex];
            const src = this.shotUrl(g.folder, shot.file);

            this.lightboxImg.src = src;
            this.lightboxImg.alt = shot.alt;
            this.lightboxCounter.textContent = `${this.activeIndex + 1} / ${g.images.length}`;
        },

        stepShot(delta) {
            if (!this.activeGallery) return;
            const n = this.activeGallery.images.length;
            this.activeIndex = (this.activeIndex + delta + n) % n;
            this.renderLightboxFrame();
        },

        closeLightbox() {
            if (!this.lightbox) return;
            this.lightbox.hidden = true;
            document.body.style.overflow = '';
            document.removeEventListener('keydown', this.onKeyDownBound);
            this.lightboxImg.removeAttribute('src');
            this.activeGallery = null;

            if (this.lastFocus && typeof this.lastFocus.focus === 'function') {
                this.lastFocus.focus();
                this.lastFocus = null;
            }
        }
    };

    // ===================================
    // 6b. FALLBACK LOGOS (page compétences BTS — SVG locaux)
    // ===================================
    const SkillCardLogoFallback = {
        init() {
            if (!Utils.isPage('competences-bts')) return;

            document.querySelectorAll('.skill-card__logo--local img.skill-card__logo-img').forEach(img => {
                const onFail = () => {
                    const wrap = img.closest('.skill-card__logo');
                    if (!wrap || wrap.classList.contains('skill-card__logo--broken')) return;
                    wrap.classList.add('skill-card__logo--broken');
                    const ph = wrap.querySelector('.skill-card__logo-placeholder');
                    if (ph) {
                        ph.textContent = img.getAttribute('data-fallback') || '?';
                        ph.removeAttribute('hidden');
                    }
                };

                img.addEventListener('error', onFail);
                if (img.complete && img.naturalWidth === 0) {
                    onFail();
                }
            });
        }
    };

    // ===================================
    // 7. GÉNÉRATION TABLEAU APERÇU (ACCUEIL)
    // ===================================
    const HomeCompetencesPreview = {
        init() {
            const container = document.getElementById('competencesPreviewTable');
            if (!container || typeof portfolioData === 'undefined') return;

            const competences = portfolioData.competencesEntries || [];
            if (competences.length === 0) return;

            // Prendre les 5 premières
            const preview = competences.slice(0, 5);

            let html = '';
            preview.forEach(comp => {
                const situations = (comp.preuves || []).join(', ') || '-';
                html += `
                    <tr>
                        <td><span class="tag tag--primary">${Utils.escapeHTML(comp.code)}</span></td>
                        <td>${Utils.escapeHTML(comp.intitule)}</td>
                        <td>${Utils.escapeHTML(this.getBloc(comp.code))}</td>
                        <td>${Utils.escapeHTML(comp.contexte)}</td>
                    </tr>
                `;
            });

            container.innerHTML = html;
        },

        getBloc(code) {
            if (code.startsWith('B1')) return 'Bloc 1';
            if (code.startsWith('B2')) return 'Bloc 2';
            if (code.startsWith('B3')) return 'Bloc 3';
            return '-';
        }
    };

    // ===================================
    // INITIALISATION
    // ===================================
    function init() {
        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', initModules);
        } else {
            initModules();
        }
    }

    function initModules() {
        // 1. Thème (mode sombre)
        ThemeManager.init();

        // 2. Menu mobile
        MobileMenu.init();

        // 3. Lien actif navbar
        ActiveNavLink.init();

        // 4. Bouton retour en haut
        ScrollToTop.init();

        // 5. Filtres compétences
        CompetencesFilter.init();

        // Données centralisées (navbar, footer, accueil, contact)
        SiteBranding.init();

        // 6. Listes dynamiques
        DynamicLists.init();

        // 7. Aperçu compétences accueil
        HomeCompetencesPreview.init();

        // 8. Fallback logos compétences BTS
        SkillCardLogoFallback.init();

        // 8a. Veille VR — animations au scroll
        VeilleScrollReveal.init();

        // 9. Galerie stages + lightbox
        StageScreenshots.init();

        // Log dev
        console.log('✅ Portfolio BTS SIO - Scripts initialisés');
    }

    // Démarrer
    init();

    // Exposer pour usage externe
    window.Portfolio = {
        Utils,
        ThemeManager,
        MobileMenu,
        CompetencesFilter,
        SiteBranding,
        DynamicLists,
        VeilleScrollReveal,
        StageScreenshots
    };

})();
