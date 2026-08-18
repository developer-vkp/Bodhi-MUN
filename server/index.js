import express from 'express';
import cors from 'cors';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 5000;
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || 'bodhi2026admin';
const DB_FILE = path.join(__dirname, 'registrations.json');

app.use(cors());
app.use(express.json());

// Ensure storage file exists
if (!fs.existsSync(DB_FILE)) {
  fs.writeFileSync(DB_FILE, JSON.stringify([], null, 2));
}

const getRegistrations = () => {
  try {
    const data = fs.readFileSync(DB_FILE, 'utf8');
    return JSON.parse(data);
  } catch {
    return [];
  }
};

const saveRegistrations = (data) => {
  fs.writeFileSync(DB_FILE, JSON.stringify(data, null, 2));
};

// Public Endpoint: Submit Registration
app.post('/api/register', (req, res) => {
  try {
    const {
      fullName,
      dob,
      gender,
      email,
      mobile,
      school,
      grade,
      city,
      state,
      country,
      delegateType,
      committeePref1,
      committeePref2,
      previousMuns,
      munCount,
      portfolioPref,
      whyParticipate,
      specialRequirements,
      emergencyName,
      emergencyPhone,
      paymentReference
    } = req.body;

    // Basic Validation
    if (!fullName || !email || !mobile || !school || !committeePref1) {
      return res.status(400).json({ error: 'Please fill in all required fields.' });
    }

    const registrations = getRegistrations();

    // Check duplicate email
    const duplicate = registrations.find(r => r.email.toLowerCase() === email.toLowerCase());
    if (duplicate) {
      return res.status(409).json({
        error: 'An application with this email address has already been submitted.',
        registrationId: duplicate.registrationId
      });
    }

    // Generate unique Registration ID
    const randomNum = Math.floor(1000 + Math.random() * 9000);
    const registrationId = `BM26-${randomNum}`;

    const newRecord = {
      registrationId,
      submittedAt: new Date().toISOString(),
      status: 'Pending Payment Verification',
      fullName,
      dob: dob || '',
      gender: gender || '',
      email,
      mobile,
      school,
      grade: grade || '',
      city: city || 'Chennai',
      state: state || 'Tamil Nadu',
      country: country || 'India',
      delegateType: delegateType || 'Single Delegate',
      committeePref1,
      committeePref2: committeePref2 || '',
      previousMuns: previousMuns || 'No',
      munCount: munCount || '0',
      portfolioPref: portfolioPref || '',
      whyParticipate: whyParticipate || '',
      specialRequirements: specialRequirements || '',
      emergencyName: emergencyName || '',
      emergencyPhone: emergencyPhone || '',
      paymentReference: paymentReference || ''
    };

    registrations.push(newRecord);
    saveRegistrations(registrations);

    return res.status(201).json({
      success: true,
      message: 'Registration submitted successfully.',
      registration: newRecord
    });
  } catch (err) {
    console.error('Registration Error:', err);
    return res.status(500).json({ error: 'Server error while processing registration.' });
  }
});

// Admin Endpoint: Login
app.post('/api/admin/login', (req, res) => {
  const { password } = req.body;
  if (password === ADMIN_PASSWORD) {
    // Return mock token
    const token = 'bodhi_secret_admin_token_2026';
    return res.json({ success: true, token });
  }
  return res.status(401).json({ error: 'Invalid admin credentials.' });
});

// Auth middleware for admin endpoints
const authAdmin = (req, res, next) => {
  const authHeader = req.headers.authorization;
  if (authHeader && authHeader.includes('bodhi_secret_admin_token_2026')) {
    return next();
  }
  return res.status(403).json({ error: 'Unauthorized admin access.' });
};

// Admin Endpoint: List Registrations
app.get('/api/admin/registrations', authAdmin, (req, res) => {
  const registrations = getRegistrations();
  return res.json({ success: true, registrations });
});

// Admin Endpoint: Update Status
app.put('/api/admin/registrations/:id/status', authAdmin, (req, res) => {
  const { id } = req.params;
  const { status } = req.body;
  const registrations = getRegistrations();
  const index = registrations.findIndex(r => r.registrationId === id);

  if (index === -1) {
    return res.status(404).json({ error: 'Registration record not found.' });
  }

  registrations[index].status = status;
  saveRegistrations(registrations);
  return res.json({ success: true, registration: registrations[index] });
});

// Admin Endpoint: Export CSV
app.get('/api/admin/export', authAdmin, (req, res) => {
  const registrations = getRegistrations();
  const headers = [
    'Registration ID', 'Submitted At', 'Status', 'Full Name', 'Email', 'Mobile',
    'School', 'Grade', 'City', 'Committee Pref 1', 'Committee Pref 2', 'Payment Ref'
  ];

  const rows = registrations.map(r => [
    r.registrationId,
    r.submittedAt,
    r.status,
    `"${r.fullName.replace(/"/g, '""')}"`,
    r.email,
    r.mobile,
    `"${r.school.replace(/"/g, '""')}"`,
    r.grade,
    r.city,
    `"${r.committeePref1.replace(/"/g, '""')}"`,
    `"${r.committeePref2.replace(/"/g, '""')}"`,
    `"${(r.paymentReference || '').replace(/"/g, '""')}"`
  ]);

  const csvContent = [headers.join(','), ...rows.map(e => e.join(','))].join('\n');

  res.setHeader('Content-Type', 'text/csv');
  res.setHeader('Content-Disposition', 'attachment; filename="bodhi_mun_2026_registrations.csv"');
  return res.status(200).send(csvContent);
});

app.listen(PORT, () => {
  console.log(`BODHI MUN 2026 API Backend running on port ${PORT}`);
});
