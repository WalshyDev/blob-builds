---
title: Update project
description: How to update a project.
sidebar:
  order: 3
---

`PATCH https://blob.build/api/projects/:projectName`

## Schema

All fields are optional, only the fields sent are updated.

```json
{
	"name": string?,
	"description": string?,
	"repoLink": string | null, // null removes the link
	"wikiLink": string | null, // null removes the link
	"defaultReleaseChannel": string? // Name of an existing release channel
}
```

## Example

```sh
$ curl -X PATCH https://blob.build/api/projects/:projectName \
	-H "Authorization: Bearer $API_TOKEN" \
	-H "Content-Type: application/json" \
	-d '{
		"name": "My Project",
		"description": "My cool project",
		"repoLink": "https://github.com/Example/MyProject",
		"wikiLink": "https://github.com/MyUser/MyProject/wiki"
	}'
```
