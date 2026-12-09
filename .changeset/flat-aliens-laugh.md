---
"@solana/rpc-api": patch
---

Allow explicit null for pre- and post-transaction token balance lists in getTransaction and full getTransactionsForAddress responses. Strict TypeScript consumers must handle null as well as omission before accessing array methods.
