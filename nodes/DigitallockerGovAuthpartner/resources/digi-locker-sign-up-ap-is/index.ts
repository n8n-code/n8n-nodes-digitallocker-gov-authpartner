import type { INodeProperties } from 'n8n-workflow';

export const digiLockerSignUpApIsDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Digi Locker Sign Up AP Is"
					]
				}
			},
			"options": [
				{
					"name": "Verify OTP ID",
					"value": "Verify OTP ID",
					"action": "Verify OTP",
					"description": "This API is used to verify the OTP sent by DigiLocker during the sign up API call above.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/signup/1/demoauthverify"
						}
					}
				},
				{
					"name": "SIGN UP ID",
					"value": "SIGN UP ID",
					"action": "SIGN UP",
					"description": "This API is used to validate Aadhaar details and verify the mobile number by generating an OTP. This API call, if successful, will be followed by verify OTP call by the partner application if the user is online or available to perform OTP validation as indicated in verification parameter",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/signup/2/demoauth"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "POST /signup/1/demoauthverify",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Digi Locker Sign Up AP Is"
					],
					"operation": [
						"Verify OTP ID"
					]
				}
			}
		},
		{
			"displayName": "POST /signup/1/demoauthverify<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Digi Locker Sign Up AP Is"
					],
					"operation": [
						"Verify OTP ID"
					]
				}
			}
		},
		{
			"displayName": "POST /signup/2/demoauth",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Digi Locker Sign Up AP Is"
					],
					"operation": [
						"SIGN UP ID"
					]
				}
			}
		},
		{
			"displayName": "POST /signup/2/demoauth<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Digi Locker Sign Up AP Is"
					],
					"operation": [
						"SIGN UP ID"
					]
				}
			}
		},
];
