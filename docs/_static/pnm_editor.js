/* Copyright 2026 Brice Canvel <brccvl@proton.me>
 * SPDX-License-Identifier: CC-BY-NC-SA-4.0 */
/* pnm_editor.js — Éditeur d'images PBM (P1), PGM (P2) et PPM (P3) en texte,
 * avec rendu en direct.
 *
 * Utilisation dans une page markdown :
 *
 *   <link rel="stylesheet" href="../../../_static/pnm_editor.css">
 *   <script src="../../../_static/pnm_editor.js"></script>
 *
 *   <pre class="pnm-editor" data-save="exo-cercle">
 *   P1
 *   3 2
 *   0 1 0
 *   1 0 1
 *   </pre>
 *
 * Options (attributs facultatifs du <pre>) :
 *   data-save="id"     conserve le travail de l'élève dans le navigateur
 *                      (localStorage) ; l'id doit être unique sur le site.
 *   data-readonly      le texte ne peut pas être modifié.
 *   data-convert       l'image est cachée jusqu'au clic sur « Convertir ».
 *   data-mode="image"  affiche uniquement l'image, sans le texte.
 *   data-size="320"    taille maximale de l'image affichée, en pixels.
 *
 * Un <pre> (et non un <div>) est utilisé car le markdown le transmet tel
 * quel, même s'il contient des lignes vides.
 */
