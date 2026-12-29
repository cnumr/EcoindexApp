# ecoindex-app

## 0.13.0

### Minor Changes

- 5d1b8d5: Bump `lighthouse-plugin-ecoindex-core` and `lighthouse-plugin-ecoindex-courses` to 7.5.0
    - Bump `lighthouse` from 13.4.1 to 13.9.1 and `puppeteer` from 25.5.0 to 26.3.0
    - Add the new Lighthouse `agentic-browsing` audit category, enabled by default like the other categories
    - Require Node.js 22.19 or later (checked on major and minor version)
    - The splash screen now displays the latest changelog entries

### Patch Changes

- e504ff2: Fix console logs displayed twice in dev: `window.ipcRenderer.on()` now returns an unsubscribe function, the previous `off()` never removed the listener

## 0.12.6

### Patch Changes

- 1004924: Resolve packaged utility scripts from the correct resources directory on Windows while preserving macOS and Linux paths.

## 0.12.6-rc.0

### Patch Changes

- 1004924: Resolve packaged utility scripts from the correct resources directory on Windows while preserving macOS and Linux paths.

## 0.12.5

### Patch Changes

- 6ecef81: Open external links in the host browser while preventing untrusted navigation inside Electron.

## 0.12.4

### Patch Changes

- b61f287: version bump lighthouse-plugin-ecoindex-\*: 7.4.2

## 0.12.3

### Patch Changes

- 10d2b87: Update Lighthouse and EcoIndex dependencies.

## 0.12.2

### Patch Changes

- 4f288d2: Bump `lighthouse-plugin-ecoindex-core` and `lighthouse-plugin-ecoindex-courses` from 7.3.1 to 7.3.4
    - Bump `puppeteer` and `puppeteer-core` from 24.x to 25.1.0
    - Bump `@puppeteer/browsers` from 2.13.0 to 3.0.4
    - Bump `chromium-bidi` from 14.0.0 to 16.0.1

- 26d4949: Security bumps: electron, vite, react-router-dom
    - Bump `electron` from 39.2.5 to 39.8.10 — fixes Use-after-free, Context Isolation bypass, command-line injection (CVE multiples)
    - Bump `vite` from 7.2.6 to 7.3.3 — fixes `server.fs.deny` bypass, arbitrary file read via WebSocket, path traversal in optimized deps
    - Bump `react-router-dom` from 7.11.0 to 7.16.0 — fixes XSS via ScrollRestoration, XSS via open redirect, CSRF in action/server action

## 0.12.1

### Patch Changes

- 708cd09: Bump `lighthouse-plugin-ecoindex-core` and `lighthouse-plugin-ecoindex-courses` from 7.3.0 to 7.3.1

## 0.12.0

### Minor Changes

- a2d128c: Add lang flag (EN|FR) to AdvConfiguration UI and synchronize all advanced config fields between Simple and JSON tabs
    - Bump `lighthouse` from 13.2.0 to 13.3.0
    - Bump `lighthouse-plugin-ecoindex-core` and `lighthouse-plugin-ecoindex-courses` from 7.0.1 to 7.3.0

## 0.11.1

### Patch Changes

- e68c6c4: chore: update lighthouse-plugin-ecoindex-courses to version 7.0.1

## 0.11.0

### Minor Changes

- 36d620b: ### Amélioration de la sécurité et de l'expérience utilisateur dans KeyValue

    Le composant `KeyValue` a été amélioré avec deux nouvelles fonctionnalités pour améliorer la sécurité et l'expérience utilisateur :

    #### 1. Masquage des valeurs avec bouton œil
    - **Sécurité renforcée** : Les champs de valeur sont maintenant de type `password` par défaut pour masquer les informations sensibles (tokens, mots de passe, etc.)
    - **Affichage conditionnel** : Un bouton avec icône œil (`Eye`/`EyeOff`) permet d'afficher ou masquer chaque valeur individuellement
    - **Positionnement** : Le bouton est positionné en absolu à droite de chaque champ de valeur
    - **Accessibilité** : Labels ARIA et tooltips traduits pour une meilleure accessibilité

    #### 2. Vérification de clés dupliquées
    - **Prévention des erreurs** : Lors de l'ajout d'un nouveau champ, le système vérifie si la clé "key" ou "KEY" (selon le mode) existe déjà
    - **Alerte utilisateur** : Si la clé existe déjà, une alerte native (`window.alert`) informe l'utilisateur avec un message traduit
    - **Protection des données** : Empêche la création accidentelle de clés en double qui écraseraient les valeurs existantes

    #### Fichiers modifiés
    - `src/renderer/components/KeyValue.tsx` : Ajout de la gestion de l'état de visibilité, fonction `toggleValueVisibility()`, et vérification dans `handleAddFields()`
    - `src/locales/fr/translation.json` : Ajout des traductions `key-value.showValue`, `key-value.hideValue`, et `key-value.keyAlreadyExists`
    - `src/locales/en/translation.json` : Ajout des traductions correspondantes en anglais
    - `docs/FEATURES.md` : Mise à jour de la documentation pour décrire les nouvelles fonctionnalités
    - `docs/STRUCTURE.md` : Mise à jour de la description du composant

    Ces améliorations sont particulièrement utiles pour la saisie de données sensibles comme les tokens d'authentification dans les "Extra headers" et les variables d'environnement.

## 0.10.0

### Minor Changes

