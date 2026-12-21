# Agent rules

The main project guide is `CLAUDE.md`. Rules added since:

- **Phone app in `expo/`** (Expo Router + NativeWind) sits beside the web app and uses the same Lovable Cloud backend. Phone code reads and writes data only through operations under `src/routes/api/public/` (generated client `expo/lib/api.gen.ts`), never `supabase.from()` or server functions. Why: installed store builds keep calling what they shipped with, and only those operations are checked for compatibility.
- **Brand geometry is duplicated** in `expo/lib/rose-geometry.ts` from `src/components/brand/rose-geometry.ts`; change both together. Why: Metro cannot import from outside `expo/`.
