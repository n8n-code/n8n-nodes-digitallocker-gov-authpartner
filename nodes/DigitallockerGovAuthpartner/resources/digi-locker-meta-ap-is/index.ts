import type { INodeProperties } from 'n8n-workflow';

export const digiLockerMetaApIsDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Digi Locker Meta AP Is"
					]
				}
			},
			"options": [
				{
					"name": "Push URI To Account ID",
					"value": "Push URI To Account ID",
					"action": "Push URI to Account",
					"description": "The API can use to push or delete a single URI into Digital Locker using DigiLocker Id acquired using Get User Details API. This API can be used to push the certificate details to Digital Locker as and when a certificate is generated in the issuer system. The issuing departments must register on DigiLocker as a registered Issuer and implement the requisite Issuer APIs as mentioned in Digital Locker Issuer API Specification document prior to pushing certificates using this API.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/account/1/pushuri"
						}
					}
				},
				{
					"name": "Verify Account ID",
					"value": "Verify Account ID",
					"action": "Verify Account",
					"description": "This API can be used to verify whether a mobile number or Aadhaar number is already registered with DigiLocker.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/account/2/verify"
						}
					}
				},
				{
					"name": "Get List Of Documents Provided By An Issuer ID",
					"value": "Get List Of Documents Provided By An Issuer ID",
					"action": "Get List of Documents Provided by an Issuer",
					"description": "Returns a list of documents/certificates issued by an issuer organization registered with DigiLocker.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/oauth2/1/pull/doctype"
						}
					}
				},
				{
					"name": "Get List Of Issuers ID",
					"value": "Get List Of Issuers ID",
					"action": "Get List of Issuers",
					"description": "Returns the list of issuers registered with DigiLocker.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/oauth2/1/pull/issuers"
						}
					}
				},
				{
					"name": "Get Search Parameters For A Document ID",
					"value": "Get Search Parameters For A Document ID",
					"action": "Get Search Parameters for a Document",
					"description": "Returns a list of parameters required to search a document/certificate of an issuer organization registered with DigiLocker. These parameters are used to pull a document from issuer’s repository using Pull Document API mentioned in subsequent section.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/oauth2/1/pull/parameters"
						}
					}
				},
				{
					"name": "Get Statistics ID",
					"value": "Get Statistics ID",
					"action": "Get Statistics",
					"description": "Returns DigiLocker statistics such as the count of users, authentic documents, issuers and requesters as on a specific date.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/statistics/1/counts"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "POST /account/1/pushuri",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Digi Locker Meta AP Is"
					],
					"operation": [
						"Push URI To Account ID"
					]
				}
			}
		},
		{
			"displayName": "POST /account/1/pushuri<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Digi Locker Meta AP Is"
					],
					"operation": [
						"Push URI To Account ID"
					]
				}
			}
		},
		{
			"displayName": "POST /account/2/verify",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Digi Locker Meta AP Is"
					],
					"operation": [
						"Verify Account ID"
					]
				}
			}
		},
		{
			"displayName": "POST /account/2/verify<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Digi Locker Meta AP Is"
					],
					"operation": [
						"Verify Account ID"
					]
				}
			}
		},
		{
			"displayName": "POST /oauth2/1/pull/doctype",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Digi Locker Meta AP Is"
					],
					"operation": [
						"Get List Of Documents Provided By An Issuer ID"
					]
				}
			}
		},
		{
			"displayName": "POST /oauth2/1/pull/doctype<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Digi Locker Meta AP Is"
					],
					"operation": [
						"Get List Of Documents Provided By An Issuer ID"
					]
				}
			}
		},
		{
			"displayName": "POST /oauth2/1/pull/issuers",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Digi Locker Meta AP Is"
					],
					"operation": [
						"Get List Of Issuers ID"
					]
				}
			}
		},
		{
			"displayName": "POST /oauth2/1/pull/issuers<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Digi Locker Meta AP Is"
					],
					"operation": [
						"Get List Of Issuers ID"
					]
				}
			}
		},
		{
			"displayName": "POST /oauth2/1/pull/parameters",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Digi Locker Meta AP Is"
					],
					"operation": [
						"Get Search Parameters For A Document ID"
					]
				}
			}
		},
		{
			"displayName": "POST /oauth2/1/pull/parameters<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Digi Locker Meta AP Is"
					],
					"operation": [
						"Get Search Parameters For A Document ID"
					]
				}
			}
		},
		{
			"displayName": "POST /statistics/1/counts",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Digi Locker Meta AP Is"
					],
					"operation": [
						"Get Statistics ID"
					]
				}
			}
		},
		{
			"displayName": "POST /statistics/1/counts<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Digi Locker Meta AP Is"
					],
					"operation": [
						"Get Statistics ID"
					]
				}
			}
		},
];
