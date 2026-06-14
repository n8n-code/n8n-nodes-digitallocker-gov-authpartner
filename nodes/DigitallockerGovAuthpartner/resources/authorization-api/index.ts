import type { INodeProperties } from 'n8n-workflow';

export const authorizationApiDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Authorization API"
					]
				}
			},
			"options": [
				{
					"name": "Get Device Code ID",
					"value": "Get Device Code ID",
					"action": "Get Device Code",
					"description": "The client device calls the DigiLocker API to get the device code by providing the client_id issued to the device OEM and either the username or the mobile number of the user. DigiLocker responds with a device code and then sends an OTP on the mobile number and email address associated with the user’s account. The masked mobile number and email address is also sent in response. The device should use these values to notify the users about the mobile and email address on which the OTP has been sent.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/oauth2/1/code"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "POST /oauth2/1/code",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Authorization API"
					],
					"operation": [
						"Get Device Code ID"
					]
				}
			}
		},
		{
			"displayName": "Client ID",
			"name": "client_id",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "client_id",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Authorization API"
					],
					"operation": [
						"Get Device Code ID"
					]
				}
			}
		},
		{
			"displayName": "Dl Mobile",
			"name": "dl_mobile",
			"type": "number",
			"default": 0,
			"description": "Mobile number associated with DigiLocker account of the\n  user. The client device accepts the mobile number on the device from user and sends it in this parameter. Either the username or the mobile number must be provided.",
			"routing": {
				"send": {
					"property": "dl_mobile",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Authorization API"
					],
					"operation": [
						"Get Device Code ID"
					]
				}
			}
		},
		{
			"displayName": "Dl Username",
			"name": "dl_username",
			"type": "string",
			"default": "",
			"description": "DigiLocker username of the user. The client device accepts the username on the device from user and sends the username in this parameter. Either the username or the mobile number must be provided.   ",
			"routing": {
				"send": {
					"property": "dl_username",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Authorization API"
					],
					"operation": [
						"Get Device Code ID"
					]
				}
			}
		},
		{
			"displayName": "Response Type",
			"name": "response_type",
			"type": "string",
			"default": "device_code",
			"description": "The parameter must be set to device_code.",
			"routing": {
				"send": {
					"property": "response_type",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Authorization API"
					],
					"operation": [
						"Get Device Code ID"
					]
				}
			}
		},
];
