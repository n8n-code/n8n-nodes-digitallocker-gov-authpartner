import type { INodeProperties } from 'n8n-workflow';

export const authorizationDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Authorization"
					]
				}
			},
			"options": [
				{
					"name": "Get Authorization Code ID",
					"value": "Get Authorization Code ID",
					"action": "Get Authorization Code",
					"description": "Call to this API starts authorization flow using OAuth 2.0 protocol. This isn't an API call—it's a DigiLocker web page that lets the user sign in to DigiLocker and authorize your application to access user’s data. After the user decides whether or not to authorize your app, they will be redirected to the redirect link provided by your application.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/oauth2/1/authorize"
						}
					}
				},
				{
					"name": "Getaccesstoken ID",
					"value": "Getaccesstoken ID",
					"action": "Get Access Token",
					"description": "This endpoint only applies to apps using the authorization code flow. An app calls this endpoint to acquire a bearer token once the user has authorized the app. Calls to /oauth2/1/token need to be authenticated using the app's key and secret. These can either be passed as application/x-www-form-urlencoded POST parameters (see parameters below) or via HTTP basic authentication. If basic authentication is used, the app key should be provided as the username, and the app secret should be provided as the password.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/oauth2/1/token"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /oauth2/1/authorize",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Authorization"
					],
					"operation": [
						"Get Authorization Code ID"
					]
				}
			}
		},
		{
			"displayName": "Client ID",
			"name": "client_id",
			"description": "Provide the client id that was created during the application registration process on Partners Portal.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "client_id",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Authorization"
					],
					"operation": [
						"Get Authorization Code ID"
					]
				}
			}
		},
		{
			"displayName": "Response Type",
			"name": "response_type",
			"required": true,
			"description": "Provide the grant type requested, either token or code.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "response_type",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Authorization"
					],
					"operation": [
						"Get Authorization Code ID"
					]
				}
			}
		},
		{
			"displayName": "Redirect Uri",
			"name": "redirect_uri",
			"required": true,
			"description": "The URI to redirect the user after authorization has completed.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "redirect_uri",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Authorization"
					],
					"operation": [
						"Get Authorization Code ID"
					]
				}
			}
		},
		{
			"displayName": "State",
			"name": "state",
			"required": true,
			"description": "This is your application specific data that will be passed back to your application through redirect_uri.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "state",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Authorization"
					],
					"operation": [
						"Get Authorization Code ID"
					]
				}
			}
		},
		{
			"displayName": "Code Challenge",
			"name": "Code_challenge",
			"description": "A unique random string called code verifier (code_verifier) is\ncreated by the client application for every authorization request.\nThe code_challenge sent as this parameter is the Base64URL (with no\npadding) encoded SHA256 hash of the code verifier.\n        Code block:\n\n       ```\n       string base64_url_encode_without_padding(string arg)\n       { \n          string s = base64encode(arg); //Regular base64encoder with padding\n          s = s.replace(’=’,’’); //Remove any trailing ’=’\n          s = s.replace(’+’, ’-’); //Replace ’+’ with ’-’\n          s = s.replace(’/’, ’_’); //Replace ’/’ with ’_’ return s;\n        }\n        ```\n",
			"default": "base64_url_encode_without_padding(sha256(code_verifier))",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "Code_challenge",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Authorization"
					],
					"operation": [
						"Get Authorization Code ID"
					]
				}
			}
		},
		{
			"displayName": "Code Challenge Method",
			"name": "Code_challenge_method",
			"description": "Specifies what method was used to encode a code_verifier to generate code_challenge parameter above. This parameter must be used with the code_challenge parameter. The only supported values for this parameter is S256.",
			"default": "{}",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "Code_challenge_method",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Authorization"
					],
					"operation": [
						"Get Authorization Code ID"
					]
				}
			}
		},
		{
			"displayName": "Dl Flow",
			"name": "dl_flow",
			"description": "If this parameter is provided its value will always be signup. This parameter indicates that the user does not have a DigiLocker account and will be directed to the signup flow directly. After the account is created, the user will be directed to the authorization flow. If this parameter is not sent, the user will be redirected to the sign in flow.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "dl_flow",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Authorization"
					],
					"operation": [
						"Get Authorization Code ID"
					]
				}
			}
		},
		{
			"displayName": "Verified Mobile",
			"name": "Verified_mobile",
			"description": "Verified mobile number of the user. If this parameter is passed, DigiLocker will skip the mobile OTP verification step during sign up. DigiLocker will treat the mobile number passed in this parameter as a verified mobile number by the trusted client application. This parameter will be used only if dl_flow parameter mentioned above is set to signup and will be ignored otherwise.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "Verified_mobile",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Authorization"
					],
					"operation": [
						"Get Authorization Code ID"
					]
				}
			}
		},
		{
			"displayName": "POST /oauth2/1/token",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Authorization"
					],
					"operation": [
						"Getaccesstoken ID"
					]
				}
			}
		},
		{
			"displayName": "Get Access Token Using Authorization Code",
			"name": "Get access token using authorization code",
			"type": "json",
			"default": "{\n  \"client_id\": \"ABCDEFG\",\n  \"client_secret\": \"a123456abcdeghijk7890\",\n  \"code\": \"ca82123a5476aa2f5e4638957c0ecc55c6ec07c1\",\n  \"code_verifier\": \"a123456abca\",\n  \"redirect_uri\": \"https://ndh.digitallocker.gov.in/oauth2-redirect.html\"\n}",
			"routing": {
				"send": {
					"property": "Get access token using authorization code",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Authorization"
					],
					"operation": [
						"Getaccesstoken ID"
					]
				}
			}
		},
		{
			"displayName": "Get Access Token Using Device Code And OTP",
			"name": "Get access token using device code and OTP",
			"type": "string",
			"default": "{\"grant_type\":\"urn:ietf:params:oauth:grant-type:device_code\"}",
			"routing": {
				"send": {
					"property": "Get access token using device code and OTP",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Authorization"
					],
					"operation": [
						"Getaccesstoken ID"
					]
				}
			}
		},
		{
			"displayName": "Get Access Token Using Refresh Token",
			"name": "Get access token using refresh token",
			"type": "json",
			"default": "{\n  \"client_id\": \"ABCDEFG\",\n  \"client_secret\": \"a123456abcdeghijk7890\",\n  \"refresh_token\": \"ca82123a5476aa2f5e4638957c0ecc55c6ec07c1\"\n}",
			"routing": {
				"send": {
					"property": "Get access token using refresh token",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Authorization"
					],
					"operation": [
						"Getaccesstoken ID"
					]
				}
			}
		},
];
