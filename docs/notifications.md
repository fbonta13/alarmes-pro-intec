# Quote request notifications (not created yet)

Per the brief, nothing here has been created in a live account. Ask before creating the workflow or the webhook.

## Flow

1. The site's `/api/quote` endpoint inserts a row in `public.quote_requests` (anon key, insert-only RLS).
2. A **Supabase Database Webhook** on `INSERT` into `quote_requests` sends the new row to n8n.
3. The **n8n workflow** formats an email and sends it to `tech@alarmesprointec.ca`.

The email contains personal information, so it goes only to that address. Nothing is sent to the visitor in Phase 1; a confirmation email to the visitor can be added later if the client wants one.

## 1. Supabase Database Webhook

Dashboard → Database → Webhooks → Create:

| Setting | Value |
|---|---|
| Name | `quote_requests_to_n8n` |
| Table | `public.quote_requests` |
| Events | Insert |
| Type | HTTP Request, POST |
| URL | the n8n Webhook node's production URL |
| Headers | `x-webhook-secret: <long random string>` (same value stored in n8n) |
| Timeout | 5000 ms |

## 2. n8n workflow

Nodes:

1. **Webhook** (POST, path `prointec-quote`, respond immediately with 200). Header auth: `x-webhook-secret`.
2. **IF**: `{{$json.body.type}}` equals `INSERT` (ignore anything else).
3. **Set**: build the fields below from `{{$json.body.record}}`.
4. **Send Email** (SMTP credential of the client's mail provider), to `tech@alarmesprointec.ca`, reply-to = visitor email if present.

Email subject:

```
Nouvelle demande de soumission : {{service || 'non précisé'}} ({{postal_code}})
```

Email body (plain text):

```
Nom : {{name}}
Téléphone : {{phone}}
Courriel : {{email}}
Code postal : {{postal_code}}
Service : {{service}}
Propriété : {{property_type}}
Préoccupations : {{needs.join(', ')}}
Panneau actuel : {{existing_panel_brand}}
Message :
{{message}}

Configuration (outil Concevoir) : {{JSON.stringify(config)}}
Page : {{source_page}}  Langue : {{locale}}
Consentement : {{consent_at}}
Reçue : {{created_at}}
```

Importable skeleton (replace the credential IDs after import):

```json
{
  "name": "Pro Intec: quote request email",
  "nodes": [
    { "name": "Webhook", "type": "n8n-nodes-base.webhook", "typeVersion": 2, "position": [0, 0],
      "parameters": { "httpMethod": "POST", "path": "prointec-quote", "authentication": "headerAuth", "responseMode": "onReceived" } },
    { "name": "Only inserts", "type": "n8n-nodes-base.if", "typeVersion": 2, "position": [220, 0],
      "parameters": { "conditions": { "string": [{ "value1": "={{$json.body.type}}", "value2": "INSERT" }] } } },
    { "name": "Email tech@", "type": "n8n-nodes-base.emailSend", "typeVersion": 2, "position": [440, 0],
      "parameters": {
        "toEmail": "tech@alarmesprointec.ca",
        "subject": "=Nouvelle demande de soumission : {{$json.body.record.service || 'non précisé'}} ({{$json.body.record.postal_code}})",
        "emailFormat": "text",
        "text": "=Nom : {{$json.body.record.name}}\nTéléphone : {{$json.body.record.phone}}\nCourriel : {{$json.body.record.email}}\nCode postal : {{$json.body.record.postal_code}}\nService : {{$json.body.record.service}}\nPropriété : {{$json.body.record.property_type}}\nPréoccupations : {{($json.body.record.needs || []).join(', ')}}\nPanneau actuel : {{$json.body.record.existing_panel_brand}}\nMessage :\n{{$json.body.record.message}}\n\nConfiguration : {{JSON.stringify($json.body.record.config)}}\nPage : {{$json.body.record.source_page}} ({{$json.body.record.locale}})\nConsentement : {{$json.body.record.consent_at}}",
        "options": { "replyTo": "={{$json.body.record.email || ''}}" }
      } }
  ],
  "connections": {
    "Webhook": { "main": [[{ "node": "Only inserts", "type": "main", "index": 0 }]] },
    "Only inserts": { "main": [[{ "node": "Email tech@", "type": "main", "index": 0 }]] }
  }
}
```

## Environment variables (Vercel)

| Variable | Where | Notes |
|---|---|---|
| `SUPABASE_URL` | Production, Preview | Project URL |
| `SUPABASE_ANON_KEY` | Production, Preview | Publishable/anon key; RLS allows insert only |
| `PUBLIC_TURNSTILE_SITE_KEY` | Production, Preview | Cloudflare Turnstile site key |
| `TURNSTILE_SECRET_KEY` | Production, Preview | Turnstile secret |

Without them, preview builds use Cloudflare's public test keys for Turnstile and the form shows its error state (with phone and email) because there is nowhere to store the request. Production builds fail if any is missing.

Recommended Supabase region: `ca-central-1` (Montreal), so requests stay in Canada. Law 25 still expects a privacy impact assessment before personal information leaves Quebec; confirm with the client.
