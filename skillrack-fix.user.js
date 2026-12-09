// ==UserScript==
 // @name         SkillRack Multiline Paste Fix
 // @namespace    local.skillrack
 // @version      10.0
 // @description  Multiline paste helper for SkillRack Ace Editor
 // @match        *://*.skillrack.com/*
 // @run-at       document-idle
 // @grant        none
 // ==/UserScript==

 (() => {
     'use strict';

     const BUTTON_ID = 'skillrack-paste-button';

     function getEditors() {
         return [...document.querySelectorAll('.ace_editor')]
             .map(el => el.env?.editor)
             .filter(Boolean);
     }

     function getEditor() {
         const editors = getEditors();
         return editors.find(e => e.isFocused()) || editors[0] || null;
     }

     // Insert the code in small pieces to test whether SkillRack
     // handles incremental multiline insertion more reliably.
     async function insertCode(editor, text) {
         const code = text.replace(/\r\n?/g, '\n');
         const lines = code.split('\n');

         editor.focus();

         for (let i = 0; i < lines.length; i++) {
             editor.insert(lines[i]);

             if (i < lines.length - 1) {
                 editor.insert('\n');
                 await new Promise(resolve => setTimeout(resolve, 20));
             }
         }

         editor.renderer?.scrollCursorIntoView();

         console.log(
             '[SkillRack Paste Fix] Inserted',
             lines.length,
             'lines'
         );
     }

     async function pasteCode() {
         const editor = getEditor();

         if (!editor) {
             alert('Open a SkillRack coding question first.');
             return;
         }

         try {
             const text = await navigator.clipboard.readText();

             if (!text) {
                 alert('Clipboard is empty. Copy your code first.');
                 return;
             }

             await insertCode(editor, text);
         } catch (error) {
             console.error('[SkillRack Paste Fix]', error);
             alert(
                 'Clipboard access failed. Allow clipboard access ' +
                 'for SkillRack in Chrome site settings.'
             );
         }
     }

     // Handle native paste when the editor has focus.
     document.addEventListener('paste', event => {
         const editor = getEditors().find(e => e.isFocused());
         if (!editor) return;

         const text = event.clipboardData?.getData('text/plain');
         if (text == null) return;

         event.preventDefault();
         event.stopImmediatePropagation();

         insertCode(editor, text).catch(error => {
             console.error('[SkillRack Paste Fix]', error);
         });
     }, true);

     // Intercept Ctrl+V only while the Ace editor is focused.
     document.addEventListener('keydown', event => {
         if (!(event.ctrlKey || event.metaKey) ||
             event.key.toLowerCase() !== 'v') {
             return;
         }

         const editor = getEditors().find(e => e.isFocused());
         if (!editor) return;

         event.preventDefault();
         event.stopImmediatePropagation();

         pasteCode();
     }, true);

     function addButton() {
         if (!document.body ||
             document.getElementById(BUTTON_ID)) {
             return;
         }

         const button = document.createElement('button');
         button.id = BUTTON_ID;
         button.type = 'button';
         button.textContent = 'Paste Code';

         button.style.cssText = [
             'position:fixed',
             'bottom:12px',
             'left:12px',
             'z-index:2147483647',
             'padding:10px 16px',
             'background:#1769aa',
             'color:white',
             'border:0',
             'border-radius:6px',
             'cursor:pointer',
             'font-size:14px'
         ].join(';');

         button.addEventListener('click', pasteCode);
         document.body.appendChild(button);
     }

     function init() {
         addButton();

         new MutationObserver(() => {
             if (!document.getElementById(BUTTON_ID)) {
                 addButton();
             }
         }).observe(document.documentElement, {
             childList: true,
             subtree: true
         });

         console.log('[SkillRack Paste Fix] Ready');
     }

     if (document.readyState === 'loading') {
         document.addEventListener('DOMContentLoaded', init, {
             once: true
         });
     } else {
         init();
     }
 })();
