# Environment Variables Documentation

This document provides detailed information about all environment variables used in the Make My Shelters application.

## Quick Setup

1. Copy `.env.example` to `.env`:
   ```bash
   cp .env.example .env
   ```

2. Fill in your actual values in `.env`

3. **NEVER** commit `.env` to version control (it's in `.gitignore`)

---

## Environment Variables Reference

### 🔐 Appwrite Configuration

| Variable | Required | Description | Example |
|----------|----------|-------------|---------|
| `NEXT_PUBLIC_APPWRITE_ENDPOINT` | ✅ | Appwrite API endpoint | `https://cloud.appwrite.io/v1` |
| `NEXT_PUBLIC_APPWRITE_PROJECT_ID` | ✅ | Your Appwrite project ID | `67a1234567890abcdef` |
| `APPWRITE_API_KEY` | ✅ | Server-side API key (keep secret!) | `standard_abc123...` |
| `NEXT_PUBLIC_APPWRITE_DATABASE_ID` | ✅ | Database name | `make-my-shelters` |
| `NEXT_PUBLIC_APPWRITE_PROPERTIES_COLLECTION_ID` | ✅ | Properties collection ID | `properties` |
| `NEXT_PUBLIC_APPWRITE_CUSTOMERS_COLLECTION_ID` | ✅ | Customers collection ID | `customers` |
| `NEXT_PUBLIC_APPWRITE_SERVICE_SEEKERS_COLLECTION_ID` | ✅ | Service seekers collection ID | `service-seekers` |
| `NEXT_PUBLIC_APPWRITE_BUCKET_ID` | ✅ | Storage bucket for images | `property-images` |

**Where to get:**
- Sign up at https://cloud.appwrite.io
- Create a new project
- Go to Settings → API Keys to create server key
- Create database and collections as needed

---

### 📧 Pica Email Configuration

| Variable | Required | Description | Example |
|----------|----------|-------------|---------|
| `PICA_SECRET_KEY` | ✅ | Pica API secret key | `sk_live_abc123...` |
| `PICA_GMAIL_CONNECTION_KEY` | ✅ | Gmail connection identifier | `live::gmail::default::abc123...` |
| `PICA_ACTION_ID` | ✅ | Pica action ID for sending emails | `conn_mod_def::F_JeJ_A_TKg::...` |
| `PICA_RECIPIENT_EMAIL` | ✅ | Email address to receive notifications | `admin@yourdomain.com` |

**Where to get:**
- Sign up at https://app.picaos.com
- Connect your Gmail account
- Get credentials from Dashboard → Settings → API Keys
- Get connection key from Dashboard → Connections → Gmail

**Email Sender:**
- Emails are sent FROM the Gmail account connected to `PICA_GMAIL_CONNECTION_KEY`
- Emails are sent TO the address in `PICA_RECIPIENT_EMAIL`

---

### 📱 MSG91 OTP Configuration

| Variable | Required | Description | Example |
|----------|----------|-------------|---------|
| `MSG91_AUTH_KEY` | ⚠️ Optional | MSG91 authentication key | `abc123def456...` |
| `MSG91_TEMPLATE_ID` | ⚠️ Optional | OTP template ID | `67a123456789...` |
| `MSG91_SENDER_ID` | ⚠️ Optional | Sender ID for SMS | `MMSHLR` |

**Where to get:**
- Sign up at https://msg91.com
- Get auth key from Dashboard → Settings → API Keys
- Create OTP template and get template ID
- Register sender ID

**Fallback Behavior:**
- If MSG91 fails or is not configured, the system gracefully proceeds without OTP authentication
- Users can still submit properties and service requests
- See `docs/MSG91_FALLBACK_IMPLEMENTATION.md` for details

---

### ☁️ Cloudinary Configuration

| Variable | Required | Description | Example |
|----------|----------|-------------|---------|
| `NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME` | ✅ | Your Cloudinary cloud name | `your-cloud-name` |
| `CLOUDINARY_API_KEY` | ✅ | Cloudinary API key | `123456789012345` |
| `CLOUDINARY_API_SECRET` | ✅ | Cloudinary API secret (keep secret!) | `abc123def456...` |

**Where to get:**
- Sign up at https://cloudinary.com
- Get credentials from Dashboard → Settings → Access Keys

---

### ⭐ Google Business Rating

| Variable | Required | Description | Default |
|----------|----------|-------------|---------|
| `GOOGLE_RATING` | ❌ | Business rating (0.0 - 5.0) | `5.0` |
| `GOOGLE_REVIEW_COUNT` | ❌ | Number of reviews | `21` |
| `GOOGLE_BUSINESS_NAME` | ❌ | Business name | `Make My Shelters` |

**Usage:**
- These values are displayed on the website
- Update them to match your actual Google Business rating
- Fallback values are used if not set

---

### 🌐 Website Configuration

| Variable | Required | Description | Example |
|----------|----------|-------------|---------|
| `NEXT_PUBLIC_WEBSITE_URL` | ✅ | Your website URL | `https://www.yourdomain.com` |
| `NEXT_PUBLIC_BASE_URL` | ✅ | Base URL for API calls | `https://www.yourdomain.com` |

**Usage:**
- Used in email templates for property links
- Used for canonical URLs and SEO
- Used for API endpoint resolution

---

### 🔒 Security (CAPTCHA)

| Variable | Required | Description | Example |
|----------|----------|-------------|---------|
| `NEXT_PUBLIC_TURNSTILE_SITE_KEY` | ⚠️ Optional | Cloudflare Turnstile site key | `0x4AAA...` |
| `TURNSTILE_SECRET_KEY` | ⚠️ Optional | Cloudflare Turnstile secret key | `0x4BBB...` |
| `NEXT_PUBLIC_RECAPTCHA_SITE_KEY` | ⚠️ Optional | Google reCAPTCHA site key | `6Lc...` |
| `RECAPTCHA_SECRET_KEY` | ⚠️ Optional | Google reCAPTCHA secret key | `6Lc...` |

**Where to get:**
- **Turnstile:** https://dash.cloudflare.com → Turnstile
- **reCAPTCHA:** https://www.google.com/recaptcha/admin

---

### 📊 Analytics

| Variable | Required | Description | Example |
|----------|----------|-------------|---------|
| `NEXT_PUBLIC_GA_MEASUREMENT_ID` | ⚠️ Optional | Google Analytics measurement ID | `G-XXXXXXXXXX` |

**Where to get:**
- Google Analytics → Admin → Data Streams → Measurement ID

---

### 📝 Sanity CMS (Optional)

| Variable | Required | Description | Example |
|----------|----------|-------------|---------|
| `NEXT_PUBLIC_SANITY_PROJECT_ID` | ⚠️ Optional | Sanity project ID | `abc123def` |
| `NEXT_PUBLIC_SANITY_DATASET` | ⚠️ Optional | Sanity dataset name | `production` |
| `SANITY_API_TOKEN` | ⚠️ Optional | Sanity API token | `sk...` |

**Where to get:**
- Sign up at https://www.sanity.io
- Create a project and get credentials

---

### 🤖 Gemini AI (NRI Property Pulse)

| Variable | Required | Description | Example |
|----------|----------|-------------|---------|
| `GEMINI_API_KEY` | ⚠️ Optional | Google Gemini API key | `AIza...` |

**Where to get:**
- Google AI Studio → Get API Key
- https://makersuite.google.com/app/apikey

---

## Security Best Practices

### ✅ DO:
- Keep `.env` file in `.gitignore`
- Use different values for dev/staging/production
- Rotate API keys periodically
- Use strong, unique keys for each service
- Store production secrets in secure vault (Vercel, AWS Secrets Manager, etc.)

### ❌ DON'T:
- Commit `.env` to version control
- Share API keys in public channels
- Use production keys in development
- Hardcode secrets in source code
- Expose server-side keys to the browser

---

## Environment-Specific Configuration

### Development
```bash
NODE_ENV=development
NEXT_PUBLIC_WEBSITE_URL=http://localhost:3000
NEXT_PUBLIC_BASE_URL=http://localhost:3000
```

### Production
```bash
NODE_ENV=production
NEXT_PUBLIC_WEBSITE_URL=https://www.yourdomain.com
NEXT_PUBLIC_BASE_URL=https://www.yourdomain.com
```

---

## Vercel Deployment

When deploying to Vercel:

1. Go to Project Settings → Environment Variables
2. Add all required variables
3. Set appropriate environment (Production/Preview/Development)
4. Redeploy after adding variables

**Important:** `NEXT_PUBLIC_*` variables are exposed to the browser, so only use them for non-sensitive data.

---

## Troubleshooting

### Emails not sending?
- Check `PICA_SECRET_KEY` and `PICA_GMAIL_CONNECTION_KEY`
- Verify Gmail connection in Pica Dashboard
- Check `PICA_RECIPIENT_EMAIL` is valid

### OTP not working?
- Check `MSG91_AUTH_KEY` and `MSG91_TEMPLATE_ID`
- System will fallback gracefully if MSG91 fails
- See `docs/MSG91_FALLBACK_IMPLEMENTATION.md`

### Images not uploading?
- Check `CLOUDINARY_API_KEY` and `CLOUDINARY_API_SECRET`
- Verify cloud name is correct

### Database errors?
- Check all `APPWRITE_*` variables
- Verify database and collections exist
- Check API key permissions

---

## Summary of Changes from Hardcoded Values

### ✅ Moved to Environment Variables:
1. **PICA_ACTION_ID** - Was hardcoded, now configurable
2. **PICA_RECIPIENT_EMAIL** - Was hardcoded to `mohands.blr@gmail.com`
3. **Website URL** - Was hardcoded to `https://www.perealtors.com`
4. **Google Rating** - Was hardcoded (5.0, 21 reviews)
5. **Google Business Name** - Was hardcoded to "Make My Shelters"

### 📝 Benefits:
- Easy to change values without code changes
- Different values for different environments
- Better security (no secrets in code)
- Easier deployment and configuration

---

## Need Help?

- Check `.env.example` for reference
- See individual service documentation
- Contact support if issues persist

Last Updated: January 2025