(function () {
    'use strict';
    if (window.PnmEditor) return;

    const FORMATS = {
        P1: {name: 'PBM', desc: 'noir et blanc', ext: 'pbm', channels: 1,
             hasMax: false},
        P2: {name: 'PGM', desc: 'niveaux de gris', ext: 'pgm', channels: 1,
             hasMax: true},
        P3: {name: 'PPM', desc: 'couleurs', ext: 'ppm', channels: 3,
             hasMax: true},
    };
    const MAX_PIXELS = 1000000;
    const MAX_MESSAGES = 6;
    const STORAGE_PREFIX = 'pnm-editor:';

    // ── Analyse du texte ───────────────────────────────────────────────

    function plural(n, one, many) {
        return `${n} ${n > 1 ? many : one}`;
    }

    // Découpe le texte en mots séparés par des espaces ; « # » commence un
    // commentaire jusqu'à la fin de la ligne.
    function tokenize(text) {
        const tokens = [];
        const n = text.length;
        let i = 0, line = 1;
        while (i < n) {
            const c = text[i];
            if (c === '\n') { line++; i++; continue; }
            if (c === ' ' || c === '\t' || c === '\r' || c === '\f'
                    || c === '\v') {
                i++; continue;
            }
            if (c === '#') {
                while (i < n && text[i] !== '\n') i++;
                continue;
            }
            const start = i;
            while (i < n && !/[\s#]/.test(text[i])) i++;
            tokens.push({text: text.slice(start, i), start, end: i, line});
        }
        return tokens;
    }

    function parse(text) {
        const res = {errors: [], warnings: [], header: [], raster: [],
                     errorLines: new Set()};
        const error = (msg, line) => {
            res.errors.push(line ? `Ligne ${line} du texte : ${msg}` : msg);
            if (line) res.errorLines.add(line);
        };
        const toks = tokenize(text);
        if (toks.length === 0) {
            error("Le texte est vide. Il doit commencer par P1, P2 ou P3.");
            return res;
        }

        // Nombre magique
        const magic = toks[0];
        if (/^P[456]$/.test(magic.text)) {
            error(`${magic.text} est un format binaire, impossible à écrire `
                  + `en texte. Utilisez P1, P2 ou P3.`, magic.line);
            return res;
        }
        const fmt = FORMATS[magic.text];
        if (!fmt) {
            error(`le texte doit commencer par P1, P2 ou P3 `
                  + `(trouvé « ${magic.text} »).`, magic.line);
            return res;
        }
        res.magic = magic.text;
        res.fmt = fmt;
        res.header.push({tok: magic,
                         role: `format ${fmt.name} (${fmt.desc})`});

        // En-tête : largeur, hauteur, valeur maximale
        let k = 1;
        const readHeader = (what, role) => {
            const t = toks[k++];
            if (!t) {
                error(`Il manque ${what}.`);
                return null;
            }
            if (!/^\d+$/.test(t.text)) {
                error(`${what} doit être un nombre entier positif `
                      + `(trouvé « ${t.text} »).`, t.line);
                return null;
            }
            res.header.push({tok: t, role});
            return parseInt(t.text, 10);
        };
        const w = readHeader('la largeur (nombre de colonnes)',
                             'largeur (nombre de colonnes)');
        if (w === null) return res;
        const h = readHeader('la hauteur (nombre de lignes)',
                             'hauteur (nombre de lignes)');
        if (h === null) return res;
        if (w === 0 || h === 0) {
            error("La largeur et la hauteur doivent être plus grandes que 0.");
            return res;
        }
        if (w * h > MAX_PIXELS) {
            error(`L'image est trop grande (${w} × ${h} pixels).`);
            return res;
        }
        let max = 1;
        if (fmt.hasMax) {
            max = readHeader('la valeur maximale',
                             fmt.channels === 3
                             ? "valeur maximale d'une couleur"
                             : 'valeur maximale (blanc)');
            if (max === null) return res;
            if (max < 1 || max > 65535) {
                error("La valeur maximale doit être comprise entre 1 et "
                      + "65535.", res.header.at(-1).tok.line);
                return res;
            }
        }
        res.w = w; res.h = h; res.max = max;

        // Valeurs des pixels. En PBM, les espaces entre 0 et 1 sont
        // facultatifs : « 0110 » compte pour quatre pixels.
        const raster = res.raster;
        for (; k < toks.length; k++) {
            const t = toks[k];
            if (fmt === FORMATS.P1 && t.text.length > 1
                    && /^[01]+$/.test(t.text)) {
                for (let j = 0; j < t.text.length; j++) {
                    raster.push({text: t.text[j], start: t.start + j,
                                 end: t.start + j + 1, line: t.line});
                }
            } else {
                raster.push(t);
            }
        }

        const ch = fmt.channels;
        const expected = w * h * ch;
        const rgba = new Uint8ClampedArray(w * h * 4);
        const values = new Array(expected).fill(null);
        const n = Math.min(raster.length, expected);
        let invalid = 0;
        for (let i = 0; i < n; i++) {
            const t = raster[i];
            if (!/^\d+$/.test(t.text)) {
                invalid++;
                error(`« ${t.text} » n'est pas un nombre entier.`, t.line);
                continue;
            }
            let v = parseInt(t.text, 10);
            if (v > max) {
                invalid++;
                if (fmt === FORMATS.P1) {
                    error(`en PBM, un pixel vaut 0 (blanc) ou 1 (noir), `
                          + `pas ${t.text}.`, t.line);
                } else {
                    error(`la valeur ${t.text} dépasse la valeur maximale `
                          + `(${max}).`, t.line);
                }
                v = max;
            }
            values[i] = v;
        }

        // Conversion en couleurs RGBA ; un pixel incomplet reste transparent.
        let complete = 0;
        for (let p = 0; p < w * h; p++) {
            const vs = values.slice(p * ch, p * ch + ch);
            if (vs.some(v => v === null)) continue;
            complete++;
            let r, g, b;
            if (fmt === FORMATS.P1) {
                r = g = b = vs[0] === 1 ? 0 : 255;
            } else if (ch === 1) {
                r = g = b = Math.round(vs[0] * 255 / max);
            } else {
                [r, g, b] = vs.map(v => Math.round(v * 255 / max));
            }
            rgba.set([r, g, b, 255], p * 4);
        }
        res.rgba = rgba;
        res.values = values;
        res.complete = complete;

        if (raster.length < expected) {
            const missing = expected - raster.length;
            const per = ch === 3 ? ' (3 valeurs par pixel)' : '';
            res.warnings.push(
                `Il manque ${plural(missing, 'valeur', 'valeurs')} : l'image `
                + `de ${w} × ${h} pixels${per} demande ${expected} valeurs, `
                + `le texte en contient ${raster.length}.`);
        } else if (raster.length > expected) {
            const extra = raster.length - expected;
            const t = raster[expected];
            res.warnings.push(
                `Ligne ${t.line} du texte : `
                + `${plural(extra, 'valeur en trop', 'valeurs en trop')} `
                + `(l'image n'a que ${w} × ${h} pixels) : `
                + `${extra > 1 ? 'elles sont ignorées' : 'elle est ignorée'}.`);
        }
        if (invalid && res.errors.length > MAX_MESSAGES) {
            const more = res.errors.length - MAX_MESSAGES;
            res.errors.length = MAX_MESSAGES;
            res.errors.push(`… et ${plural(more, 'autre erreur',
                                            'autres erreurs')}.`);
        }
        return res;
    }

    // ── Interface ──────────────────────────────────────────────────────

    function el(tag, cls, text) {
        const e = document.createElement(tag);
        if (cls) e.className = cls;
        if (text !== undefined) e.textContent = text;
        return e;
    }

    function hex2(v) { return v.toString(16).padStart(2, '0').toUpperCase(); }

    let checkerCanvas = null;
    function checkerPattern(ctx, size) {
        if (!checkerCanvas || checkerCanvas.width !== size * 2) {
            checkerCanvas = document.createElement('canvas');
            checkerCanvas.width = checkerCanvas.height = size * 2;
            const c = checkerCanvas.getContext('2d');
            c.fillStyle = '#d9d9d9';
            c.fillRect(0, 0, size * 2, size * 2);
            c.fillStyle = '#f2f2f2';
            c.fillRect(0, 0, size, size);
            c.fillRect(size, size, size, size);
        }
        return ctx.createPattern(checkerCanvas, 'repeat');
    }

    class Editor {
        constructor(pre) {
            this.original = pre.textContent.replace(/^\n/, '').replace(/\s+$/, '');
            const ds = pre.dataset;
            this.saveId = ds.save || null;
            this.readonly = 'readonly' in ds;
            this.imageOnly = ds.mode === 'image';
            this.hidden = 'convert' in ds;
            this.size = parseInt(ds.size, 10) || 320;
            this.grid = true;
            this.selected = -1;   // pixel sélectionné par le curseur du texte
            this.hovered = -1;    // pixel sous la souris

            let text = this.original;
            if (this.saveId && !this.readonly) {
                try {
                    const saved = localStorage.getItem(
                        STORAGE_PREFIX + this.saveId);
                    if (saved !== null) text = saved;
                } catch (e) { /* stockage indisponible */ }
            }
            this.build(pre, text);
            this.update();
        }

        build(pre, text) {
            const root = this.root = el('div', 'pnm-ed');
            if (this.imageOnly) root.classList.add('pnm-ed-image-only');

            // Barre du haut : format + boutons
            const bar = el('div', 'pnm-ed-bar');
            this.info = el('span', 'pnm-ed-info');
            bar.append(this.info);
            const tools = el('span', 'pnm-ed-tools');
            const gridLabel = el('label', 'pnm-ed-check');
            this.gridBox = el('input');
            this.gridBox.type = 'checkbox';
            this.gridBox.checked = true;
            this.gridBox.addEventListener('change', () => {
                this.grid = this.gridBox.checked;
                this.draw();
            });
            gridLabel.append(this.gridBox, ' Grille');
            tools.append(gridLabel);
            if (!this.readonly) {
                this.resetBtn = el('button', 'pnm-ed-btn', 'Réinitialiser');
                this.resetBtn.type = 'button';
                this.resetBtn.title = 'Revenir au contenu de départ';
                this.resetBtn.addEventListener('click', () => this.reset());
                tools.append(this.resetBtn);
            }
            const dl = el('button', 'pnm-ed-btn', 'Télécharger');
            dl.type = 'button';
            dl.title = 'Enregistrer le fichier sur l\'ordinateur';
            dl.addEventListener('click', () => this.download());
            tools.append(dl);
            bar.append(tools);

            // Texte avec numéros de ligne
            const body = el('div', 'pnm-ed-body');
            const src = el('div', 'pnm-ed-source');
            this.gutter = el('div', 'pnm-ed-gutter');
            this.gutterInner = el('div', 'pnm-ed-gutter-inner');
            this.gutter.append(this.gutterInner);
            const ta = this.ta = el('textarea', 'pnm-ed-text');
            ta.value = text;
            ta.spellcheck = false;
            ta.wrap = 'off';
            ta.setAttribute('autocapitalize', 'off');
            ta.setAttribute('autocomplete', 'off');
            ta.setAttribute('aria-label', 'Contenu du fichier image');
            if (this.readonly) ta.readOnly = true;
            let pending = false;
            ta.addEventListener('input', () => {
                if (pending) return;
                pending = true;
                requestAnimationFrame(() => {
                    pending = false;
                    this.update();
                    this.save();
                });
            });
            ta.addEventListener('scroll', () => this.syncGutter());
            for (const ev of ['click', 'keyup', 'select', 'focus']) {
                ta.addEventListener(ev, () => this.onCaret());
            }
            ta.addEventListener('blur', () => {
                this.selected = -1;
                this.draw();
                this.showPixelInfo(-1);
            });
            src.append(this.gutter, ta);

            // Image
            const view = el('div', 'pnm-ed-view');
            const stage = this.stage = el('div', 'pnm-ed-stage');
            const canvas = this.canvas = el('canvas', 'pnm-ed-canvas');
            canvas.setAttribute('role', 'img');
            canvas.addEventListener('mousemove', e => {
                const p = this.pixelAt(e);
                if (p !== this.hovered) {
                    this.hovered = p;
                    this.showPixelInfo(p);
                    this.draw();
                }
            });
            canvas.addEventListener('mouseleave', () => {
                this.hovered = -1;
                this.showPixelInfo(this.selected);
                this.draw();
            });
            if (!this.imageOnly) {
                canvas.addEventListener('click', e => {
                    this.selectPixelText(this.pixelAt(e));
                });
                canvas.title = 'Cliquez sur un pixel pour trouver ses valeurs '
                               + 'dans le texte';
            }
            this.placeholder = el('div', 'pnm-ed-placeholder');
            stage.append(canvas, this.placeholder);
            if (this.hidden) {
                const cover = el('div', 'pnm-ed-cover');
                const btn = el('button', 'pnm-ed-btn pnm-ed-convert',
                               'Convertir en image');
                btn.type = 'button';
                btn.addEventListener('click', () => {
                    this.hidden = false;
                    cover.remove();
                    this.update();
                });
                cover.append(btn);
                stage.append(cover);
            }
            this.pixelInfo = el('div', 'pnm-ed-pixel');
            view.append(stage, this.pixelInfo);

            body.append(src, view);
            this.messages = el('div', 'pnm-ed-messages');
            this.messages.setAttribute('aria-live', 'polite');
            root.append(bar, body, this.messages);
            pre.replaceWith(root);
        }

        // ── Mise à jour ────────────────────────────────────────────────

        update() {
            const text = this.ta.value;
            const r = this.result = parse(text);

            // Numéros de ligne (en rouge s'il y a une erreur)
            const lines = text.split('\n').length;
            const frag = document.createDocumentFragment();
            for (let i = 1; i <= lines; i++) {
                const d = el('div', r.errorLines.has(i) ? 'pnm-ed-err' : '',
                             String(i));
                frag.append(d);
            }
            this.gutterInner.replaceChildren(frag);
            this.ta.rows = Math.min(Math.max(lines + 1, 6), 22);
            this.syncGutter();

            // Barre d'information
            if (this.hidden) {
                // Ne pas donner les réponses avant la conversion
                this.info.textContent = 'Fichier image';
            } else if (r.fmt) {
                let s = `${r.fmt.name} (${r.magic}) · ${r.fmt.desc}`;
                if (r.w) s += ` · ${r.w} × ${r.h} pixels`;
                if (r.fmt.hasMax && r.w) s += ` · max ${r.max}`;
                this.info.textContent = s;
            } else {
                this.info.textContent = 'Format inconnu';
            }
            if (this.resetBtn) {
                this.resetBtn.disabled = text === this.original;
            }

            // Messages
            const msgs = [];
            for (const m of r.errors) msgs.push(el('div', 'pnm-ed-error', m));
            for (const m of r.warnings) {
                msgs.push(el('div', 'pnm-ed-warning', m));
            }
            this.messages.replaceChildren(...msgs);

            this.canvas.setAttribute('aria-label', r.w
                ? `Image ${r.fmt.name} de ${r.w} × ${r.h} pixels`
                : 'Aucune image');
            if (this.selected >= 0 && (!r.w || this.selected >= r.w * r.h)) {
                this.selected = -1;
            }
            this.hovered = -1;
            this.onCaret();
            this.draw();
        }

        syncGutter() {
            this.gutterInner.style.transform =
                `translateY(${-this.ta.scrollTop}px)`;
        }

        save() {
            if (!this.saveId || this.readonly) return;
            clearTimeout(this.saveTimer);
            this.saveTimer = setTimeout(() => {
                try {
                    const key = STORAGE_PREFIX + this.saveId;
                    if (this.ta.value === this.original) {
                        localStorage.removeItem(key);
                    } else {
                        localStorage.setItem(key, this.ta.value);
                    }
                } catch (e) { /* stockage indisponible */ }
            }, 300);
        }

        reset() {
            if (this.ta.value === this.original) return;
            if (!confirm('Revenir au contenu de départ ? '
                         + 'Vos modifications seront perdues.')) return;
            this.ta.value = this.original;
            this.update();
            this.save();
        }

        download() {
            const ext = this.result.fmt ? this.result.fmt.ext : 'txt';
            const name = (this.saveId || 'image')
                .replace(/[^\w-]+/g, '_') + '.' + ext;
            const text = this.ta.value.endsWith('\n') ? this.ta.value
                                                      : this.ta.value + '\n';
            const url = URL.createObjectURL(
                new Blob([text], {type: 'text/plain'}));
            const a = el('a');
            a.href = url;
            a.download = name;
            document.body.append(a);
            a.click();
            a.remove();
            setTimeout(() => URL.revokeObjectURL(url), 1000);
        }

        // ── Rendu ──────────────────────────────────────────────────────

        draw() {
            const r = this.result, canvas = this.canvas;
            if (!r.w) {
                canvas.hidden = true;
                this.placeholder.hidden = false;
                this.placeholder.textContent = 'Pas d\'image à afficher';
                return;
            }
            canvas.hidden = false;
            this.placeholder.hidden = true;

            const {w, h} = r;
            let scale = Math.min(this.size / w, this.size / h);
            if (scale >= 1) scale = Math.floor(scale);
            const cssW = w * scale, cssH = h * scale;
            const dpr = window.devicePixelRatio || 1;
            const W = Math.round(cssW * dpr), H = Math.round(cssH * dpr);
            if (canvas.width !== W || canvas.height !== H) {
                canvas.width = W;
                canvas.height = H;
            }
            canvas.style.width = `${cssW}px`;
            const ctx = canvas.getContext('2d');
            ctx.setTransform(1, 0, 0, 1, 0, 0);
            ctx.clearRect(0, 0, W, H);
            if (this.hidden) return;

            // Damier sous les pixels manquants, puis l'image agrandie
            if (r.complete < w * h) {
                ctx.fillStyle = checkerPattern(ctx, Math.max(3, Math.round(
                    Math.min(8, scale / 2) * dpr)));
                ctx.fillRect(0, 0, W, H);
            }
            const off = document.createElement('canvas');
            off.width = w;
            off.height = h;
            off.getContext('2d').putImageData(new ImageData(r.rgba, w, h), 0, 0);
            ctx.imageSmoothingEnabled = false;
            ctx.drawImage(off, 0, 0, W, H);

            // Grille
            const cw = W / w, chh = H / h;
            if (this.grid && cw >= 6 && chh >= 6) {
                ctx.beginPath();
                for (let x = 0; x <= w; x++) {
                    const px = Math.round(x * cw) + 0.5;
                    ctx.moveTo(px, 0); ctx.lineTo(px, H);
                }
                for (let y = 0; y <= h; y++) {
                    const py = Math.round(y * chh) + 0.5;
                    ctx.moveTo(0, py); ctx.lineTo(W, py);
                }
                ctx.strokeStyle = 'rgba(128, 128, 128, 0.55)';
                ctx.lineWidth = 1;
                ctx.stroke();
            }

            // Pixel survolé ou sélectionné
            const mark = (p, dash) => {
                if (p < 0 || cw < 3) return;
                const x = (p % w) * cw, y = Math.floor(p / w) * chh;
                const lw = Math.max(2, Math.round(dpr * 1.5));
                ctx.lineWidth = lw;
                ctx.setLineDash([]);
                ctx.strokeStyle = '#ffffff';
                ctx.strokeRect(x + lw / 2, y + lw / 2, cw - lw, chh - lw);
                ctx.setLineDash(dash ? [lw * 2, lw * 2] : []);
                ctx.strokeStyle = '#e8590c';
                ctx.strokeRect(x + lw / 2, y + lw / 2, cw - lw, chh - lw);
                ctx.setLineDash([]);
            };
            mark(this.selected, false);
            if (this.hovered !== this.selected) mark(this.hovered, true);
        }

        pixelAt(e) {
            const r = this.result;
            if (!r.w || this.hidden) return -1;
            const rect = this.canvas.getBoundingClientRect();
            const x = Math.floor((e.clientX - rect.left) / rect.width * r.w);
            const y = Math.floor((e.clientY - rect.top) / rect.height * r.h);
            if (x < 0 || y < 0 || x >= r.w || y >= r.h) return -1;
            return y * r.w + x;
        }

        // ── Lien entre le texte et l'image ─────────────────────────────

        // Trouve le pixel (ou l'élément d'en-tête) sous le curseur du texte.
        onCaret() {
            if (document.activeElement !== this.ta) return;
            const r = this.result, pos = this.ta.selectionStart;
            const inTok = t => t.start <= pos && pos <= t.end;
            const head = r.header.find(hd => inTok(hd.tok));
            let p = -1;
            if (!head && r.w && !this.hidden) {
                const raster = r.raster;
                let lo = 0, hi = raster.length - 1, idx = -1;
                while (lo <= hi) {
                    const mid = (lo + hi) >> 1;
                    if (raster[mid].start <= pos) { idx = mid; lo = mid + 1; }
                    else hi = mid - 1;
                }
                if (idx >= 0 && inTok(raster[idx])) {
                    p = Math.floor(idx / r.fmt.channels);
                    if (p >= r.w * r.h) p = -1;
                }
            }
            if (p !== this.selected) {
                this.selected = p;
                this.draw();
            }
            if (head && !this.hidden) {
                this.pixelInfo.replaceChildren(
                    el('span', 'pnm-ed-role', `« ${head.tok.text} » : `
                                              + head.role));
            } else if (this.hovered < 0) {
                this.showPixelInfo(this.hidden ? -1 : p);
            }
        }

        showPixelInfo(p) {
            const r = this.result, info = this.pixelInfo;
            if (p < 0 || !r.w || this.hidden) {
                info.replaceChildren(el('span', 'pnm-ed-hint',
                    r.w && !this.hidden
                        ? (this.imageOnly
                           ? 'Survolez un pixel pour voir sa valeur'
                           : 'Survolez ou cliquez un pixel')
                        : ''));
                return;
            }
            const x = p % r.w, y = Math.floor(p / r.w);
            const ch = r.fmt.channels;
            const vs = r.values.slice(p * ch, p * ch + ch);
            const pos = `colonne ${x + 1}, ligne ${y + 1}`;
            if (vs.some(v => v === null)) {
                info.replaceChildren(el('span', '', `${pos} : `),
                                     el('em', '', 'valeur manquante'));
                return;
            }
            const sw = el('span', 'pnm-ed-swatch');
            const c = r.rgba.slice(p * 4, p * 4 + 3);
            sw.style.background = `rgb(${c[0]}, ${c[1]}, ${c[2]})`;
            let val;
            if (r.magic === 'P1') {
                val = `${vs[0]} (${vs[0] === 1 ? 'noir' : 'blanc'})`;
            } else if (ch === 1) {
                val = `${vs[0]} sur ${r.max}`;
            } else {
                val = `R ${vs[0]}  G ${vs[1]}  B ${vs[2]}`;
                if (r.max === 255) val += `  (#${vs.map(hex2).join('')})`;
            }
            info.replaceChildren(sw, el('span', '', `${pos} : `),
                                 el('code', '', val));
        }

        // Sélectionne dans le texte les valeurs du pixel cliqué.
        selectPixelText(p) {
            const r = this.result;
            if (p < 0) return;
            const ch = r.fmt.channels, raster = r.raster;
            const first = p * ch;
            const ta = this.ta;
            let start, end, line;
            if (first < raster.length) {
                start = raster[first].start;
                end = raster[Math.min(first + ch, raster.length) - 1].end;
                line = raster[first].line;
            } else {
                start = end = ta.value.length;
                line = ta.value.split('\n').length;
            }
            ta.focus({preventScroll: true});
            ta.setSelectionRange(start, end);
            // Fait défiler le texte jusqu'à la sélection
            const cs = getComputedStyle(ta);
            const lh = parseFloat(cs.lineHeight) || 20;
            const top = (line - 1) * lh;
            if (top < ta.scrollTop || top + lh > ta.scrollTop + ta.clientHeight) {
                ta.scrollTop = top - ta.clientHeight / 2;
            }
            const col = start - (ta.value.lastIndexOf('\n', start - 1) + 1);
            const cw = this.charWidth(cs);
            const left = col * cw;
            if (left < ta.scrollLeft
                    || left + cw * 12 > ta.scrollLeft + ta.clientWidth) {
                ta.scrollLeft = Math.max(0, left - ta.clientWidth / 3);
            }
            this.onCaret();
        }

        charWidth(cs) {
            if (!this.cw) {
                const c = document.createElement('canvas').getContext('2d');
                c.font = `${cs.fontSize} ${cs.fontFamily}`;
                this.cw = c.measureText('0000000000').width / 10 || 8;
            }
            return this.cw;
        }
    }

    function init(root) {
        for (const pre of (root || document).querySelectorAll(
                'pre.pnm-editor')) {
            try {
                new Editor(pre);
            } catch (e) {
                console.error('pnm_editor :', e);
            }
        }
    }

    window.PnmEditor = {init, parse};
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => init());
    } else {
        init();
    }
})();
