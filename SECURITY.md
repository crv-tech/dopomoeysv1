# បញ្ជីផ្ទៀងផ្ទាត់សុវត្ថិភាព (GitHub Pages Deployment)

ដោយសារប្រព័ន្ធនេះជា Static HTML App ហើយ GitHub Pages (គណនីឥតគិតថ្លៃ) តម្រូវឱ្យ Repository ជា **Public** សូមពិនិត្យចំណុចសំខាន់ៗខាងក្រោមមុនដាក់ប្រើប្រាស់ផ្លូវការ៖

1. **ប្តូរលេខសម្ងាត់ PIN លំនាំដើមជាបន្ទាន់៖** គណនីលំនាំដើម (`OWNER` / `9999`, `ADMIN-ALL` / `2222`, `ADMIN-GAO` / `1111`) មានបង្កប់ក្នុងកូដ JavaScript ខាងមុខ។ ក្រោយពេល Deploy និងភ្ជាប់ Cloud រួច សូមចូលប្តូរ PIN ទាំងអស់ឱ្យបានរឹងមាំ ហើយយល់ដឹងថាទិន្នន័យ Frontend HTML អាចត្រូវបានមើលឃើញដោយអ្នកបើក Page Source។
2. **URL របស់ Google Apps Script (`__PRESET_CLOUD_URL__`)៖** អ្នកដែលមើលកូដ HTML លើ GitHub Public Repo អាចមើលឃើញ Web App URL និងហៅ Endpoint (`load` / `save` / `delete`) ដោយផ្ទាល់បាន ប្រសិនបើ `CONFIG.WEB_APP_SECRET` ក្នុង `gas-backend/Code.gs` ទុកទទេ។ ប្រសិនបើទិន្នន័យមានភាពរសើប សូមពិចារណាប្រើ **Private Repository** (GitHub Pro/Enterprise) ឬប្រើ Backend Server ដែលមាន Server-side Authentication (OAuth/JWT) ពិតប្រាកដ។
3. **Telegram Bot Token៖** មិនមាន Bot Token បង្កប់ក្នុង `index.html` ទេ ហើយសូមកុំ Commit `TG_BOT_TOKEN` ឡើង GitHub ដាច់ខាត។ សូមរក្សាទុកវាក្នុង Google Apps Script → **Project Settings → Script Properties** (`TG_BOT_TOKEN` និង `TG_CHAT_ID`)។
4. **`robots.txt` និង `noindex`៖** ឯកសារទាំងនេះជួយហាម Google/Bing មិនឱ្យបង្ហាញតំណក្នុងលទ្ធផលស្វែងរក ប៉ុន្តែ**មិនមែន**ជាការការពារសុវត្ថិភាពពិតប្រាកដទេ។
5. **Backup ទៀងទាត់៖** បើកមុខងារ Auto-Backup ប្រចាំថ្ងៃ (ម៉ោង ២ ទៀបភ្លឺ) ក្នុង Menu Google Sheet (**🏛️ នាយកដ្ឋានគោលនយោបាយ DB** → **🛡️ បើក Auto-Backup ប្រចាំថ្ងៃ**) ដើម្បីការពារការបាត់បង់ទិន្នន័យ។
