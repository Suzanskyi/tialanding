/* =====================================================
     TIA CANDLES — PRODUCT PERSONALISATION + AWS LAMBDA
     Horoshop / Cartum
     Paste immediately after opening <body> tag.
     v6.2: wide two-column popup on desktop, large preview,
         fits laptop and phone screens without scrolling
         (Save always visible, sticky actions);
         placement choice — wooden lid or gift box (TIMELESS
         candles have no lid, so the box is forced for them);
         renders the exact engraving preview image for the
         chosen target (base64 JPEG), attaches it via
         Lambda + SESv2, and supports mobile buy blocks.
===================================================== */
/* Loaded on tiacandles.com via one line in the Horoshop body-scripts field:
   <script src="https://cdn.jsdelivr.net/gh/Suzanskyi/tialanding@main/scirpts/bodyscritps/personalEngrave.js"></script>
   Edit personalEngrave (source) and regenerate this file, or edit both consistently. */
(function () {
    var html = "<style>\n.tia-personalise-btn,\n.tia-personalise-dialog,\n.tia-personalise-dialog * {\n    box-sizing: border-box;\n}\n\n/* BUTTON */\n.tia-personalise-btn {\n    display: inline-flex !important;\n    align-items: center;\n    justify-content: center;\n    gap: 8px;\n    min-height: 44px;\n    margin: 0 0 0 10px !important;\n    padding: 11px 17px !important;\n    border: 1px solid #d8d1c7 !important;\n    border-radius: 30px !important;\n    background: #fff !important;\n    color: #292521 !important;\n    font-family: inherit !important;\n    font-size: 13px !important;\n    font-weight: 600 !important;\n    line-height: 1.2 !important;\n    letter-spacing: 0 !important;\n    text-transform: none !important;\n    cursor: pointer;\n    box-shadow: none !important;\n    transition: all .2s ease;\n}\n\n.tia-personalise-btn:hover {\n    background: #292521 !important;\n    color: #fff !important;\n    border-color: #292521 !important;\n}\n\n.tia-personalise-btn svg {\n    width: 16px;\n    height: 16px;\n    flex: none;\n}\n\n.tia-personalise-btn.is-saved {\n    border-color: #9baa91 !important;\n    color: #526b4c !important;\n}\n\n.product-order__block--buy {\n    display: flex;\n    align-items: center;\n    flex-wrap: wrap;\n    gap: 8px;\n}\n\n/* POPUP */\n.tia-personalise-dialog {\n    width: calc(100vw - 16px);\n    max-width: 560px;\n    max-height: calc(100vh - 24px);\n    max-height: calc(100dvh - 24px);\n    margin: auto;\n    padding: 0;\n    border: 0;\n    border-radius: 18px;\n    background: #fff;\n    color: #292521;\n    font-family: inherit;\n    font-size: 14px;\n    line-height: 1.45;\n    text-align: left;\n    box-shadow: 0 25px 80px rgba(0,0,0,.25);\n    overflow: auto;\n}\n\n.tia-personalise-dialog::backdrop {\n    background: rgba(25,22,19,.58);\n    backdrop-filter: blur(3px);\n}\n\n.tia-personalise-dialog[open] {\n    animation: tiaPersonaliseIn .2s ease-out;\n}\n\n@keyframes tiaPersonaliseIn {\n    from {\n        opacity: 0;\n        transform: translateY(10px) scale(.98);\n    }\n    to {\n        opacity: 1;\n        transform: none;\n    }\n}\n\n.tia-p-inner {\n    position: relative;\n    padding: 18px 20px 0;\n}\n\n.tia-p-close {\n    position: absolute;\n    top: 8px;\n    right: 8px;\n    display: grid;\n    place-items: center;\n    width: 34px;\n    height: 34px;\n    margin: 0;\n    padding: 0;\n    border: 0;\n    border-radius: 50%;\n    background: transparent;\n    color: #292521;\n    cursor: pointer;\n}\n\n.tia-p-close:hover {\n    background: #f3f0eb;\n}\n\n.tia-p-close svg {\n    width: 18px;\n    height: 18px;\n}\n\n.tia-p-title {\n    margin: 0 38px 3px 0;\n    padding: 0;\n    color: #292521;\n    font-family: \"Cormorant Garamond\", Georgia, serif;\n    font-size: 27px;\n    font-weight: 500;\n    line-height: 1.15;\n    text-transform: none;\n}\n\n.tia-p-intro {\n    margin: 0 0 12px;\n    padding: 0;\n    color: #716b63;\n    font-size: 13px;\n}\n\n/* PLACEMENT CHOOSER */\n.tia-p-placement {\n    margin: 0 0 14px;\n}\n\n.tia-p-placement .tia-p-label {\n    margin: 0 0 6px;\n}\n\n.tia-p-placement-options {\n    display: flex;\n    flex: 1;\n    gap: 4px;\n    padding: 4px;\n    border: 1px solid #d9d2c7;\n    border-radius: 30px;\n    background: #f6f2ec;\n}\n\n.tia-p-target-btn {\n    flex: 1;\n    min-height: 38px;\n    padding: 8px 10px;\n    border: 0;\n    border-radius: 30px;\n    background: transparent;\n    color: #655e55;\n    font-family: inherit;\n    font-size: 13px;\n    font-weight: 600;\n    line-height: 1.2;\n    cursor: pointer;\n    transition: all .2s ease;\n}\n\n.tia-p-target-btn.is-active {\n    background: #292521;\n    color: #fff;\n}\n\n.tia-p-target-btn:disabled {\n    opacity: .45;\n    cursor: not-allowed;\n}\n\n.tia-p-no-lid-note {\n    margin: 6px 4px 0;\n    padding: 0;\n    color: #827a70;\n    font-size: 12px;\n    line-height: 1.45;\n}\n\n/* ROUND WOODEN LID / RECTANGULAR GIFT BOX PREVIEW */\n.tia-p-preview {\n    display: flex;\n    flex-direction: column;\n    align-items: center;\n    justify-content: center;\n    gap: 9px;\n    margin: 0 0 14px;\n    padding: 18px 16px 12px;\n    border-radius: 12px;\n    background: #e9e3d9;\n}\n\n.tia-p-lid {\n    --tia-x: 0px;\n    --tia-y: 40px;\n    --tia-scale: 1;\n\n    position: relative;\n    width: min(210px, 72vw);\n    aspect-ratio: 1;\n    height: auto;\n    flex: none;\n    overflow: hidden;\n    border-radius: 50%;\n    border: 1px solid #c5ad89;\n    background:\n        repeating-linear-gradient(\n            8deg,\n            rgba(116, 83, 48, .035) 0px,\n            rgba(116, 83, 48, .035) 1px,\n            transparent 2px,\n            transparent 7px\n        ),\n        radial-gradient(\n            circle at 35% 30%,\n            #f2e5ce 0%,\n            #e4d2b4 65%,\n            #d5bd9b 100%\n        );\n    box-shadow:\n        inset 0 0 0 5px rgba(255,255,255,.16),\n        inset 0 0 0 6px rgba(130,98,61,.12),\n        0 8px 18px rgba(60,45,25,.16);\n}\n\n.tia-p-lid-logo {\n    position: absolute;\n    top: 50%;\n    left: 50%;\n    transform: translate(-50%, -50%);\n    color: #594832;\n    font-family: \"Cormorant Garamond\", Georgia, serif;\n    font-size: var(--tia-logo-size, 25px);\n    font-weight: 600;\n    letter-spacing: 3px;\n    line-height: 1;\n    pointer-events: none;\n}\n\n.tia-p-guide {\n    position: absolute;\n    top: 14px;\n    bottom: 14px;\n    left: 50%;\n    width: 1px;\n    background: repeating-linear-gradient(\n        to bottom,\n        rgba(89,72,50,.5) 0px,\n        rgba(89,72,50,.5) 4px,\n        transparent 4px,\n        transparent 8px\n    );\n    opacity: 0;\n    transition: opacity .12s ease;\n    pointer-events: none;\n}\n\n.tia-p-lid.is-snapped .tia-p-guide {\n    opacity: 1;\n}\n\n/* Same element reused as the gift box: rectangular, kraft board */\n.tia-p-lid.is-box {\n    width: min(260px, 100%);\n    aspect-ratio: 1;\n    height: auto;\n    border-radius: 10px;\n    border-color: #c9b18c;\n    background:\n        repeating-linear-gradient(\n            8deg,\n            rgba(116, 83, 48, .03) 0px,\n            rgba(116, 83, 48, .03) 1px,\n            transparent 2px,\n            transparent 7px\n        ),\n        linear-gradient(\n            160deg,\n            #f4ead8 0%,\n            #e7d7bd 60%,\n            #dbc39e 100%\n        );\n    box-shadow:\n        inset 0 0 0 5px rgba(255,255,255,.14),\n        inset 0 0 0 6px rgba(130,98,61,.12),\n        0 8px 18px rgba(60,45,25,.16);\n}\n\n/* Box lid seam */\n.tia-p-lid.is-box::before {\n    content: \"\";\n    position: absolute;\n    top: 12%;\n    right: 0;\n    left: 0;\n    height: 1px;\n    background: rgba(130,98,61,.35);\n    box-shadow: 0 1px 0 rgba(255,255,255,.35);\n    pointer-events: none;\n}\n\n.tia-p-lid.is-box .tia-p-preview-text {\n    max-width: 78%;\n}\n\n.tia-p-preview-text {\n    position: absolute;\n    top: 50%;\n    left: 50%;\n    width: max-content;\n    max-width: 62%;\n    padding: 3px 6px;\n    border-radius: 4px;\n    transform: translate(\n        calc(-50% + var(--tia-x)),\n        calc(-50% + var(--tia-y))\n    );\n    color: #594832;\n    font-family: \"Cormorant Garamond\", Georgia, serif;\n    font-size: calc(var(--tia-font-size, 14px) * var(--tia-scale));\n    font-weight: 500;\n    line-height: 1.2;\n    text-align: center;\n    white-space: pre-wrap;\n    overflow-wrap: anywhere;\n    text-shadow: 0 1px 0 rgba(255,255,255,.35);\n    outline: 1px dashed rgba(89,72,50,.28);\n    outline-offset: 2px;\n    cursor: grab;\n    touch-action: none;\n    user-select: none;\n    -webkit-user-select: none;\n}\n\n.tia-p-preview-text:hover {\n    outline-color: rgba(89,72,50,.6);\n}\n\n.tia-p-preview-text:focus-visible {\n    outline: 2px solid #292521;\n}\n\n.tia-p-preview-text.is-dragging {\n    cursor: grabbing;\n    outline-color: rgba(89,72,50,.75);\n}\n\n.tia-p-preview-text.is-empty {\n    opacity: .45;\n    font-size: calc(var(--tia-font-size, 14px) * var(--tia-scale) * .92);\n}\n\n.tia-p-drag-hint {\n    display: flex;\n    align-items: center;\n    gap: 6px;\n    margin: 0;\n    padding: 0;\n    color: #716b63;\n    font-size: 12px;\n    line-height: 1.3;\n    text-align: center;\n}\n\n.tia-p-drag-hint svg {\n    width: 14px;\n    height: 14px;\n    flex: none;\n}\n\n/* INPUTS */\n.tia-p-label {\n    display: block;\n    margin: 0 0 4px;\n    padding: 0;\n    color: #292521;\n    font-size: 13px;\n    font-weight: 600;\n}\n\n.tia-p-textarea,\n.tia-p-contact {\n    display: block;\n    width: 100%;\n    margin: 0;\n    padding: 9px 12px;\n    border: 1px solid #d9d2c7;\n    border-radius: 10px;\n    background: #fff;\n    color: #292521;\n    font-family: inherit;\n    font-size: 16px;\n    line-height: 1.4;\n    box-shadow: none;\n}\n\n.tia-p-textarea {\n    height: 72px;\n    resize: vertical;\n}\n\n.tia-p-contact {\n    min-height: 42px;\n}\n\n.tia-p-textarea:focus,\n.tia-p-contact:focus {\n    outline: none;\n    border-color: #292521;\n    box-shadow: 0 0 0 3px rgba(41,37,33,.08);\n}\n\n.tia-p-contact-wrap {\n    margin-top: 10px;\n}\n\n.tia-p-meta {\n    display: flex;\n    justify-content: space-between;\n    gap: 12px;\n    margin-top: 4px;\n    color: #827a70;\n    font-size: 12px;\n}\n\n.tia-p-count {\n    flex: none;\n    font-variant-numeric: tabular-nums;\n}\n\n.tia-p-count.is-over {\n    color: #9b4545;\n    font-weight: 600;\n}\n\n/* SIZE SLIDER */\n.tia-p-size {\n    display: flex;\n    align-items: center;\n    gap: 14px;\n    margin-top: 9px;\n}\n\n.tia-p-size .tia-p-label {\n    flex: none;\n    margin: 0;\n}\n\n.tia-p-size input[type=\"range\"] {\n    flex: 1;\n    min-width: 0;\n    height: 24px;\n    margin: 0;\n    padding: 0;\n    background: transparent;\n    accent-color: #292521;\n    cursor: pointer;\n}\n\n.tia-p-size-value {\n    flex: none;\n    width: 42px;\n    color: #827a70;\n    font-size: 12px;\n    text-align: right;\n    font-variant-numeric: tabular-nums;\n}\n\n.tia-p-note {\n    margin: 9px 0 0;\n    padding: 0;\n    color: #827a70;\n    font-size: 12px;\n}\n\n.tia-p-status {\n    display: none;\n    margin: 9px 0 0;\n    padding: 10px 12px;\n    border-radius: 8px;\n    font-size: 13px;\n    line-height: 1.4;\n}\n\n.tia-p-status.is-success {\n    display: block;\n    background: #eef3eb;\n    color: #526b4c;\n}\n\n.tia-p-status.is-error {\n    display: block;\n    background: #f9eeee;\n    color: #9b4545;\n}\n\n.tia-p-actions {\n    position: sticky;\n    bottom: 0;\n    display: flex;\n    gap: 10px;\n    margin: 14px -20px 0;\n    padding: 10px 20px calc(14px + env(safe-area-inset-bottom, 0px));\n    background: #fff;\n    box-shadow: 0 -8px 16px rgba(255,255,255,.92);\n}\n\n.tia-p-save,\n.tia-p-remove {\n    min-height: 44px;\n    padding: 11px 18px;\n    border-radius: 30px;\n    font-family: inherit;\n    font-size: 13px;\n    font-weight: 600;\n    cursor: pointer;\n}\n\n.tia-p-save {\n    flex: 1;\n    border: 1px solid #292521;\n    background: #292521;\n    color: #fff;\n}\n\n.tia-p-save:hover {\n    background: #494139;\n}\n\n.tia-p-save:disabled {\n    opacity: .65;\n    cursor: wait;\n}\n\n.tia-p-remove {\n    border: 1px solid #ded8ce;\n    background: #fff;\n    color: #655e55;\n}\n\n/* CONFIRMATION MESSAGE */\n.tia-p-toast {\n    position: fixed;\n    top: calc(20px + env(safe-area-inset-top, 0px));\n    left: 50%;\n    z-index: 2147483000;\n    display: flex;\n    align-items: center;\n    gap: 14px;\n    width: max-content;\n    max-width: calc(100vw - 24px);\n    padding: 15px 20px 15px 16px;\n    border: 1px solid #d9e3d4;\n    border-radius: 16px;\n    background: #fff;\n    color: #292521;\n    font-family: inherit;\n    font-size: 14px;\n    line-height: 1.45;\n    text-align: left;\n    box-shadow: 0 16px 48px rgba(25,22,19,.22);\n    opacity: 0;\n    visibility: hidden;\n    transform: translate(-50%, -14px);\n    transition:\n        opacity .35s ease,\n        transform .35s ease,\n        visibility 0s linear .35s;\n    cursor: pointer;\n}\n\n.tia-p-toast.is-visible {\n    opacity: 1;\n    visibility: visible;\n    transform: translate(-50%, 0);\n    transition-delay: 0s;\n}\n\n.tia-p-toast-icon {\n    display: grid;\n    place-items: center;\n    flex: none;\n    width: 34px;\n    height: 34px;\n    border-radius: 50%;\n    background: #eef3eb;\n    color: #526b4c;\n}\n\n.tia-p-toast-icon svg {\n    width: 18px;\n    height: 18px;\n}\n\n.tia-p-toast-body {\n    display: flex;\n    flex-direction: column;\n}\n\n.tia-p-toast-body strong {\n    font-weight: 600;\n    color: #292521;\n}\n\n.tia-p-toast-body span {\n    color: #716b63;\n    font-size: 13px;\n}\n\n@media(max-width: 768px) {\n    .product-order__block--buy {\n        flex-direction: column;\n        align-items: stretch;\n        gap: 10px;\n    }\n\n    .product-card__purchase {\n        display: flex !important;\n        flex-wrap: wrap !important;\n        align-items: center !important;\n        gap: 10px !important;\n        max-width: 100% !important;\n    }\n\n    .product-card__purchase .tia-personalise-btn,\n    .tia-personalise-btn--mobile {\n        flex: 1 0 100% !important;\n        width: 100% !important;\n        max-width: 100% !important;\n        min-width: 0 !important;\n        margin: 8px 0 0 !important;\n    }\n}\n\n/* Desktop / tablet landscape: use the free screen space \u2014\n   wide dialog, large preview left, form right. */\n@media(min-width: 720px) {\n    .tia-personalise-dialog {\n        width: min(920px, 96vw);\n        max-width: 920px;\n        max-height: calc(100dvh - 32px);\n        border-radius: 20px;\n    }\n\n    .tia-p-inner {\n        padding: 26px 30px 0;\n    }\n\n    .tia-p-title {\n        font-size: 34px;\n    }\n\n    .tia-p-intro {\n        margin-bottom: 18px;\n        font-size: 14px;\n    }\n\n    .tia-p-layout {\n        display: grid;\n        grid-template-columns: minmax(0, 1.08fr) minmax(0, .92fr);\n        gap: 30px;\n        align-items: start;\n    }\n\n    .tia-p-preview {\n        margin: 0;\n        padding: 28px 20px 16px;\n    }\n\n    .tia-p-lid {\n        width: min(290px, 88%);\n    }\n\n    .tia-p-lid.is-box {\n        width: min(340px, 100%);\n        aspect-ratio: 1;\n    }\n\n    .tia-p-textarea {\n        height: 84px;\n    }\n\n    .tia-p-actions {\n        margin-right: -30px;\n        margin-left: -30px;\n        padding: 12px 30px 18px;\n    }\n\n    .tia-p-save,\n    .tia-p-remove {\n        min-height: 48px;\n        font-size: 14px;\n    }\n}\n\n/* Short desktop windows: keep two columns, trim preview a little. */\n@media(min-width: 720px) and (max-height: 700px) {\n    .tia-p-inner {\n        padding-top: 18px;\n    }\n\n    .tia-p-intro {\n        margin-bottom: 12px;\n    }\n\n    .tia-p-preview {\n        padding: 18px 16px 12px;\n    }\n\n    .tia-p-lid {\n        width: min(230px, 82%);\n    }\n\n    .tia-p-lid.is-box {\n        width: min(270px, 100%);\n    }\n\n    .tia-p-textarea {\n        height: 64px;\n    }\n}\n\n/* Phones: single column, preview as large as the width allows. */\n@media(max-width: 719px) {\n    .tia-p-inner {\n        padding-top: 16px;\n    }\n\n    .tia-p-title {\n        font-size: 26px;\n    }\n\n    .tia-p-intro {\n        margin-bottom: 10px;\n    }\n\n    .tia-p-preview {\n        padding: 14px 14px 10px;\n        margin-bottom: 12px;\n    }\n\n    .tia-p-textarea {\n        height: 60px;\n    }\n\n    .tia-p-note {\n        display: none;\n    }\n\n    .tia-p-target-btn {\n        padding: 8px 6px;\n        font-size: 12.5px;\n    }\n}\n\n/* Short phones (e.g. 360x640): drop intro/note, trim preview\n   so everything still fits without scrolling. */\n@media(max-width: 719px) and (max-height: 700px) {\n    .tia-p-inner {\n        padding-top: 14px;\n    }\n\n    .tia-p-title {\n        font-size: 24px;\n    }\n\n    .tia-p-intro,\n    .tia-p-note {\n        display: none;\n    }\n\n    .tia-p-placement {\n        margin-bottom: 10px;\n    }\n\n    .tia-p-preview {\n        margin-bottom: 10px;\n        padding: 12px 12px 8px;\n    }\n\n    .tia-p-lid {\n        width: min(168px, 56vw);\n    }\n\n    .tia-p-lid.is-box {\n        width: min(190px, 100%);\n    }\n\n    .tia-p-textarea {\n        height: 56px;\n    }\n\n    .tia-p-actions {\n        margin-top: 10px;\n    }\n}\n\n@media(prefers-reduced-motion: reduce) {\n    .tia-personalise-dialog[open] {\n        animation: none;\n    }\n\n    .tia-p-guide {\n        transition: none;\n    }\n\n    .tia-p-toast {\n        transition: opacity .2s ease, visibility 0s linear .2s;\n        transform: translate(-50%, 0);\n    }\n}\n</style>\n\n<!-- PERSONALISATION POPUP -->\n<dialog class=\"tia-personalise-dialog\"\n        id=\"tia-personalise-dialog\"\n        aria-labelledby=\"tia-p-title\">\n\n    <div class=\"tia-p-inner\">\n\n        <button type=\"button\"\n                class=\"tia-p-close\"\n                id=\"tia-p-close\"\n                aria-label=\"Close\">\n            <svg viewBox=\"0 0 24 24\"\n                 fill=\"none\"\n                 stroke=\"currentColor\"\n                 stroke-width=\"2\"\n                 stroke-linecap=\"round\">\n                <path d=\"M6 6l12 12M18 6L6 18\"/>\n            </svg>\n        </button>\n\n        <h2 class=\"tia-p-title\" id=\"tia-p-title\">\n            Personalise your gift\n        </h2>\n\n        <p class=\"tia-p-intro\" id=\"tia-p-intro\">\n            Make your candle even more special with a personal message.\n        </p>\n\n        <div class=\"tia-p-layout\">\n            <div class=\"tia-p-preview-col\">\n            <div class=\"tia-p-preview\">\n                <div class=\"tia-p-lid\" id=\"tia-p-lid\">\n                    <div class=\"tia-p-lid-logo\">TIA</div>\n                    <span class=\"tia-p-guide\" aria-hidden=\"true\"></span>\n                    <span class=\"tia-p-preview-text is-empty\"\n                          id=\"tia-p-preview-text\"\n                          tabindex=\"0\"\n                          aria-describedby=\"tia-p-drag-hint\">Your message here</span>\n                </div>\n\n                <p class=\"tia-p-drag-hint\" id=\"tia-p-drag-hint\">\n                    <svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\">\n                        <path d=\"M12 3v18M3 12h18M12 3l-3 3M12 3l3 3M12 21l-3-3M12 21l3-3M3 12l3-3M3 12l3 3M21 12l-3-3M21 12l-3 3\"/>\n                    </svg>\n                    <span id=\"tia-p-drag-hint-text\">Drag the text on the lid to move it.</span>\n                </p>\n            </div>\n            </div>\n\n            <div class=\"tia-p-form-col\">\n            <div class=\"tia-p-placement\">\n                <span class=\"tia-p-label\" id=\"tia-p-placement-label\">\n                    Engrave on\n                </span>\n\n                <div class=\"tia-p-placement-options\" role=\"group\" aria-labelledby=\"tia-p-placement-label\">\n                    <button type=\"button\"\n                            class=\"tia-p-target-btn is-active\"\n                            id=\"tia-p-target-lid\"\n                            aria-pressed=\"true\">Wooden lid</button>\n                    <button type=\"button\"\n                            class=\"tia-p-target-btn\"\n                            id=\"tia-p-target-box\"\n                            aria-pressed=\"false\">Gift box</button>\n                </div>\n\n                <p class=\"tia-p-no-lid-note\" id=\"tia-p-no-lid-note\" hidden>\n                    This candle has no lid \u2014 engraving is on the gift box.\n                </p>\n            </div>\n\n            <label class=\"tia-p-label\" for=\"tia-p-text\" id=\"tia-p-label\">\n                Your engraving text\n            </label>\n\n            <textarea\n                id=\"tia-p-text\"\n                class=\"tia-p-textarea\"\n                maxlength=\"120\"\n                rows=\"2\"\n                placeholder=\"For Mia, with love\"></textarea>\n\n            <div class=\"tia-p-meta\">\n                <span id=\"tia-p-hint\">\n                    Your message will be engraved on the gift box.\n                </span>\n                <span class=\"tia-p-count\" id=\"tia-p-count\">0 / 120</span>\n            </div>\n\n            <div class=\"tia-p-size\">\n                <label class=\"tia-p-label\" for=\"tia-p-size\" id=\"tia-p-size-label\">Size</label>\n                <input type=\"range\" id=\"tia-p-size\" min=\"60\" max=\"140\" step=\"5\" value=\"100\">\n                <span class=\"tia-p-size-value\" id=\"tia-p-size-value\">100%</span>\n            </div>\n\n            <div class=\"tia-p-contact-wrap\">\n                <label class=\"tia-p-label\" for=\"tia-p-contact\" id=\"tia-p-contact-label\">\n                    Your email or phone number\n                </label>\n\n                <input\n                    type=\"text\"\n                    id=\"tia-p-contact\"\n                    class=\"tia-p-contact\"\n                    autocomplete=\"email\"\n                    placeholder=\"Email address or phone number\">\n            </div>\n\n            <p class=\"tia-p-note\" id=\"tia-p-note\">\n                Please check your spelling. We engrave exactly the text you provide.\n            </p>\n\n            <div class=\"tia-p-status\" id=\"tia-p-status\" role=\"status\" aria-live=\"polite\"></div>\n            </div>\n        </div>\n\n        <div class=\"tia-p-actions\">\n            <button type=\"button\"\n                    class=\"tia-p-save\"\n                    id=\"tia-p-save\">\n                Save personalisation\n            </button>\n\n            <button type=\"button\"\n                    class=\"tia-p-remove\"\n                    id=\"tia-p-remove\">\n                Remove\n            </button>\n        </div>\n    </div>\n</dialog>\n\n<!-- CONFIRMATION MESSAGE -->\n<div class=\"tia-p-toast\" id=\"tia-p-toast\" role=\"status\" aria-live=\"polite\">\n    <span class=\"tia-p-toast-icon\" aria-hidden=\"true\">\n        <svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\">\n            <path d=\"M5 12.5l4.5 4.5L19 7.5\"/>\n        </svg>\n    </span>\n    <span class=\"tia-p-toast-body\">\n        <strong id=\"tia-p-toast-title\">Engraving request received</strong>\n        <span id=\"tia-p-toast-text\">Thank you! The product has been added to your cart.</span>\n    </span>\n</div>";
    var mount = document.currentScript;
    if (mount && mount.parentNode) {
        mount.insertAdjacentHTML('afterend', html);
    } else if (document.body) {
        document.body.insertAdjacentHTML('afterbegin', html);
    }
})();
(function () {
    'use strict';

    if (window.__tiaPersonalisationLoaded) return;
    window.__tiaPersonalisationLoaded = true;

    const MAX_CHARS = 120;
    /* Fallback surface sizes (desktop CSS); the real size is read
       from the element, since it shrinks on small/short screens. */
    const LID_SIZE = 290;
    const BOX_WIDTH = 340;
    const BOX_HEIGHT = 340;
    const BOX_PADDING = 10;
    /* Reference sizes the 17px preview font / 30px logo were tuned
       for; font and logo scale with the actual surface so the
       engraving proportions stay the same on every screen. */
    const LID_REFERENCE = 190;
    const BOX_REFERENCE = 250;
    const SNAP_DISTANCE = 3;
    const PREVIEW_EXPORT_SIZE = 600;

    const AWS_ENDPOINT =
        'https://h4helkp2ts274rh4rouvbsotau0dftik.lambda-url.eu-central-1.on.aws/';

    const translations = {
        en: {
            button: 'Personalise',
            saved: 'Personalised ✓',
            title: 'Personalise your gift',
            intro: 'Make your candle even more special with a personal message.',
            label: 'Your engraving text',
            placeholder: 'For Mia, with love',
            placementLabel: 'Engrave on',
            lidOption: 'Wooden lid',
            boxOption: 'Gift box',
            noLidNote: 'This candle has no lid — engraving is on the gift box.',
            hintLid: 'Your message will be engraved on the wooden lid.',
            hintBox: 'Your message will be engraved on the gift box.',
            note: 'Please check your spelling. We engrave exactly the text you provide.',
            preview: 'Your message here',
            dragHintLid: 'Drag the text on the lid to move it.',
            dragHintBox: 'Drag the text on the box to move it.',
            sizeLabel: 'Size',
            save: 'Save personalisation',
            saving: 'Sending...',
            remove: 'Remove',
            required: 'Please enter your personalisation text.',
            tooLongLid: 'This text does not fit on the lid. Please shorten it or make it smaller.',
            tooLongBox: 'This text does not fit on the box. Please shorten it or make it smaller.',
            contactLabel: 'Your email or phone number',
            contactPlaceholder: 'Email address or phone number',
            contactRequired: 'Please enter your email or phone number.',
            success: 'We have received your engraving request. Adding the product to your cart...',
            error: 'We could not save your personalisation. Please try again.',
            close: 'Close',
            toastTitle: 'Engraving request received',
            toastText: 'Thank you! The product has been added to your cart.'
        },
        nl: {
            button: 'Personaliseren',
            saved: 'Gepersonaliseerd ✓',
            title: 'Personaliseer je cadeau',
            intro: 'Maak je kaars extra bijzonder met een persoonlijke boodschap.',
            label: 'Tekst voor de gravure',
            placeholder: 'Voor Mia, met liefde',
            placementLabel: 'Graveren op',
            lidOption: 'Houten deksel',
            boxOption: 'Geschenkdoos',
            noLidNote: 'Deze kaars heeft geen deksel — de gravure komt op de geschenkdoos.',
            hintLid: 'Je bericht wordt op het houten deksel gegraveerd.',
            hintBox: 'Je bericht wordt op de geschenkdoos gegraveerd.',
            note: 'Controleer de spelling. We graveren precies de tekst die je opgeeft.',
            preview: 'Jouw bericht',
            dragHintLid: 'Sleep de tekst over het deksel om hem te verplaatsen.',
            dragHintBox: 'Sleep de tekst over de geschenkdoos om hem te verplaatsen.',
            sizeLabel: 'Grootte',
            save: 'Personalisatie opslaan',
            saving: 'Verzenden...',
            remove: 'Verwijderen',
            required: 'Vul eerst je tekst in.',
            tooLongLid: 'Deze tekst past niet op het deksel. Maak hem korter of kleiner.',
            tooLongBox: 'Deze tekst past niet op de geschenkdoos. Maak hem korter of kleiner.',
            contactLabel: 'Je e-mailadres of telefoonnummer',
            contactPlaceholder: 'E-mailadres of telefoonnummer',
            contactRequired: 'Vul je e-mailadres of telefoonnummer in.',
            success: 'We hebben je graveerverzoek ontvangen. Het product wordt aan je winkelwagen toegevoegd...',
            error: 'Opslaan is niet gelukt. Probeer het opnieuw.',
            close: 'Sluiten',
            toastTitle: 'Graveerverzoek ontvangen',
            toastText: 'Bedankt! Het product is aan je winkelwagen toegevoegd.'
        },
        pl: {
            button: 'Personalizuj',
            saved: 'Spersonalizowano ✓',
            title: 'Spersonalizuj prezent',
            intro: 'Nadaj swojej świecy wyjątkowy charakter.',
            label: 'Tekst do grawerunku',
            placeholder: 'Dla Mii, z miłością',
            placementLabel: 'Grawerunek na',
            lidOption: 'Drewniane wieczko',
            boxOption: 'Pudełko prezentowe',
            noLidNote: 'Ta świeca nie ma wieczka — grawerunek znajdzie się na pudełku.',
            hintLid: 'Wiadomość zostanie wygrawerowana na drewnianym wieczku.',
            hintBox: 'Wiadomość zostanie wygrawerowana na pudełku.',
            note: 'Sprawdź pisownię. Grawerujemy dokładnie podany tekst.',
            preview: 'Twoja wiadomość',
            dragHintLid: 'Przeciągnij tekst na wieczku, aby go przesunąć.',
            dragHintBox: 'Przeciągnij tekst na pudełku, aby go przesunąć.',
            sizeLabel: 'Rozmiar',
            save: 'Zapisz personalizację',
            saving: 'Wysyłanie...',
            remove: 'Usuń',
            required: 'Najpierw wpisz tekst.',
            tooLongLid: 'Ten tekst nie mieści się na wieczku. Skróć go lub zmniejsz.',
            tooLongBox: 'Ten tekst nie mieści się na pudełku. Skróć go lub zmniejsz.',
            contactLabel: 'Twój adres e-mail lub numer telefonu',
            contactPlaceholder: 'Adres e-mail lub numer telefonu',
            contactRequired: 'Wpisz adres e-mail lub numer telefonu.',
            success: 'Otrzymaliśmy Twoją prośbę o grawerowanie. Dodajemy produkt do koszyka...',
            error: 'Nie udało się zapisać personalizacji. Spróbuj ponownie.',
            close: 'Zamknij',
            toastTitle: 'Prośba o grawerowanie otrzymana',
            toastText: 'Dziękujemy! Produkt został dodany do koszyka.'
        },
        uk: {
            button: 'Персоналізувати',
            saved: 'Персоналізовано ✓',
            title: 'Персоналізуйте подарунок',
            intro: 'Зробіть свою свічку особливою за допомогою персонального напису.',
            label: 'Текст для гравіювання',
            placeholder: 'Для Мії, з любов’ю',
            placementLabel: 'Гравіювання на',
            lidOption: 'Дерев’яна кришка',
            boxOption: 'Подарункова коробка',
            noLidNote: 'Ця свічка без кришки — гравіювання буде на подарунковій коробці.',
            hintLid: 'Напис буде вигравіювано на дерев’яній кришці.',
            hintBox: 'Напис буде вигравіювано на подарунковій коробці.',
            note: 'Перевірте правопис. Ми гравіюємо саме вказаний вами текст.',
            preview: 'Ваш напис',
            dragHintLid: 'Перетягніть текст на кришці, щоб перемістити його.',
            dragHintBox: 'Перетягніть текст на коробці, щоб перемістити його.',
            sizeLabel: 'Розмір',
            save: 'Зберегти персоналізацію',
            saving: 'Надсилання...',
            remove: 'Видалити',
            required: 'Спочатку введіть текст.',
            tooLongLid: 'Цей текст не вміщується на кришці. Скоротіть його або зменшіть.',
            tooLongBox: 'Цей текст не вміщується на коробці. Скоротіть його або зменшіть.',
            contactLabel: 'Ваш email або номер телефону',
            contactPlaceholder: 'Email або номер телефону',
            contactRequired: 'Введіть email або номер телефону.',
            success: 'Ми отримали ваш запит на гравіювання. Додаємо товар до кошика...',
            error: 'Не вдалося зберегти персоналізацію. Спробуйте ще раз.',
            close: 'Закрити',
            toastTitle: 'Запит на гравіювання отримано',
            toastText: 'Дякуємо! Товар додано до кошика.'
        }
    };

    let langCode = (document.documentElement.lang || 'en')
        .toLowerCase()
        .split('-')[0];

    if (langCode === 'ua') langCode = 'uk';

    const L = translations[langCode] || translations.en;

    const $ = id => document.getElementById(id);

    const dialog = $('tia-personalise-dialog');
    const textarea = $('tia-p-text');
    const preview = $('tia-p-preview-text');
    const count = $('tia-p-count');
    const contactInput = $('tia-p-contact');
    const saveButton = $('tia-p-save');
    const statusBox = $('tia-p-status');
    const lid = $('tia-p-lid');
    const lidLogo = lid ? lid.querySelector('.tia-p-lid-logo') : null;
    const sizeInput = $('tia-p-size');
    const sizeValue = $('tia-p-size-value');
    const toast = $('tia-p-toast');
    const lidTargetButton = $('tia-p-target-lid');
    const boxTargetButton = $('tia-p-target-box');
    const noLidNote = $('tia-p-no-lid-note');

    if (!dialog || !textarea || !preview || !contactInput) return;

    $('tia-p-title').textContent = L.title;
    $('tia-p-intro').textContent = L.intro;
    $('tia-p-note').textContent = L.note;
    $('tia-p-save').textContent = L.save;
    $('tia-p-remove').textContent = L.remove;
    $('tia-p-label').textContent = L.label;
    $('tia-p-contact-label').textContent = L.contactLabel;
    $('tia-p-size-label').textContent = L.sizeLabel;
    $('tia-p-placement-label').textContent = L.placementLabel;
    lidTargetButton.textContent = L.lidOption;
    boxTargetButton.textContent = L.boxOption;
    noLidNote.textContent = L.noLidNote;
    $('tia-p-toast-title').textContent = L.toastTitle;
    $('tia-p-toast-text').textContent = L.toastText;

    textarea.placeholder = L.placeholder;
    textarea.maxLength = MAX_CHARS;
    contactInput.placeholder = L.contactPlaceholder;
    $('tia-p-close').setAttribute('aria-label', L.close);

    let activeProduct = null;
    let activeButton = null;
    let activeInput = null;
    let isSending = false;
    let isSyncingButtons = false;

    const placement = { manual: false, x: 0, y: 0 };

    /* Engraving target: 'lid' (round wooden lid) or 'box' (gift box).
       TIMELESS candles have a sphere top and no lid, so for them the
       box is forced and the lid option is disabled. */
    let selectedTarget = 'lid';
    let timelessProduct = false;

    const TIMELESS_PRODUCT_NAMES = [
        'fresh cotton',
        'wild lavender',
        'sugared lemon',
        'velvet vanilla',
        'mystic santal',
        'warm santal'
    ];

    function isTimelessProduct() {
        /* 1. Primary signal, verified on the live product page:
              <meta property="product:category" content="TIMELESS"> */
        const categoryMeta = document.querySelector(
            'meta[property="product:category"]'
        );

        if (categoryMeta) {
            const category = categoryMeta.getAttribute('content') || '';
            if (/timeless/i.test(category)) return true;
        }

        /* 2. Breadcrumb category link, verified live markup:
              <a class="breadcrumbs__link" href=".../home-page/"
                 aria-label="TIMELESS"><span>TIMELESS</span></a>
              The href does not contain the category name, so match
              the link text / aria-label. Only breadcrumb links count —
              the site nav and footer link to TIMELESS from every page,
              so a plain a[href*=timeless] search would match all
              products. */
        const categoryLinks = document.querySelectorAll(
            'a.breadcrumbs__link, ' +
            '.breadcrumb a, .breadcrumbs a, [class*="breadcrumb"] a, ' +
            'nav[aria-label*="breadcrumb" i] a, ' +
            '.product__category a, [class*="product-category"] a'
        );

        for (const link of categoryLinks) {
            const href = link.getAttribute('href') || '';
            const label = link.getAttribute('aria-label') || '';
            if (
                /timeless/i.test(href) ||
                /timeless/i.test(label) ||
                /timeless/i.test(link.textContent)
            ) {
                return true;
            }
        }

        /* 3. SKU, verified live: <meta itemprop="sku" content="timeless01"> */
        const skuMetas = document.querySelectorAll('meta[itemprop="sku"]');

        for (const meta of skuMetas) {
            const sku = meta.getAttribute('content') || '';
            if (/^timeless/i.test(sku.trim())) return true;
        }

        /* 4. URL slug, e.g. /timeless/ or a timeless product alias */
        if (/timeless/i.test(window.location.pathname)) return true;

        /* 5. Structured data category, when Horoshop provides it */
        const jsonLd = document.querySelectorAll(
            'script[type="application/ld+json"]'
        );

        for (const script of jsonLd) {
            if (/"category"\s*:\s*"[^"]*timeless/i.test(script.textContent)) {
                return true;
            }
        }

        /* 6. Known TIMELESS product names in the page title */
        const productName = getProductName().toLowerCase();

        return TIMELESS_PRODUCT_NAMES.some(
            name => productName.includes(name)
        );
    }

    function surfaceWidth() {
        return lid.offsetWidth ||
            (selectedTarget === 'box' ? BOX_WIDTH : LID_SIZE);
    }

    function surfaceHeight() {
        return lid.offsetHeight ||
            (selectedTarget === 'box' ? BOX_HEIGHT : LID_SIZE);
    }

    function surfaceReference() {
        return selectedTarget === 'box' ? BOX_REFERENCE : LID_REFERENCE;
    }

    /* Preview font size in px for the current surface (17px at the
       reference size), so text keeps its relative size. */
    function previewFontSize() {
        return 17 * surfaceWidth() / surfaceReference();
    }

    function setTarget(target) {
        selectedTarget = timelessProduct
            ? 'box'
            : (target === 'box' ? 'box' : 'lid');

        const isBox = selectedTarget === 'box';

        lid.classList.toggle('is-box', isBox);

        lidTargetButton.classList.toggle('is-active', !isBox);
        boxTargetButton.classList.toggle('is-active', isBox);
        lidTargetButton.setAttribute('aria-pressed', String(!isBox));
        boxTargetButton.setAttribute('aria-pressed', String(isBox));
        lidTargetButton.disabled = timelessProduct;
        noLidNote.hidden = !timelessProduct;

        $('tia-p-hint').textContent = isBox ? L.hintBox : L.hintLid;
        $('tia-p-hint').hidden = timelessProduct;
        $('tia-p-drag-hint-text').textContent =
            isBox ? L.dragHintBox : L.dragHintLid;
    }

    [lidTargetButton, boxTargetButton].forEach(button => {
        button.addEventListener('click', function () {
            const target = button === boxTargetButton ? 'box' : 'lid';
            if (target === selectedTarget) return;

            setTarget(target);

            /* Coordinates belong to the previous surface — start from
               the default position on the new one. */
            placement.manual = false;
            placement.x = 0;
            placement.y = 0;

            updatePreview();
            clearStatus();
        });
    });

    setTarget('lid');

    function getOrderContainer(el) {
        if (!el) return null;
        return el.closest(
            '.product__section--order, .product-card--main, .product-card__purchase'
        );
    }

    function getCounterForOrder(order, fallbackEl) {
        if (order) {
            const c = order.querySelector('.j-buy-button-counter');
            if (c) return c;
        }
        if (fallbackEl) {
            const c = fallbackEl.closest('.product-card--main, .product__section--order')
                ?.querySelector('.j-buy-button-counter');
            if (c) return c;
        }
        return document.querySelector('.j-buy-button-counter');
    }

    function getNativeAddButton(order, triggerButton) {
        const selectors = '.j-buy-button-add';
        const fromTrigger = triggerButton
            ?.closest('.product-order__block--buy, .product-card__purchase, .product__section--order, .product-card--main')
            ?.querySelector(selectors);
        if (fromTrigger) return fromTrigger;

        const fromOrder = order?.querySelector(selectors);
        if (fromOrder) return fromOrder;

        return document.querySelector(selectors);
    }

    function getScale() {
        return (parseInt(sizeInput.value, 10) || 100) / 100;
    }

    function clampPosition(x, y) {
        const halfW = preview.offsetWidth / 2;
        const halfH = preview.offsetHeight / 2;

        if (!halfW || !halfH) return { x: x, y: y };

        const fits = selectedTarget === 'box'
            ? (px, py) =>
                Math.abs(px) + halfW <= surfaceWidth() / 2 - BOX_PADDING &&
                Math.abs(py) + halfH <= surfaceHeight() / 2 - BOX_PADDING
            : (px, py) =>
                Math.hypot(Math.abs(px) + halfW, Math.abs(py) + halfH) <=
                    surfaceWidth() / 2 - 4;

        if (fits(x, y)) return { x: x, y: y };

        let low = 0;
        let high = 1;

        for (let i = 0; i < 16; i++) {
            const mid = (low + high) / 2;
            if (fits(x * mid, y * mid)) low = mid; else high = mid;
        }

        return { x: x * low, y: y * low };
    }

    function textFitsSurface() {
        const width = preview.offsetWidth;
        const height = preview.offsetHeight;

        if (!width || !height) return true;

        if (selectedTarget === 'box') {
            return width <= surfaceWidth() - BOX_PADDING * 2 &&
                height <= surfaceHeight() - BOX_PADDING * 2;
        }

        return Math.hypot(width / 2, height / 2) <= surfaceWidth() / 2 - 4;
    }

    function applyPlacement(isDragging) {
        lid.style.setProperty('--tia-scale', getScale());
        lid.style.setProperty(
            '--tia-font-size', previewFontSize() + 'px'
        );
        lid.style.setProperty(
            '--tia-logo-size',
            (28 * surfaceWidth() / surfaceReference()) + 'px'
        );

        const halfHeight = preview.offsetHeight / 2;

        /* Default: text top edge below the logo bottom edge, computed
           from the actual logo and text sizes so it cannot overlap
           the logo at any surface size (the old fixed clearance
           broke when the preview shrank). */
        const logoHalfHeight = lidLogo && lidLogo.offsetHeight
            ? lidLogo.offsetHeight / 2
            : 14 * surfaceWidth() / surfaceReference();
        const logoGap = Math.max(8, surfaceHeight() * 0.035);
        const defaultY = logoHalfHeight + logoGap + halfHeight;

        const wantedX = placement.manual ? placement.x : 0;
        const wantedY = placement.manual ? placement.y : defaultY;

        const result = clampPosition(wantedX, wantedY);

        placement.x = result.x;
        placement.y = result.y;

        lid.style.setProperty('--tia-x', result.x + 'px');
        lid.style.setProperty('--tia-y', result.y + 'px');

        lid.classList.toggle('is-snapped', !!isDragging && Math.abs(result.x) < 0.5);
    }

    function setPlacement(x, y, snap, isDragging) {
        if (snap && Math.abs(x) < SNAP_DISTANCE) x = 0;

        placement.manual = true;
        placement.x = x;
        placement.y = y;

        applyPlacement(isDragging);
    }

    function resetPlacement() {
        placement.manual = false;
        placement.x = 0;
        placement.y = 0;
        sizeInput.value = 100;
    }

    let drag = null;

    preview.addEventListener('pointerdown', function (event) {
        if (event.pointerType === 'mouse' && event.button !== 0) return;

        const rect = lid.getBoundingClientRect();

        drag = {
            id: event.pointerId,
            startX: event.clientX,
            startY: event.clientY,
            originX: placement.x,
            originY: placement.y,
            ratio: rect.width ? rect.width / surfaceWidth() : 1
        };

        try {
            preview.setPointerCapture(event.pointerId);
        } catch (e) {}

        preview.classList.add('is-dragging');
        event.preventDefault();
    });

    preview.addEventListener('pointermove', function (event) {
        if (!drag || event.pointerId !== drag.id) return;

        const dx = (event.clientX - drag.startX) / drag.ratio;
        const dy = (event.clientY - drag.startY) / drag.ratio;

        setPlacement(drag.originX + dx, drag.originY + dy, true, true);
    });

    function endDrag(event) {
        if (!drag || event.pointerId !== drag.id) return;

        drag = null;
        preview.classList.remove('is-dragging');
        lid.classList.remove('is-snapped');
    }

    preview.addEventListener('pointerup', endDrag);
    preview.addEventListener('pointercancel', endDrag);

    preview.addEventListener('dblclick', function () {
        placement.manual = false;
        applyPlacement();
    });

    preview.addEventListener('keydown', function (event) {
        const step = event.shiftKey ? 8 : 2;
        let dx = 0;
        let dy = 0;

        if (event.key === 'ArrowLeft') dx = -step;
        else if (event.key === 'ArrowRight') dx = step;
        else if (event.key === 'ArrowUp') dy = -step;
        else if (event.key === 'ArrowDown') dy = step;
        else return;

        event.preventDefault();
        setPlacement(placement.x + dx, placement.y + dy, false, false);
    });

    function getProductId(counter) {
        if (!counter) return 'unknown';
        return counter.dataset.id ||
            (counter.id || '').replace('j-buy-button-counter-', '') ||
            'unknown';
    }

    function getProductName() {
        const heading = document.querySelector(
            'h1.product__title, .product__title, .product-card__title, h1'
        );

        return heading
            ? heading.textContent.trim()
            : document.title;
    }

    function getProductQuantity(counter) {
        const order = getOrderContainer(counter);
        const quantityInput =
            counter?.querySelector('.j-product-counter, input[type="number"]') ||
            order?.querySelector('.j-product-counter, input[type="number"]') ||
            document.querySelector('.j-product-counter, input[type="number"]');

        const quantity = quantityInput
            ? parseInt(quantityInput.value, 10)
            : 1;

        return Number.isFinite(quantity) && quantity > 0
            ? quantity
            : 1;
    }

    function getLoginStatus() {
        return !!document.querySelector(
            'a[href*="logout"], a[href*="log-out"], .user-account, .customer-account, .is-authorized'
        );
    }

    function getProductInput(counter) {
        let input = counter.querySelector(
            'input[name="tia_engraving"]'
        );

        if (!input) {
            input = document.createElement('input');
            input.type = 'hidden';
            input.name = 'tia_engraving';
            input.className = 'tia-engraving-value';
            counter.appendChild(input);
        }

        return input;
    }

    function showStatus(message, type) {
        statusBox.textContent = message;
        statusBox.className = 'tia-p-status is-' + type;
    }

    function clearStatus() {
        statusBox.textContent = '';
        statusBox.className = 'tia-p-status';
    }

    const TOAST_DURATION = 5000;
    let toastTimer = null;

    function hideToast() {
        clearTimeout(toastTimer);
        if (toast) toast.classList.remove('is-visible');
    }

    function showToast() {
        if (!toast) return;

        clearTimeout(toastTimer);
        toast.classList.add('is-visible');
        toastTimer = setTimeout(hideToast, TOAST_DURATION);
    }

    if (toast) toast.addEventListener('click', hideToast);

    function updatePreview() {
        const value = textarea.value;
        const hasText = value.trim().length > 0;

        preview.textContent = hasText ? value : L.preview;
        preview.classList.toggle('is-empty', !hasText);

        sizeValue.textContent = Math.round(getScale() * 100) + '%';

        applyPlacement();

        count.textContent = value.length + ' / ' + MAX_CHARS;
        count.classList.toggle('is-over', hasText && !textFitsSurface());
    }

    textarea.addEventListener('input', function () {
        updatePreview();
        clearStatus();
    });

    sizeInput.addEventListener('input', function () {
        updatePreview();
        clearStatus();
    });

    contactInput.addEventListener('input', clearStatus);

    if (document.fonts && document.fonts.addEventListener) {
        document.fonts.addEventListener('loadingdone', function () {
            if (dialog.open) updatePreview();
        });
    }

    function syncButtonAppearance(button, isSaved) {
        if (!button) return;

        const iconText = isSaved ? '✓' : '✧';
        const labelText = isSaved ? L.saved : L.button;

        const iconSpan = button.querySelector('[data-tia-icon]');
        const labelSpan = button.querySelector('[data-tia-label]');

        if (iconSpan && labelSpan) {
            if (iconSpan.textContent !== iconText) iconSpan.textContent = iconText;
            if (labelSpan.textContent !== labelText) labelSpan.textContent = labelText;
        } else {
            button.innerHTML =
                '<span data-tia-icon aria-hidden="true">' + iconText + '</span>' +
                '<span data-tia-label>' + labelText + '</span>';
        }

        button.classList.toggle('is-saved', !!isSaved);
    }

    function updateButtonsForProduct(counter) {
        if (!counter) return;

        const input = getProductInput(counter);
        const saved = (input.value || counter.dataset.tiaEngraving || '').trim();
        const order = getOrderContainer(counter) || document;

        order.querySelectorAll('.tia-personalise-btn').forEach(btn => {
            syncButtonAppearance(btn, !!saved);
        });
    }

    function openPopup(counter, button) {
        activeProduct = counter;
        activeButton = button;
        activeInput = getProductInput(counter);

        textarea.value = activeInput.value || counter.dataset.tiaEngraving || '';
        contactInput.value = counter.dataset.tiaContact || '';

        timelessProduct = isTimelessProduct();
        setTarget(counter.dataset.tiaTarget === 'box' ? 'box' : 'lid');

        placement.manual = counter.dataset.tiaManual === '1';
        placement.x = parseFloat(counter.dataset.tiaX) || 0;
        placement.y = parseFloat(counter.dataset.tiaY) || 0;
        sizeInput.value = counter.dataset.tiaScale || 100;

        updateButtonsForProduct(counter);
        clearStatus();

        if (typeof dialog.showModal === 'function') {
            if (!dialog.open) dialog.showModal();
        } else {
            dialog.setAttribute('open', '');
        }

        updatePreview();

        setTimeout(() => textarea.focus(), 50);
    }

    function closePopup() {
        if (typeof dialog.close === 'function') {
            dialog.close();
        } else {
            dialog.removeAttribute('open');
        }
    }

    $('tia-p-close').addEventListener('click', closePopup);

    dialog.addEventListener('click', function (event) {
        if (event.target === dialog) closePopup();
    });

    async function sendToAWS(payload) {
        const response = await fetch(AWS_ENDPOINT, {
            method: 'POST',
            headers: {
                'Content-Type': 'text/plain;charset=UTF-8'
            },
            body: JSON.stringify(payload)
        });

        if (!response.ok) {
            throw new Error('AWS request failed: HTTP ' + response.status);
        }

        let result = {};
        try {
            result = await response.json();
        } catch (e) {}

        if (result && result.ok === false) {
            throw new Error('AWS did not confirm the request');
        }

        return result;
    }

    function addProductToCart(order, triggerButton) {
        const nativeAddButton = getNativeAddButton(order, triggerButton);

        if (!nativeAddButton) {
            throw new Error('Cartum Add to cart button was not found');
        }

        nativeAddButton.click();
    }

    function getRenderedLines() {
        const node = preview.firstChild;

        if (!node || node.nodeType !== 3) return [];

        const text = node.nodeValue;
        const range = document.createRange();
        const lines = [];

        let current = '';
        let lastTop = null;

        for (let i = 0; i < text.length; i++) {
            const char = text.charAt(i);

            range.setStart(node, i);
            range.setEnd(node, i + 1);

            const rects = range.getClientRects();
            const top = rects.length ? rects[0].top : lastTop;

            if (char === '\n') {
                lines.push(current.replace(/\s+$/, ''));
                current = '';
                lastTop = null;
                continue;
            }

            if (lastTop !== null && top !== null && Math.abs(top - lastTop) > 3) {
                lines.push(current.replace(/\s+$/, ''));
                current = '';
            }

            if (top !== null) lastTop = top;

            current += char;
        }

        lines.push(current.replace(/\s+$/, ''));

        return lines.slice(0, 12);
    }

    function measureText() {
        const lidRect = lid.getBoundingClientRect();
        const range = document.createRange();

        range.selectNodeContents(preview);

        const box = range.getBoundingClientRect();

        const toPercent = (value, total) =>
            total ? Math.round(value / total * 1000) / 10 : 0;

        return {
            width: toPercent(box.width, lidRect.width),
            height: toPercent(box.height, lidRect.height),
            lines: getRenderedLines()
        };
    }

    function renderBoxPreviewBase64(linesToDraw, scalePercent) {
        const ratio = 810 / surfaceWidth();
        const margin = 30;
        const boxWidth = surfaceWidth() * ratio;
        const boxHeight = surfaceHeight() * ratio;

        const canvas = document.createElement('canvas');
        canvas.width = boxWidth + margin * 2;
        canvas.height = boxHeight + margin * 2;

        const ctx = canvas.getContext('2d');
        if (!ctx) return null;

        const cx = canvas.width / 2;
        const cy = canvas.height / 2;

        ctx.fillStyle = '#e9e3d9';
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        const boxPath = () => {
            ctx.beginPath();
            if (typeof ctx.roundRect === 'function') {
                ctx.roundRect(margin, margin, boxWidth, boxHeight, 10 * ratio / 3);
            } else {
                ctx.rect(margin, margin, boxWidth, boxHeight);
            }
        };

        ctx.save();
        boxPath();
        ctx.clip();

        const grad = ctx.createLinearGradient(margin, margin, margin + boxWidth, margin + boxHeight);
        grad.addColorStop(0, '#f4ead8');
        grad.addColorStop(0.6, '#e7d7bd');
        grad.addColorStop(1, '#dbc39e');
        ctx.fillStyle = grad;
        ctx.fillRect(margin, margin, boxWidth, boxHeight);

        ctx.strokeStyle = 'rgba(116, 83, 48, 0.05)';
        ctx.lineWidth = Math.max(1, ratio * 1.2);
        for (let y = margin - boxHeight; y < margin + boxHeight * 2; y += ratio * 8) {
            ctx.beginPath();
            ctx.moveTo(margin, y);
            ctx.lineTo(margin + boxWidth, y + boxWidth * 0.14);
            ctx.stroke();
        }

        /* Box lid seam */
        ctx.strokeStyle = 'rgba(130, 98, 61, 0.35)';
        ctx.lineWidth = Math.max(1, ratio);
        ctx.beginPath();
        ctx.moveTo(margin, margin + surfaceHeight() * 0.12 * ratio);
        ctx.lineTo(margin + boxWidth, margin + surfaceHeight() * 0.12 * ratio);
        ctx.stroke();

        ctx.strokeStyle = '#c9b18c';
        ctx.lineWidth = Math.max(2, ratio * 2);
        boxPath();
        ctx.stroke();

        ctx.fillStyle = '#594832';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.font = `600 ${Math.round(28 * surfaceWidth() / surfaceReference() * ratio)}px "Cormorant Garamond", Georgia, serif`;
        ctx.fillText('TIA', cx, cy);

        const scale = (Number(scalePercent) || 100) / 100;
        const fontPx = previewFontSize() * scale * ratio;
        const lineHeight = fontPx * 1.2;

        const textX = cx + placement.x * ratio;
        const textY = cy + placement.y * ratio;

        ctx.font = `500 ${fontPx}px "Cormorant Garamond", Georgia, serif`;
        ctx.fillStyle = '#594832';

        const cleanLines = (Array.isArray(linesToDraw) && linesToDraw.length
            ? linesToDraw
            : textarea.value.split('\n')).slice(0, 12);

        const totalHeight = cleanLines.length * lineHeight;
        let startY = textY - totalHeight / 2 + lineHeight / 2;

        ctx.save();
        ctx.strokeStyle = 'rgba(89, 72, 50, 0.25)';
        ctx.setLineDash([4, 4]);
        ctx.beginPath();
        ctx.moveTo(cx, cy - 14);
        ctx.lineTo(cx, cy + 14);
        ctx.moveTo(cx - 14, cy);
        ctx.lineTo(cx + 14, cy);
        ctx.stroke();
        ctx.restore();

        for (const line of cleanLines) {
            ctx.fillText(line, textX, startY);
            startY += lineHeight;
        }

        ctx.restore();

        const dataUrl = canvas.toDataURL('image/jpeg', 0.86);
        const commaIdx = dataUrl.indexOf(',');
        if (commaIdx === -1) return null;

        return {
            mime: 'image/jpeg',
            base64: dataUrl.slice(commaIdx + 1)
        };
    }

    function renderLidPreviewBase64(linesToDraw, scalePercent) {
        const size = PREVIEW_EXPORT_SIZE;
        const canvas = document.createElement('canvas');
        canvas.width = size;
        canvas.height = size;

        const ctx = canvas.getContext('2d');
        if (!ctx) return null;

        const cx = size / 2;
        const cy = size / 2;
        const radius = size * 0.475;
        const ratio = size / surfaceWidth();

        ctx.fillStyle = '#e9e3d9';
        ctx.fillRect(0, 0, size, size);

        ctx.save();
        ctx.beginPath();
        ctx.arc(cx, cy, radius, 0, Math.PI * 2);
        ctx.clip();

        const grad = ctx.createRadialGradient(
            size * 0.35, size * 0.30, size * 0.05,
            cx, cy, radius
        );
        grad.addColorStop(0, '#f2e5ce');
        grad.addColorStop(0.65, '#e4d2b4');
        grad.addColorStop(1, '#d5bd9b');
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, size, size);

        ctx.strokeStyle = 'rgba(116, 83, 48, 0.06)';
        ctx.lineWidth = Math.max(1, ratio * 1.2);
        for (let y = -size; y < size * 2; y += ratio * 8) {
            ctx.beginPath();
            ctx.moveTo(0, y);
            ctx.lineTo(size, y + size * 0.14);
            ctx.stroke();
        }

        ctx.strokeStyle = '#c5ad89';
        ctx.lineWidth = Math.max(2, ratio * 2);
        ctx.beginPath();
        ctx.arc(cx, cy, radius - 1, 0, Math.PI * 2);
        ctx.stroke();

        ctx.fillStyle = '#594832';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.font = `600 ${Math.round(28 * surfaceWidth() / surfaceReference() * ratio)}px "Cormorant Garamond", Georgia, serif`;
        ctx.fillText('TIA', cx, cy);

        const scale = (Number(scalePercent) || 100) / 100;
        const fontPx = previewFontSize() * scale * ratio;
        const lineHeight = fontPx * 1.2;

        const textX = cx + placement.x * ratio;
        const textY = cy + placement.y * ratio;

        ctx.font = `500 ${fontPx}px "Cormorant Garamond", Georgia, serif`;
        ctx.fillStyle = '#594832';

        const cleanLines = (Array.isArray(linesToDraw) && linesToDraw.length
            ? linesToDraw
            : textarea.value.split('\n')).slice(0, 12);

        const totalHeight = cleanLines.length * lineHeight;
        let startY = textY - totalHeight / 2 + lineHeight / 2;

        ctx.save();
        ctx.strokeStyle = 'rgba(89, 72, 50, 0.25)';
        ctx.setLineDash([4, 4]);
        ctx.beginPath();
        ctx.moveTo(cx, cy - 14);
        ctx.lineTo(cx, cy + 14);
        ctx.moveTo(cx - 14, cy);
        ctx.lineTo(cx + 14, cy);
        ctx.stroke();
        ctx.restore();

        for (const line of cleanLines) {
            ctx.fillText(line, textX, startY);
            startY += lineHeight;
        }

        ctx.restore();

        const dataUrl = canvas.toDataURL('image/jpeg', 0.86);
        const commaIdx = dataUrl.indexOf(',');
        if (commaIdx === -1) return null;

        return {
            mime: 'image/jpeg',
            base64: dataUrl.slice(commaIdx + 1)
        };
    }

    function describePosition(xPercent, yPercent, target) {
        const horizontal = Math.abs(xPercent) < 2
            ? 'centred horizontally'
            : Math.abs(xPercent) + '% ' + (xPercent < 0 ? 'left' : 'right') + ' of the centre';

        const vertical = Math.abs(yPercent) < 2
            ? 'at the vertical centre'
            : Math.abs(yPercent) + '% ' + (yPercent < 0 ? 'above' : 'below') + ' the centre';

        return horizontal + ', ' + vertical + (target === 'box'
            ? ' (percent of the gift box width/height)'
            : ' (percent of the lid diameter)');
    }

    saveButton.addEventListener('click', async function () {
        if (isSending) return;

        const value = textarea.value.trim();
        const contact = contactInput.value.trim();

        if (!value) {
            showStatus(L.required, 'error');
            textarea.focus();
            return;
        }

        if (!textFitsSurface()) {
            showStatus(
                selectedTarget === 'box' ? L.tooLongBox : L.tooLongLid,
                'error'
            );
            textarea.focus();
            return;
        }

        if (!contact) {
            showStatus(L.contactRequired, 'error');
            contactInput.focus();
            return;
        }

        if (!activeProduct || !activeInput) return;

        const order = getOrderContainer(activeProduct);
        const nativeAddButton = getNativeAddButton(order, activeButton);

        if (!nativeAddButton) {
            showStatus(L.error, 'error');
            return;
        }

        isSending = true;
        saveButton.disabled = true;
        saveButton.textContent = L.saving;
        clearStatus();

        const productId = getProductId(activeProduct);
        const productName = getProductName();
        const productUrl = window.location.href;
        const quantity = getProductQuantity(activeProduct);

        const positionX = Math.round(placement.x / surfaceWidth() * 1000) / 10;
        const positionY = Math.round(placement.y / surfaceHeight() * 1000) / 10;

        const measure = measureText();
        const previewShot = selectedTarget === 'box'
            ? renderBoxPreviewBase64(measure.lines, Math.round(getScale() * 100))
            : renderLidPreviewBase64(measure.lines, Math.round(getScale() * 100));

        const payload = {
            engraving: value,
            placement: selectedTarget === 'box' ? 'Gift box' : 'Wooden lid',

            positionX: positionX,
            positionY: positionY,
            positionNote: describePosition(positionX, positionY, selectedTarget),
            textSize: Math.round(getScale() * 100),
            fontFamily: 'Cormorant Garamond',
            textAlign: 'center',
            fontSizePercent: Math.round(previewFontSize() * getScale() / surfaceWidth() * 10000) / 100,
            textBoxWidth: measure.width,
            textBoxHeight: measure.height,
            lines: measure.lines,

            previewImageMime: previewShot ? previewShot.mime : null,
            previewImageBase64: previewShot ? previewShot.base64 : null,

            contact: contact,

            productId: productId,
            productName: productName,
            quantity: quantity,

            source: productUrl,
            productUrl: productUrl,

            language: langCode,
            isLoggedIn: getLoginStatus(),

            createdAt: new Date().toISOString()
        };

        try {
            await sendToAWS(payload);

            activeInput.value = value;
            activeProduct.dataset.tiaEngraving = value;
            activeProduct.dataset.tiaContact = contact;
            activeProduct.dataset.tiaManual = placement.manual ? '1' : '0';
            activeProduct.dataset.tiaX = String(placement.x);
            activeProduct.dataset.tiaY = String(placement.y);
            activeProduct.dataset.tiaScale = String(Math.round(getScale() * 100));
            activeProduct.dataset.tiaTarget = selectedTarget;

            if (order) {
                order.querySelectorAll('.j-buy-button-add').forEach(btn => {
                    btn.dataset.tiaEngraving = value;
                });
            }

            updateButtonsForProduct(activeProduct);

            addProductToCart(order, activeButton);

            closePopup();
            showToast();
        } catch (error) {
            console.error('[TIA Personalisation] Error:', error);
            showStatus(L.error, 'error');
        } finally {
            isSending = false;
            saveButton.disabled = false;
            saveButton.textContent = L.save;
        }
    });

    $('tia-p-remove').addEventListener('click', function () {
        if (isSending) return;

        textarea.value = '';

        if (activeInput && activeProduct) {
            activeInput.value = '';
            delete activeProduct.dataset.tiaEngraving;
            delete activeProduct.dataset.tiaContact;
            delete activeProduct.dataset.tiaManual;
            delete activeProduct.dataset.tiaX;
            delete activeProduct.dataset.tiaY;
            delete activeProduct.dataset.tiaScale;
            delete activeProduct.dataset.tiaTarget;
        }

        const order = getOrderContainer(activeProduct);
        if (order) {
            order.querySelectorAll('.j-buy-button-add').forEach(btn => {
                delete btn.dataset.tiaEngraving;
            });
        }

        contactInput.value = '';
        resetPlacement();
        setTarget('lid');

        updatePreview();
        updateButtonsForProduct(activeProduct);
        clearStatus();
        closePopup();
    });

    function createPersonaliseButton(counter, isMobileClone) {
        const button = document.createElement('button');

        button.type = 'button';
        button.className = 'tia-personalise-btn' + (isMobileClone ? ' tia-personalise-btn--mobile' : '');
        button.setAttribute('aria-label', L.button);

        button.innerHTML =
            '<span data-tia-icon aria-hidden="true">✧</span>' +
            '<span data-tia-label>' + L.button + '</span>';

        button.addEventListener('click', function () {
            openPopup(counter, button);
        });

        return button;
    }

    function getInsertTarget(addButton, isMobileLayout) {
        const purchaseRow = addButton.closest('.product-card__purchase');
        if (purchaseRow && isMobileLayout) return purchaseRow;

        return addButton.closest('.product-card__buy-button') || addButton;
    }

    function initialiseProduct() {
        if (isSyncingButtons) return;
        isSyncingButtons = true;

        try {
            const isMobileLayout = window.matchMedia('(max-width: 768px)').matches;
            const containers = document.querySelectorAll(
                '.product__section--order, .product-card--main'
            );

            if (containers.length) {
                containers.forEach(order => {
                    const counter = getCounterForOrder(order);
                    if (!counter) return;

                    const input = getProductInput(counter);
                    const buyBlocks = order.querySelectorAll(
                        '.product-order__block--buy, .product-card__purchase'
                    );
                    let mounted = false;

                    buyBlocks.forEach((block, index) => {
                        const addButton = block.querySelector('.j-buy-button-add');
                        if (!addButton) return;

                        const insertAfter = getInsertTarget(addButton, isMobileLayout);
                        const existing =
                            block.querySelector('.tia-personalise-btn') ||
                            (insertAfter.nextElementSibling?.classList?.contains('tia-personalise-btn')
                                ? insertAfter.nextElementSibling
                                : null);

                        if (existing) {
                            mounted = true;
                            return;
                        }

                        const button = createPersonaliseButton(counter, index > 0 || isMobileLayout);
                        insertAfter.insertAdjacentElement('afterend', button);
                        mounted = true;

                        activeProduct = counter;
                        activeButton = button;
                        activeInput = input;
                    });

                    if (!mounted) {
                        const fallbackAddButton = order.querySelector('.j-buy-button-add');
                        if (fallbackAddButton && !order.querySelector('.tia-personalise-btn')) {
                            const insertAfter = getInsertTarget(fallbackAddButton, isMobileLayout);
                            const button = createPersonaliseButton(counter, true);
                            insertAfter.insertAdjacentElement('afterend', button);

                            activeProduct = counter;
                            activeButton = button;
                            activeInput = input;
                        }
                    }

                    updateButtonsForProduct(counter);
                });
                return;
            }

            document.querySelectorAll('.j-buy-button-add').forEach(addButton => {
                const order = getOrderContainer(addButton) || document.body;
                const counter = getCounterForOrder(order, addButton);
                if (!counter) return;
                if (order.querySelector('.tia-personalise-btn')) return;

                const insertAfter = getInsertTarget(addButton, isMobileLayout);
                const button = createPersonaliseButton(counter, true);
                insertAfter.insertAdjacentElement('afterend', button);

                activeProduct = counter;
                activeButton = button;
                activeInput = getProductInput(counter);
                updateButtonsForProduct(counter);
            });
        } finally {
            isSyncingButtons = false;
        }
    }

    function start() {
        initialiseProduct();

        const observer = new MutationObserver(function () {
            if (isSyncingButtons) return;
            initialiseProduct();
        });

        observer.observe(document.body, {
            childList: true,
            subtree: true
        });
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', start);
    } else {
        start();
    }
})();
