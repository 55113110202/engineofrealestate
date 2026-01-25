# Pica Email Configuration

## Overview
The application uses Pica Passthrough API to send emails via Gmail. All Pica-related configurations are now managed through environment variables.

## Required Environment Variables

Add these to your `.env` file:

```env
# Pica Email Configuration
PICA_SECRET_KEY=sk_live_OcmB76_f-qbjkKlZBzcOrzqwsdCHffQKgZfvg6-dAHI
PICA_GMAIL_CONNECTION_KEY=live::gmail::default::0fae2f537ef2410f82c4d382dd764ff2
PICA_RECIPIENT_EMAIL=mohands.blr@gmail.com
```

## Environment Variable Details

### 1. PICA_SECRET_KEY
- **Purpose:** API authentication key for Pica
- **Current Value:** `sk_live_OcmB76_f-qbjkKlZBzcOrzqwsdCHffQKgZfvg6-dAHI`
- **Where to get:** Pica Dashboard → Settings → API Keys

### 2. PICA_GMAIL_CONNECTION_KEY
- **Purpose:** Identifies which Gmail account to send emails from
- **Current Value:** `live::gmail::default::0fae2f537ef2410f82c4d382dd764ff2`
- **Connected to:** The Gmail account you authorize in Pica
- **Where to get:** Pica Dashboard → Connections → Gmail → Connection Key
- **Important:** Make sure this is connected to m.rushithaa@gmail.com (not perealtorsit@gmail.com)

### 3. PICA_RECIPIENT_EMAIL
- **Purpose:** Default recipient email for all notifications
- **Current Value:** `mohands.blr@gmail.com`
- **Note:** All property submissions, service requests, and contact inquiries are sent to this email

## Email Flow

### Sender (FROM)
- Emails are sent FROM: **m.rushithaa@gmail.com**
- This is determined by the Gmail account connected to `PICA_GMAIL_CONNECTION_KEY`

### Recipient (TO)
- Emails are sent TO: **mohands.blr@gmail.com**
- This is configured via `PICA_RECIPIENT_EMAIL`

## Email Types

The system sends 3 types of emails:

### 1. Property Submission Email
- **Trigger:** When a property is submitted via `/api/submit-property`
- **Subject:** `New Property Submission - {propertyId} - {category} {propertyType} for {transactionType}`
- **Content:** Complete property details including owner info, property specs, pricing, amenities

### 2. Service Request Email
- **Trigger:** When a service request is submitted via `/api/service-seeker`
- **Subject:** `New Service Request - {serviceType} - {customerName}`
- **Content:** Customer details, service type, requirement description, property details (if applicable)

### 3. Contact Inquiry Email
- **Trigger:** When someone inquires about a property
- **Subject:** `Contact Inquiry - {propertyId} - {name}` or `Contact Inquiry - {name}`
- **Content:** Contact details, property of interest (if applicable)

## How to Change Email Sender

If you want to send emails from a different Gmail account:

1. Go to Pica Dashboard (https://app.picaos.com)
2. Navigate to Connections
3. Add a new Gmail connection or update existing one
4. Authorize the new Gmail account
5. Copy the new connection key
6. Update `PICA_GMAIL_CONNECTION_KEY` in `.env` file
7. Restart the application

## How to Change Email Recipient

To send emails to a different recipient:

1. Update `PICA_RECIPIENT_EMAIL` in `.env` file
2. Restart the application

No code changes needed!

## Troubleshooting

### Emails not being sent
1. Check if all environment variables are set correctly
2. Verify the Gmail connection is active in Pica Dashboard
3. Check application logs for Pica API errors
4. Ensure the Pica secret key is valid and not expired

### Emails sent from wrong account
- The sender email is determined by the Gmail account connected to `PICA_GMAIL_CONNECTION_KEY`
- Verify which Gmail account is connected in Pica Dashboard
- Update the connection if needed

### Emails going to wrong recipient
- Check `PICA_RECIPIENT_EMAIL` value in `.env`
- Restart the application after changing the value

## Code References

- **Email Library:** `src/lib/pica-email.ts`
- **Property Submission:** `src/app/api/submit-property/route.ts`
- **Service Request:** `src/app/api/service-seeker/route.ts`
- **Contact Inquiry:** `src/app/api/contact-inquiry/route.ts`

## Security Notes

- Never commit `.env` file to version control
- Keep `PICA_SECRET_KEY` confidential
- Rotate API keys periodically
- Use environment-specific keys for development/staging/production

## Status: ✅ FULLY CONFIGURED

All Pica email configurations are now managed via environment variables. No hardcoded values remain in the codebase.

Last Updated: January 2025