- 052047c: ## Ajout d'un mécanisme de test pour l'auto-updater

    Ajout d'une fonctionnalité permettant de tester le système de mise à jour automatique avant de publier une release.

    ### Fonctionnalités ajoutées
    1. **Méthode de test dans Updater** :
        - Nouvelle méthode publique `testUpdateDialog()` pour simuler l'événement `update-downloaded`
        - Permet de tester la boîte de dialogue et le flux de redémarrage sans avoir besoin d'une vraie mise à jour
        - Disponible uniquement en mode développement pour des raisons de sécurité
    2. **API IPC pour le renderer** :
        - Nouveau channel IPC `TEST_UPDATE_DIALOG` pour déclencher le test depuis le renderer
        - Handler IPC dans `main.ts` (uniquement en mode développement)
        - API exposée dans `preload.ts` via `window.electronAPI.testUpdateDialog()`
    3. **Documentation complète** :
        - Nouveau guide `docs/TESTING_AUTO_UPDATER.md` avec instructions détaillées
        - Référence ajoutée dans `docs/DEVELOPMENT.md`

    ### Utilisation

    En mode développement, depuis la console du renderer :

    ```javascript
    window.electronAPI.testUpdateDialog()
    ```

    Cela déclenche la boîte de dialogue de mise à jour, permettant de tester :
    - L'affichage de la boîte de dialogue
    - Les traductions (FR/EN)
    - Le comportement des boutons "Redémarrer" et "Plus tard"
    - La fermeture propre des fenêtres
    - Les logs de débogage

    ### Sécurité
    - L'API de test est uniquement disponible en mode développement
    - Non disponible en production pour éviter les abus
    - Non disponible sur Linux (l'auto-updater natif ne fonctionne pas sur Linux)

    ### Fichiers modifiés
    - `src/main/Updater.ts` : Ajout de la méthode `testUpdateDialog()`
    - `src/main/main.ts` : Ajout du handler IPC `TEST_UPDATE_DIALOG`
    - `src/main/preload.ts` : Exposition de l'API au renderer
    - `src/shared/constants.ts` : Ajout du channel `TEST_UPDATE_DIALOG`
    - `docs/TESTING_AUTO_UPDATER.md` : Guide de test complet
    - `docs/DEVELOPMENT.md` : Référence au guide de test

### Patch Changes

- b8c302a: ## Correction du redémarrage après mise à jour automatique

    Correction du problème où l'application ne redémarrait pas après qu'une mise à jour soit téléchargée et que l'utilisateur choisisse de redémarrer.

    ### Problème résolu
    - **Symptôme** : La fenêtre de dialogue proposait de redémarrer, mais l'application ne redémarrait pas effectivement après le clic sur "Redémarrer".

    ### Corrections apportées
    1. **Migration vers l'API Promise** : Remplacement du callback déprécié de `dialog.showMessageBox` par l'utilisation de la Promise (API moderne d'Electron).
    2. **Fermeture propre des fenêtres** : Fermeture de toutes les fenêtres avant d'appeler `autoUpdater.quitAndInstall()` pour s'assurer que l'application est dans un état propre.
    3. **Paramètres corrects pour quitAndInstall** : Appel de `autoUpdater.quitAndInstall(true, false)` avec le paramètre `restart=true` pour redémarrer automatiquement après l'installation.
    4. **Gestion d'erreurs améliorée** : Ajout d'un bloc try-catch pour gérer les erreurs potentielles lors de l'affichage de la boîte de dialogue.
    5. **Logging amélioré** : Ajout de logs supplémentaires pour faciliter le débogage du processus de redémarrage.

    ### Fichiers modifiés
    - `src/main/Updater.ts` : Correction de la méthode `onUpdateDownloaded` pour utiliser async/await et appeler correctement `quitAndInstall()`.

## 0.9.0

### Minor Changes

- 2dbb7fd: ## Amélioration du composant SimpleUrlsList

    Ajout d'un mode de saisie texte libre dans le composant `SimpleUrlsList` pour faciliter la saisie et le copier-coller de listes d'URLs.

    ### Nouvelles fonctionnalités
    - **Bascule entre deux modes de saisie** :
        - Mode formulaire (par défaut) : Interface avec un champ séparé pour chaque URL
        - Mode texte libre : Textarea pour saisie au format une URL par ligne
    - **Conversion bidirectionnelle** : Synchronisation automatique entre les deux modes
    - **Gestion des retours à la ligne** : Support complet des retours à la ligne dans le textarea pour ajouter plusieurs URLs

    ### Utilisation

    Cette fonctionnalité est disponible pour :
    - **Mesures simples** : Saisie des URLs à analyser dans `SimplePanMesure`
    - **Mesures complexes (parcours)** : Saisie des URLs pour chaque course dans `JsonPanMesure`

    ### Composant

    **Fichier** : `src/renderer/components/SimpleUrlsList.tsx`

    **Nouvelles props** :
    - `enableTextMode?: boolean` : Active/désactive le mode texte libre
    - `placeholder?: string` : Placeholder personnalisé pour le textarea
    - `textModeFormat?: string` : Message d'aide pour le format attendu

### Patch Changes

- e81fd11: ## Mise à jour des plugins Lighthouse Ecoindex

    Mise à jour des dépendances des plugins Lighthouse Ecoindex vers la version 6.0.7.

    ### Packages mis à jour
    - `lighthouse-plugin-ecoindex-core` : `6.0.6` → `6.0.7`
    - `lighthouse-plugin-ecoindex-courses` : `6.0.6` → `6.0.7`

    ### Fichiers modifiés
    - `package.json` : Mise à jour de la version dans les dépendances
    - `lib/package.json` : Mise à jour de la version dans les dépendances
    - `package-lock.json` : Mise à jour automatique des lockfiles

## 0.8.0

### Minor Changes

- 0a3e75e: ## Amélioration du composant KeyValue

    Ajout d'un mode de saisie texte libre dans le composant `KeyValue` pour faciliter la saisie et le copier-coller de configurations clé-valeur.

    ### Nouvelles fonctionnalités
    - **Bascule entre deux modes de saisie** :
        - Mode formulaire (par défaut) : Interface avec champs séparés pour chaque paire clé-valeur
        - Mode texte libre : Textarea pour saisie au format `clé=valeur` (une paire par ligne)
    - **Validation automatique** : Vérification du format en mode texte libre avec messages d'erreur détaillés
    - **Conversion bidirectionnelle** : Synchronisation automatique entre les deux modes
    - **Gestion des retours à la ligne** : Support complet des retours à la ligne dans le textarea pour ajouter plusieurs paires

    ### Utilisation

    Cette fonctionnalité est disponible pour :
    - **Extra headers** : Headers HTTP supplémentaires (cookies, authentification, etc.)
    - **Variables d'environnement** : Variables personnalisées (clés automatiquement converties en majuscules)

    ### Composant

    **Fichier** : `src/renderer/components/KeyValue.tsx`

    **Nouvelles props** :
    - `enableTextMode?: boolean` : Active/désactive le mode texte libre
    - `placeholder?: string` : Placeholder personnalisé pour le textarea
    - `textModeFormat?: string` : Message d'aide pour le format attendu

## 0.7.0

### Minor Changes

- 375bafd: ## Mise à jour de version 0.7.0

    Mise à jour de la version de l'application à 0.7.0.

    C'est une toute nouvelle version de l'application, entièrement mise à jour (React, TypeScript, Tailwind CSS, Shadcn/ui, Electron, etc.). Elle utilise Changeset pour la gestion des versions et des changelog.

## 0.6.0

### Minor Changes

- 564048a: ## Mise à jour de version 0.5.0

    Mise à jour de la version de l'application de 0.4.1 à 0.5.0.

    C'est une toute nouvelle de l'application, entièrement mise à jour (React, TypeScript, Tailwind CSS, Shadcn/ui, Electron, etc.). Elle utilise Changeset pour la gestion des versions et des changelog.

### Patch Changes

- 29cb4da: ## Refactorisation de l'auto-updater
    - **Utilisation de l'auto-updater natif d'Electron** : Remplacement de `electron-updater` par l'auto-updater natif d'Electron (`electron.autoUpdater`) pour simplifier la configuration et s'aligner avec l'ancien projet (cnumr/EcoindexApp).
    - **Utilisation de update.electronjs.org** : Configuration de l'URL du feed pour utiliser `update.electronjs.org`, un service gratuit qui convertit les releases GitHub en format compatible avec l'auto-updater natif. L'URL est construite dynamiquement depuis `package.json` : `https://update.electronjs.org/{owner}/{repo}/{platform}-{arch}/{version}`.
    - **Simplification** : Suppression du script `generate-update-files.js` et des fichiers YAML du workflow GitHub Actions, car ils ne sont plus nécessaires avec l'auto-updater natif.
    - **Compatibilité** : Adaptation de la signature de `onUpdateDownloaded` pour correspondre à l'API de l'auto-updater natif d'Electron.

- 29cb4da: ## Test de la mise à jour automatique
    - **Refactorisation de l'auto-updater** : Migration vers l'auto-updater natif d'Electron avec `update.electronjs.org` pour simplifier la configuration et s'aligner avec l'ancien projet.
    - **Mise à jour de la documentation** : Documentation mise à jour pour refléter l'utilisation de l'auto-updater natif d'Electron au lieu de `electron-updater`.
    - **Configuration simplifiée** : Plus besoin de générer des fichiers `latest-mac.yml` - `update.electronjs.org` gère automatiquement la conversion des releases GitHub.

## 0.2.10

### Patch Changes

- 54c570f: ## Corrections de l'auto-update
    - **Correction de la détection de production** : Remplacement de `process.env.NODE_ENV === 'production'` par `app.isPackaged` pour déterminer si l'application est en production. `NODE_ENV` n'est pas défini dans les builds GitHub Actions, ce qui désactivait l'auto-update même en production. `app.isPackaged` est la méthode recommandée en Electron pour détecter si l'application est packagée (build de production).
    - **Configuration du provider GitHub** : Utilisation du provider 'github' pour `electron-updater` afin d'utiliser directement l'API GitHub pour récupérer les releases. `update.electronjs.org` est conçu pour l'auto-updater natif d'Electron (`electron.autoUpdater`), pas pour `electron-updater` qui nécessite des fichiers `latest-mac.yml` générés par `electron-builder`. Comme ce projet utilise Electron Forge (pas electron-builder), le provider 'github' est la solution appropriée pour récupérer les releases GitHub directement.

## 0.2.9

### Patch Changes

- 54c570f: ## Corrections de l'auto-update
    - **Correction de la détection de production** : Remplacement de `process.env.NODE_ENV === 'production'` par `app.isPackaged` pour déterminer si l'application est en production. `NODE_ENV` n'est pas défini dans les builds GitHub Actions, ce qui désactivait l'auto-update même en production. `app.isPackaged` est la méthode recommandée en Electron pour détecter si l'application est packagée (build de production).
    - **Configuration de l'URL du feed** : Ajout de `autoUpdater.setFeedURL()` avec le provider 'generic' pour configurer l'auto-update avec `update.electronjs.org`. `update.electronjs.org` est un service qui convertit les releases GitHub en format compatible avec electron-updater. L'URL doit pointer vers la base (sans version) : `https://update.electronjs.org/{owner}/{repo}/{platform}-{arch}`, car `update.electronjs.org` gère automatiquement les versions via les releases GitHub.

## 0.2.8

### Patch Changes

- 54c570f: ## Corrections de l'auto-update
    - **Correction de la détection de production** : Remplacement de `process.env.NODE_ENV === 'production'` par `app.isPackaged` pour déterminer si l'application est en production. `NODE_ENV` n'est pas défini dans les builds GitHub Actions, ce qui désactivait l'auto-update même en production. `app.isPackaged` est la méthode recommandée en Electron pour détecter si l'application est packagée (build de production).
    - **Configuration de l'URL du feed** : Ajout de `autoUpdater.setFeedURL()` pour configurer l'URL du feed `update.electronjs.org`. Sans cette configuration, `electron-updater` cherchait un fichier `app-update.yml` qui n'existe pas, causant l'erreur "ENOENT: no such file or directory, open 'app-update.yml'". La configuration de l'URL du feed permet à `electron-updater` de fonctionner correctement avec `update.electronjs.org`.

## 0.2.7

### Patch Changes

- 54c570f: ## Correction de la détection de production pour l'auto-update
    - **Correction de la détection de production** : Remplacement de `process.env.NODE_ENV === 'production'` par `app.isPackaged` pour déterminer si l'application est en production. `NODE_ENV` n'est pas défini dans les builds GitHub Actions, ce qui désactivait l'auto-update même en production. `app.isPackaged` est la méthode recommandée en Electron pour détecter si l'application est packagée (build de production).

## 0.2.6

### Patch Changes

- 2f411af: ## Correction du runner macOS Intel
    - **Changement du runner macOS Intel** : Utilisation de `macos-15-intel` au lieu de `macos-15` pour le build macOS Intel. Cela résout le problème de fichiers en double lors de la création de la release GitHub, car les fichiers générés par les builds Intel et ARM avaient des noms similaires et étaient confondus lors de la déduplication.

    **Référence** : [GitHub Actions Runner Images - macOS 15](https://github.com/actions/runner-images/blob/macos-15-arm64/20251215.0075/images/macos/macos-15-Readme.md)

## 0.2.5

### Patch Changes

- f3b3376: ## Corrections du workflow GitHub Actions
    - **Correction du pattern de fichiers** : Suppression du pattern `artifacts/**/*Setup.exe` (avec S majuscule) qui ne correspondait à aucun fichier et générait un warning. Le fichier Windows est `setup.exe` (minuscule).
    - **Ajout de `fail_on_unmatched_files: false`** : Permet au workflow de continuer même si certains patterns ne correspondent à aucun fichier, évitant les erreurs lors de la création de release GitHub.
    - **Ajout de `overwrite_files: false`** : Empêche l'action de tenter de mettre à jour des assets existants, ce qui causait l'erreur "Not Found" lors de l'upload de fichiers dupliqués. Le paramètre `overwrite` n'existe pas dans cette action, c'est `overwrite_files` qui doit être utilisé.
    - **Ajout d'une étape de déduplication** : Ajout d'une étape "Remove duplicate files" qui supprime les fichiers en double avant l'upload. Les patterns glob trouvaient les mêmes fichiers dans plusieurs dossiers d'artifacts (ex: `macos-intel-artifacts` et `macos-arm-artifacts`), causant des tentatives d'upload multiples du même fichier et l'erreur "Not Found".

## 0.2.4

### Patch Changes

- f3b3376: ## Corrections du workflow GitHub Actions
    - **Correction du pattern de fichiers** : Suppression du pattern `artifacts/**/*Setup.exe` (avec S majuscule) qui ne correspondait à aucun fichier et générait un warning. Le fichier Windows est `setup.exe` (minuscule).
    - **Ajout de `fail_on_unmatched_files: false`** : Permet au workflow de continuer même si certains patterns ne correspondent à aucun fichier, évitant les erreurs lors de la création de release GitHub.
    - **Ajout de `overwrite_files: false`** : Empêche l'action de tenter de mettre à jour des assets existants, ce qui causait l'erreur "Not Found" lors de l'upload de fichiers dupliqués. Le paramètre `overwrite` n'existe pas dans cette action, c'est `overwrite_files` qui doit être utilisé.

## 0.2.3

### Patch Changes

- bdc3598: ## Corrections du workflow GitHub Actions
    - **Correction du pattern de fichiers** : Suppression du pattern `artifacts/**/*Setup.exe` (avec S majuscule) qui ne correspondait à aucun fichier et générait un warning. Le fichier Windows est `setup.exe` (minuscule).
    - **Ajout de `fail_on_unmatched_files: false`** : Permet au workflow de continuer même si certains patterns ne correspondent à aucun fichier, évitant les erreurs lors de la création de release GitHub.
    - **Ajout de `overwrite: false`** : Empêche l'action de tenter de mettre à jour des assets existants, ce qui causait l'erreur "Not Found" lors de l'upload de fichiers dupliqués.

## 0.2.2

### Patch Changes

- 185f935: ## Optimisation CI/CD
    - **Optimisation du workflow de build** : Ajout de la variable d'environnement `PUPPETEER_SKIP_DOWNLOAD: true` dans le step "Install dependencies" du workflow GitHub Actions pour éviter le téléchargement inutile de Puppeteer pendant les builds CI/CD. Cela accélère significativement le processus de build sur toutes les plateformes (Linux, Windows, macOS).

## 0.2.1

### Patch Changes

- 0403db5: ## Corrections et améliorations

    ### GitHub Actions
    - **Fix** : Mise à jour du runner macOS-13 vers macOS-15 pour éviter les erreurs de dépréciation
        - Le runner `macos-13` est maintenant retiré par GitHub Actions
        - Utilisation de `macos-15` (macos-15-intel) comme recommandé

    ### Documentation
    - **Docs** : Ajout de commentaires explicatifs dans le code pour améliorer la compréhension
        - Documentation détaillée du flux de collecte dans `HandleCollectAll.ts`
        - Explication des handlers utilisateur dans `useAppHandlers.ts`
        - Documentation de la communication IPC dans `useIpcListeners.ts`
        - Commentaires sur les processus utilityProcess, gestion des chemins de script, etc.

    ### Corrections TypeScript et ESLint
    - **Fix** : Correction de toutes les erreurs TypeScript (45 erreurs corrigées)
        - Types IpcMainInvokeEvent vs IpcMainEvent
        - Propriétés non initialisées avec definite assignment
        - Vérifications de undefined pour objets optionnels
        - Types de callback corrigés dans interface.d.ts
        - Gestion de SetStateAction dans les composants React
        - Corrections dans les menus (BaseWindow vs BrowserWindow)
        - Import CliFlags corrigé
        - Ajout de showConfirmDialog dans IElectronAPI
    - **Fix** : Correction d'une erreur ESLint (import React manquant)

## 0.2.0

### Minor Changes

- 23bfa5c: ## Résumé des modifications depuis décembre 2025

    ### Nouvelles fonctionnalités
    - **Confirmation avant mesure simple** : Ajout d'une boîte de dialogue de confirmation si un fichier JSON de configuration est détecté avant de lancer une mesure simple
    - **Affichage des logs de mesure** : Ajout d'un Textarea dans la popin de chargement affichant les logs générés depuis le début de la mesure avec auto-scroll
    - **Système de menu dynamique** : Menu de l'application qui se met à jour automatiquement lors du changement de langue
    - **Système de mise à jour automatique** : Implémentation complète pour macOS/Windows et notifications pour Linux
    - **Splash Screen** : Affichage d'un écran d'accueil avec contenu markdown et option "ne plus afficher"
    - **Mode sombre** : Support du dark mode avec détection automatique et switch manuel
    - **Composants de mesure** : Intégration complète des composants pour mesures simples et complexes (JSON/courses)
    - **Gestion des traductions** : Ajout de nombreuses clés de traduction pour toutes les nouvelles fonctionnalités

    ### Améliorations et refactorisations
    - **Centralisation des channels IPC** : Tous les channels IPC sont maintenant centralisés dans `constants.ts` pour une meilleure maintenabilité
    - **Refactorisation de App.tsx** : Division en hooks personnalisés (useAppState, useAppHandlers, useAppUtils, useIpcListeners, useWorkDirEffect) pour améliorer la maintenabilité
    - **Gestion des listeners IPC** : Correction des fuites mémoire EventEmitter et amélioration de la gestion des listeners
    - **Simplification du LanguageSwitcher** : Élimination du clignotement lors du changement de langue
    - **Amélioration du logging** : Remplacement de console.log/error par electron-log dans tout le codebase
    - **Nettoyage du code** : Suppression de nombreux fichiers et fonctions inutilisés (EchoReadable, displayReloadButton, forceRefresh, etc.)
    - **Organisation des composants** : Déplacement des composants et libs vers `src/renderer/` pour une meilleure organisation

    ### Corrections de bugs
    - **Affichage des messages console** : Correction des doublons de messages dans ConsoleApp
    - **Synchronisation du changement de langue** : Correction du clignotement et amélioration de la synchronisation entre menu et interface
    - **Clés de traduction manquantes** : Ajout de toutes les clés de traduction manquantes en français et en anglais
    - **Résolution de chemins** : Alignement de la logique de résolution de chemins pour les scripts utilityProcess

    ### Documentation
    - Mise à jour complète de la documentation (ARCHITECTURE.md, DEVELOPMENT.md, FEATURES.md, etc.)
    - Documentation de la refactorisation de l'organisation des composants
    - Documentation de la gestion des listeners IPC
    - Documentation de l'affichage des messages de console
    - Documentation du système de menu dynamique

## 0.1.16

### Patch Changes

- 7ce3b5e: add language switcher
- 8c929e0: init electron-log
- 310ab89: add i18n
- 3a45146: add prettier
- 67a881e: add accessibility lint check
- fecd551: add lib
- 7fff557: more of electron-store
- e903350: add commitlint, eslint-plugin-import et @ecocode/eslint-plugin
- 7d15e4a: Mise à jour de CONTRIBUTING.md pour clarifier le format exact de APPLE_IDENTITY

## 0.1.15

### Patch Changes

- 20346d7: Correction du build Windows en spécifiant explicitement bash comme shell

## 0.1.14

### Patch Changes

- 18fb861: Amélioration des logs de debug pour comprendre pourquoi la signature est adhoc

## 0.1.13

### Patch Changes

- f081ddd: Correction de la syntaxe des variables d'environnement conditionnelles dans GitHub Actions

## 0.1.12

### Patch Changes

- 8921895: Correction des builds Windows et macOS Intel : conditionnement des variables d'environnement macOS et amélioration de la vérification de signature

## 0.1.11

### Patch Changes

- bc5e4ff: Correction des builds Linux et Windows en conditionnant les commandes macOS

## 0.1.10

### Patch Changes

- bcf95b8: Correction de la détection de la configuration de signature et amélioration des logs de debug

## 0.1.9

### Patch Changes

- fe63d57: Amélioration de la vérification du certificat et ajout de logs pour diagnostiquer le problème de signature

## 0.1.8

### Patch Changes

- 009f3ad: Ajout de logs de debug pour diagnostiquer pourquoi la signature n'est pas appliquée

## 0.1.7

### Patch Changes

- 2012e56: Correction du chemin de recherche de l'application pour la vérification de signature

## 0.1.6

### Patch Changes

- 0a16cb7: Ajout du fichier CONTRIBUTING.md avec toutes les informations de développement et simplification du README pour l'utilisation
- beaecfb: Correction de l'extraction ZIP dans create-dmg.js pour préserver la signature et ajout de vérifications de signature dans le workflow

## 0.1.5

### Patch Changes

- ccaca4e: Correction du script create-dmg.js pour préserver la signature macOS lors de la copie
- 529de72: Réorganisation de l'ordre des imports dans create-dmg.js

## 0.1.4

### Patch Changes

- 7fe4e2a: Ajout d'instructions détaillées pour obtenir et encoder le certificat macOS
- 9f9bff1: Ajout de documentation pour ouvrir les applications non signées sur macOS
- f660ba3: Exiger la signature macOS dans le workflow GitHub Actions

## 0.1.3

### Patch Changes

- 25cc9fc: Correction du workflow changeset pour éviter qu'il s'exécute sur les commits de version

## 0.1.2

### Patch Changes

- e692fa1: Correction du workflow release pour qu'il ne se déclenche qu'après le merge de la PR de version créée par changeset

## 0.1.1

### Patch Changes

- 598956b: Correction d'une faute de frappe dans la description du README
- 7147b53: Test du processus complet de changeset et release
- b835027: Test du workflow changeset et release

# OLD CHANGELOG

## [0.4.1](https://github.com/cnumr/EcoindexApp/compare/0.4.0...0.4.1) (2025-10-04)

### Bug Fixes

- correction des liens vers ecoindex.fr dans le contenu de démarrage en anglais et en français ([2269e38](https://github.com/cnumr/EcoindexApp/commit/2269e38ebbdb00f26dce3076bf1e33804c9dc2ed))

# [0.4.0](https://github.com/cnumr/EcoindexApp/compare/0.4.0-rc.13...0.4.0) (2025-10-04)

### Bug Fixes

- amélioration de la gestion des erreurs lors de la suppression des fichiers temporaires et mise à jour de la préparation des données pour la collecte complexe ([75dfabf](https://github.com/cnumr/EcoindexApp/commit/75dfabfe3d721ebc46dd96625d896aa5324c2831))
- mise à jour de l'agent utilisateur dans les constantes pour une meilleure compatibilité ([9e365f3](https://github.com/cnumr/EcoindexApp/commit/9e365f3c0a6a8dd89d0deb6f47ba381198e256c3))

### Features

- ajout de la propriété 'puppeteer-script' à l'interface IJsonMesureData ([966e52e](https://github.com/cnumr/EcoindexApp/commit/966e52e78aa632a53a8eb456c7b34701c0dcbcc7))
- ajout de la version du plugin ecoindex dans le pied de page de l'application ([8a2cf39](https://github.com/cnumr/EcoindexApp/commit/8a2cf3927b312af85701aa7a035e529138b2545b))

# [0.4.0-rc.13](https://github.com/cnumr/EcoindexApp/compare/0.4.0-rc.12...0.4.0-rc.13) (2025-08-24)

### Bug Fixes

- amélioration de l'importation de shell-env pour gérer les environnements de manière plus robuste ([346610e](https://github.com/cnumr/EcoindexApp/commit/346610ed270c5438a172ed103256db38692aff95))

### Features

- ajout d'un gestionnaire d'ouverture de fenêtre pour les téléchargements dans la fenêtre principale ([683e1d1](https://github.com/cnumr/EcoindexApp/commit/683e1d1fa47205e2f66694b3284ebc1d992c7967))
- ajout de la gestion des erreurs de NodeJS avec des liens de téléchargement dans les messages d'initialisation et les popins d'information ([5cc8d15](https://github.com/cnumr/EcoindexApp/commit/5cc8d15bf3656add89a65265225cbc2521fbb753))
- ajout de la vérification de NodeJS dans les traductions en anglais et en français ([f07162a](https://github.com/cnumr/EcoindexApp/commit/f07162ad1855afbd1d6936301a4a24b2ea7bd059))
- ajout des propriétés 'step' et 'steps' dans le message d'initialisation pour un suivi plus précis des étapes ([5361b85](https://github.com/cnumr/EcoindexApp/commit/5361b8593f8e804d9fd4059a3f12fb17b758748e))

# [0.4.0-rc.12](https://github.com/cnumr/EcoindexApp/compare/0.4.0-rc.11...0.4.0-rc.12) (2025-06-01)

### Bug Fixes

- wrong plateform test ([8439bf7](https://github.com/cnumr/EcoindexApp/commit/8439bf727e0399779c730dd21776d70395312b8a))

### Features

- add audit selector on json measure ([bd53fbd](https://github.com/cnumr/EcoindexApp/commit/bd53fbd086807b5a30989709ffe28b18dff8c504))

# [0.4.0-rc.11](https://github.com/cnumr/EcoindexApp/compare/0.4.0-rc.10...0.4.0-rc.11) (2025-06-01)

# [0.4.0-rc.10](https://github.com/cnumr/EcoindexApp/compare/0.4.0-rc.9...0.4.0-rc.10) (2025-05-30)

### Features

- ajout de l'API de journalisation et d'interaction, mise à jour de l'interface et intégration de l'écran de démarrage ([56b3988](https://github.com/cnumr/EcoindexApp/commit/56b39884d8ee9e8ffdf42fdfd7e276ae20daa6e8))
- ajout de nouvelles catégories dans la fonction \_prepareDatas pour une collecte plus complète ([961432a](https://github.com/cnumr/EcoindexApp/commit/961432a2d2412f873ea94a5762802effb9bf1855))

# [0.4.0-rc.9](https://github.com/cnumr/EcoindexApp/compare/0.4.0-rc.8...0.4.0-rc.9) (2025-05-18)

### Bug Fixes

- remplacement de 'os.platform()' par 'process.platform' pour une vérification correcte de la plateforme dans le code principal ([3d25bcf](https://github.com/cnumr/EcoindexApp/commit/3d25bcf365a6a5c675eb24533287eb7c228d5553))

### Features

- amélioration de l'affichage des messages d'information avec des styles conditionnels ([f7bad68](https://github.com/cnumr/EcoindexApp/commit/f7bad6855fd6c934e822e01e4ce033652bbc1bee))
- correction de la vérification de la plateforme pour l'initialisation, en remplaçant 'win32' par 'darwin' ([6e7ec0f](https://github.com/cnumr/EcoindexApp/commit/6e7ec0f58a5a12dafae53b846f14b3f18fbb075e))

# [0.4.0-rc.8](https://github.com/cnumr/EcoindexApp/compare/0.4.0-rc.7...0.4.0-rc.8) (2025-05-17)

### Bug Fixes

- ajout d'un message de log pour l'extraction des fichiers ASAR sur Windows ([5abbabb](https://github.com/cnumr/EcoindexApp/commit/5abbabbbe60f16bfa7b7f67e665894218541b3d1))
- ajout de messages de log et de console pour le suivi de l'extraction des fichiers ASAR ([73268d8](https://github.com/cnumr/EcoindexApp/commit/73268d8af42d4b9ef42a4a690bf4f7b578965a0b))
- réintégration de l'extraction des fichiers ASAR pour Windows avec une vérification de la plateforme ([6cf8281](https://github.com/cnumr/EcoindexApp/commit/6cf828184b0f9c9b627b8f40983fbef3cf1364f1))

### Features

- ajout de la gestion des messages d'initialisation pour améliorer le suivi du processus d'initialisation de l'application ([db6a0c7](https://github.com/cnumr/EcoindexApp/commit/db6a0c7a2708920a1261845927790407fb44da60))
- finalisation du nouveau chargement (menage à faire) ([a89e0d4](https://github.com/cnumr/EcoindexApp/commit/a89e0d444a96cde33ca9edddb2093581e7c12e28))

# [0.4.0-rc.7](https://github.com/cnumr/EcoindexApp/compare/0.4.0-rc.6...0.4.0-rc.7) (2025-05-13)

### Bug Fixes

- réintégration de l'extraction des fichiers ASAR pour Windows dans le processus d'initialisation ([34edcff](https://github.com/cnumr/EcoindexApp/commit/34edcff0129733b3c09d867afa1cf78b7b47d133))
- vérification de l'existence du fichier package.json dans le dossier lib avant l'extraction des fichiers ASAR ([8e25272](https://github.com/cnumr/EcoindexApp/commit/8e252725ac95494f899eda92e4028af799037648))

# [0.4.0-rc.6](https://github.com/cnumr/EcoindexApp/compare/0.4.0-rc.5...0.4.0-rc.6) (2025-05-13)

### Bug Fixes

- correction de la promesse de résolution dans l'extraction des fichiers ASAR ([b413400](https://github.com/cnumr/EcoindexApp/commit/b41340047b484d9705dd0e7cae4c73829658ee36))

# [0.4.0-rc.5](https://github.com/cnumr/EcoindexApp/compare/0.4.0-rc.4...0.4.0-rc.5) (2025-05-13)

# [0.4.0-rc.4](https://github.com/cnumr/EcoindexApp/compare/0.4.0-rc.3...0.4.0-rc.4) (2025-05-13)

### Bug Fixes

- handle win32 difference ([6162640](https://github.com/cnumr/EcoindexApp/commit/61626405b63f98d13fe12a59b73006869183514b))

# [0.4.0-rc.3](https://github.com/cnumr/EcoindexApp/compare/0.4.0-rc.2...0.4.0-rc.3) (2025-05-12)

# [0.4.0-rc.2](https://github.com/cnumr/EcoindexApp/compare/0.4.0-rc.1...0.4.0-rc.2) (2025-05-12)

# [0.4.0-rc.1](https://github.com/cnumr/EcoindexApp/compare/0.4.0-rc.0...0.4.0-rc.1) (2025-05-12)

# [0.4.0-rc.0](https://github.com/cnumr/EcoindexApp/compare/0.3.0...0.4.0-rc.0) (2025-05-12)

### Bug Fixes

- change plugin version ([e548e26](https://github.com/cnumr/EcoindexApp/commit/e548e26cf47417c208d496208df23495996c44c1))

### Features

- [#16](https://github.com/cnumr/EcoindexApp/issues/16) init ([f7edab4](https://github.com/cnumr/EcoindexApp/commit/f7edab43bbf89ac23a684ce757f14193524a9476))
- add GNU AFFERO GENERAL PUBLIC LICENSE ([b4e44d9](https://github.com/cnumr/EcoindexApp/commit/b4e44d99df7549b5afdac36cc2d6d0f0a4ed5b71))
- ajout de la gestion de l'ouverture du rapport dans le navigateur pour le mode simple ([04a55bb](https://github.com/cnumr/EcoindexApp/commit/04a55bba71101db3e404d0e0abde1e5fc00b1fcc))
- ça fonctionne, en mode test, il faut faire du ménage... ([dbc3166](https://github.com/cnumr/EcoindexApp/commit/dbc3166d8bab32f401e5c23720a74e97498a7277))
- conf ok, build ok, mais ne trouve pas les .mjs dans extraResources ([3c2ac49](https://github.com/cnumr/EcoindexApp/commit/3c2ac491511160e191ce19d99780b15f19744962))
- continue with new packages... ([1eeec1d](https://github.com/cnumr/EcoindexApp/commit/1eeec1da8767345b0cde50891009197d18553788))
- nouvelle initialisation de l'application, utilisant le node interne d'Electron [#16](https://github.com/cnumr/EcoindexApp/issues/16) , mais ça ne build pas... ([17d005d](https://github.com/cnumr/EcoindexApp/commit/17d005dc0eef97071b3b535cbf9ed912e94c8af1))
- suppression de logs de débogage et ajout de l'envoi de messages au front ([132087f](https://github.com/cnumr/EcoindexApp/commit/132087f166a5a8a09a902f379d4143d5292dd468))
- works builded locally, to generate and try on normal computer. nouvelle initialisation de l'application, utilisant le node interne d'Electron [#16](https://github.com/cnumr/EcoindexApp/issues/16) ([ec510d1](https://github.com/cnumr/EcoindexApp/commit/ec510d176bd0ce92cfb6aa056500221cde1edabe))

# [0.3.0](https://github.com/cnumr/EcoindexApp/compare/0.3.0-rc.9...0.3.0) (2024-10-17)

### Features

- déplacer le bouton de création de parcours en bas du formulaire [#12](https://github.com/cnumr/EcoindexApp/issues/12) ([4442f73](https://github.com/cnumr/EcoindexApp/commit/4442f732b3d31a545dd7acf6f7e45eced3135fd4))
- lors de la première installation réussie, la "boite de dialogue" ne disparait pas [#13](https://github.com/cnumr/EcoindexApp/issues/13) ([c7a58b7](https://github.com/cnumr/EcoindexApp/commit/c7a58b7e2ef246fc28b914b94eef03adf85a229b))

# [0.3.0-rc.9](https://github.com/cnumr/EcoindexApp/compare/0.3.0-rc.8...0.3.0-rc.9) (2024-10-16)

### Bug Fixes

- try fixing on Windows ([7ceb532](https://github.com/cnumr/EcoindexApp/commit/7ceb5321f7a7ed6c5f400bcd1c92832bf8e5a661))

### Features

- do nothing with powerShell ([ec06458](https://github.com/cnumr/EcoindexApp/commit/ec06458412e4cd06eb14600b8818338e84aec38f))

# [0.3.0-rc.8](https://github.com/cnumr/EcoindexApp/compare/0.3.0-rc.7...0.3.0-rc.8) (2024-10-15)

### Bug Fixes

- try fixing on Windows ([9a86b34](https://github.com/cnumr/EcoindexApp/commit/9a86b3495698597340e6a0d726b669ccc06dd8cf))

# [0.3.0-rc.7](https://github.com/cnumr/EcoindexApp/compare/0.3.0-rc.6...0.3.0-rc.7) (2024-10-14)

### Bug Fixes

- try fixing on Windows ([e78e803](https://github.com/cnumr/EcoindexApp/commit/e78e80341b1efb18e5ffd997d4db35ad1a7fb719))

# [0.3.0-rc.6](https://github.com/cnumr/EcoindexApp/compare/0.3.0-rc.5...0.3.0-rc.6) (2024-10-14)

### Bug Fixes

- typofix ([ff98e7f](https://github.com/cnumr/EcoindexApp/commit/ff98e7f6804fb68dfb1ae8f23c5110f6d7086b39))

# [0.3.0-rc.5](https://github.com/cnumr/EcoindexApp/compare/0.3.0-rc.4...0.3.0-rc.5) (2024-10-14)

### Bug Fixes

- remplace `&&` by `&` in Windows cammand ([a77b864](https://github.com/cnumr/EcoindexApp/commit/a77b864c6f46f764e6379cf675f3a10965dc1abb))

# [0.3.0-rc.4](https://github.com/cnumr/EcoindexApp/compare/0.3.0-rc.3...0.3.0-rc.4) (2024-10-11)

### Bug Fixes

- takeown Windows ([98505ae](https://github.com/cnumr/EcoindexApp/commit/98505ae3a7f652c0171d89faffd0fcbd2937e281))

# [0.3.0-rc.3](https://github.com/cnumr/EcoindexApp/compare/0.3.0-rc.2...0.3.0-rc.3) (2024-10-10)

### Bug Fixes

- bad path for windows ([65b3899](https://github.com/cnumr/EcoindexApp/commit/65b3899c33c1b92e3a356452988d534c6e47ff6c))

### Features

- auto update for Linux ([29eef3a](https://github.com/cnumr/EcoindexApp/commit/29eef3ad174bf376566bbb3416a55644170d6450))

# [0.3.0-rc.2](https://github.com/cnumr/EcoindexApp/compare/0.3.0-rc.1...0.3.0-rc.2) (2024-10-09)

### Bug Fixes

- bad if on `os.plateform()` ([d20f80a](https://github.com/cnumr/EcoindexApp/commit/d20f80acbe0badaf1d3734ce72eb900ebb6b4ab6))

# [0.3.0-rc.1](https://github.com/cnumr/EcoindexApp/compare/0.3.0-rc.0...0.3.0-rc.1) (2024-10-08)

### Bug Fixes

- enabled mkdir on Windows app ([0ca4450](https://github.com/cnumr/EcoindexApp/commit/0ca4450d925f2c64a3bbcedf574df880bd01cfbe))

# [0.3.0-rc.0](https://github.com/cnumr/EcoindexApp/compare/0.2.1...0.3.0-rc.0) (2024-10-07)

### Features

- use `npm root -g` for npmDir ([b4e7bae](https://github.com/cnumr/EcoindexApp/commit/b4e7bae73c48679109e5c69857fe95d4542fba79))

## [0.2.1](https://github.com/cnumr/EcoindexApp/compare/0.2.0...0.2.1) (2024-10-07)

### Bug Fixes

- [#1](https://github.com/cnumr/EcoindexApp/issues/1) et [#11](https://github.com/cnumr/EcoindexApp/issues/11) try fixing ([16f8e4d](https://github.com/cnumr/EcoindexApp/commit/16f8e4d566abae29c98be2d84dbc0d6513b94de1))

### Features

- to prepare next version of collect ([0db8268](https://github.com/cnumr/EcoindexApp/commit/0db8268376decba0217639e432d7ba4bb36cb820))

# [0.2.0](https://github.com/cnumr/EcoindexApp/compare/0.1.7...0.2.0) (2024-10-04)

### Bug Fixes

- add try catch ([0e9a94c](https://github.com/cnumr/EcoindexApp/commit/0e9a94c74f59f5bc0f9f9a89d7a67221288bd935))
- alert errors ([583f12c](https://github.com/cnumr/EcoindexApp/commit/583f12ce0443d5b253730ce03d99864109761526))
- duplicate alert ([5394af6](https://github.com/cnumr/EcoindexApp/commit/5394af6c3a53dcf29dea9bb74a393eb1716531c6))
- errors on Node and NodeVersion handler ([f69b5cc](https://github.com/cnumr/EcoindexApp/commit/f69b5cc79f391fe21565b291f5e74358c46be4ba))
- type of MakerDMGConfig omits `appPath` ([4d75506](https://github.com/cnumr/EcoindexApp/commit/4d7550621b4f9765c119b83848f7f93d40b28e95))

### Features

- update `lighthouse-plugin-ecoindex` version ([0731be9](https://github.com/cnumr/EcoindexApp/commit/0731be9deffa3e6f48fbdb0462b91b7af581747c))

## [0.1.7](https://github.com/cnumr/EcoindexApp/compare/0.1.6...0.1.7) (2024-09-13)

### Features

- add creation folder if missing ([5b461e2](https://github.com/cnumr/EcoindexApp/commit/5b461e238a238ed41bc99803bc812b2177b3e611))
- change delay before check if update avalaible ([55408af](https://github.com/cnumr/EcoindexApp/commit/55408af65ff6c7a721605d8e3e9e41aaa0d38198))

## [0.1.6](https://github.com/cnumr/EcoindexApp/compare/0.1.5...0.1.6) (2024-09-11)

### Features

- better browser installation and verification (use plugin code) ([59523b6](https://github.com/cnumr/EcoindexApp/commit/59523b6440e6c36980c2be48e78ca3bab8eec130))

## [0.1.5](https://github.com/cnumr/EcoindexApp/compare/0.1.4...0.1.5) (2024-09-08)

### Bug Fixes

- fix problems of not ending initialization nouvelle initialisation de l'application [#2](https://github.com/cnumr/EcoindexApp/issues/2) ([eb2e01a](https://github.com/cnumr/EcoindexApp/commit/eb2e01a83beb241a39112c90aa423c72f66b3689))

### Features

- **localization:** add a missing translation ([0553520](https://github.com/cnumr/EcoindexApp/commit/0553520f28f15340f40bfa0770f127bd741b4fbc))

## [0.1.4](https://github.com/cnumr/EcoindexApp/compare/0.1.3...0.1.4) (2024-09-06)

### Bug Fixes

- error update plugin ([7d56ab3](https://github.com/cnumr/EcoindexApp/commit/7d56ab318dfbc07ba51319ab823747752d4ea7a2))

## [0.1.3](https://github.com/cnumr/EcoindexApp/compare/0.1.2...0.1.3) (2024-09-06)

### Bug Fixes

- browser test install nouvelle initialisation de l'application [#2](https://github.com/cnumr/EcoindexApp/issues/2) ([4f06661](https://github.com/cnumr/EcoindexApp/commit/4f0666143df26233aa3f711404d339a332986f5c))

### Features

- better errors handler nouvelle initialisation de l'application [#2](https://github.com/cnumr/EcoindexApp/issues/2) ([7facb42](https://github.com/cnumr/EcoindexApp/commit/7facb42dde69d18cb48f4e539c0586d018176216))

## [0.1.2](https://github.com/cnumr/EcoindexApp/compare/0.1.1...0.1.2) (2024-09-04)

### Features

- externalize hello window content in markdown ([9bcf366](https://github.com/cnumr/EcoindexApp/commit/9bcf366cec147166579ae29e2892ac1ce6455d67))

## [0.1.1](https://github.com/cnumr/EcoindexApp/compare/0.1.1-rc.4...0.1.1) (2024-09-03)

### Features

- better logger, enable Auto update [#4](https://github.com/cnumr/EcoindexApp/issues/4) ([692ec85](https://github.com/cnumr/EcoindexApp/commit/692ec8500d69e2ae88570d25bbbccb6e00b4f6e0))

## [0.1.1-rc.4](https://github.com/cnumr/EcoindexApp/compare/0.1.1-rc.3...0.1.1-rc.4) (2024-09-03)

### Bug Fixes

- error tag in release upload ([72cbd94](https://github.com/cnumr/EcoindexApp/commit/72cbd94561f04dac4d87618e7403143b67647ba7))

## [0.1.1-rc.3](https://github.com/cnumr/EcoindexApp/compare/0.1.1-rc.2...0.1.1-rc.3) (2024-09-03)

### Features

- activate enable Auto update [#4](https://github.com/cnumr/EcoindexApp/issues/4) ([f9563dd](https://github.com/cnumr/EcoindexApp/commit/f9563dd19bcede6479a9ad8d2f1e1f6cb01f1b2e))

## [0.1.1-rc.2](https://github.com/cnumr/EcoindexApp/compare/0.1.1-rc.1...0.1.1-rc.2) (2024-09-03)

### Bug Fixes

- fix build path ([de15c2f](https://github.com/cnumr/EcoindexApp/commit/de15c2f9de2b07b8087bf52414f8ea2a9991a441))
- fix repository path ([e1d695b](https://github.com/cnumr/EcoindexApp/commit/e1d695b0274a4f0699c596458827ce76ac47ceea))

## [0.1.1-rc.1](https://github.com/cnumr/EcoindexApp/compare/0.1.1-rc.0...0.1.1-rc.1) (2024-09-03)

### Bug Fixes

- workflow listener on tag ([3821532](https://github.com/cnumr/EcoindexApp/commit/3821532bf60e8fce1344e3455bac8e22b7d47c39))

## 0.1.1-rc.0 (2024-09-03)

### Bug Fixes

- change repo settings in `package.json` ([6429b43](https://github.com/cnumr/EcoindexApp/commit/6429b43deccf40fd8a63604a65971f8ded008050))

### Features

- migrate app on his own repository ([e9ebd28](https://github.com/cnumr/EcoindexApp/commit/e9ebd28db747c214fe4f4b543adfeb3384c0b8a8))

> **Moving repository and restart tag version.**

## [0.1.0](https://github.com/cnumr/lighthouse-plugin-ecoindex/compare/electron-v1.3.41...electron-v0.1.0) (2024-09-03)

### Features

- forcer la génération des json (qui sont mandatory) lors de l'export du statement/Déclaration environnemental [#53](https://github.com/cnumr/lighthouse-plugin-ecoindex/issues/53) ([e8664b2](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/e8664b28cac5f0fcc47f23bbd43bdf8eaf02d7a1))

## [1.3.41](https://github.com/cnumr/lighthouse-plugin-ecoindex/compare/electron-v1.3.40...electron-v1.3.41) (2024-09-01)

### Bug Fixes

- fix path for win32 Nouvelle initialisation de l'application [#47](https://github.com/cnumr/lighthouse-plugin-ecoindex/issues/47) ([a1b5f43](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/a1b5f4350919576068fe6e981bfe68a1b3612f7c))

### Features

- better handling npmDir for check rights and add to the consol component Nouvelle initialisation de l'application [#47](https://github.com/cnumr/lighthouse-plugin-ecoindex/issues/47) ([58920d0](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/58920d04a1bc21833cfe8b129cc4c1d96de60e36))

## [1.3.40](https://github.com/cnumr/lighthouse-plugin-ecoindex/compare/electron-v1.3.39...electron-v1.3.40) (2024-09-01)

### Bug Fixes

- add pupeeteer free version Nouvelle initialisation de l'application [#47](https://github.com/cnumr/lighthouse-plugin-ecoindex/issues/47) ([c1e163e](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/c1e163e9c7353892f9556daea9717b8c197599a7))

### Features

- change timer befor reload Nouvelle initialisation de l'application [#47](https://github.com/cnumr/lighthouse-plugin-ecoindex/issues/47) ([4ba1990](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/4ba1990ba37d2e7e9fe90d1dbb650b2c216979c4))

## [1.3.39](https://github.com/cnumr/lighthouse-plugin-ecoindex/compare/electron-v1.3.38...electron-v1.3.39) (2024-09-01)

### Features

- change puppeteer version ([cd45366](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/cd4536656483b6882fe254dad329ea03df21c16e))

## [1.3.38](https://github.com/cnumr/lighthouse-plugin-ecoindex/compare/electron-v1.3.37...electron-v1.3.38) (2024-08-31)

### Features

- try to fix puppeteer test version... Nouvelle initialisation de l'application [#47](https://github.com/cnumr/lighthouse-plugin-ecoindex/issues/47) ([b2cbb03](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/b2cbb03f31297413f753d761c17d68241f1d2ff0))

## [1.3.37](https://github.com/cnumr/lighthouse-plugin-ecoindex/compare/electron-v1.3.36...electron-v1.3.37) (2024-08-31)

### Features

- add new error type Nouvelle initialisation de l'application [#47](https://github.com/cnumr/lighthouse-plugin-ecoindex/issues/47) ([fe4b7af](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/fe4b7afc673d14bf4b43f07f2b5e1f615282d183))

## [1.3.36](https://github.com/cnumr/lighthouse-plugin-ecoindex/compare/electron-v1.3.35...electron-v1.3.36) (2024-08-31)

### Features

- add more browser to install Nouvelle initialisation de l'application [#47](https://github.com/cnumr/lighthouse-plugin-ecoindex/issues/47) ([b902c2a](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/b902c2accf18e47d4c4bf5fc0d6f6b859b8e2df4))
- baddlu handler errors returned Nouvelle initialisation de l'application [#47](https://github.com/cnumr/lighthouse-plugin-ecoindex/issues/47) ([52144cc](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/52144cc4f3d47a341151a6ac54144f7bbfe12e76))

## [1.3.35](https://github.com/cnumr/lighthouse-plugin-ecoindex/compare/electron-v1.3.34...electron-v1.3.35) (2024-08-31)

### Features

- better handling Browser error Nouvelle initialisation de l'application [#47](https://github.com/cnumr/lighthouse-plugin-ecoindex/issues/47) ([ed70a2a](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/ed70a2a9729687be4d5132ba71811fd053370f04))
- try fix not matching Puppeteer version Nouvelle initialisation de l'application [#47](https://github.com/cnumr/lighthouse-plugin-ecoindex/issues/47) ([eafa310](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/eafa310bf7426b247411d3b7ab1e329a42f19b23))

## [1.3.34](https://github.com/cnumr/lighthouse-plugin-ecoindex/compare/electron-v1.3.33...electron-v1.3.34) (2024-08-31)

### Features

- install browser Nouvelle initialisation de l'application [#47](https://github.com/cnumr/lighthouse-plugin-ecoindex/issues/47) ([96e287a](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/96e287a057944e3a0b66ca7f7d202c68c193eb8c))

## [1.3.33](https://github.com/cnumr/lighthouse-plugin-ecoindex/compare/electron-v1.3.32...electron-v1.3.33) (2024-08-31)

### Features

- try again Nouvelle initialisation de l'application [#47](https://github.com/cnumr/lighthouse-plugin-ecoindex/issues/47) ([1a9a422](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/1a9a42268118b82480836e06cc9542f89519be09))

## [1.3.32](https://github.com/cnumr/lighthouse-plugin-ecoindex/compare/electron-v1.3.31...electron-v1.3.32) (2024-08-31)

### Features

- try again Nouvelle initialisation de l'application [#47](https://github.com/cnumr/lighthouse-plugin-ecoindex/issues/47) ([363471d](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/363471dcd0fcc60999eeab0092f57289e52aa8dd))

## [1.3.31](https://github.com/cnumr/lighthouse-plugin-ecoindex/compare/electron-v1.3.30...electron-v1.3.31) (2024-08-31)

### Features

- try again Nouvelle initialisation de l'application [#47](https://github.com/cnumr/lighthouse-plugin-ecoindex/issues/47) ([3f4e810](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/3f4e81024f89936d539791c3d0ed30d320b3e1e0))

## [1.3.30](https://github.com/cnumr/lighthouse-plugin-ecoindex/compare/electron-v1.3.29...electron-v1.3.30) (2024-08-31)

### Features

- change user for chown Nouvelle initialisation de l'application [#47](https://github.com/cnumr/lighthouse-plugin-ecoindex/issues/47) ([be4a86c](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/be4a86cb2ebffd2fb241638e05e63df9eaddd194))

## [1.3.29](https://github.com/cnumr/lighthouse-plugin-ecoindex/compare/electron-v1.3.28...electron-v1.3.29) (2024-08-31)

### Bug Fixes

- reduce chown cmd Nouvelle initialisation de l'application [#47](https://github.com/cnumr/lighthouse-plugin-ecoindex/issues/47) ([74c53aa](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/74c53aada5fb101aee7432f13305089fa0989062))

### Features

- better display initialization datas in console Nouvelle initialisation de l'application [#47](https://github.com/cnumr/lighthouse-plugin-ecoindex/issues/47) ([7d53256](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/7d532562e10973e660727a88c4c3245a79d1b6fe))

## [1.3.28](https://github.com/cnumr/lighthouse-plugin-ecoindex/compare/electron-v1.3.27...electron-v1.3.28) (2024-08-31)

### Features

- better error handling errors Nouvelle initialisation de l'application [#47](https://github.com/cnumr/lighthouse-plugin-ecoindex/issues/47) ([7ecadf0](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/7ecadf0b8753a88a5c2274ce53a4019c86759b2f))

## [1.3.27](https://github.com/cnumr/lighthouse-plugin-ecoindex/compare/electron-v1.3.26...electron-v1.3.27) (2024-08-31)

### Bug Fixes

- baddly handling error on fixing rights Nouvelle initialisation de l'application [#47](https://github.com/cnumr/lighthouse-plugin-ecoindex/issues/47) ([6b4d89d](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/6b4d89ddd2654367a9fd018570ea9cdfec418db0))

## [1.3.26](https://github.com/cnumr/lighthouse-plugin-ecoindex/compare/electron-v1.3.25...electron-v1.3.26) (2024-08-31)

### Bug Fixes

- baddly handling error on fixing rights Nouvelle initialisation de l'application [#47](https://github.com/cnumr/lighthouse-plugin-ecoindex/issues/47) ([23d014a](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/23d014a1f37979ce9769b433f5ffc4b4b993ece1))

## [1.3.25](https://github.com/cnumr/lighthouse-plugin-ecoindex/compare/electron-v1.3.24...electron-v1.3.25) (2024-08-31)

### Bug Fixes

- baddly handling error on fixing rights Nouvelle initialisation de l'application [#47](https://github.com/cnumr/lighthouse-plugin-ecoindex/issues/47) ([b36195e](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/b36195e0a6015984fe1052c553a5a741140848cc))

## [1.3.24](https://github.com/cnumr/lighthouse-plugin-ecoindex/compare/electron-v1.3.23...electron-v1.3.24) (2024-08-31)

### Bug Fixes

- baddly handling error on fixing rights Nouvelle initialisation de l'application [#47](https://github.com/cnumr/lighthouse-plugin-ecoindex/issues/47) ([adb3fa4](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/adb3fa474a303e77cc685d75f2c1637828e89faa))

## [1.3.23](https://github.com/cnumr/lighthouse-plugin-ecoindex/compare/electron-v1.3.22...electron-v1.3.23) (2024-08-31)

### Bug Fixes

- not handling error on fixing rights Nouvelle initialisation de l'application [#47](https://github.com/cnumr/lighthouse-plugin-ecoindex/issues/47) ([d654098](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/d654098ea072c55015a5cf5859b98e885e63d309))

## [1.3.22](https://github.com/cnumr/lighthouse-plugin-ecoindex/compare/electron-v1.3.21...electron-v1.3.22) (2024-08-31)

### Bug Fixes

- win32 setup app not upload in release [#52](https://github.com/cnumr/lighthouse-plugin-ecoindex/issues/52) ([17802fb](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/17802fbfb1e5ccfff21ab392d513f646dd9e853a))

### Features

- change user rights on npm Nouvelle initialisation de l'application [#47](https://github.com/cnumr/lighthouse-plugin-ecoindex/issues/47) ([6d98c34](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/6d98c344b1e9d45837b9a43c3ac66c93323ad850))

## [1.3.21](https://github.com/cnumr/lighthouse-plugin-ecoindex/compare/electron-v1.3.20...electron-v1.3.21) (2024-08-30)

### Bug Fixes

- ajouter edit menu le copier / coller ne fonctionne pas [#50](https://github.com/cnumr/lighthouse-plugin-ecoindex/issues/50) ([6b6d6c8](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/6b6d6c8141f9db153cc596a726ba48fba4beccc4))

### Features

- quand le `lastWorkDir` n'est plus présent dans store, faire un fall back sur homeDir [#51](https://github.com/cnumr/lighthouse-plugin-ecoindex/issues/51) ([69888fb](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/69888fb1e03a2bbdcfa0f47d37fa377f4599d445))

## [1.3.20](https://github.com/cnumr/lighthouse-plugin-ecoindex/compare/electron-v1.3.19...electron-v1.3.20) (2024-08-29)

### Bug Fixes

- test error, must be on `win32` ([c2613db](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/c2613db3e9105ec84a763f284a2455aa93ab2e2c))
- test headless Puppeteer Browser only (coherent) Nouvelle initialisation de l'application [#47](https://github.com/cnumr/lighthouse-plugin-ecoindex/issues/47) ([cdaf9d9](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/cdaf9d9eeee5edef9b48ac8e9096932a517b383f))

## [1.3.19](https://github.com/cnumr/lighthouse-plugin-ecoindex/compare/electron-v1.3.18...electron-v1.3.19) (2024-08-29)

### Bug Fixes

- usage of external script file Nouvelle initialisation de l'application [#47](https://github.com/cnumr/lighthouse-plugin-ecoindex/issues/47) ([66f28ba](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/66f28baf2ba856a8108f054f769d4107e1f71579))

## [1.3.18](https://github.com/cnumr/lighthouse-plugin-ecoindex/compare/electron-v1.3.17...electron-v1.3.18) (2024-08-28)

### Bug Fixes

- lors de la collect avec JSON, s'il y a un espace, la mesure ne fonctionne pas [#49](https://github.com/cnumr/lighthouse-plugin-ecoindex/issues/49) ([0d75e4d](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/0d75e4ddbdbf97aeda3031352cf2e8a12c4778bb))

## [1.3.17](https://github.com/cnumr/lighthouse-plugin-ecoindex/compare/electron-v1.3.16...electron-v1.3.17) (2024-08-28)

### Features

- ajouter l'ouverture des logs depuis le menu `aide` [#48](https://github.com/cnumr/lighthouse-plugin-ecoindex/issues/48) ([6635948](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/663594846ae1b063235ab5e0c532e7084065c4af))

## [1.3.16](https://github.com/cnumr/lighthouse-plugin-ecoindex/compare/electron-v1.3.15...electron-v1.3.16) (2024-08-27)

### Bug Fixes

- prevent silent error if `.zshrc` file doesn't exist ([587042c](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/587042c1957cd18067c2d1127bf8f0336f0fcdeb))

### Features

- better handler ([074e59c](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/074e59ce740b237218f6f3d7fa84359213d17436))
- continue (add informations to datasFromHost) Nouvelle initialisation de l'application [#47](https://github.com/cnumr/lighthouse-plugin-ecoindex/issues/47) ([683c05a](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/683c05a41655a11d8f720bd2fe1f7e383724b8d4))
- continue (better handler of wait durring installation) Nouvelle initialisation de l'application [#47](https://github.com/cnumr/lighthouse-plugin-ecoindex/issues/47) ([e82b7b4](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/e82b7b4f7411a13acf574954ffcdd5651921dbb3))
- continue Nouvelle initialisation de l'application [#47](https://github.com/cnumr/lighthouse-plugin-ecoindex/issues/47) ([94fe42f](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/94fe42fa3a23127c45c1e21862ce0729a81f9617))
- continue Nouvelle initialisation de l'application [#47](https://github.com/cnumr/lighthouse-plugin-ecoindex/issues/47) ([cf99d8a](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/cf99d8a68e07cffbf1fd9bf725aeac42fab77642))
- continue Nouvelle initialisation de l'application [#47](https://github.com/cnumr/lighthouse-plugin-ecoindex/issues/47) ([f3d3a6f](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/f3d3a6ffd374078c22ed5b675380e3349948a18b))
- continue Nouvelle initialisation de l'application [#47](https://github.com/cnumr/lighthouse-plugin-ecoindex/issues/47) ([3a0988a](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/3a0988ae38c658da37e2824d15b1e57a606b71bf))
- continue Nouvelle initialisation de l'application [#47](https://github.com/cnumr/lighthouse-plugin-ecoindex/issues/47) ([32ec9b1](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/32ec9b1599129879d3cd9ec35dbb0f853054f7b4))
- continue Nouvelle initialisation de l'application [#47](https://github.com/cnumr/lighthouse-plugin-ecoindex/issues/47) ([bd3240f](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/bd3240f743e93079438b6c958f019bc1d7024290))
- continue Nouvelle initialisation de l'application [#47](https://github.com/cnumr/lighthouse-plugin-ecoindex/issues/47) ([21022c0](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/21022c03efcab87d36e446d9857223169d6fbc15))
- continue Nouvelle initialisation de l'application [#47](https://github.com/cnumr/lighthouse-plugin-ecoindex/issues/47) ([9452952](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/9452952fdc4c4580a8b984edc88540c31a2b5727))
- prepare new intialize Nouvelle initialisation de l'application [#47](https://github.com/cnumr/lighthouse-plugin-ecoindex/issues/47) ([770d60a](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/770d60a07697c0c9bdb5adb3e61592caea503ae0))

## [1.3.15](https://github.com/cnumr/lighthouse-plugin-ecoindex/compare/electron-v1.3.14...electron-v1.3.15) (2024-08-17)

### Bug Fixes

- Le bouton recharchement ne doit plus être afficher [#44](https://github.com/cnumr/lighthouse-plugin-ecoindex/issues/44) ([eea2489](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/eea24898f40ef1a5c56badae1f8291ffd2b10ea4))
- Le place holder n'a pas été rempli [#45](https://github.com/cnumr/lighthouse-plugin-ecoindex/issues/45) ([441e121](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/441e12171becc702c6c41bff0559a7790409d553))
- Le place holder n'a pas été rempli [#45](https://github.com/cnumr/lighthouse-plugin-ecoindex/issues/45) ([a9dfd9f](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/a9dfd9fac7503b7687beb74dea726ebe8968b031))
- typofix ([3dbe0bb](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/3dbe0bb6394ac9e240d2ee2643d9d76fa18d37f2))

### Features

- add ecoindex-js and ecoindex_reference inside the package to rm alert on assert json ([b8dcfe0](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/b8dcfe0e83cf49ef661d2089000ca0fb0a8202bb))

## [1.3.14](https://github.com/cnumr/lighthouse-plugin-ecoindex/compare/electron-v1.3.13...electron-v1.3.14) (2024-08-16)

### Features

- better workDir handle with stored value ([82880a3](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/82880a31d11ae2230a7324b757fe91739666da4c))
- updater can't work with electron-v tags ([ad2eab5](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/ad2eab562d80a402e5f238624661aa3881641639))

## [1.3.13](https://github.com/cnumr/lighthouse-plugin-ecoindex/compare/electron-v1.3.12...electron-v1.3.13) (2024-08-15)

### Features

- update... Enable Auto update [#40](https://github.com/cnumr/lighthouse-plugin-ecoindex/issues/40) ([74e6f9d](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/74e6f9d5bececdc9bb078759f81181ad5651dd43))

## [1.3.12](https://github.com/cnumr/lighthouse-plugin-ecoindex/compare/electron-v1.3.11...electron-v1.3.12) (2024-08-15)

### Features

- better release Enable Auto update [#40](https://github.com/cnumr/lighthouse-plugin-ecoindex/issues/40) ([1d56fc8](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/1d56fc840725069cf45cb918e930de9b5a3fb890))

## [1.3.11](https://github.com/cnumr/lighthouse-plugin-ecoindex/compare/electron-v1.3.10...electron-v1.3.11) (2024-08-15)

### Features

- use of update-electron-app and try to generate arm64/maos build ([d0bf6e1](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/d0bf6e1741c35cd25dd62da6fb86c6f73dc08072))

## [1.3.10](https://github.com/cnumr/lighthouse-plugin-ecoindex/compare/electron-v1.3.9...electron-v1.3.10) (2024-08-15)

### Features

- update things... Enable Auto update [#40](https://github.com/cnumr/lighthouse-plugin-ecoindex/issues/40) ([8a70aa3](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/8a70aa3aae238d0928bba1da22689089254c8fee))

## [1.3.9](https://github.com/cnumr/lighthouse-plugin-ecoindex/compare/electron-v1.3.8...electron-v1.3.9) (2024-08-14)

### Features

- udate translation ([e89bbda](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/e89bbdab2090abb7ab129d776562a95085aafda3))

## [1.3.8](https://github.com/cnumr/lighthouse-plugin-ecoindex/compare/electron-v1.3.7...electron-v1.3.8) (2024-08-14)

### Bug Fixes

- fix workDir empty Sauvegarder via `electron-store` [#41](https://github.com/cnumr/lighthouse-plugin-ecoindex/issues/41) ([db89495](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/db894952bb4182567d25c4e47516655382686133))

### Features

- fix error on Update Enable Auto update [#40](https://github.com/cnumr/lighthouse-plugin-ecoindex/issues/40) ([b7dbc82](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/b7dbc825f6081fb043b626b5a4b3ac6ebb6eadb2))

## [1.3.7](https://github.com/cnumr/lighthouse-plugin-ecoindex/compare/electron-v1.3.6...electron-v1.3.7) (2024-08-14)

### Bug Fixes

- roll-back ([8cae795](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/8cae7955b5e1cace62abfdf97bbda90bfecce95a))

## [1.3.6](https://github.com/cnumr/lighthouse-plugin-ecoindex/compare/electron-v1.3.5...electron-v1.3.6) (2024-08-14)

### Bug Fixes

- duplicate packg ([08903a9](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/08903a986d7b65aea1e0a935846e250929e6602f))

## [1.3.5](https://github.com/cnumr/lighthouse-plugin-ecoindex/compare/electron-v1.3.4...electron-v1.3.5) (2024-08-14)

### Bug Fixes

- bad test in CI ([687b409](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/687b40969687de53798f5fb109de457da777009f))

## [1.3.4](https://github.com/cnumr/lighthouse-plugin-ecoindex/compare/electron-v1.3.3...electron-v1.3.4) (2024-08-14)

### Bug Fixes

- bad NODE_ENV test ([8edc2bb](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/8edc2bb1074cb351a299b6e206447b50fc3e2623))

### Features

- language, change menu order ([53480fc](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/53480fc185df651ba6e903a253f3dc5f4771751b))
- Remove, change debug level on each use. Disable mainly all in production [#39](https://github.com/cnumr/lighthouse-plugin-ecoindex/issues/39) ([b83a7da](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/b83a7da9c785090bb57e0e7d8181155dd1aa3822))
- Sauvegarder via `electron-store` [#41](https://github.com/cnumr/lighthouse-plugin-ecoindex/issues/41) read/write workDir ([ef98599](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/ef985998513a9c290db13df30787b938dc67acea))
- save language and window pref Sauvegarder via `electron-store` [#41](https://github.com/cnumr/lighthouse-plugin-ecoindex/issues/41) ([789047d](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/789047dfd485b99f66e131ff80dc442751cc2e12))
- try making auto update... Enable Auto update [#40](https://github.com/cnumr/lighthouse-plugin-ecoindex/issues/40) ([c0e842f](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/c0e842f141b9b630880ea9ed19cc65404ebd8ad2))

## [1.3.3](https://github.com/cnumr/lighthouse-plugin-ecoindex/compare/electron-v1.3.2...electron-v1.3.3) (2024-08-12)

### Features

- add Checkbox ([3b4a671](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/3b4a6713bcdaf331755923e2406f285b41ce0c08))
- save window settings popin d'accueil [#27](https://github.com/cnumr/lighthouse-plugin-ecoindex/issues/27) ([c5dbd73](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/c5dbd7362c7925f38550900414a4d799bae8a3df))

## [1.3.2](https://github.com/cnumr/lighthouse-plugin-ecoindex/compare/electron-v1.3.1-rc.7...electron-v1.3.1) (2024-08-12)

### Bug Fixes

- try fix build error on linux ([4fa48a2](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/4fa48a26aa2c95567d9e22c8aa1ad88830eedfa1))
- typofix ([443ae60](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/443ae60dcec9038f73014bdedef9986435a1f997))

## [v1.3.1](https://github.com/cnumr/lighthouse-plugin-ecoindex/compare/electron-v1.3.1-rc.7...electron-v1.3.1) (2024-08-12)

### Bug Fixes

- try handling the end installation of plugin ([c2d03ff](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/c2d03ff6485e8f0e901cfcc457422df868d5c27b))

## [1.3.2](https://github.com/cnumr/lighthouse-plugin-ecoindex/compare/electron-v1.3.1...electron-v1.3.2) (2024-08-12)

### Bug Fixes

- typofix ([443ae60](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/443ae60dcec9038f73014bdedef9986435a1f997))

## [v1.3.2](https://github.com/cnumr/lighthouse-plugin-ecoindex/compare/electron-v1.3.1...electron-v1.3.2) (2024-08-12)

### Bug Fixes

- try fix build error on linux ([4fa48a2](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/4fa48a26aa2c95567d9e22c8aa1ad88830eedfa1))

## [1.3.2](https://github.com/cnumr/lighthouse-plugin-ecoindex/compare/electron-v1.3.1...electron-v1.3.2) (2024-08-12)

### Bug Fixes

- typofix ([443ae60](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/443ae60dcec9038f73014bdedef9986435a1f997))

## [v1.3.2](https://github.com/cnumr/lighthouse-plugin-ecoindex/compare/electron-v1.3.1...electron-v1.3.2) (2024-08-12)

### Bug Fixes

- try fix build error on linux ([4fa48a2](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/4fa48a26aa2c95567d9e22c8aa1ad88830eedfa1))

## [1.3.2](https://github.com/cnumr/lighthouse-plugin-ecoindex/compare/electron-v1.3.1...electron-v1.3.2) (2024-08-12)

### Bug Fixes

- typofix ([443ae60](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/443ae60dcec9038f73014bdedef9986435a1f997))

## [v1.3.2](https://github.com/cnumr/lighthouse-plugin-ecoindex/compare/electron-v1.3.1...electron-v1.3.2) (2024-08-12)

### Bug Fixes

- try fix build error on linux ([4fa48a2](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/4fa48a26aa2c95567d9e22c8aa1ad88830eedfa1))

## [1.3.2](https://github.com/cnumr/lighthouse-plugin-ecoindex/compare/electron-v1.3.1...electron-v1.3.2) (2024-08-12)

### Bug Fixes

- try fix build error on linux ([4fa48a2](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/4fa48a26aa2c95567d9e22c8aa1ad88830eedfa1))

## [1.3.1](https://github.com/cnumr/lighthouse-plugin-ecoindex/compare/electron-v1.3.1-rc.7...electron-v1.3.1) (2024-08-12)

### Bug Fixes

- try handling the end installation of plugin ([c2d03ff](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/c2d03ff6485e8f0e901cfcc457422df868d5c27b))

## [1.3.1-rc.7](https://github.com/cnumr/lighthouse-plugin-ecoindex/compare/electron-v1.3.1-rc.6...electron-v1.3.1-rc.7) (2024-08-12)

### Bug Fixes

- add a relaod button if freeze on install ([c431326](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/c4313260c1998ea41bd5002aeb731fb21051d384))
- plugin installer don't dispatch end and success event ([114ac88](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/114ac88e054de801494f2010718de734205b8955))

### Features

- installation browser and plugin silently ([3195b7c](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/3195b7c49e2cf89e9ec94e2f73fd5263d5b9789a))

## [1.3.1-rc.6](https://github.com/cnumr/lighthouse-plugin-ecoindex/compare/electron-v1.3.1-rc.5...electron-v1.3.1-rc.6) (2024-08-11)

### Features

- berrer handling plugin version and update, full electron ([889e50e](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/889e50ef48c08530097187f69a6a408a2c910a37))

## [1.3.1-rc.5](https://github.com/cnumr/lighthouse-plugin-ecoindex/compare/electron-v1.3.1-rc.4...electron-v1.3.1-rc.5) (2024-08-11)

### Bug Fixes

- better space between logo and title in header ([868514c](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/868514c4c0f5b707593295bbf79f82a3f736113e))
- change color of alertbox on datk mode Changer couleur des warns en Darkmode [#32](https://github.com/cnumr/lighthouse-plugin-ecoindex/issues/32) ([7212bb4](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/7212bb49fb685b99b2bedeb47e46a353e45fbc60))

### Features

- refactored, collect KO ([59b080d](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/59b080d4bf96ebc877f5e24ba4c9ced9fa57e842))

## [1.3.1-rc.4](https://github.com/cnumr/lighthouse-plugin-ecoindex/compare/electron-v1.3.1-rc.3...electron-v1.3.1-rc.4) (2024-08-10)

### Bug Fixes

- rm missing extraResources ([7ebc90b](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/7ebc90b03e4aa060436054d0076d0f29a2c45fa0))

## [1.3.1-rc.3](https://github.com/cnumr/lighthouse-plugin-ecoindex/compare/electron-v1.3.1-rc.2...electron-v1.3.1-rc.3) (2024-08-10)

### Bug Fixes

- uninstall lighthouse-plugin-ecoindex ([f210ba4](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/f210ba45ab1266b96ecae76e091c33a3d822e083))

## [1.3.1-rc.2](https://github.com/cnumr/lighthouse-plugin-ecoindex/compare/electron-v1.3.1-rc.1...electron-v1.3.1-rc.2) (2024-08-10)

### Bug Fixes

- try to fix hangup generation on GitHub ([fe0577d](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/fe0577dbc84d039126567a8313cb9194c8b87fab))

## [1.3.1-rc.1](https://github.com/cnumr/lighthouse-plugin-ecoindex/compare/electron-v1.3.1-rc.0...electron-v1.3.1-rc.1) (2024-08-10)

### Bug Fixes

- build error linux ([6f67abb](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/6f67abbbe2765f2a8719e3457472d33e722c9811))
- typofix and missing workflow_dispatch ([903dea5](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/903dea509a87dd6ea006dfbbb00d1e83499d8cb0))

## [1.3.1-rc.0](https://github.com/cnumr/lighthouse-plugin-ecoindex/compare/electron-v1.3.0...electron-v1.3.1-rc.0) (2024-08-10)

### Bug Fixes

- add missing translation ([1b394ed](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/1b394ed83c106ff9b9a9a5e85f34496be57eeb25))

### Features

- add custom background on installer DMG ([2237704](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/2237704e3bf2eeea3a2e28da6cfdc6359d6de444))
- add workflow to create tag on GitHub ([e9b9445](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/e9b94451574a1066a916aad9a12b7916d8f90370))
- change window Name ([a649ed6](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/a649ed62f78757d3c932b999edc113b08ce5d1d0))
- enable debug i18n only on DEV ([f763023](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/f76302391a6dc4c9631917f53cc0544ad815c2eb))
- refactoring ([0161796](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/01617968ebc28da51beba90f47ef56b512d1320a))
- rm creation release (tag) from GitHub, filter on push with tag electron ([2a711b0](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/2a711b0f673361e03a6b6189dd0ea9582beb5e89))
- starting switching using internal Electron node ([636200c](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/636200c3fe6b9ac674cec6f3676d6adf518cbcaa))
- try to use internal node and refactoring ([c53105b](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/c53105be4427393fb7a95a1a27b607101ea67c4c))

# [1.3.0](https://github.com/cnumr/lighthouse-plugin-ecoindex/compare/electron-v1.2.1-rc.28...electron-v1.3.0) (2024-08-08)

### Bug Fixes

- localization file well exported in packaged app ([e994b5d](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/e994b5d201a80839c1ab638aae3e9aaf7246669b))
- typofix ([c97df5e](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/c97df5eec9dae42786e19d9459d23139f1c9b0c8))

### Features

- add Dark mode detector on Splash ([d4a3ad3](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/d4a3ad3e03dcfb9ff7e52d1c0e28ec270d0af841))
- continue init renderer translation ([fd178ce](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/fd178ceeca37188adb640736037d7d2686b69e21))
- continue translate and fixing errors ([d2b8917](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/d2b8917a25da3bbf07ba0bb9768fdfe1e8d697c0))
- language in Splash window ok + babel to generate missing traductions ([92744c5](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/92744c50a4f4bd1ded57aea6f3af55743c189861))
- new translation menu and init i18n ([fde3549](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/fde354928b15ec834e4e674338f37517cacb2fe5))
- traduction ok on App, todo Hello 🎉 ([d201b2f](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/d201b2fc9bfa82ecce8aa8065c279e578154f730))
- transation continue (missing main to renderer switch) ([ef5907e](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/ef5907ea8043ff4f104ccfcb6f73bfa64c38b78c))
- translation done ([e45d681](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/e45d681b4fcfc000307521525353696ddc9491b8))
- translation ready ([e317dd3](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/e317dd3dbca608685a311d948608430d97e62dac))

## [1.2.1-rc.28](https://github.com/cnumr/lighthouse-plugin-ecoindex/compare/electron-v1.2.1-rc.27...electron-v1.2.1-rc.28) (2024-08-04)

### Features

- Install prose and change Hello window ([dca2db7](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/dca2db7082f1e5f299bd62c4989f87ca008a8d81))

## [1.2.1-rc.27](https://github.com/cnumr/lighthouse-plugin-ecoindex/compare/electron-v1.2.1-rc.26...electron-v1.2.1-rc.27) (2024-08-04)

### Bug Fixes

- error on linux with appdmg ([61043e2](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/61043e29542e8b2c25c9ab0c284cc5187768d003))

## [1.2.1-rc.26](https://github.com/cnumr/lighthouse-plugin-ecoindex/compare/electron-v1.2.1-rc.25...electron-v1.2.1-rc.26) (2024-08-04)

### Bug Fixes

- error on npm ci ([1e29fbf](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/1e29fbf90136fed367cb6424e00e52a9d86ebf9e))

## [1.2.1-rc.25](https://github.com/cnumr/lighthouse-plugin-ecoindex/compare/electron-v1.2.1-rc.24...electron-v1.2.1-rc.25) (2024-08-04)

### Bug Fixes

- Error: Cannot find module 'appdmg' ([d2cb8fe](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/d2cb8fe8bb950cab481691c64ada05ff64743f59))

## [1.2.1-rc.24](https://github.com/cnumr/lighthouse-plugin-ecoindex/compare/electron-v1.2.1-rc.23...electron-v1.2.1-rc.24) (2024-08-04)

## [1.2.1-rc.23](https://github.com/cnumr/lighthouse-plugin-ecoindex/compare/electron-v1.2.1-rc.22...electron-v1.2.1-rc.23) (2024-08-04)

## [1.2.1-rc.22](https://github.com/cnumr/lighthouse-plugin-ecoindex/compare/electron-v1.2.1-rc.21...electron-v1.2.1-rc.22) (2024-08-04)

## [1.2.1-rc.21](https://github.com/cnumr/lighthouse-plugin-ecoindex/compare/electron-v1.2.1-rc.20...electron-v1.2.1-rc.21) (2024-08-04)

## [1.2.1-rc.20](https://github.com/cnumr/lighthouse-plugin-ecoindex/compare/electron-v1.2.1-rc.19...electron-v1.2.1-rc.20) (2024-08-03)

### Bug Fixes

- restore missing make scripts ([14b8273](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/14b8273df8936c0048a4ec30b615bfdd767bad2d))

## [1.2.1-rc.19](https://github.com/cnumr/lighthouse-plugin-ecoindex/compare/electron-v1.2.1-rc.18...electron-v1.2.1-rc.19) (2024-08-03)

### Bug Fixes

- issue with `@vercel/webpack-asset-relocator-loader` see https://github.com/electron/forge/issues/3600 ([5c9b8b2](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/5c9b8b22c2dac1a3553ff53c78e420064fe1017c))

### Features

- splass screen popin d'accueil [#27](https://github.com/cnumr/lighthouse-plugin-ecoindex/issues/27) ([707284f](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/707284f95dedda4fbdee0ac55fceae2f44772bde))

## [1.2.1-rc.18](https://github.com/cnumr/lighthouse-plugin-ecoindex/compare/electron-v1.2.1-rc.17...electron-v1.2.1-rc.18) (2024-08-02)

### Bug Fixes

- listener on release is not dispatched ([bf2f2dc](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/bf2f2dcded44e557a6eecc09e08ecc5c172c6bcf))
- unset as draft ([1cb1eb4](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/1cb1eb4862adf12618fa9196fb8f5e88a1d766f1))

## [1.2.1-rc.17](https://github.com/cnumr/lighthouse-plugin-ecoindex/compare/electron-v1.2.1-rc.16...electron-v1.2.1-rc.17) (2024-08-02)

### Features

- --github.draft ([42bed7a](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/42bed7a3799fa058e451de611e9d4d92e48c4050))
- disabled input on `workflow_dispatch` ([97803ca](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/97803caaf76455a637c51767eb8377011e2869fa))
- unfilter listner on release ([32a4c5a](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/32a4c5a8a6f3fe57bffc904c89e8685c3abea683))

## [1.2.1-rc.16](https://github.com/cnumr/lighthouse-plugin-ecoindex/compare/electron-v1.2.1-rc.15...electron-v1.2.1-rc.16) (2024-08-02)

### Bug Fixes

- listener on release ([d6ee5af](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/d6ee5afc2bff4247f9a34abb39495ead1fe4447f))

### Features

- set prelease ([779ce3e](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/779ce3ecb9c7536d43e3a0f0fbdf0f325b24b5c0))

## [1.2.1-rc.15](https://github.com/cnumr/lighthouse-plugin-ecoindex/compare/electron-v1.2.1-rc.14...electron-v1.2.1-rc.15) (2024-08-02)

### Features

- publish mac localy and publish linux and Windows on Github (manually) ([14a4505](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/14a4505cb039c116d73fcc58dbf6f1d102d51e9b))

## [1.2.1-rc.14](https://github.com/cnumr/lighthouse-plugin-ecoindex/compare/electron-v1.2.1-rc.13...electron-v1.2.1-rc.14) (2024-08-02)

### Bug Fixes

- change path in `jaywcjlove/github-action-package` ([0b28c17](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/0b28c1725961e5f0fc992a1b715db7e6f7b2111f))

## [1.2.1-rc.13](https://github.com/cnumr/lighthouse-plugin-ecoindex/compare/electron-v1.2.1-rc.12...electron-v1.2.1-rc.13) (2024-08-02)

### Features

- change reading package.json ([ddfd5f8](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/ddfd5f8d56e10199bf90eb394e739580f3c2138b))

## [1.2.1-rc.12](https://github.com/cnumr/lighthouse-plugin-ecoindex/compare/electron-v1.2.1-rc.11...electron-v1.2.1-rc.12) (2024-08-02)

### Bug Fixes

- Relase githubaction ([91662e6](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/91662e6807e913e6c96af95b701e517c13b4bc73))

## [1.2.1-rc.11](https://github.com/cnumr/lighthouse-plugin-ecoindex/compare/electron-v1.2.1-rc.10...electron-v1.2.1-rc.11) (2024-08-02)

### Features

- try build on github ([bc2292d](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/bc2292d9fc2b2269a4b93e6ea2b44edb71f22d99))

## [1.2.1-rc.10](https://github.com/cnumr/lighthouse-plugin-ecoindex/compare/electron-v1.2.1-rc.9...electron-v1.2.1-rc.10) (2024-08-02)

### Features

- run publish on GitHub action, trying to fix appdmg ([82e0a5e](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/82e0a5e90114515cff3a5aed4876c373dd647367))

## [1.2.1-rc.9](https://github.com/cnumr/lighthouse-plugin-ecoindex/compare/electron-v1.2.1-rc.8...electron-v1.2.1-rc.9) (2024-08-02)

### Features

- trying to fix `appdmg` error ([b17f93c](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/b17f93cf9bd6cffdf04baa1029d9d5d916e547a9))

## [1.2.1-rc.8](https://github.com/cnumr/lighthouse-plugin-ecoindex/compare/electron-v1.2.1-rc.7...electron-v1.2.1-rc.8) (2024-08-02)

### Features

- build on GitHub, tryning to fix appdmg ([2179f40](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/2179f40dd8fa775e129bdfc5de25ed5f5f0fdc3c))

## [1.2.1-rc.7](https://github.com/cnumr/lighthouse-plugin-ecoindex/compare/electron-v1.2.1-rc.6...electron-v1.2.1-rc.7) (2024-08-02)

### Features

- run publish on GitHub Action, trying to fix appdmg error ([126e89f](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/126e89fe15a4e97db7a3d9d7705480c0056254f5))

## [1.2.1-rc.6](https://github.com/cnumr/lighthouse-plugin-ecoindex/compare/electron-v1.2.1-rc.5...electron-v1.2.1-rc.6) (2024-08-02)

### Features

- try to fix `Running make command [FAILED: Cannot find module 'appdmg'` ([406d7ed](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/406d7ed371279cbe620c8dc50c91606d0eba18a9))

## [1.2.1-rc.5](https://github.com/cnumr/lighthouse-plugin-ecoindex/compare/electron-v1.2.1-rc.4...electron-v1.2.1-rc.5) (2024-08-02)

### Features

- publish on Gtihuh action, try fixing Cannot find module 'appdmg' ([f441c61](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/f441c6174e582110e9de3daa4abfd5cd781b7ae2))

## [1.2.1-rc.4](https://github.com/cnumr/lighthouse-plugin-ecoindex/compare/electron-v1.2.1-rc.3...electron-v1.2.1-rc.4) (2024-08-02)

### Features

- try with external file ([2f599b9](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/2f599b91b2d4ec06ca16f3683a786722bd9b2ab4))

## [1.2.1-rc.3](https://github.com/cnumr/lighthouse-plugin-ecoindex/compare/electron-v1.2.1-rc.2...electron-v1.2.1-rc.3) (2024-08-02)

### Bug Fixes

- typofix ([b052d2f](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/b052d2ff883ee2c178e5f57cbd171ab1f94691a3))

## [1.2.1-rc.2](https://github.com/cnumr/lighthouse-plugin-ecoindex/compare/electron-v1.2.1-rc.1...electron-v1.2.1-rc.2) (2024-08-02)

### Features

- Create MacOS certs ([3e5ff7b](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/3e5ff7b241737a800e041871d772b220f562bd5e))

## [1.2.1-rc.1](https://github.com/cnumr/lighthouse-plugin-ecoindex/compare/electron-v1.2.1-rc.0...electron-v1.2.1-rc.1) (2024-08-02)

### Features

- try... ([04a67c7](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/04a67c756d6cae37ef490de375c580aa1f85c346))

## [1.2.1-rc.0](https://github.com/cnumr/lighthouse-plugin-ecoindex/compare/electron-v1.2.0...electron-v1.2.1-rc.0) (2024-08-02)

### Bug Fixes

- fix need of env-cmd on CI ([b46a278](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/b46a27800753e090c82849903c83abbe8c33cc8a))
- wrong display token ([63c9d43](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/63c9d4368ebb0f5ffeaab558bb0b606c58b2be5e))

# [1.2.0](https://github.com/cnumr/lighthouse-plugin-ecoindex/compare/electron-v1.1.0...electron-v1.2.0) (2024-08-02)

### Features

- try run publish on ci ([868bf5f](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/868bf5f2eeba944972e6a4a0de13b3510af7c89a))

# [1.1.0](https://github.com/cnumr/lighthouse-plugin-ecoindex/compare/electron-v1.0.1-rc.16...electron-v1.1.0) (2024-08-02)

### Features

- display version app and url ([b2507fa](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/b2507fa972398d28a2f1c0d7c230d15f4c75783e))
- release on GitHub action ([cfb2113](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/cfb211381342b0d704dd8b93d98e58571ea065c2))

## [1.0.1-rc.16](https://github.com/cnumr/lighthouse-plugin-ecoindex/compare/electron-v1.0.1-rc.15...electron-v1.0.1-rc.16) (2024-08-01)

### Bug Fixes

- loading to fast before ask NodeDir + Start fixing autoUpdater ([2b0d1b3](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/2b0d1b36a104c4665e2e941e111d63fa380799d4))
- wrong path when as space [#26](https://github.com/cnumr/lighthouse-plugin-ecoindex/issues/26) ([96e7856](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/96e7856a941d2f3d04033459cdad4e8f041ae067))

### Features

- init new updater ([e606761](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/e606761fb1625a49cc2e452279d14c3901f8802b))

## [1.0.1-rc.15](https://github.com/cnumr/lighthouse-plugin-ecoindex/compare/electron-v1.0.1-rc.14...electron-v1.0.1-rc.15) (2024-08-01)

### Bug Fixes

- bad import ([f2b804d](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/f2b804d0096ce7838010253df5310434fa8a9b1a))
- typo fix ([ef13635](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/ef136354981728cdba2db5af8ce7fd01a6758119))
- typofix ([a519357](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/a5193577f627fc652510427851e65a17f1e1e06e))

### Features

- better page size ([4cba2f1](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/4cba2f1193e66ee8bd9367783c22f778e1a7ee7e))
- finish open report ([fcdcf63](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/fcdcf63fb276f7a5a3729d13757c3aa635e93a6c))
- get path compatible with darwin, linux, win32 ([ccc3edf](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/ccc3edf1aeb137108e0186f7d179935c0301e5da))
- getDetails to used in table ([906e7e2](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/906e7e2ffbfc8a4832502d983e11a8c06f8dbf1d))
- started open report ([0758e52](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/0758e52d53e6c4a27479cc84c126f473a608e50f))

## [1.0.1-rc.14](https://github.com/cnumr/lighthouse-plugin-ecoindex/compare/electron-v1.0.1-rc.13...electron-v1.0.1-rc.14) (2024-07-31)

### Features

- add missing cmd ([eed718d](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/eed718d174b5be91014afa6cca8d404e95d251d5))
- better handling process ([f8a46ec](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/f8a46ec7b020aceddaddf6e0b538990635c1dbe7))
- factorization and remove \_getHostInformation ([52d1220](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/52d1220c2ae748b9f2f80bab8d972a5db3e02419))
- fix script to run more silently and with mutiple actions ([b67ff22](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/b67ff2206512f8582840d8bc3b85aea95cb9f927))
- handler mesures on win32 ([d99d1de](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/d99d1ded1b4cf2c841de7bec7e476de396abaa41))
- set path and bat for win32 [#28](https://github.com/cnumr/lighthouse-plugin-ecoindex/issues/28) ([bb64108](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/bb641086a25c3157b65e2475cc0bab715e6d8615))

## [1.0.1-rc.13](https://github.com/cnumr/lighthouse-plugin-ecoindex/compare/electron-v1.0.1-rc.12...electron-v1.0.1-rc.13) (2024-07-28)

### Features

- (main) refactorization of code ([1bf8814](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/1bf881486d85953d944d419eff110101edf7705e))
- design side, refactorisation and better design ([ae862a1](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/ae862a13544f4617a90567f32335622ffc645a81))

## [1.0.1-rc.12](https://github.com/cnumr/lighthouse-plugin-ecoindex/compare/electron-v1.0.1-rc.11...electron-v1.0.1-rc.12) (2024-07-27)

### Features

- generate exe filename with arch on squirrel forge publish Windows [#28](https://github.com/cnumr/lighthouse-plugin-ecoindex/issues/28) ([4a78eb9](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/4a78eb9ed934141b5c0cc1258a089c2616a27ee7))
- prepare script for win32 forge publish Windows [#28](https://github.com/cnumr/lighthouse-plugin-ecoindex/issues/28) ([b69f2be](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/b69f2be0d4cbda5b33ee01cc63699349d28291fe))

## [1.0.1-rc.11](https://github.com/cnumr/lighthouse-plugin-ecoindex/compare/electron-v1.0.1-rc.10...electron-v1.0.1-rc.11) (2024-07-26)

### Bug Fixes

- export on x64 for forge publish Windows [#28](https://github.com/cnumr/lighthouse-plugin-ecoindex/issues/28) ([8256ca2](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/8256ca2230c8f7c06f1fb47a9cd29beb947926f2))

## [1.0.1-rc.10](https://github.com/cnumr/lighthouse-plugin-ecoindex/compare/electron-v1.0.1-rc.9...electron-v1.0.1-rc.10) (2024-07-26)

### Bug Fixes

- forget to update release-ti fot forge publish Windows [#28](https://github.com/cnumr/lighthouse-plugin-ecoindex/issues/28) ([f4ca7af](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/f4ca7af90807a9cbbbb934ec05839c4ddeae49a0))

## [1.0.1-rc.9](https://github.com/cnumr/lighthouse-plugin-ecoindex/compare/electron-v1.0.1-rc.8...electron-v1.0.1-rc.9) (2024-07-26)

### Features

- forge publish Windows [#28](https://github.com/cnumr/lighthouse-plugin-ecoindex/issues/28) ([1442b78](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/1442b785f4821f908a7ad7169b972a0d3cf0946c))

## [1.0.1-rc.8](https://github.com/cnumr/lighthouse-plugin-ecoindex/compare/electron-v1.0.1-rc.7...electron-v1.0.1-rc.8) (2024-07-25)

### Features

- add help link to documentation ([5ba3958](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/5ba39583ce3aad99365d31d30b40a31e8aaea365))
- dark mode handler ([f70a91e](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/f70a91eb84d08a58b401662b0993ef120bfbd862))
- force update of plugin at startup [#30](https://github.com/cnumr/lighthouse-plugin-ecoindex/issues/30) ([f55f286](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/f55f286aab3b87b831dc5dceb96d71e2a8863576))
- init force update plugin update ([43c238a](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/43c238a51edcb23526c1684913e618f71b1ffee4))

## [1.0.1-rc.7](https://github.com/cnumr/lighthouse-plugin-ecoindex/compare/electron-v1.0.1-rc.6...electron-v1.0.1-rc.7) (2024-07-24)

### Bug Fixes

- error config for `update-electron-app` ([a6a38a5](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/a6a38a50043b6c9ef0dbfa6e3143dcf862cfb95f))

## [1.0.1-rc.6](https://github.com/cnumr/lighthouse-plugin-ecoindex/compare/electron-v1.0.1-rc.5...electron-v1.0.1-rc.6) (2024-07-24)

### Features

- display feed URL ([ea53784](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/ea537848dbd9671c537c9f812b82af9decce600c))

## [1.0.1-rc.5](https://github.com/cnumr/lighthouse-plugin-ecoindex/compare/electron-v1.0.1-rc.4...electron-v1.0.1-rc.5) (2024-07-24)

### Features

- switch to `update-electron-app` ([aa78a47](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/aa78a478ae327cffcddd037124a041b3364eef57))

## [1.0.1-rc.4](https://github.com/cnumr/lighthouse-plugin-ecoindex/compare/electron-v1.0.1-rc.3...electron-v1.0.1-rc.4) (2024-07-24)

### Bug Fixes

- handle error on node version not implemented ([c350fad](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/c350faddc426763bb7809f82b91a0e10a0fa0f94))

## [1.0.1-rc.3](https://github.com/cnumr/lighthouse-plugin-ecoindex/compare/electron-v1.0.1-rc.2...electron-v1.0.1-rc.3) (2024-07-24)

### Bug Fixes

- error not catch on chech node version (error when no node installed) ([d3113e5](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/d3113e5be877a194a2b10813f44f44028e9f4fa3))

## [1.0.1-rc.2](https://github.com/cnumr/lighthouse-plugin-ecoindex/compare/electron-v1.0.1-rc.1...electron-v1.0.1-rc.2) (2024-07-22)

### Features

- add auto update (to try) ([e06d0d9](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/e06d0d90f04ffc34ddadc138c23d371ac38e35e7))

## [1.0.1-rc.1](https://github.com/cnumr/lighthouse-plugin-ecoindex/compare/electron-v1.0.1-rc.0...electron-v1.0.1-rc.1) (2024-07-22)

### Features

- clean before upload ([1d816cb](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/1d816cb565d03d6c69ad41b20e56eb34ca726938))

## [1.0.1-rc.0](https://github.com/cnumr/lighthouse-plugin-ecoindex/compare/electron-v1.0.0...electron-v1.0.1-rc.0) (2024-07-22)

# [1.0.0](https://github.com/cnumr/lighthouse-plugin-ecoindex/compare/electron-v1.0.0-rc.0...electron-v1.0.0) (2024-07-22)

# [v1.0.0](https://github.com/cnumr/lighthouse-plugin-ecoindex/compare/electron-v1.0.0-rc.0...electron-v1.0.0) (2024-07-22)

### Bug Fixes

- change assets path ([8d90167](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/8d90167fcfaeb89a1e694f00cf3aad3407ce11c7))
- no increment version in package.json ([6c67f57](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/6c67f572040920e234feeb65242abc96039cf080))

# [1.0.0](https://github.com/cnumr/lighthouse-plugin-ecoindex/compare/4.0.2...electron-v1.0.0-rc.0) (2024-07-22)

### Bug Fixes

- change assets path ([8d90167](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/8d90167fcfaeb89a1e694f00cf3aad3407ce11c7))
- no increment version in package.json ([6c67f57](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/6c67f572040920e234feeb65242abc96039cf080))

# [v1.0.0-rc.0](https://github.com/cnumr/lighthouse-plugin-ecoindex/compare/4.0.2...electron-v1.0.0-rc.0) (2024-07-22)

### Bug Fixes

- continue and END ([823496f](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/823496f10dccddc1440e187da636921b02a69dd0))
- continue... ([261a84d](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/261a84d777984b6134ef6202e11ca7af1b5fd0ca))
- fix some error on Node Path ([1f64af6](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/1f64af63f01ff94c876a2ee3ca68724551f0a628))
- fix version and auto update ([883fb23](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/883fb23a4944c80c376cfad73b32802e77681349))
- import in plugins ([8487a4e](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/8487a4ecea4675a778c4a0c6018a5b596b096bf1))
- nodeDir path error ([68f9618](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/68f9618849bfea72d57390c98347f28461b87fd5))
- not working ([d80f84e](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/d80f84efb29fca3c4eae6b61627737cdc7eec50e))

### Features

- add alert plugin and Node no instaled ([2cdd51f](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/2cdd51fcb110c7d5b04b5d3cea35d8ae82197e26))
- add contact email ([3755867](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/37558673cba274a159e24dad0278bb7881e622ca))
- add DarkMode ([8fd991d](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/8fd991d11f76ccc7c32a11af5343c1ccb18f9d2e))
- add dev button ([fd9949b](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/fd9949bfe2eddf2df63b252affa090e1fbfe0690))
- add release-it ([530f7e7](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/530f7e7d36107bae5ac829d9c132560fda70ed88))
- add sender message to console log in front to help debug ([ba85341](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/ba8534199eba569ad509abbbbc867eeedda2870f))
- best design ([30cca1e](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/30cca1e79045f326f6cf4b1df927f07dc1a63c8f))
- collect ([cd0f068](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/cd0f068d6bb5200dc4f0a8e9bc79f75deb57ca47))
- continue JSON ([aac60c2](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/aac60c2c69d50c1c05650b798e5b462ad1c58a61))
- continue Json pan ([f5fc244](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/f5fc2449c40d345719aebc7a7b5a34917aef9df8))
- electron ([1679660](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/16796603d8083bae91f358f2bdce1905a3f7aa17))
- electron app ([7926172](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/79261720c6ed474b503f221f3a0c4a65c6d05ee1))
- electron, ne marche pas ([0c300d9](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/0c300d95a9063378dfb64d77148fbc8d6a881d4c))
- electron... ([5ecc8ca](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/5ecc8caaba51dab0bc9c2cf8371eb44302fe6525))
- export DMG ([3441ddd](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/3441ddd285189985ff2470a20ee19ef28882ff23))
- few changes ([8d3536b](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/8d3536b176379de8949c522e73c0511c821688fc))
- getHomeDir and cleanLogString ([966a144](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/966a144bc85c801a6c90edc373d35f44abf426d9))
- icon ?? ([307b46f](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/307b46fa84c2f66bf08a57609ce0342f372721c4))
- initiate I/O json and mesure ([80daa71](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/80daa71037dd522aebb5e7dcb7f7fdd8bf8c0cc5))
- JSON I/O and mesure OK ([fc565d1](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/fc565d13c875efd99cba47a252944ca23f832dcb))
- log ok ([2f29ead](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/2f29ead629da37c4622f45b0c1e52c92f956d97f))
- logStream ([d67d246](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/d67d24688f4bdb7c51ea4af1315cda59930aec23))
- memory dirs ([d941ef2](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/d941ef223a8f2ccc4210a4c06aa292befc4e8da0))
- new design ([0d273e5](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/0d273e5837f9d2f505f6205c6f3a14a2f519946a))
- new design ([b6db2c3](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/b6db2c3c677ce14e628efd5146cb12ef8252c862))
- new electron app ([b4b2d6d](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/b4b2d6dec4c6558d6caf51f55ae149b022949cc5))
- not working install plugin ([8bd0a65](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/8bd0a659bd017554333bba28d79c8fd8ae53ec39))
- ok for now ([715aabe](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/715aabe1ef7cf48b28d339a83a7895ad3f1019a7))
- ok local ([befa30e](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/befa30eb95e2288f097dd646b9e25b3e5c6c64f7))
- ok local and builded ([16959d3](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/16959d3f25483816e491bf4fdb3a3938f46831e0))
- prepare json tab ([6e82ace](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/6e82aceb8cd678f4956fa7fab5b8f75e92f4eb57))
- prepare update JSON ([fca263e](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/fca263ee7833052ec43f0efda5a09d8cc8a526e1))
- reactivate the puppeteer installation ([04eaf9a](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/04eaf9a994850e77d1eac56ba47f162032c867da))
- report ([fad7d89](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/fad7d89c7a54e0777978a8efeda011494b9849c1))
- save/read/reload Json... ([d16f66c](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/d16f66ce7fa4d5f0f1a953b63d719a5ae8e6dd6f))
- send data to App.tsx ([955a00a](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/955a00ace50efd8397cb49023933e08843a4cc8a))
- simple mesure done ([32ea70d](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/32ea70d3e4275c3eb1c2f69d1c54526263cdead8))
- simple Mesure OK ([090b905](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/090b905857364e320014cf2f3200af427e81776e))
- temporary commit ([f128f0e](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/f128f0ee7ff0148c4cb653876f3277b5edfea4d6))
- typo and design ([4e08a0e](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/4e08a0eecde60968550ee7deb3e2be6d6b3c6dfe))
- update jsondata : OK ([f0d819c](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/f0d819c3538b72f9a19b307fa1381ccaa7608bb6))
- update release-it configuration ([c87cdae](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/c87cdae5a4b62e88a1d215573c4faca1e6a77865))
- use script to fill nodeDir ([fd4c761](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/fd4c761e612140899e37b8d231ac1e6708bcdfa2))
- version checker done ([0055ca9](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/0055ca90af3453e9bc903ff449dfde364cf60ad9))
- workdir ok ([5e86a2c](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/5e86a2c87f0ea9a45453611ac70e81d86801a1cf))

# [1.0.0-rc.0](https://github.com/cnumr/lighthouse-plugin-ecoindex/compare/4.0.2...electron-v1.0.0-rc.0) (2024-07-22)

### Bug Fixes

- change assets path ([8d90167](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/8d90167fcfaeb89a1e694f00cf3aad3407ce11c7))

# [v1.0.0-rc.0](https://github.com/cnumr/lighthouse-plugin-ecoindex/compare/4.0.2...electron-v1.0.0-rc.0) (2024-07-22)

### Bug Fixes

- continue and END ([823496f](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/823496f10dccddc1440e187da636921b02a69dd0))
- continue... ([261a84d](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/261a84d777984b6134ef6202e11ca7af1b5fd0ca))
- fix some error on Node Path ([1f64af6](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/1f64af63f01ff94c876a2ee3ca68724551f0a628))
- fix version and auto update ([883fb23](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/883fb23a4944c80c376cfad73b32802e77681349))
- import in plugins ([8487a4e](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/8487a4ecea4675a778c4a0c6018a5b596b096bf1))
- nodeDir path error ([68f9618](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/68f9618849bfea72d57390c98347f28461b87fd5))
- not working ([d80f84e](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/d80f84efb29fca3c4eae6b61627737cdc7eec50e))

### Features

- add alert plugin and Node no instaled ([2cdd51f](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/2cdd51fcb110c7d5b04b5d3cea35d8ae82197e26))
- add contact email ([3755867](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/37558673cba274a159e24dad0278bb7881e622ca))
- add DarkMode ([8fd991d](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/8fd991d11f76ccc7c32a11af5343c1ccb18f9d2e))
- add dev button ([fd9949b](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/fd9949bfe2eddf2df63b252affa090e1fbfe0690))
- add release-it ([530f7e7](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/530f7e7d36107bae5ac829d9c132560fda70ed88))
- add sender message to console log in front to help debug ([ba85341](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/ba8534199eba569ad509abbbbc867eeedda2870f))
- best design ([30cca1e](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/30cca1e79045f326f6cf4b1df927f07dc1a63c8f))
- collect ([cd0f068](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/cd0f068d6bb5200dc4f0a8e9bc79f75deb57ca47))
- continue JSON ([aac60c2](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/aac60c2c69d50c1c05650b798e5b462ad1c58a61))
- continue Json pan ([f5fc244](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/f5fc2449c40d345719aebc7a7b5a34917aef9df8))
- electron ([1679660](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/16796603d8083bae91f358f2bdce1905a3f7aa17))
- electron app ([7926172](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/79261720c6ed474b503f221f3a0c4a65c6d05ee1))
- electron, ne marche pas ([0c300d9](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/0c300d95a9063378dfb64d77148fbc8d6a881d4c))
- electron... ([5ecc8ca](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/5ecc8caaba51dab0bc9c2cf8371eb44302fe6525))
- export DMG ([3441ddd](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/3441ddd285189985ff2470a20ee19ef28882ff23))
- few changes ([8d3536b](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/8d3536b176379de8949c522e73c0511c821688fc))
- getHomeDir and cleanLogString ([966a144](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/966a144bc85c801a6c90edc373d35f44abf426d9))
- icon ?? ([307b46f](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/307b46fa84c2f66bf08a57609ce0342f372721c4))
- initiate I/O json and mesure ([80daa71](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/80daa71037dd522aebb5e7dcb7f7fdd8bf8c0cc5))
- JSON I/O and mesure OK ([fc565d1](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/fc565d13c875efd99cba47a252944ca23f832dcb))
- log ok ([2f29ead](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/2f29ead629da37c4622f45b0c1e52c92f956d97f))
- logStream ([d67d246](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/d67d24688f4bdb7c51ea4af1315cda59930aec23))
- memory dirs ([d941ef2](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/d941ef223a8f2ccc4210a4c06aa292befc4e8da0))
- new design ([0d273e5](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/0d273e5837f9d2f505f6205c6f3a14a2f519946a))
- new design ([b6db2c3](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/b6db2c3c677ce14e628efd5146cb12ef8252c862))
- new electron app ([b4b2d6d](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/b4b2d6dec4c6558d6caf51f55ae149b022949cc5))
- not working install plugin ([8bd0a65](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/8bd0a659bd017554333bba28d79c8fd8ae53ec39))
- ok for now ([715aabe](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/715aabe1ef7cf48b28d339a83a7895ad3f1019a7))
- ok local ([befa30e](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/befa30eb95e2288f097dd646b9e25b3e5c6c64f7))
- ok local and builded ([16959d3](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/16959d3f25483816e491bf4fdb3a3938f46831e0))
- prepare json tab ([6e82ace](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/6e82aceb8cd678f4956fa7fab5b8f75e92f4eb57))
- prepare update JSON ([fca263e](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/fca263ee7833052ec43f0efda5a09d8cc8a526e1))
- reactivate the puppeteer installation ([04eaf9a](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/04eaf9a994850e77d1eac56ba47f162032c867da))
- report ([fad7d89](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/fad7d89c7a54e0777978a8efeda011494b9849c1))
- save/read/reload Json... ([d16f66c](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/d16f66ce7fa4d5f0f1a953b63d719a5ae8e6dd6f))
- send data to App.tsx ([955a00a](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/955a00ace50efd8397cb49023933e08843a4cc8a))
- simple mesure done ([32ea70d](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/32ea70d3e4275c3eb1c2f69d1c54526263cdead8))
- simple Mesure OK ([090b905](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/090b905857364e320014cf2f3200af427e81776e))
- temporary commit ([f128f0e](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/f128f0ee7ff0148c4cb653876f3277b5edfea4d6))
- typo and design ([4e08a0e](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/4e08a0eecde60968550ee7deb3e2be6d6b3c6dfe))
- update jsondata : OK ([f0d819c](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/f0d819c3538b72f9a19b307fa1381ccaa7608bb6))
- update release-it configuration ([c87cdae](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/c87cdae5a4b62e88a1d215573c4faca1e6a77865))
- use script to fill nodeDir ([fd4c761](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/fd4c761e612140899e37b8d231ac1e6708bcdfa2))
- version checker done ([0055ca9](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/0055ca90af3453e9bc903ff449dfde364cf60ad9))
- workdir ok ([5e86a2c](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/5e86a2c87f0ea9a45453611ac70e81d86801a1cf))

# [1.0.0-rc.0](https://github.com/cnumr/lighthouse-plugin-ecoindex/compare/4.0.2...electron-v1.0.0-rc.0) (2024-07-22)

### Bug Fixes

- change assets path ([8d90167](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/8d90167fcfaeb89a1e694f00cf3aad3407ce11c7))

# [v1.0.0-rc.0](https://github.com/cnumr/lighthouse-plugin-ecoindex/compare/4.0.2...electron-v1.0.0-rc.0) (2024-07-22)

### Bug Fixes

- continue and END ([823496f](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/823496f10dccddc1440e187da636921b02a69dd0))
- continue... ([261a84d](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/261a84d777984b6134ef6202e11ca7af1b5fd0ca))
- fix some error on Node Path ([1f64af6](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/1f64af63f01ff94c876a2ee3ca68724551f0a628))
- fix version and auto update ([883fb23](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/883fb23a4944c80c376cfad73b32802e77681349))
- import in plugins ([8487a4e](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/8487a4ecea4675a778c4a0c6018a5b596b096bf1))
- nodeDir path error ([68f9618](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/68f9618849bfea72d57390c98347f28461b87fd5))
- not working ([d80f84e](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/d80f84efb29fca3c4eae6b61627737cdc7eec50e))

### Features

- add alert plugin and Node no instaled ([2cdd51f](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/2cdd51fcb110c7d5b04b5d3cea35d8ae82197e26))
- add contact email ([3755867](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/37558673cba274a159e24dad0278bb7881e622ca))
- add DarkMode ([8fd991d](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/8fd991d11f76ccc7c32a11af5343c1ccb18f9d2e))
- add dev button ([fd9949b](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/fd9949bfe2eddf2df63b252affa090e1fbfe0690))
- add release-it ([530f7e7](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/530f7e7d36107bae5ac829d9c132560fda70ed88))
- add sender message to console log in front to help debug ([ba85341](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/ba8534199eba569ad509abbbbc867eeedda2870f))
- best design ([30cca1e](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/30cca1e79045f326f6cf4b1df927f07dc1a63c8f))
- collect ([cd0f068](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/cd0f068d6bb5200dc4f0a8e9bc79f75deb57ca47))
- continue JSON ([aac60c2](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/aac60c2c69d50c1c05650b798e5b462ad1c58a61))
- continue Json pan ([f5fc244](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/f5fc2449c40d345719aebc7a7b5a34917aef9df8))
- electron ([1679660](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/16796603d8083bae91f358f2bdce1905a3f7aa17))
- electron app ([7926172](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/79261720c6ed474b503f221f3a0c4a65c6d05ee1))
- electron, ne marche pas ([0c300d9](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/0c300d95a9063378dfb64d77148fbc8d6a881d4c))
- electron... ([5ecc8ca](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/5ecc8caaba51dab0bc9c2cf8371eb44302fe6525))
- export DMG ([3441ddd](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/3441ddd285189985ff2470a20ee19ef28882ff23))
- few changes ([8d3536b](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/8d3536b176379de8949c522e73c0511c821688fc))
- getHomeDir and cleanLogString ([966a144](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/966a144bc85c801a6c90edc373d35f44abf426d9))
- icon ?? ([307b46f](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/307b46fa84c2f66bf08a57609ce0342f372721c4))
- initiate I/O json and mesure ([80daa71](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/80daa71037dd522aebb5e7dcb7f7fdd8bf8c0cc5))
- JSON I/O and mesure OK ([fc565d1](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/fc565d13c875efd99cba47a252944ca23f832dcb))
- log ok ([2f29ead](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/2f29ead629da37c4622f45b0c1e52c92f956d97f))
- logStream ([d67d246](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/d67d24688f4bdb7c51ea4af1315cda59930aec23))
- memory dirs ([d941ef2](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/d941ef223a8f2ccc4210a4c06aa292befc4e8da0))
- new design ([0d273e5](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/0d273e5837f9d2f505f6205c6f3a14a2f519946a))
- new design ([b6db2c3](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/b6db2c3c677ce14e628efd5146cb12ef8252c862))
- new electron app ([b4b2d6d](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/b4b2d6dec4c6558d6caf51f55ae149b022949cc5))
- not working install plugin ([8bd0a65](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/8bd0a659bd017554333bba28d79c8fd8ae53ec39))
- ok for now ([715aabe](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/715aabe1ef7cf48b28d339a83a7895ad3f1019a7))
- ok local ([befa30e](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/befa30eb95e2288f097dd646b9e25b3e5c6c64f7))
- ok local and builded ([16959d3](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/16959d3f25483816e491bf4fdb3a3938f46831e0))
- prepare json tab ([6e82ace](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/6e82aceb8cd678f4956fa7fab5b8f75e92f4eb57))
- prepare update JSON ([fca263e](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/fca263ee7833052ec43f0efda5a09d8cc8a526e1))
- reactivate the puppeteer installation ([04eaf9a](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/04eaf9a994850e77d1eac56ba47f162032c867da))
- report ([fad7d89](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/fad7d89c7a54e0777978a8efeda011494b9849c1))
- save/read/reload Json... ([d16f66c](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/d16f66ce7fa4d5f0f1a953b63d719a5ae8e6dd6f))
- send data to App.tsx ([955a00a](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/955a00ace50efd8397cb49023933e08843a4cc8a))
- simple mesure done ([32ea70d](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/32ea70d3e4275c3eb1c2f69d1c54526263cdead8))
- simple Mesure OK ([090b905](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/090b905857364e320014cf2f3200af427e81776e))
- temporary commit ([f128f0e](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/f128f0ee7ff0148c4cb653876f3277b5edfea4d6))
- typo and design ([4e08a0e](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/4e08a0eecde60968550ee7deb3e2be6d6b3c6dfe))
- update jsondata : OK ([f0d819c](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/f0d819c3538b72f9a19b307fa1381ccaa7608bb6))
- update release-it configuration ([c87cdae](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/c87cdae5a4b62e88a1d215573c4faca1e6a77865))
- use script to fill nodeDir ([fd4c761](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/fd4c761e612140899e37b8d231ac1e6708bcdfa2))
- version checker done ([0055ca9](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/0055ca90af3453e9bc903ff449dfde364cf60ad9))
- workdir ok ([5e86a2c](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/5e86a2c87f0ea9a45453611ac70e81d86801a1cf))

# 1.0.0-rc.0 (2024-07-22)

### Bug Fixes

- add bin ([b88cdd8](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/b88cdd88ccec5ef5da0a712292d41950ab630b21))
- add missing package ([8f795a6](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/8f795a6ebb75e5b2a4772b54e4e97388c401b456))
- andabled ecoindex count ([668f64f](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/668f64f20f6d95a129933d3c89958b2cb018a595))
- change url in documentation to fix search feature ([f19ed24](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/f19ed247e9cf31b674344eec2e16e18214a21ce5))
- clé `output-path` non prise en compte dans `input.json` [#20](https://github.com/cnumr/lighthouse-plugin-ecoindex/issues/20) ([f86eb6d](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/f86eb6db45b987496c796f9f0e17563313b8a3ad))
- continue and END ([823496f](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/823496f10dccddc1440e187da636921b02a69dd0))
- continue... ([261a84d](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/261a84d777984b6134ef6202e11ca7af1b5fd0ca))
- error in file ([45cbb17](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/45cbb176f95029e96cbf35c32e94b85c64148d90))
- error in test for size ([fce329b](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/fce329b13bd33f06e52218700b158695b09b548d))
- error on audits ([e7ac97a](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/e7ac97a2757761438ec5cd63058423c3cace98fe))
- error on outputs ([8969eda](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/8969edafb4ced89cc78bb86d27e7ddae280e8f77))
- fix error parsing extra-header json file ([723b8df](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/723b8df676eb87f45ee68cdfa7ca58a6d78ee359))
- fix release it bump ([9a08552](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/9a08552d98943d98ca293f2a7551e4cd5830d812))
- fix some error on Node Path ([1f64af6](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/1f64af63f01ff94c876a2ee3ca68724551f0a628))
- fix test local ([e0dd193](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/e0dd193bb2427d85f1a42596f057c9d7ea378a37))
- fix version and auto update ([883fb23](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/883fb23a4944c80c376cfad73b32802e77681349))
- Fixes a bug that can occur when both types of reports are requested ([04d941e](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/04d941e9898db17253f2465de76e2900e21bacdd))
- image url ([ac0b542](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/ac0b5428609625f66fd50990f7829c259524f664))
- import in plugins ([8487a4e](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/8487a4ecea4675a778c4a0c6018a5b596b096bf1))
- json is mandatory for statement files ([7a1e430](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/7a1e430d77e680c202c69797cd21ee26bc25575e))
- link ([4018873](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/4018873a5f355bcce8490225d328781484466297))
- nodeDir path error ([68f9618](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/68f9618849bfea72d57390c98347f28461b87fd5))
- not working ([d80f84e](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/d80f84efb29fca3c4eae6b61627737cdc7eec50e))
- old wildcard ([80e9325](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/80e9325c91288a3fa480f38eed01ac9d50819d1c))
- order ([f0b1de1](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/f0b1de11fd4af04c03c8a5d69cb972c040397706))
- package ([9064979](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/90649798f8c6aeeab8ee23419ff19d6a53ec99d8))
- revert ouput-path to `.reports` and update description. ([6c229ee](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/6c229ee437bd48e61f058ec067aaa7c9fa751755))
- rm dependecies ([c39442d](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/c39442d2e492133232660891374897079b0cc01e))
- size reporting ([6c8effe](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/6c8effed91c85ae52c10dce1e47a942823e67900))
- try ([83e4c36](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/83e4c36f74f827dce4f6eebd3cc528844921292e))
- typo fix on `npx-linked-lib-simple` ([b4042f4](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/b4042f46d5eef3061dce5c51951594682f2f4def))
- typofix ([cb3debd](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/cb3debdaa2361340d4232e8a12926451d56ce36c))
- typofix ([82bec46](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/82bec4692e2039c0e180f8c0580a7d31e373fd41))
- typofix ([0d7fa4d](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/0d7fa4def78bc98cdd3c3689c1a14cebb8a77144))
- typofix ([bcffe7a](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/bcffe7a9b9fc61d032b088f8f45a4e0055945ecb))
- typofix ([4e150e0](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/4e150e0433f6b15ccde9826139470363ec6da176))
- Update label search regex in .release-it.json ([bfe5777](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/bfe5777347035838714dbb4c4243215f03ea704b))

### Code Refactoring

- **npx and documentation:** change the command to launch the projet ([d3054be](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/d3054bee3a7cfead86b92789b49ba15eec2ebc83))

### Features

- #RWEB_0041 - Do not modify the DOM when traversing it ([903911b](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/903911b44421ab99b6a766a558c7bf6e9432f34e)), closes [#RWEB_0041](https://github.com/cnumr/lighthouse-plugin-ecoindex/issues/RWEB_0041)
- add #RWEB_0034 - Do not resize images on the browser side ([7c5c376](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/7c5c376399ee451acd6b26c436ee96f4313db81f)), closes [#RWEB_0034](https://github.com/cnumr/lighthouse-plugin-ecoindex/issues/RWEB_0034)
- add #RWEB_0077 - Minify CSS and JavaScript file(s) ([a249b05](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/a249b05fb452df071ef8b7f9a00068842b626d68)), closes [#RWEB_0077](https://github.com/cnumr/lighthouse-plugin-ecoindex/issues/RWEB_0077)
- add #RWEB_0078 - Compress CSS, JavaScript, HTML and SVG files ([3de82e0](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/3de82e0f518cdabb5b255cd1331f3acde4686efb)), closes [#RWEB_0078](https://github.com/cnumr/lighthouse-plugin-ecoindex/issues/RWEB_0078)
- add #RWEB_0095 - Avoiding redirects ([3cf7d26](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/3cf7d268270e067e84006f002b15cbcd3c721164)), closes [#RWEB_0095](https://github.com/cnumr/lighthouse-plugin-ecoindex/issues/RWEB_0095)
- add #RWEB_0101 - Expires or Cache-Control headers ([0a2a59f](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/0a2a59fced32c12ec3891eee04b14393445ded8f)), closes [#RWEB_0101](https://github.com/cnumr/lighthouse-plugin-ecoindex/issues/RWEB_0101)
- add #TBD - Do not use plugins ([b72edca](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/b72edcadcecda040f5a05ed88cb32a56f55e67b4))
- add `.puppeteerrc.js` to helpers ([66a467c](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/66a467ce3adaa80101bec7241953888756b0cfdf))
- add alert plugin and Node no instaled ([2cdd51f](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/2cdd51fcb110c7d5b04b5d3cea35d8ae82197e26))
- add bin ([92f00c3](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/92f00c3deaccc173ffbadd51de6be7619e1e1b82))
- add config file ([0e6ab5f](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/0e6ab5f70c105cc4eb0aaa8d68ed19b34ba532da))
- add contact email ([3755867](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/37558673cba274a159e24dad0278bb7881e622ca))
- add DarkMode ([8fd991d](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/8fd991d11f76ccc7c32a11af5343c1ccb18f9d2e))
- add date to placeholder ([9a003d2](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/9a003d23dceba7bb91897fee5a0c8e53cec3e86b))
- add Delete all warnings and notices in JS console ([b463b67](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/b463b677115d5e8304a8e2bad55b839e5b1a4707))
- add dev button ([fd9949b](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/fd9949bfe2eddf2df63b252affa090e1fbfe0690))
- Add GitHub Actions workflow to close inactive issues ([4abfa55](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/4abfa5526a97f81b55107f56e762b34a1f89c81b))
- add helper to plugin ([5b3d90d](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/5b3d90d976ee6b79dc2dd85f0cc638bb3eb224aa))
- add image in markdown ([fb77da8](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/fb77da8da5458337f22c925f76a958ad070e67ff))
- add images grade ([598d9d1](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/598d9d1bf10a90448d815fd0bf50ebdc712c3b0d))
- add lhci-linked-lib example ([7098ed1](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/7098ed1067f59498accc95f3c80094eb882fe7ff))
- add lighthouse-cli-linked-lib ([81c5f6e](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/81c5f6e823c19a232519de37bc28021d31258fd9))
- add new bp print-css ([d5eb55f](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/d5eb55f4fa0b5d42131946f4fb71a7c14a481599))
- add new Gatherer at Audits + config ([647e624](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/647e624b48f3218f80729bcf1c734e1f50dc64f2))
- add release-it ([530f7e7](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/530f7e7d36107bae5ac829d9c132560fda70ed88))
- add sender message to console log in front to help debug ([ba85341](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/ba8534199eba569ad509abbbbc867eeedda2870f))
- add serve to playground ([6018fa4](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/6018fa40a2b55b24e0f212d63c4e9a107a9c05b2))
- add summary generation ([e5ba4bf](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/e5ba4bf7291140c5a591212feaaab20d2aab7061))
- add test cmd ([3201d7b](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/3201d7b3878dae2ef4c48d15958ab4ee74589a79))
- add tool to patch libs lighthouse and [@lhci](https://github.com/lhci) ([602cf3f](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/602cf3f8b90b25f93a9216301d44ea1f5f41b386))
- add user-agent flag if necessary ([8816c58](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/8816c583c63c804ff24bf0bcf630ebfa71388ffb))
- add Utiliser HTTP/2 au lieu de HTTP/1 ([8a4d407](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/8a4d407bc52fd486203221fc796c44abc1a6beca))
- add version of EIS document ([755854b](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/755854b0529e5984f1d169cc6ffe8ba6e995f106))
- add yarg to plugin ([05dc91b](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/05dc91bc343828f0cedc7b636f01547a9a6c4f21))
- added results and ESI documentation + some fix ([52f8e74](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/52f8e7420d1f2c513e30536353e0cb12ce859e92))
- best design ([30cca1e](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/30cca1e79045f326f6cf4b1df927f07dc1a63c8f))
- better puppeteer script ([e1f22e2](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/e1f22e2989144b628983a814f2cbbb9171bf3849))
- better release-it ([2e8c687](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/2e8c68739d160889b4c37c0d7bfe08bddc2b2155))
- better release-it 2 ([6c032ee](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/6c032ee110510e68de668949952bae6c3ea97f69))
- better script ([16f63db](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/16f63dba8421eb3cd688aae881522df2ee3fe5a8))
- change bin ([77b40f1](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/77b40f1ef481f3ef6f17c5567448121eda25af2b))
- change image source ([ec1cc8d](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/ec1cc8dbc58791092113c296e7a401dc8c77227c))
- change method from new ecoindex package ([23a356b](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/23a356bd1c12ebdd723bd4ee3409999241e0f4ff))
- change source of ecoindex package ([b2bc710](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/b2bc7102ad2ad6854d8dd504ca62e3c1febe261f))
- change timeout duration to 3s ([dc5fa8e](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/dc5fa8e0f2eb2011dbbab6929d4a638fd47fe676))
- cjs + module ([b630366](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/b630366a7e324e914d38a01f9f864ea95b86f180))
- cjs + module + externailize config ([0616818](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/06168189603d41492276a4ba2021b503561b4800))
- collect ([cd0f068](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/cd0f068d6bb5200dc4f0a8e9bc79f75deb57ca47))
- configi for lhci ([8295b45](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/8295b45bbe8c9c1ddf852bcf16b7babbd4fe9b95))
- context error message if input file or params when collect statement without json ([69c6227](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/69c622753e89742863adec5492090d3a0fc66fa9))
- continue ([7c15b9d](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/7c15b9d753adb8edffa0d80a5867bb7fb064beba))
- continue ([a3d7761](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/a3d77619e4e7e772eb4f6f55420b7fa03e2792e9))
- continue ([9d21207](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/9d2120793f647084bec6df7d8ba119b51210e09e))
- continue ([9be20d2](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/9be20d241741f1132ebda4719caf62704f8cfe22))
- continue ([0d6da56](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/0d6da56c28a65a60bef2f44c8d5827be4328915c))
- continue JSON ([aac60c2](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/aac60c2c69d50c1c05650b798e5b462ad1c58a61))
- continue Json pan ([f5fc244](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/f5fc2449c40d345719aebc7a7b5a34917aef9df8))
- doing ([07c6355](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/07c635543ab6b86116dfad2871eb11bc31563327))
- electron ([1679660](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/16796603d8083bae91f358f2bdce1905a3f7aa17))
- electron app ([7926172](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/79261720c6ed474b503f221f3a0c4a65c6d05ee1))
- electron, ne marche pas ([0c300d9](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/0c300d95a9063378dfb64d77148fbc8d6a881d4c))
- electron... ([5ecc8ca](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/5ecc8caaba51dab0bc9c2cf8371eb44302fe6525))
- enabled extra-header ([db459d6](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/db459d6a4f67ba17a9bd1dcf128a3718ee5218e2))
- ended ([6beb489](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/6beb489dfbe485566abede0e712ed8a190fbe213))
- ended templates ([6a942bf](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/6a942bff54a95236eac57bd169e9cf27da4673b1))
- example lhci ([795f2f4](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/795f2f48911c8654f2fd8861df9df58152924f3c))
- example lhci linked lib ([0fce4c3](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/0fce4c3c23fd4cbb8a931af11da8a7fd3e519642))
- example lichthouse-cli ([7aff927](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/7aff927a62a0cb5f4d9a91104b11c0d7fcfa0954))
- example to develop in ([fbe8bb2](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/fbe8bb2c26906591cd72d5cb332ded8e1e39772a))
- export DMG ([3441ddd](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/3441ddd285189985ff2470a20ee19ef28882ff23))
- externalize gatherer artifacts ([4453f3b](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/4453f3b870e589596b1a4a32b8baaf2d430b45a9))
- few changes ([8d3536b](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/8d3536b176379de8949c522e73c0511c821688fc))
- finished script 🔥 ([edcbb90](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/edcbb904f7a3fdb8cdfdfcd1621f7eed4b943ca8))
- finished tests ([77bb4f1](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/77bb4f1c9268ea4b541128c82fc9aae818d4188e))
- fix and document ([3d8a561](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/3d8a5613814eda8fcf923cfeb1c5b2d3c1da4edb))
- fix B_TO_KB in statements [#7](https://github.com/cnumr/lighthouse-plugin-ecoindex/issues/7) ([686d1c7](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/686d1c7f1a189a14d14f717dfccc0a99a6890d26))
- fix path of demo file ([2017c16](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/2017c16f0c85ca151a1f89893fe54bdcb16706a1))
- fix some label ([964eb91](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/964eb919aec6784102b85160f8559300050f3473))
- getHomeDir and cleanLogString ([966a144](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/966a144bc85c801a6c90edc373d35f44abf426d9))
- host lhci config ([b1102b0](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/b1102b09ee2c80eb76349cba293923ea1a3d5f7f))
- icon ?? ([307b46f](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/307b46fa84c2f66bf08a57609ce0342f372721c4))
- init new bin ([4b75715](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/4b75715172e31a5c4e20a7885f2c196d804c1da6))
- initiate I/O json and mesure ([80daa71](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/80daa71037dd522aebb5e7dcb7f7fdd8bf8c0cc5))
- JSON I/O and mesure OK ([fc565d1](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/fc565d13c875efd99cba47a252944ca23f832dcb))
- lhci example ([153ab1b](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/153ab1b917f56491365d8200f8c3ddf320d9c1f4))
- **lhci,lighhouse-cil:** Huge update needed to add custom gatherer ([7777517](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/77775177677b6499b8be04a8146d97ee1529a76a))
- lighthouse work on local ([b7d4785](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/b7d478556963258d1fd2b51c2233d1cc46c5f036))
- log ok ([2f29ead](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/2f29ead629da37c4622f45b0c1e52c92f956d97f))
- logStream ([d67d246](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/d67d24688f4bdb7c51ea4af1315cda59930aec23))
- manually enable linkded lib ([a346b07](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/a346b07ea1bfb1d041cd08ddafa762ebabec62fa))
- memory dirs ([d941ef2](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/d941ef223a8f2ccc4210a4c06aa292befc4e8da0))
- move bin to helpers ([54cf280](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/54cf280e0dcd29b8a1880973e511eeec71471932))
- multi fix ([ddf3985](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/ddf3985153b2498c640d05d7fc63df979fd08ac7))
- mv ([e3ca605](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/e3ca605c2b93dafc10c398138d950eabf07b031d))
- new audit TheGreenWebFoundation ([bb3a05e](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/bb3a05ef458a54c68f6b24902f973077e816c514))
- new design ([0d273e5](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/0d273e5837f9d2f505f6205c6f3a14a2f519946a))
- new design ([b6db2c3](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/b6db2c3c677ce14e628efd5146cb12ef8252c862))
- new electron app ([b4b2d6d](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/b4b2d6dec4c6558d6caf51f55ae149b022949cc5))
- new example WIP ([8ed95e0](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/8ed95e00c9f7347b9d82de73a98ca139adcd6bea))
- new Gatherer DOMInformations ([9a1f376](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/9a1f3765d740de8ae26646a03f494f47bf293e26))
- not working install plugin ([8bd0a65](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/8bd0a659bd017554333bba28d79c8fd8ae53ec39))
- ok for now ([715aabe](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/715aabe1ef7cf48b28d339a83a7895ad3f1019a7))
- ok local ([befa30e](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/befa30eb95e2288f097dd646b9e25b3e5c6c64f7))
- ok local and builded ([16959d3](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/16959d3f25483816e491bf4fdb3a3938f46831e0))
- plugin update ([bc2a450](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/bc2a450c8baec717c39ab874dae3fb8fc7c62bc9))
- prep npm release ([2e7ba06](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/2e7ba06ae75aaa380b9fb007e58b42af5dbc4802))
- prepare json tab ([6e82ace](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/6e82aceb8cd678f4956fa7fab5b8f75e92f4eb57))
- prepare update JSON ([fca263e](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/fca263ee7833052ec43f0efda5a09d8cc8a526e1))
- randomize userAgent ([1d714d5](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/1d714d5450fb7f63826b595af04bde10ef54cd62))
- reactivate the puppeteer installation ([04eaf9a](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/04eaf9a994850e77d1eac56ba47f162032c867da))
- rename ecoindex audits groups to help lhci ([9863704](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/98637048b53b45846cd6ff359204a8a000e73e34))
- rename file to .cjs ([3a4f144](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/3a4f1440f1866d342eeee094652f4819dcefa32c))
- report ([fad7d89](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/fad7d89c7a54e0777978a8efeda011494b9849c1))
- rm exemples local, use link instead ! ([a7cc2ce](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/a7cc2ce9a759ba84313e3f2527c7186c17177c06))
- rm gathered to use plugin with lhci and lightouse ([3b7509c](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/3b7509c523ebb315d646682e53a0d11f06f7bfe6))
- rm patch-package ([17d3bec](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/17d3becb10853f1015844010add688d62f161c28))
- save/read/reload Json... ([d16f66c](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/d16f66ce7fa4d5f0f1a953b63d719a5ae8e6dd6f))
- send data to App.tsx ([955a00a](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/955a00ace50efd8397cb49023933e08843a4cc8a))
- simple mesure done ([32ea70d](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/32ea70d3e4275c3eb1c2f69d1c54526263cdead8))
- simple Mesure OK ([090b905](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/090b905857364e320014cf2f3200af427e81776e))
- simplify devcontainers launch ([738d153](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/738d153fb26e418b86b04965f12f997abd1e7197))
- temporary commit ([f128f0e](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/f128f0ee7ff0148c4cb653876f3277b5edfea4d6))
- test local example ([81597eb](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/81597eb626a86f7dbedb3780927b38c81eda7ea1))
- tune configuration ([d0aa070](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/d0aa07037b1c3b14b3312511e43211834fad849a))
- typo and design ([4e08a0e](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/4e08a0eecde60968550ee7deb3e2be6d6b3c6dfe))
- typofix ([2de453d](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/2de453d321cccec3f19ecaadbfc911c667260e46))
- typofix ([41fbc6f](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/41fbc6f0bf31a56a29d869cc351e4e5b1a12f2a9))
- update ([8be3cb5](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/8be3cb5f078afbd8dab6adc1908e8c430a99d35a))
- update collect help [#8](https://github.com/cnumr/lighthouse-plugin-ecoindex/issues/8) ([9832a7b](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/9832a7b84f01c7a5d6b159c8aa60229e09bad0ed))
- update IDS and URLS ([9adcbb9](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/9adcbb9d8e757e3d9fe5f654f14437fbb83a63a9))
- update jsondata : OK ([f0d819c](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/f0d819c3538b72f9a19b307fa1381ccaa7608bb6))
- update npm example ([c0322c7](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/c0322c7d5275b8021fe4ddc418b593a440c31e1e))
- update npx example ([0755e05](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/0755e05be979fe9fa874b002898f1a1c30c83d75))
- update of the plugin to use DOMInformations ([31edba3](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/31edba3941d5f28bf0a4384a7b6535313394cb02))
- update plugin ([94f2142](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/94f2142ce78860803977d2df040dd8434eef04fe))
- update plugin audits ([984f0d2](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/984f0d243b8cc805ff9f1e84b393ea600a1ebcb0))
- update plugin to use the Ecoindex nodes mesure method 🔥 ([9088217](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/908821770c443a2f0e9322e0756c3bd486573156))
- update pub ([d314421](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/d31442145b5ed34d5fe2ada707b81cfa28b25f0e))
- update release config ([ae8343f](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/ae8343fa56ff68374ceecbcb05aab79d34912f84))
- update release-it configuration ([c87cdae](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/c87cdae5a4b62e88a1d215573c4faca1e6a77865))
- update template file ([fcd18b8](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/fcd18b86b588981ad779fb90461612ab33125df4))
- url mesures OK ([2507b3d](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/2507b3d6d20b0304fa89740512f95258c08ed345))
- use mjs ([a7e05b9](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/a7e05b9893a9f6469cc0f0ded8555fbc177e9b48))
- use script to fill nodeDir ([fd4c761](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/fd4c761e612140899e37b8d231ac1e6708bcdfa2))
- version checker done ([0055ca9](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/0055ca90af3453e9bc903ff449dfde364cf60ad9))
- workdir ok ([5e86a2c](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/5e86a2c87f0ea9a45453611ac70e81d86801a1cf))
- working with DOMInformation, custom gatherer ([0a2e054](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/0a2e05438b36b35ad623c30dc0800f900e0e0bb4))
- working with DOMInformations, custom gatherer ([6fd9943](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/6fd99435f9ad118e4004716ae909e04d3ac81851))
- working, Test locally `npx-linked-lib-simple` 🎉 ([cc5c3a0](https://github.com/cnumr/lighthouse-plugin-ecoindex/commit/cc5c3a0bb125980262acd35682013c518b759c98))

### BREAKING CHANGES

- **lhci,lighhouse-cil:**
- **npx and documentation:**
