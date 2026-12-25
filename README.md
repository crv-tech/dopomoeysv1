# ប្រព័ន្ធគ្រប់គ្រងបុគ្គលិក និងរដ្ឋបាល — នាយកដ្ឋានគោលនយោបាយ

កញ្ចប់ឯកសារពេញលេញសម្រាប់ Host ប្រព័ន្ធរដ្ឋបាលឌីជីថល (HTML Single-Page App + Google Apps Script Cloud Sync) ឱ្យដំណើរការ Live លើ **GitHub Pages** ដោយប្រើ HTTPS ស្វ័យប្រវត្តិ (គាំទ្រ GPS Check-In/Out, Clipboard និង PWA)។

## ១. ឯកសារនៅក្នុងកញ្ចប់នេះ

- `index.html` — បង្កើតពី `department_of_policy_portal_telegram_fixed-v14.html` ដោយបន្ថែម Meta/OG tags, Google Fonts (`Noto Sans Khmer`, `Moul`), PWA Manifest, Favicon/Icons និងការចុះឈ្មោះ Service Worker ប្រកបដោយសុវត្ថិភាព (មិនប៉ះពាល់កូដដើម, Cloud Sync, Telegram ឬ Google Sites Export)។
- `404.html` — ទំព័រកំហុស 404 ដែលបញ្ជូនត្រឡប់ទៅ `index.html` ដោយស្វ័យប្រវត្តិក្នុង ៣ វិនាទី។
- `manifest.json` — ការកំណត់ PWA (ដំឡើងលើអេក្រង់ទូរស័ព្ទ iOS/Android បាន)។
- `sw.js` — Service Worker បែប Network-First សម្រាប់ HTML និងរំលងរាល់ API ខាងក្រៅ (Google Apps Script, Telegram, SheetJS CDN, Google Fonts, Google Drive Images)។
- `icons/` — រូបសញ្ញា `favicon.svg`, `icon-192.png`, `icon-512.png`, និង `apple-touch-icon.png`។
- `.nojekyll`, `.gitignore`, `robots.txt` — កំណត់ GitHub Pages, ការពារឯកសារសម្ងាត់ និងហាមម៉ាស៊ីនស្វែងរក Index។
- `.github/workflows/deploy-pages.yml` — GitHub Actions Workflow ដែល Deploy តែឯកសារ Frontend សាធារណៈទៅ `_site/` ប៉ុណ្ណោះ។
- `gas-backend/Code.gs` — កូដ Google Apps Script (`Code_v8.js`) សម្រាប់យោង និង Deploy លើ Google Sheets Backend (មិនត្រូវផ្សព្វផ្សាយលើ URL វេបសាយផ្ទាល់)។
- `SECURITY.md` — បញ្ជីផ្ទៀងផ្ទាត់សុវត្ថិភាពមុនប្រើប្រាស់ផ្លូវការ។

> **ចំណាំអំពីកំណែ `v14_2`៖** ឯកសារ `index.html` ក្នុងកញ្ចប់នេះត្រូវបានបង្កើតពី `department_of_policy_portal_telegram_fixed-v14.html`។ ប្រសិនបើអ្នកមានឯកសារកំណែថ្មីជាងនេះ (ឧ. `department_of_policy_portal_telegram_fixed-v14_2.html`) នៅលើកុំព្យូទ័ររបស់អ្នក សូមប្តូរឈ្មោះវាជា `index.html` ជំនួស ហើយចម្លងប្លុក Meta/PWA/Fonts ក្នុង `<head>` និង `<script>` Service Worker មុន `</body>` ពី `index.html` ចាស់ទៅដាក់វិញ។

## ២. របៀបបង្ហោះឡើង GitHub តាម Git CLI

1. ពន្លា (Extract) ឯកសារ `.zip` នេះ ហើយចូលទៅក្នុង Folder `department-of-policy-portal`។
2. បង្កើត Repository ថ្មីលើ GitHub (ឧ. `department-of-policy-portal`)។
3. ដំណើរការ Command ខាងក្រោម (បញ្ចូល `<USERNAME>` និង `<REPO_NAME>` របស់អ្នក)៖

```bash
git init
git add .
git commit -m "Initial deploy: Department of Policy Portal"
git branch -M main
git remote add origin https://github.com/<USERNAME>/<REPO_NAME>.git
git push -u origin main
```

*(ប្រសិនបើ Upload តាមវេបសាយ GitHub៖ ត្រូវប្រាកដថាបាន Upload ឯកសារនៅខាងក្នុង Folder `department-of-policy-portal/` ទៅ root នៃ Repository រួមទាំងឯកសារលាក់ `.nojekyll`, `.gitignore`, និង `.github/workflows/deploy-pages.yml`។)*

## ៣. បើកដំណើរការ GitHub Pages

1. ចូលទៅកាន់ Repository លើ GitHub → **Settings** → **Pages**។
2. ត្រង់ **Build and deployment** → **Source** ជ្រើសរើស **GitHub Actions**។
3. ចូលទៅ Tab **Actions** ដើម្បីមើលដំណើរការ `Deploy Department of Policy Portal to GitHub Pages` រហូតចេញសញ្ញា ✅ បៃតង។
4. តំណភ្ជាប់ Live របស់ប្រព័ន្ធនឹងមានទម្រង់៖ `https://<USERNAME>.github.io/<REPO_NAME>/`។

*(ជម្រើសជំនួស៖ ប្រសិនបើមិនប្រើ GitHub Actions អាចជ្រើស **Deploy from a branch** → Branch `main` → Folder `/ (root)` បានដូចគ្នា ដោយសារមាន `index.html` និង `.nojekyll` នៅឫសរួចស្រេច។)*

## ៤. របៀបធ្វើបច្ចុប្បន្នភាព (Update Version ថ្មី)

1. ជំនួសកូដក្នុង `index.html` ដោយរក្សា `<script id="EMBEDDED_CLOUD_CONFIG">`, កូដ Meta/PWA/Fonts ក្នុង `<head>`, និង Service Worker Script មុន `</body>`។
2. បង្កើនលេខ `CACHE_NAME` ក្នុង `sw.js` (ឧ. `dop-portal-shell-v14-2`) ដើម្បីឱ្យឧបករណ៍បុគ្គលិកលុប Cache ចាស់។
3. Commit និង `git push` ឡើង Branch `main`។

## ៥. ការដោះស្រាយបញ្ហាបឋម

- **GPS មិនដំណើរការ៖** ពិនិត្យថាអ្នកបើកតាមតំណ `https://` ហើយបានចុច **Allow Location** លើ Browser និងទូរស័ព្ទ។
- **ប្តូរ URL Google Apps Script៖** កែប្រែ `window.__PRESET_CLOUD_URL__` ក្នុង `<script id="EMBEDDED_CLOUD_CONFIG">` នៃ `index.html` ឬកំណត់ក្នុងផ្ទាំង Owner ។
- **ដាក់ Domain ផ្ទាល់ខ្លួន (Custom Domain)៖** បង្កើតឯកសារ `CNAME` នៅ root ដោយដាក់ឈ្មោះ Domain (ឧ. `portal.example.gov.kh`) ហើយកំណត់ DNS CNAME ទៅ `<USERNAME>.github.io`។
