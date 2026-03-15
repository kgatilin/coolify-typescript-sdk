# coolify-sdk

Fully typed TypeScript SDK for the [Coolify](https://coolify.io) API. Auto-generated from the [official OpenAPI spec](https://github.com/coollabsio/coolify/blob/v4.x/openapi.yaml).

## Features

- **Full type coverage** — every request/response is typed from the OpenAPI spec
- **Modular API classes** — Applications, Databases, Servers, Services, Projects, and more
- **Axios-based** — familiar HTTP client with interceptors, retries, and cancellation
- **Bearer token auth** — simple security worker pattern for API key management
- **Zero config** — works with Coolify Cloud or any self-hosted instance

## Installation

```bash
npm install coolify-sdk axios
```

## Quick Start

```typescript
import { Applications, Servers, HttpClient } from "coolify-sdk";

// Create an HTTP client pointed at your Coolify instance
const httpClient = new HttpClient({
  baseURL: "https://your-coolify.example.com/api/v1",
  securityWorker: () => ({
    headers: {
      Authorization: `Bearer ${process.env.COOLIFY_API_TOKEN}`,
    },
  }),
});
httpClient.setSecurityData(true);

// Use typed API modules
const apps = new Applications(httpClient);
const servers = new Servers(httpClient);

// List all applications
const { data: appList } = await apps.listApplications({});
console.log(appList);

// Get server details
const { data: server } = await servers.getServerByUuid("your-server-uuid");
console.log(server);
```

## API Modules

| Module | Description |
|--------|-------------|
| `Applications` | Create, update, delete, start/stop applications |
| `Databases` | Manage database resources |
| `Servers` | Server management and validation |
| `Services` | Service lifecycle management |
| `Projects` | Project and environment management |
| `Deployments` | Deployment history and management |
| `Deploy` | Trigger deployments |
| `Security` | Private keys management |
| `Teams` | Team management |
| `CloudTokens` | Cloud token management |
| `GithubApps` | GitHub App integrations |
| `Hetzner` | Hetzner Cloud integration |
| `Resources` | Resource listing |
| `Health` | Healthcheck endpoint |
| `Version` | API version info |
| `Enable` / `Disable` | Enable/disable API access |

## Self-hosted Usage

Point the SDK at your own Coolify instance:

```typescript
const httpClient = new HttpClient({
  baseURL: "http://localhost:8000/api/v1",
  securityWorker: () => ({
    headers: {
      Authorization: `Bearer your-api-token-here`,
    },
  }),
});
```

## Regenerating

To regenerate from the latest OpenAPI spec:

```bash
npm run generate
```

## License

MIT
