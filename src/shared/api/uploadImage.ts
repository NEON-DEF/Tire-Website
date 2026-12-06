import { auth } from './firebase';

const MAX_UPLOAD_BYTES = 5 * 1024 * 1024;
const ALLOWED_TYPES = ['image/jpeg', 'image/png', 'image/webp'];

function readFileAsDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        resolve(reader.result);
      } else {
        reject(new Error('Не удалось прочитать файл изображения.'));
      }
    };
    reader.onerror = () => reject(new Error('Ошибка чтения файла.'));
    reader.readAsDataURL(file);
  });
}

export async function uploadAdminImage(file: File): Promise<string> {
  if (!ALLOWED_TYPES.includes(file.type)) {
    throw new Error('Поддерживаются только изображения JPG, PNG или WEBP.');
  }

  if (file.size > MAX_UPLOAD_BYTES) {
    throw new Error('Размер изображения не должен превышать 5 МБ.');
  }

  const currentUser = auth.currentUser;
  if (!currentUser) {
    throw new Error('Сессия администратора истекла. Выполните вход повторно.');
  }

  const idToken = await currentUser.getIdToken();
  const base64Data = await readFileAsDataUrl(file);

  const response = await fetch('/api/upload', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${idToken}`,
    },
    body: JSON.stringify({
      fileName: file.name,
      mimeType: file.type,
      base64Data,
    }),
  });

  const payload = (await response.json()) as { url?: string; error?: string };
  if (!response.ok || !payload.url) {
    throw new Error(payload.error || 'Не удалось загрузить изображение на сервер.');
  }

  return payload.url;
}
