---
title: Project settings
description: How to get and update a project's settings.
sidebar:
  order: 6
---

Settings are only available to the project owner.

`GET https://blob.build/api/projects/:projectName/settings`

`PATCH https://blob.build/api/projects/:projectName/settings`

## Schema

```json
{
	"overwritePluginYml": boolean? // On upload, set the plugin.yml version to "<release channel> - <build number>" (default true)
}
```

## Example

```sh
$ curl -X PATCH https://blob.build/api/projects/:projectName/settings \
	-H "Authorization: Bearer $API_TOKEN" \
	-H "Content-Type: application/json" \
	-d '{ "overwritePluginYml": false }'
```
