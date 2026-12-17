# SECURITY.md — Security Architecture & Controls

## 1. Security-by-Design Guarantees
1. **Authentication & Authorization**:
   - Firebase Authentication manages password hashing, credential verification, token signing, email verification, and password resets.
   - Cloud Firestore Security Rules (`firestore.rules`) default-deny every path (`allow read, write: if false`).
   - Every private student subcollection (`/users/{uid}/**`) enforces `request.auth.uid == uid`, field allowlists (`hasOnly`), string/numeric range bounds, and immutable ownership fields (`uid`, `createdAt`).
   - Administrator privileges strictly check Firebase Auth Custom Claims (`request.auth.token.admin == true`). A student cannot self-elevate by editing `/users/{uid}.role` (client creation locks `role == 'student'`, client updates disallow `role`).
2. **Code Execution Sandbox Isolation**:
   - Student HTML/CSS/JS runs exclusively inside `<iframe sandbox="allow-scripts">` WITHOUT `allow-same-origin`.
   - This enforces an opaque `"null"` origin inside the iframe, isolating student scripts from the parent SPA's IndexedDB (Firebase Auth tokens), `localStorage`, cookies, and DOM.
   - Infinite-loop instrumentation inserts a monotonic iteration deadline check (`__wcLoopGuard`) inside loops.
   - Parent-child messaging (`window.postMessage`) checks `event.source === iframe.contentWindow` and strictly validates structured message schemas before rendering console logs or test results via `textContent` / React text nodes (zero `dangerouslySetInnerHTML` on untrusted student strings).
3. **Security Track (Module 24) Containment**:
   - Security demonstrations (XSS context explorer, CSRF anatomy simulator, Clickjacking defense preview, HTTP header inspector, PHP/SQL injection pattern analyzer) run strictly on isolated synthetic data models inside the sandbox or safe static pattern visualizers.
   - The main WebCraft Academy platform is NEVER made intentionally vulnerable.
4. **HTTP Security Headers (`firebase.json`)**:
   - `X-Content-Type-Options: nosniff`
   - `X-Frame-Options: DENY`
   - `Referrer-Policy: strict-origin-when-cross-origin`
   - `Permissions-Policy: camera=(), microphone=(), geolocation=(self), payment=(), usb=()`
   - `Cross-Origin-Opener-Policy: same-origin`
   - `Content-Security-Policy` restricting `object-src 'none'`, `base-uri 'self'`, `frame-ancestors 'none'`, `form-action 'self'`, and explicit `connect-src` for Firebase endpoints.
5. **No Client-Side Secrets**:
   - Only Firebase public Web App identifiers (`VITE_FIREBASE_*`) are shipped to the browser; administrative credentials and Firebase service-account JSONs are never stored in the repository.
