# @n8n-dev/n8n-nodes-digitallocker-gov-authpartner

![digitallocker-gov-authpartner Banner](banner.svg)

[![npm version](https://img.shields.io/npm/v/@n8n-dev/n8n-nodes-digitallocker-gov-authpartner.svg)](https://www.npmjs.com/package/@n8n-dev/n8n-nodes-digitallocker-gov-authpartner)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

---

**Stop writing digitallocker-gov-authpartner API integrations by hand.**

Every time you connect n8n to digitallocker-gov-authpartner, you waste hours mapping endpoints, defining parameters, and debugging schemas. You copy-paste from docs, fix edge cases, and pray nothing breaks.

**What if connecting n8n to digitallocker-gov-authpartner took 5 minutes, not half a day?**

This node gives you **7+ resources** out of the box: **Authorization**, **Authorization API**, **Token Revocation API**, **Account Detail API**, **File AP Is**, and 2 more: with full CRUD operations, typed parameters, and zero manual configuration.

---

## What You Get

- **Zero boilerplate**: Resources, operations, and fields are pre-configured and ready to use
- **Full CRUD**: Create, read, update, and delete support where the API allows it
- **Typed parameters**: No more guessing field types
- **Built-in auth**: API key authentication, ready to go
- **Declarative**: Native n8n performance, no custom execute() overhead

---

## Install

```bash
npm install @n8n-dev/n8n-nodes-digitallocker-gov-authpartner
```

**Or in n8n:**
1. **Settings → Community Nodes → Install**
2. Search: `@n8n-dev/n8n-nodes-digitallocker-gov-authpartner`
3. Click **Install**

---

## Quick Start

1. Install the node (above)
2. Add credentials: **digitallocker-gov-authpartner API** → paste your API key
3. Drag the **digitallocker-gov-authpartner** node into your workflow
4. Pick a resource → pick an operation → done.

That's it. No configuration files. No code. It just works.

---

## Resources

<details>
<summary><b>Authorization</b> (2 operations)</summary>

- Get Authorization Code
- Post Get Access Token

</details>

<details>
<summary><b>Authorization API</b> (1 operations)</summary>

- Post Get Device Code

</details>

<details>
<summary><b>Token Revocation API</b> (1 operations)</summary>

- Post Revoke Token

</details>

<details>
<summary><b>Account Detail API</b> (1 operations)</summary>

- Get User Details

</details>

<details>
<summary><b>File AP Is</b> (9 operations)</summary>

- Post Upload file to locker
- Get File from URI
- Get List of Self Uploaded Documents
- Get Issued Documents
- Get List of Self Uploaded Documents
- Post Pull Document
- Get Certificate Data in XML Format from URI
- Get Issued Documents
- Get e Aadhaar Data in XML Format

</details>

<details>
<summary><b>Digi Locker Sign Up AP Is</b> (2 operations)</summary>

- Post Verify OTP
- Post SIGN UP

</details>

<details>
<summary><b>Digi Locker Meta AP Is</b> (6 operations)</summary>

- Post Push URI to Account
- Post Verify Account
- Post Get List of Documents Provided by an Issuer
- Post Get List of Issuers
- Post Get Search Parameters for a Document
- Post Get Statistics

</details>

---

## Why This Node?

**Without this node:**
- Hours of manual API integration
- Copy-pasting from digitallocker-gov-authpartner docs
- Debugging auth, pagination, error handling
- Maintaining your own client code

**With this node:**
- Install → configure → use. 5 minutes.
- Auto-generated from the official digitallocker-gov-authpartner OpenAPI spec
- Always up to date when the API changes
- Native n8n performance

---

## Auto-Generated
This node was auto-generated from the official **digitallocker-gov-authpartner** OpenAPI specification using
[@n8n-dev/n8n-openapi-node-ultimate](https://github.com/kelvinzer0/n8n-openapi-node-ultimate),
then validated against the live API so you get accurate types and real parameters, not guesswork.

When the digitallocker-gov-authpartner API updates, this node updates too.

---


## License

MIT © [kelvinzer0](https://github.com/n8n-code)
