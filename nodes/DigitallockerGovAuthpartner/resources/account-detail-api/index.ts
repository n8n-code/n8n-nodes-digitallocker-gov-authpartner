import type { INodeProperties } from 'n8n-workflow';

export const accountDetailApiDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Account Detail API"
					]
				}
			},
			"options": [
				{
					"name": "Account Detail API ID",
					"value": "Account Detail API ID",
					"action": "Get User Details",
					"description": "Client applications can call this API to get the DigiLocker Id, name, date of birth and gender of the account holder. An access token is required to call this API. The API will return the user details of the account with which the access token is linked. It is strongly recommended that the API can be called by client application only once after acquiring the access token. Since the user details do not change, the client application may store the values and use them when necessary than calling this API repeatedly.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/oauth2/1/user"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /oauth2/1/user",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Account Detail API"
					],
					"operation": [
						"Account Detail API ID"
					]
				}
			}
		},
		{
			"displayName": "Bearer Token",
			"name": "security_bearerauth",
			"type": "string",
			"default": "",
			"description": "HTTP bearer authentication for bearerAuth",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Bearer ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Account Detail API"
					],
					"operation": [
						"Account Detail API ID"
					]
				}
			}
		},
];
