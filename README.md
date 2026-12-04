# BukuKita (Backend)

REST API untuk BukuKita, dibangun dengan [Hono](https://hono.dev) dan [Prisma](https://www.prisma.io) di atas PostgreSQL. Saat ini fokus pada autentikasi pengguna berbasis JWT.

## Teknologi

- Hono (web framework)
- Prisma 7 + PostgreSQL
- `bcrypt` untuk hash kata sandi
- `jsonwebtoken` untuk token (berlaku 1 hari)
- TypeScript

## Endpoint

| Method | Path | Keterangan |
|---|---|---|
| `GET` | `/` | Cek server hidup |
| `POST` | `/auth/register` | Daftar akun baru |
| `POST` | `/auth/login` | Masuk dan menerima token JWT |
| `GET` | `/auth/profile` | Profil pengguna, perlu token |

## Model data

```prisma
model User {
  id       String @id @default(cuid())
  email    String @unique
  password String
}
```

## Menjalankan

1. Pasang dependensi:

   ```bash
   npm install
   ```

2. Buat file `.env`:

   ```env
   DATABASE_URL="postgresql://USER:PASSWORD@localhost:5432/bukukita"
   JWT_SECRET="isi-dengan-rahasia-yang-kuat"
   ```

3. Buat tabel dan Prisma Client:

   ```bash
   npx prisma migrate dev
   npx prisma generate
   ```

4. Jalankan `index.ts` dengan runtime TypeScript pilihan Anda (misalnya Bun atau `tsx`). Aplikasi Hono diekspor sebagai `default` dari `index.ts`.

> `JWT_SECRET` wajib diganti di produksi. Jika tidak diisi, kode memakai nilai bawaan `secret`.

## Struktur

```
index.ts          # titik masuk dan routing
utils/auth.ts     # route register, login, profile
utils/crypto.ts   # hash kata sandi dan token JWT
prisma/schema.prisma
prisma.config.ts
```
