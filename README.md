# aws-s3-cd-sample

A minimal static site deployed to S3 + CloudFront by GitHub Actions, with no
long-lived AWS credentials stored anywhere (GitHub OIDC).

## Environments

| Branch | Environment | URL |
|---|---|---|
| `main` | staging | https://dkoy0edlwr9k.cloudfront.net |
| `prod` | production | https://d2343a5dmicccf.cloudfront.net |

Merge to `main` → staging deploys. Merge `main` into `prod` → production deploys.

## How the deploy works

1. `aws s3 sync --delete` uploads the repo root to the environment's bucket
2. The commit SHA is written to `version.txt`
3. CloudFront is invalidated, and the job **waits** for it to complete
4. The job fetches `version.txt` from the CDN and checks it matches the commit

Step 4 is the point. Uploading to S3 does not update the live site — CloudFront
serves cached content until invalidated. Without step 4 a deploy can report
success while the site serves something days old.

`version.txt` is deliberately a **stable** path. An earlier version used a
unique-per-run path, which is always a cache miss and therefore always passed —
a check that could not fail.

## Layout

- `.github/workflows/deploy.yml` — one workflow, both environments, selected by branch
- `index.html` — the entire site

Each environment has its own bucket, its own CloudFront distribution, and its
own IAM role. Each role's trust policy is pinned to a single branch and its
permissions name only its own bucket and distribution, so a staging deploy is
structurally incapable of writing to production.

Markdown is excluded from the sync — anything in the repo root is otherwise
served publicly from the website.
