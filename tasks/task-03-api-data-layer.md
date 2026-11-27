# Task 03: API Data Layer Foundation

## 1. Purpose of the Task

Create the API communication layer that will be used by all product
features.

The purpose of this task is to establish a clean boundary between:

    Feature Components
            ↓
    Redux Actions / Feature Logic
            ↓
    API Services
            ↓
    Backend API

The frontend must never communicate directly with the backend from
components.

This task should prepare the application for:

- Fetching candidate data.
- Generating review queues.
- Updating candidate information.
- Handling API failures.
- Maintaining predictable error states.

The implementation should follow the principles defined in:

- architecture.md
- tech-stack.md

Important product constraint:

The API intentionally introduces latency and failures. The frontend must
handle uncertainty without breaking recruiter trust.

---

# 2. Files Included During the Task

## Files to generate

Create:

    src/services/api/

    ├── apiClient.js
    ├── candidateApi.js
    └── queueApi.js

Create supporting utilities if required:

    src/utils/

    └── errorHandling.js

---

## Existing files referenced

Review:

    server/
    └── server.mjs

Do not modify:

    server/

The backend implementation is outside the scope of this task.

---

# 3. Implementation Details

## API Client

Create:

    src/services/api/apiClient.js

Purpose:

Provide a single HTTP communication layer.

Responsibilities:

- Configure shared request behaviour.
- Handle relative API URLs.
- Parse responses.
- Normalise errors.
- Provide consistent return format.

Example responsibility:

Instead of:

```javascript
fetch("/api/candidates");
```

inside multiple files.

Use:

```javascript
apiClient.get("/candidates");
```

from services.

---

## API Error Handling

The API can:

- Have random latency.
- Fail intentionally.

The API layer should make failures predictable for Redux and UI layers.

Every failed request should expose:

- Error message.
- Status if available.
- Original failure context.

Do not hide API failures.

---

## Candidate API Service

Create:

    src/services/api/candidateApi.js

Purpose:

Contain candidate-related backend communication.

Prepare functions for:

### Fetch candidates

Example:

```javascript
candidateApi.getCandidates();
```

Used later by:

- Attention Map.
- Candidate Queue.
- Candidate Workspace.

---

### Update candidate stage

Example:

```javascript
candidateApi.updateCandidateStage(candidateId, stage);
```

Used later by:

- Candidate Workspace.
- Stage update workflow.

---

Rules:

This file should only communicate with the backend.

It should not:

- Manage Redux state.
- Contain UI logic.
- Decide business rules.

---

## Queue API Service

Create:

    src/services/api/queueApi.js

Purpose:

Contain queue-related backend communication.

Prepare functions for:

### Queue generation

Example:

```javascript
queueApi.generateQueue(goal);
```

The service should only request data.

It should not:

- Decide which candidates belong in the queue.
- Rank candidates.
- Add recommendation logic.

Queue meaning belongs to product workflow logic.

---

## Service Layer Rules

Follow these rules:

### Allowed

    Component
        ↓
    Redux Action
        ↓
    Service
        ↓
    API

---

### Not Allowed

```javascript
CandidateCard.jsx;

fetch("/api/candidates");
```

or:

```javascript
CandidateWorkspace.jsx

axios.post(...)
```

---

## Response Handling

The API layer should return predictable structures.

Example:

Success:

```javascript
{
  data,
  error: null
}
```

Failure:

```javascript
{
  data: (null, error);
}
```

The exact structure can vary, but consumers should not need to
understand raw fetch behaviour.

---

## No Business Logic Rule

Do not place product decisions inside services.

Avoid:

```javascript
if(candidate.score > threshold)
```

or:

```javascript
sortCandidatesByQuality();
```

The system organises recruiter work.

It does not judge candidates.

---

# 4. Verification Checklist

## API Architecture

- [ ] All API communication exists inside services/api.
- [ ] No React component directly calls fetch.
- [ ] No feature component imports HTTP libraries directly.
- [ ] API services have clear ownership.

---

## Candidate API

- [ ] Candidate fetching service exists.
- [ ] Candidate stage update service exists.
- [ ] Errors are exposed correctly.

---

## Queue API

- [ ] Queue generation service exists.
- [ ] Queue service does not contain ranking logic.
- [ ] Queue service does not make hiring decisions.

---

## Error Handling

- [ ] API failures do not crash the application.
- [ ] Failed requests expose useful error information.
- [ ] Latency and failure scenarios can be handled by future UI
      states.

---

## Architecture Compliance

- [ ] Services do not contain UI logic.
- [ ] Services do not contain Redux logic.
- [ ] Components cannot bypass the API layer.
- [ ] No changes were made to the backend server.
