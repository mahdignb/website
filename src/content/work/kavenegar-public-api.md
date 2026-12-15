---
title: Modernizing a Public API Customers Depend On
summary: Customers had built integrations around the API’s existing behavior. I made the code easier to maintain and added tests to catch changes that could break those integrations.
tags: [API design, Compatibility, Regression testing]
order: 1
---
## What clients depend on

A customer’s application might use an error code to decide whether to retry a request. Changing that code can break the customer’s workflow even when the new implementation handles the request correctly.

At Kavenegar, we needed to make the public API easier to change while preserving the behavior customers relied on. I migrated the implementation from VB.NET to ASP.NET Core on .NET 8.

## Choosing what to test

I focused on what a caller could observe. If a request is invalid, which error does the client receive? When the request succeeds, can the client still read the response?

Those questions shaped the tests I wrote with xUnit. A test can exercise every line in a handler and still miss a changed error code. Checking the actual response is what catches that regression.

## What changed

The migration gave the team a more maintainable codebase. Expanding the unit test suite raised coverage from **0% to 60%+** and reduced production regressions.

Internal teams faced a related maintenance problem. Each application that integrated with a core service had to implement the same client logic. I built shared SDKs so teams could reuse that code and spend less time on each new integration.
