# 🍲 OzCook Web — Türkçe Yemek Tarifleri, AI Mutfak Asistanı & Sağlık Modları

[![OzCook Web CI](https://github.com/osmanuguz/OzCook_Web/actions/workflows/ci.yml/badge.svg)](https://github.com/osmanuguz/OzCook_Web/actions/workflows/ci.yml)
![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-8-646CFF?logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?logo=tailwindcss&logoColor=white)
![TanStack Query](https://img.shields.io/badge/TanStack_Query-5-FF4154)
![Zustand](https://img.shields.io/badge/Zustand-5-443E38)
![Vitest](https://img.shields.io/badge/Vitest-Tested-6E9F18?logo=vitest&logoColor=white)

> 🌐 **Canlı Site (Vercel):** https://oz-cook-web.vercel.app/

**OzCook Web**, kullanıcıların evdeki malzemelerle tarif bulabildiği, **OzFit / OzHealth / KYK Yurt** modlarıyla kalori ve beslenme takibi yapabildiği, **Gemini AI Mutfak Asistanı** ile haftalık öğün planı oluşturup AI tariflerini kaydedebildiği modern bir yemek & beslenme platformudur.

## ✨ Öne Çıkan Özellikler
- **Özel Türkçe Tarif API Entegrasyonu:** Eski İngilizce TheMealDB + anlık çeviri yükü kaldırıldı; 805+ gerçek fotoğraflı ve YouTube videolu Türkçe tarif doğrudan `OzCook Türkçe Tarif API`'den çekilir.
- **AI Mutfak Asistanı & Tarif Kaydetme:** Çoklu Gemini model yedekleme (`fallback chain`) + üretilen tarifleri isimlendirip **Kayıtlı Tariflerim** sekmesine kaydetme.
- **Sağlık & Yaşam Modları:** OzFit (kalori/protein), OzHealth (düşük tuz/şeker), KYK Yurt (pratik öğrenci yemekleri) ve Dolabım eşleştiricisi.
- **Modern Frontend Mimarisi:** TypeScript tipleri, TanStack Query önbellekleme, Zustand global store (`persist`), Zod şema doğrulama, global `ErrorBoundary`, `SkeletonCard`, Vitest birim testleri, Playwright E2E ve GitHub Actions CI.

## 🏗️ Mimari

```mermaid
flowchart LR
  UI["React 19 + TypeScript + Tailwind"] --> TQ["TanStack Query (Server State)"]
  UI --> ZS["Zustand (UI State + Persist)"]
  UI --> ZOD["React Hook Form + Zod"]
  TQ --> API["OzCook Türkçe Tarif REST API"]
  UI --> AI["Gemini AI (Multi-Model Fallback)"]
  UI --> FB["Firebase Auth & Cloud Firestore"]
```

## 🚀 Kurulum & Çalıştırma

```bash
npm install --legacy-peer-deps
npm run dev          # Geliştirme sunucusu
npm run typecheck    # TypeScript tip kontrolü
npm test             # Vitest birim testleri
npm run build        # Üretim derlemesi
```
