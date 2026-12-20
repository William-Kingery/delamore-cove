# Release build and deployment verification

1. Use the Node version in `.nvmrc` and install the locked dependencies. Run `npm test`, `npm run build`, and `git diff --check`.
2. Serve the production output using the same SPA fallback as Heroku. Check the main routes, hard reloads on suite pages, browser errors, and missing assets.
3. Record outstanding issues before release. Once a release is authorized, publish through the repository's Heroku workflow in the README.
4. After release, verify HTTPS, route reloads, booking links, and the image requests on the public domain.

Complete when the candidate passes local checks and the authorized deployment passes the public smoke test.

## Results

- The Node 24 test suite, Vite production build, and Git whitespace check passed. The production dependency audit reported zero known vulnerabilities.
- The production preview's static server successfully handled direct loads of all four main routes and all four suite detail URLs. The public release and smoke test remain open.
