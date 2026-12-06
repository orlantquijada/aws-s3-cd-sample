# aws-s3-cd-sample

Static Astro marketing site deployed to S3 + CloudFront by GitHub Actions, with
no long-lived AWS credentials stored anywhere (GitHub OIDC).

## Environments

| Branch | Environment | URL |
|---|---|---|
| `main` | staging | https://dkoy0edlwr9k.cloudfront.net |
| `prod` | production | https://d2343a5dmicccf.cloudfront.net |

Merge to `main` → staging deploys. Merge `main` into `prod` → production deploys.

## Local development

```bash
npm install
npm run dev      # local dev server
npm run build    # outputs static site into dist/
npm run preview  # preview dist/ locally
```

## How the deploy works

1. `npm ci` + `npm run build` compiles Astro into plain static files under `dist/` (preserving `.html` filenames via `build.format: 'file'`)
2. `aws s3 sync dist --delete` uploads `dist/` to the environment's bucket
3. The commit SHA is written to `version.txt`
4. CloudFront is invalidated, and the job **waits** for it to complete
5. The job fetches `version.txt` from the CDN and checks it matches the commit

## Layout

- `astro.config.mjs` — static build config (`output: 'static'`, `build.format: 'file'`)
- `src/pages/` — the 6 site pages (`index`, `product`, `support`, `contact`, `legal`, `privacy-policy`)
- `src/layouts/` — `HomeLayout.astro` and `PageLayout.astro`
- `src/components/` — shared `GTMHead`, `GTMBody`, `PageHeader`, `PageFooter`, `SocialLinks`
- `src/styles/` & `src/scripts/` — site stylesheets and vanilla JS
- `public/` — static files copied verbatim to `dist/` (`docs/*.pdf`, `asset/`, `assets/images/`, `favicon.png`, `logo-white.png`)
- `.github/workflows/deploy.yml` — builds Astro and deploys `dist/` to S3 + CloudFront
- `.github/workflows/ci.yml` — verifies `npm run build` and expected `.html` outputs on PRs
