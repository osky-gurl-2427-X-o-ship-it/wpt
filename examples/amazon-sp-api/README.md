# Amazon SP-API example

The `get-marketplace-participations.mjs` example uses the North America SP-API
endpoint and reads LWA credentials from environment variables. Node.js 14.18 or
later is required.

Set these variables in your shell without committing credentials to the
repository:

- `SP_API_CLIENT_ID`
- `SP_API_CLIENT_SECRET`
- `SP_API_REFRESH_TOKEN`

Then run the example from the repository root:

```sh
node examples/amazon-sp-api/get-marketplace-participations.mjs
```
