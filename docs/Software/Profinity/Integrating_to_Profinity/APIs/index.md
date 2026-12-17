---
title: Profinity REST APIs
description: "Find how to authenticate to the Profinity REST API, read tag data, and look up every documented API, the OpenAPI document, and the Swagger page."
type: index
owner: Documentation
last_reviewed: 2026-11-19
---

# Profinity REST APIs

Profinity V2 centres on its own Representational State Transfer (REST) APIs.
The APIs exchange JSON and use Bearer tokens for security.
Custom applications use the APIs to connect other systems to Profinity, or to provide a custom user interface.
You can host a custom user interface externally or within Profinity itself (refer to [Hosting](../../Customising_Profinity/Hosting/index.md)).

## Get started

- [Make your first API call](First_API_Call.md): sign in and request the latest sample of a tag with `curl`.
- [Authenticate to the Profinity REST API](API_Authentication.md): get a Bearer token from a service account or a sign-in, pass it in requests, and handle 401 and 403 responses.
- [Read real-time and historical tag data](Read_Tag_Data.md): read the latest and past values of a set of tags, poll for changes, and read one tag or signal. Older values come from the designated historian.

## API reference

- [API reference](Reference/index.md): the page for each API, grouped as sign in, tags and alerts, profiles and components, CAN bus and DBC, and actions.

## API version and access

As of Profinity 2.3, `/api/v2` is the published shape of the REST API.
The API returns errors as `application/problem+json` documents.
Areas still in development, such as firmware, can change between releases.
Test a client built on them against each new release.

!!! warning "API users can damage equipment"
    The Profinity APIs support security and encryption, but an API user can change system and equipment state.
    Grant API access only to the users and applications that need it, and limit what each of them can do, so that nobody can accidentally damage the environment or equipment.

The APIs are running whenever Profinity is running, and Profinity always publishes the API and Swagger on its own web address.
[Extensions Web](../../Administration/System_Configuration/Extensions_Web.md) serves extensions on a second web address, and the **Enable Profinity API** and **Enable Swagger on API** settings control the API and Swagger on that second address only.

## Swagger and the OpenAPI document

[Swagger](https://swagger.io) is the interactive API page on your Profinity instance.
Open it by adding `/swagger` to the URL that Profinity is running on.
For example, if Profinity is running on `localhost:18080`, the Swagger page is at `http://localhost:18080/swagger`.

Profinity serves the OpenAPI document at `/swagger/v2/swagger.json`.
API tools and AI skills can import it to generate a client or to read the available endpoints and models.

<figure markdown>
![The Swagger page titled Profinity Rest APIs, with the Authorize button at the right and APIs grouped under headings such as Actions and ActiveProfile](../../images/swagger.png)
<figcaption>The Swagger page lists the Profinity APIs in groups, with the Authorize button at the right</figcaption>
</figure>
