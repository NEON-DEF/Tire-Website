import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import express from 'express';
import dotenv from 'dotenv';
import { createServer as createViteServer } from 'vite';

dotenv.config();

const PORT = Number(process.env.PORT || 3000);
const ADMIN_GOOGLE_EMAIL = (process.env.ADMIN_GOOGLE_EMAIL || 'kulikoffbog@gmail.com')
  .replace(/^\[|\]$/g, '')
  .trim()
  .toLowerCase();

const rootDir = process.cwd();
const uploadsDir = path.resolve(rootDir, 'uploads');
if (!fs.existsSync(uploadsDir)) {
  fs.mkdirSync(uploadsDir, { recursive: true });
}

interface FirebaseAppletConfig {
  apiKey?: string;
}

function readFirebaseApiKey(): string {
  try {
    const configPath = path.resolve(rootDir, 'firebase-applet-config.json');
    const raw = fs.readFileSync(configPath, 'utf-8');
    const parsed = JSON.parse(raw) as FirebaseAppletConfig;
    return parsed.apiKey || '';
  } catch {
    return '';
  }
}

async function verifyAdminIdToken(idToken: string): Promise<{ ok: boolean; email?: string; reason?: string }> {
  const apiKey = readFirebaseApiKey();
  if (!apiKey) {
    return { ok: false, reason: 'Firebase API key not configured on server.' };
  }

  const response = await fetch(
    `https://identitytoolkit.googleapis.com/v1/accounts:lookup?key=${encodeURIComponent(apiKey)}`,
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ idToken }),
    }
  );

  if (!response.ok) {
    return { ok: false, reason: 'Invalid or expired Firebase ID token.' };
  }

  const data = (await response.json()) as {
    users?: Array<{ email?: string; emailVerified?: boolean }>;
  };
  const user = data.users?.[0];
  if (!user || !user.email || !user.emailVerified) {
    return { ok: false, reason: 'Verified Google email required.' };
  }

  if (user.email.trim().toLowerCase() !== ADMIN_GOOGLE_EMAIL) {
    return { ok: false, reason: 'Access denied for this Google account.' };
  }

  return { ok: true, email: user.email };
}

const ALLOWED_MIME_TYPES: Record<string, string> = {
  'image/jpeg': '.jpg',
  'image/jpg': '.jpg',
  'image/png': '.png',
  'image/webp': '.webp',
};

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '8mb' }));

  // Serve uploaded images across both dev and production
  app.use('/uploads', express.static(uploadsDir, { maxAge: '7d' }));

  // Admin-only image upload endpoint
  app.post('/api/upload', async (req, res) => {
    try {
      const authHeader = req.headers.authorization || '';
      const token = authHeader.startsWith('Bearer ') ? authHeader.slice(7).trim() : '';
      if (!token) {
        res.status(401).json({ error: 'Требуется авторизация администратора.' });
        return;
      }

      const verification = await verifyAdminIdToken(token);
      if (!verification.ok) {
        res.status(403).json({ error: verification.reason || 'Доступ запрещён.' });
        return;
      }

      const { mimeType, base64Data } = req.body as {
        mimeType?: string;
        base64Data?: string;
      };

      if (!mimeType || !ALLOWED_MIME_TYPES[mimeType]) {
        res.status(400).json({ error: 'Допустимы только изображения JPG, PNG или WEBP.' });
        return;
      }

      if (!base64Data || typeof base64Data !== 'string') {
        res.status(400).json({ error: 'Отсутствуют данные изображения.' });
        return;
      }

      const cleanBase64 = base64Data.replace(/^data:image\/[a-zA-Z+]+;base64,/, '');
      const buffer = Buffer.from(cleanBase64, 'base64');

      if (buffer.length === 0 || buffer.length > 5 * 1024 * 1024) {
        res.status(400).json({ error: 'Размер файла не должен превышать 5 МБ.' });
        return;
      }

      const ext = ALLOWED_MIME_TYPES[mimeType];
      const uniqueName = `img_${Date.now()}_${crypto.randomBytes(6).toString('hex')}${ext}`;
      const targetPath = path.resolve(uploadsDir, uniqueName);
      fs.writeFileSync(targetPath, buffer);

      res.status(201).json({ url: `/uploads/${uniqueName}` });
    } catch (error) {
      console.error('Upload error:', error);
      res.status(500).json({ error: 'Ошибка сервера при сохранении изображения.' });
    }
  });

  if (process.env.NODE_ENV === 'production') {
    const distDir = path.resolve(rootDir, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      res.sendFile(path.resolve(distDir, 'index.html'));
    });
  } else {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
