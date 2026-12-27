// Consenso cookie e contenuti esterni del sito.
//
// Il sito non usa cookie propri né analytics: l'unico dato salvato è la scelta fatta nel
// banner, in sessionStorage, così vale per la scheda corrente e si azzera alla chiusura.
// Le mappe di Google restano senza indirizzo finché il visitatore non accetta o clicca
// "Mostra la mappa": nessuna richiesta a Google parte da sola.
(() => {
    "use strict";

    const CHIAVE_CONSENSO = "psicologamaddalenapimponi_cookie_consent";
    const VERSIONE_CONSENSO = 1;
    const radice = document.documentElement;
    let statoConsenso = null;

    /** Legge la scelta salvata; valori corrotti, blocchi dello storage o versioni vecchie valgono come assenza. */
    const leggiConsenso = () => {
        try {
            const salvato = window.sessionStorage.getItem(CHIAVE_CONSENSO);
            if (!salvato) return null;
            const dati = JSON.parse(salvato);
            if (!dati || dati.versione !== VERSIONE_CONSENSO) return null;
            if (dati.scelta !== "all" && dati.scelta !== "necessary") return null;
            return dati.scelta;
        } catch {
            return null;
        }
    };

    const scriviConsenso = (scelta) => {
        try {
            window.sessionStorage.setItem(
                CHIAVE_CONSENSO,
                JSON.stringify({ scelta, versione: VERSIONE_CONSENSO })
            );
        } catch {
            // Storage bloccato: la scelta vale per la pagina corrente.
        }
    };

    const banner = () => document.getElementById("cookieBanner");

    const mostraPlaceholder = (iframe, mostra) => {
        const box = iframe.closest("[data-consent-embed]");
        const placeholder = box ? box.querySelector("[data-consent-placeholder]") : null;
        if (placeholder) placeholder.hidden = !mostra;
    };

    /** Carica un singolo iframe solo quando serve: prima non ha alcun src. */
    const caricaIframe = (iframe) => {
        const src = iframe.dataset.consentSrc;
        if (!src) return;
        iframe.hidden = false;
        if (iframe.getAttribute("src") !== src) {
            iframe.src = src;
        }
        mostraPlaceholder(iframe, false);
    };

    const scaricaIframe = (iframe) => {
        iframe.removeAttribute("src");
        iframe.hidden = true;
        mostraPlaceholder(iframe, true);
    };

    const applicaContenuti = (scelta) => {
        const iframe = document.querySelectorAll("iframe[data-consent-src]");
        if (scelta === "all") {
            iframe.forEach(caricaIframe);
        } else {
            iframe.forEach(scaricaIframe);
        }
    };

    /** Registra la scelta, chiude il banner e allinea i contenuti esterni. */
    const impostaConsenso = (scelta) => {
        statoConsenso = scelta;
        scriviConsenso(scelta);
        radice.dataset.cookieConsent = scelta;
        const el = banner();
        if (el) el.hidden = true;
        applicaContenuti(scelta);
        document.dispatchEvent(new CustomEvent("consentchange", { detail: { scelta } }));
    };

    document.addEventListener("click", (evento) => {
        const target = evento.target instanceof Element ? evento.target : null;
        if (!target) return;

        const azione = target.closest("[data-cookie-action]");
        if (azione) {
            evento.preventDefault();
            impostaConsenso(azione.getAttribute("data-cookie-action") === "all" ? "all" : "necessary");
            return;
        }

        const apri = target.closest("[data-cookie-open]");
        if (apri) {
            evento.preventDefault();
            const el = banner();
            if (el) {
                el.hidden = false;
                el.querySelector("[data-cookie-action]")?.focus();
            }
            return;
        }

        const carica = target.closest("[data-consent-load]");
        if (carica) {
            evento.preventDefault();
            const box = carica.closest("[data-consent-embed]");
            const iframe = box ? box.querySelector("iframe[data-consent-src]") : null;
            if (iframe) caricaIframe(iframe);
        }
    });

    const avvia = () => {
        const scelta = leggiConsenso();
        if (scelta) {
            statoConsenso = scelta;
            radice.dataset.cookieConsent = scelta;
            const el = banner();
            if (el) el.hidden = true;
            applicaContenuti(scelta);
        } else {
            delete radice.dataset.cookieConsent;
            const el = banner();
            if (el) el.hidden = false;
        }
    };

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", avvia, { once: true });
    } else {
        avvia();
    }
})();
