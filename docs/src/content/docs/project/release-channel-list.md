---
title: List project release channels
description: How to list all release channels for a project.
sidebar:
  order: 5
---

`GET https://blob.build/api/projects/:projectName/release-channels`

## Example

```sh
$ curl https://blob.build/api/projects/Slimefun4/release-channels
```
```json
{
	"success": true,
	"message": "Success",
	"data": [
		{
			"name": "Dev",
			"supportedVersions": "1.16+",
			"dependencies": [],
			"fileNaming": "$project.jar"
		}
	]
}
```
