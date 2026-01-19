# Cloudflare Pages Deployment Guide

This guide walks you through deploying the Timeless Love frontend to Cloudflare Pages.

## Prerequisites

- A Cloudflare account ([sign up here](https://dash.cloudflare.com/sign-up))
- GitHub repository connected to Cloudflare Pages
- Supabase project set up
- Backend API deployed (see `../backend/AWS_LIGHTSAIL_DEPLOYMENT.md`)

## Overview

Cloudflare Pages provides:
- ✅ Global CDN with edge caching
- ✅ Automatic SSL/TLS certificates
- ✅ Built-in DDoS protection
- ✅ Unlimited bandwidth
- ✅ Automatic deployments from Git
- ✅ Preview deployments for branches
- ✅ Fast build times with Bun support

## Quick Start

### 1. Connect Your Repository

1. Log in to [Cloudflare Dashboard](https://dash.cloudflare.com)
2. Navigate to **Workers & Pages** → **Create application** → **Pages**
3. Click **Connect to Git**
4. Authorize Cloudflare to access your GitHub/GitLab account
5. Select the `timelesslove-alpha-0.3` repository

### 2. Configure Build Settings

Set the following build configuration:

| Setting | Value |
|---------|-------|
| **Production branch** | `main` |
| **Build command** | `cd frontend && bun install && bun run build` |
| **Build output directory** | `frontend/dist` |
| **Root directory** | `/` |

**Environment variables** (required - set in Cloudflare Pages):
- `VITE_SUPABASE_URL` - Your Supabase project URL
- `VITE_SUPABASE_ANON_KEY` - Your Supabase anon/public key
- `VITE_API_BASE_URL` - Your backend API URL (e.g., `https://api.timelesslove.ai`)
- `VITE_API_VERSION` - API version (default: `v1`)
- `VITE_STRIPE_PUBLISHABLE_KEY` - Stripe publishable key (optional)

### 3. Advanced Build Configuration (Optional)

For more control, you can use the `cloudflare-build.json` file included in this repository:

```bash
# Build command using the configuration file
cd frontend && bun install && bun run build:production
```

This uses the production build script which includes:
- Environment validation
- Type generation from backend
- Build optimization
- Cloudflare configuration file copying

### 4. Deploy

1. Click **Save and Deploy**
2. Cloudflare Pages will:
   - Clone your repository
   - Install dependencies with Bun
   - Run the build command
   - Deploy to the global CDN
3. Your site will be live at `https://<your-project>.pages.dev`

## Custom Domain Setup

### Add a Custom Domain

1. In Cloudflare Pages dashboard, go to your project
2. Click **Custom domains** tab
3. Click **Set up a custom domain**
4. Enter your domain (e.g., `timelesslove.com`)
5. Follow DNS configuration instructions

**DNS Records** (if using Cloudflare DNS):
- Cloudflare will automatically create a CNAME record
- If not using Cloudflare DNS, add a CNAME pointing to `<your-project>.pages.dev`

### SSL/TLS Configuration

Cloudflare Pages automatically provisions SSL certificates:
- ✅ Free SSL/TLS certificates
- ✅ Automatic renewal
- ✅ Support for custom domains
- ✅ HTTP/3 and QUIC support

**Recommended Settings** (in Cloudflare Dashboard → SSL/TLS):
- **SSL/TLS encryption mode**: Full (strict)
- **Minimum TLS Version**: TLS 1.2
- **Always Use HTTPS**: On
- **Automatic HTTPS Rewrites**: On

## Environment Variables

### Setting Environment Variables

1. In Cloudflare Pages dashboard, go to your project
2. Click **Settings** → **Environment variables**
3. Add variables for **Production** and **Preview** environments

**Production Environment Variables**:
```env
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key
VITE_API_BASE_URL=https://api.timelesslove.ai
VITE_API_VERSION=v1
VITE_STRIPE_PUBLISHABLE_KEY=pk_live_...
```

**Preview Environment Variables** (for branch deployments):
```env
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key
VITE_API_BASE_URL=https://api.timelesslove.ai
VITE_API_VERSION=v1
VITE_STRIPE_PUBLISHABLE_KEY=pk_test_...
```

### Environment Variable Security

⚠️ **Important Security Notes**:
- Never commit `.env` files to version control
- Use `.env.production.example` as a template
- All `VITE_*` variables are **public** and included in the client bundle
- Never put secrets in `VITE_*` variables (they're visible in the browser)
- Use Supabase RLS and backend API authentication for security

## Build Configuration Files

### `_headers` File

Located at `public/_headers`, this file configures security headers:
- **X-Frame-Options**: Prevents clickjacking
- **Content-Security-Policy**: Restricts resource loading
- **X-Content-Type-Options**: Prevents MIME sniffing
- **Cache-Control**: Optimizes asset caching

**Customization**: Update the CSP `connect-src` directive with your actual Supabase URL and backend API URL.

### `_redirects` File

Located at `public/_redirects`, this file handles SPA routing:
- All routes redirect to `index.html` for React Router
- Preserves the URL path in the browser

## Deployment Strategies

### Production Deployment

**Automatic Deployments**:
- Push to `main` branch triggers production deployment
- Cloudflare builds and deploys automatically
- Old deployment remains active until new one succeeds (zero-downtime)

**Manual Deployment**:
1. In Cloudflare Pages dashboard, click **Deployments**
2. Click **Create deployment**
3. Select branch and deploy

### Preview Deployments

Every push to a non-production branch creates a preview deployment:
- Unique URL: `https://<branch>.<your-project>.pages.dev`
- Uses Preview environment variables
- Perfect for testing before merging to main

### Rollback

To rollback to a previous deployment:
1. Go to **Deployments** tab
2. Find the deployment you want to rollback to
3. Click **...** → **Rollback to this deployment**

## Performance Optimization

### Build Optimization

The frontend is already optimized with:
- ✅ Vite code splitting and tree shaking
- ✅ Asset minification (JS, CSS, HTML)
- ✅ Image optimization (use `<img loading="lazy">`)
- ✅ Font preloading (configured in `index.html`)

### Caching Strategy

Cloudflare Pages automatically caches assets:
- **Static assets** (`/assets/*`): 1 year cache (immutable)
- **HTML files**: No cache (always fresh)
- **Fonts**: 1 year cache (immutable)

These are configured in `public/_headers`.

### Edge Caching

Cloudflare's global CDN automatically:
- Caches static assets at edge locations worldwide
- Serves content from the nearest data center to users
- Reduces latency and improves load times

## Monitoring & Analytics

### Cloudflare Web Analytics

1. In Cloudflare Pages dashboard, go to your project
2. Click **Analytics** tab
3. Enable **Web Analytics** (free, privacy-friendly)

**Metrics available**:
- Page views and unique visitors
- Top pages and referrers
- Browser and device statistics
- Core Web Vitals (LCP, FID, CLS)

### Build Logs

Access build logs for debugging:
1. Go to **Deployments** tab
2. Click on any deployment
3. View **Build log** and **Function log**

### Error Tracking (Optional)

Consider integrating error tracking:
- **Sentry**: Add `VITE_SENTRY_DSN` environment variable
- **LogRocket**: For session replay and debugging
- **Datadog**: For comprehensive monitoring

## Troubleshooting

### Build Failures

**Common issues**:

1. **Missing environment variables**
   - Check **Settings** → **Environment variables**
   - Ensure all required `VITE_*` variables are set

2. **Type generation fails**
   - Backend must be accessible during build
   - Comment out `prebuild` script in `package.json` if backend is unavailable
   - Manually run `bun run generate:types` when backend is ready

3. **Bun not found**
   - Cloudflare Pages supports Bun natively
   - Ensure build command includes `bun install`
   - Check build logs for Bun version

4. **Out of memory**
   - Cloudflare Pages has generous build limits
   - Optimize dependencies (remove unused packages)
   - Consider code splitting for large bundles

### Runtime Issues

1. **CORS errors**
   - Ensure backend API has correct CORS origins
   - Backend must allow `https://<your-domain>.pages.dev`
   - Check `CORS_ORIGINS` in backend configuration

2. **Supabase connection issues**
   - Verify `VITE_SUPABASE_URL` is correct
   - Check `VITE_SUPABASE_ANON_KEY` is valid
   - Test Supabase connection in browser console

3. **API not connecting**
   - Verify `VITE_API_BASE_URL` points to backend
   - Ensure backend is deployed and accessible
   - Check network tab for failed requests

4. **Blank page / white screen**
   - Check browser console for errors
   - Verify `dist/index.html` exists in deployment
   - Check CSP headers aren't blocking resources

### Debugging Tips

1. **Use Preview Deployments**: Test changes in preview before merging to production
2. **Check Build Logs**: Cloudflare provides detailed build output
3. **Browser DevTools**: Use Network and Console tabs to debug runtime issues
4. **Cloudflare Analytics**: Monitor Core Web Vitals and error rates
5. **Local Preview**: Run `bun run preview` to test production build locally

## Security Best Practices

### Content Security Policy

The `_headers` file includes a strict CSP. Update it with your actual URLs:

```
Content-Security-Policy: default-src 'self'; script-src 'self' 'unsafe-inline' 'unsafe-eval' https://js.stripe.com; connect-src 'self' https://YOUR-PROJECT.supabase.co https://YOUR-BACKEND-API.com wss://YOUR-PROJECT.supabase.co;
```

Replace `YOUR-PROJECT` and `YOUR-BACKEND-API` with your actual URLs.

### Environment Variable Security

- ✅ Never commit `.env` files
- ✅ Use separate keys for production and preview
- ✅ Rotate Supabase keys periodically
- ✅ Use Supabase RLS for data access control
- ⚠️ Remember: `VITE_*` variables are **public**

### HTTPS Enforcement

Cloudflare automatically enforces HTTPS:
- Enable **Always Use HTTPS** in SSL/TLS settings
- Use HSTS headers (configured in `_headers`)
- Ensure backend API also uses HTTPS

## CI/CD Integration

### GitHub Actions (Optional)

For additional build steps or testing before deployment:

```yaml
name: Deploy to Cloudflare Pages

on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3

      - name: Setup Bun
        uses: oven-sh/setup-bun@v1

      - name: Install dependencies
        run: cd frontend && bun install

      - name: Run tests
        run: cd frontend && bun test:run

      - name: Build
        run: cd frontend && bun run build
        env:
          VITE_SUPABASE_URL: ${{ secrets.VITE_SUPABASE_URL }}
          VITE_SUPABASE_ANON_KEY: ${{ secrets.VITE_SUPABASE_ANON_KEY }}
          VITE_API_BASE_URL: ${{ secrets.VITE_API_BASE_URL }}

      - name: Deploy to Cloudflare Pages
        uses: cloudflare/pages-action@v1
        with:
          apiToken: ${{ secrets.CLOUDFLARE_API_TOKEN }}
          accountId: ${{ secrets.CLOUDFLARE_ACCOUNT_ID }}
          projectName: timeless-love
          directory: frontend/dist
```

## Cost Estimation

Cloudflare Pages pricing (as of 2024):

| Feature | Free Plan | Pro Plan ($20/month) |
|---------|-----------|---------------------|
| Builds | 500/month | 5,000/month |
| Bandwidth | Unlimited | Unlimited |
| Requests | Unlimited | Unlimited |
| Custom domains | Unlimited | Unlimited |
| Preview deployments | Yes | Yes |
| Build time | 20 min | 20 min |

**For most projects, the Free plan is sufficient.**

## Next Steps

After deploying the frontend:

1. ✅ Verify deployment at `https://<your-project>.pages.dev`
2. ✅ Test authentication flow with Supabase
3. ✅ Test backend API connectivity
4. ✅ Set up custom domain
5. ✅ Enable Cloudflare Web Analytics
6. ✅ Configure error tracking (Sentry, etc.)
7. ✅ Monitor Core Web Vitals
8. ✅ Set up staging environment (preview deployments)

## Additional Resources

- [Cloudflare Pages Documentation](https://developers.cloudflare.com/pages/)
- [Cloudflare Pages Build Configuration](https://developers.cloudflare.com/pages/platform/build-configuration/)
- [Cloudflare Pages Redirects](https://developers.cloudflare.com/pages/platform/redirects/)
- [Cloudflare Pages Headers](https://developers.cloudflare.com/pages/platform/headers/)
- [Cloudflare Web Analytics](https://developers.cloudflare.com/analytics/web-analytics/)

## Support

If you encounter issues:
- Check [Cloudflare Pages Status](https://www.cloudflarestatus.com/)
- Visit [Cloudflare Community](https://community.cloudflare.com/)
- Consult the [Cloudflare Discord](https://discord.gg/cloudflaredev)
- Review build logs in Cloudflare Pages dashboard
