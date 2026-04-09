# API Contract: Contact Form Submission

**Endpoint**: `POST /api/contact`
**Purpose**: Receive contact form submissions from The Signal Tower district.

## Request

```typescript
interface ContactRequest {
  name: string; // Required, 1-100 chars
  email: string; // Required, valid email format
  message: string; // Required, 1-2000 chars
  _honeypot?: string; // Honeypot field — must be empty. If filled, silently reject.
}
```

**Headers**:

- `Content-Type: application/json`

## Response

### Success (200)

```typescript
interface ContactSuccessResponse {
  success: true;
  message: 'Message sent successfully';
}
```

### Validation Error (400)

```typescript
interface ContactErrorResponse {
  success: false;
  errors: {
    field: string; // "name" | "email" | "message"
    message: string; // Human-readable error
  }[];
}
```

### Rate Limited (429)

```typescript
interface RateLimitResponse {
  success: false;
  message: 'Too many submissions. Please try again later.';
  retryAfter: number; // Seconds until next allowed submission
}
```

## Rate Limiting

- **Limit**: 3 submissions per IP address per hour
- **Strategy**: In-memory store (resets on cold start — acceptable for portfolio traffic)
- **Response**: 429 with `Retry-After` header

## Spam Protection

- Honeypot field `_honeypot` rendered as a hidden form field
- If `_honeypot` is non-empty: return 200 (fake success) to not alert bots
- Server-side email validation (not just format — check MX record existence)

## Security

- No credentials exposed to client
- Email service API key stored in Vercel environment variable `RESEND_API_KEY`
- Input sanitized server-side before constructing email body
