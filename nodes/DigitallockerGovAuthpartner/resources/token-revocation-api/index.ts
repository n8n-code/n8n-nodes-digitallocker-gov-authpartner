import type { INodeProperties } from 'n8n-workflow';

export const tokenRevocationApiDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Token Revocation API"
					]
				}
			},
			"options": [
				{
					"name": "Get Token Revocation ID",
					"value": "Get Token Revocation ID",
					"action": "Revoke Token.",
					"description": "Client applications can revoke a previously obtained refresh or access token when it is no longer needed. This is done by making a request to the token revocation endpoint. DigiLocker will invalidate the specified token and, if applicable, other tokens based on the same authorisation grant. This API may be used to sign out a user from DigiLocker. This API will work for server based web applications, mobile application and limited input devices.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/oauth2/1/revoke"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "POST /oauth2/1/revoke",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Token Revocation API"
					],
					"operation": [
						"Get Token Revocation ID"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Token",
			"name": "token",
			"type": "string",
			"default": "",
			"description": "The token that needs to be revoked.",
			"routing": {
				"send": {
					"property": "token",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Token Revocation API"
					],
					"operation": [
						"Get Token Revocation ID"
					]
				}
			}
		},
		{
			"displayName": "Token Type Hint",
			"name": "token_type_hint",
			"type": "options",
			"default": "refresh_token",
			"description": "The type of the above token. The value will be one of access_token or refresh_token. If this parameter is not sent, DigiLocker will look for this token in both access and refresh tokens and then revoke it.",
			"options": [
				{
					"name": "Refresh Token",
					"value": "refresh_token"
				},
				{
					"name": "Access Token",
					"value": "access_token"
				}
			],
			"routing": {
				"send": {
					"property": "token_type_hint",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Token Revocation API"
					],
					"operation": [
						"Get Token Revocation ID"
					]
				}
			}
		},
];
