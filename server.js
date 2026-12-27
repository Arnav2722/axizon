// import express from 'express';
// import cors from 'cors';
// import Database from 'better-sqlite3';
// import crypto from 'node:crypto';
// import path from 'node:path';
// import { fileURLToPath } from 'node:url';

// const __filename = fileURLToPath(import.meta.url);
// const __dirname = path.dirname(__filename);

// const app = express();
// const PORT = Number(process.env.PORT) || 3001;

// app.use(cors());
// app.use(express.json({ limit: '100kb' }));

// // Initialize SQLite database file in the project root
// const dbPath = path.join(__dirname, 'axizon.db');
// const db = new Database(dbPath);

// // Enable WAL mode for better concurrency and reliability
// db.pragma('journal_mode = WAL');

// // Mirror the exact schema from the old Supabase migration
// db.exec(`
//   CREATE TABLE IF NOT EXISTS project_enquiries (
//     id TEXT PRIMARY KEY,
//     full_name TEXT NOT NULL,
//     business_name TEXT,
//     email TEXT NOT NULL,
//     country TEXT NOT NULL,
//     service_required TEXT NOT NULL,
//     estimated_budget TEXT,
//     project_description TEXT NOT NULL,
//     created_at TEXT NOT NULL DEFAULT (datetime('now'))
//   );
// `);

// function cleanString(value, maxLength) {
//     if (typeof value !== 'string') return '';
//     return value.trim().slice(0, maxLength);
// }

// app.get('/api/health', (_req, res) => {
//     res.json({ status: 'ok' });
// });

// // Public endpoint to submit a project enquiry (mirrors INSERT-only policy)
// app.post('/api/enquiries', (req, res) => {
//     try {
//         const fullName = cleanString(req.body?.full_name, 120);
//         const businessName = cleanString(req.body?.business_name, 160) || null;
//         const email = cleanString(req.body?.email, 180);
//         const country = cleanString(req.body?.country, 100);
//         const serviceRequired = cleanString(req.body?.service_required, 120);
//         const estimatedBudget = cleanString(req.body?.estimated_budget, 80) || null;
//         const projectDescription = cleanString(req.body?.project_description, 3000);

//         if (!fullName || !email || !country || !serviceRequired || !projectDescription) {
//             res.status(400).json({ error: 'Please fill in all required fields.' });
//             return;
//         }

//         const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
//         if (!emailRegex.test(email)) {
//             res.status(400).json({ error: 'Please enter a valid email address.' });
//             return;
//         }

//         const id = crypto.randomUUID();
//         const stmt = db.prepare(`
//       INSERT INTO project_enquiries (
//         id,
//         full_name,
//         business_name,
//         email,
//         country,
//         service_required,
//         estimated_budget,
//         project_description
//       ) VALUES (?, ?, ?, ?, ?, ?, ?, ?)
//     `);

//         stmt.run(
//             id,
//             fullName,
//             businessName,
//             email,
//             country,
//             serviceRequired,
//             estimatedBudget,
//             projectDescription
//         );

//         res.status(201).json({ success: true, id });
//     } catch (err) {
//         console.error('Failed to save enquiry:', err);
//         res.status(500).json({ error: 'Unable to save your enquiry right now.' });
//     }
// });

// app.listen(PORT, () => {
//     console.log(`Axizon SQLite API running on http://localhost:${PORT}`);
// });


import express from 'express';
import cors from 'cors';
import { DatabaseSync } from 'node:sqlite';
import crypto from 'node:crypto';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = Number(process.env.PORT) || 3001;

app.use(cors());
app.use(express.json({ limit: '100kb' }));

// Built-in Node.js SQLite database file in the project root
const dbPath = path.join(__dirname, 'axizon.db');
const db = new DatabaseSync(dbPath);

// Enable WAL mode for better concurrency and reliability
db.exec('PRAGMA journal_mode = WAL;');

// Mirror the exact schema from the old Supabase migration
db.exec(`
  CREATE TABLE IF NOT EXISTS project_enquiries (
    id TEXT PRIMARY KEY,
    full_name TEXT NOT NULL,
    business_name TEXT,
    email TEXT NOT NULL,
    country TEXT NOT NULL,
    service_required TEXT NOT NULL,
    estimated_budget TEXT,
    project_description TEXT NOT NULL,
    created_at TEXT NOT NULL DEFAULT (datetime('now'))
  );
`);

function cleanString(value, maxLength) {
    if (typeof value !== 'string') return '';
    return value.trim().slice(0, maxLength);
}

app.get('/api/health', (_req, res) => {
    res.json({ status: 'ok' });
});

// Public endpoint to submit a project enquiry
app.post('/api/enquiries', (req, res) => {
    try {
        const fullName = cleanString(req.body?.full_name, 120);
        const businessName = cleanString(req.body?.business_name, 160) || null;
        const email = cleanString(req.body?.email, 180);
        const country = cleanString(req.body?.country, 100);
        const serviceRequired = cleanString(req.body?.service_required, 120);
        const estimatedBudget = cleanString(req.body?.estimated_budget, 80) || null;
        const projectDescription = cleanString(req.body?.project_description, 3000);

        if (!fullName || !email || !country || !serviceRequired || !projectDescription) {
            res.status(400).json({ error: 'Please fill in all required fields.' });
            return;
        }

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            res.status(400).json({ error: 'Please enter a valid email address.' });
            return;
        }

        const id = crypto.randomUUID();
        const stmt = db.prepare(`
      INSERT INTO project_enquiries (
        id,
        full_name,
        business_name,
        email,
        country,
        service_required,
        estimated_budget,
        project_description
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?)
    `);

        stmt.run(
            id,
            fullName,
            businessName,
            email,
            country,
            serviceRequired,
            estimatedBudget,
            projectDescription
        );

        res.status(201).json({ success: true, id });
    } catch (err) {
        console.error('Failed to save enquiry:', err);
        res.status(500).json({ error: 'Unable to save your enquiry right now.' });
    }
});

app.listen(PORT, () => {
    console.log(`Axizon SQLite API running on http://localhost:${PORT}`);
});
