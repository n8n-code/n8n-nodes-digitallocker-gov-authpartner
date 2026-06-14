import type { INodeProperties } from 'n8n-workflow';

export const fileApIsDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"File AP Is"
					]
				}
			},
			"options": [
				{
					"name": "Upload File To Locker ID",
					"value": "Upload File To Locker ID",
					"action": "Upload file to locker",
					"description": "This API can be used to save/upload a file to uploaded documents in DigiLocker. The allowed file types are JPG, JPEG, PNG and PDF. The file size must not exceed 10MB.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/oauth2/1/file/upload"
						}
					}
				},
				{
					"name": "Get File From URI ID",
					"value": "Get File From URI ID",
					"action": "Get File from URI",
					"description": "Returns a file from URI. This API can be used to fetch both issued document and uploaded document.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/oauth2/1/file/{{$parameter[\"uri\"]}}"
						}
					}
				},
				{
					"name": "Get List Of Self Uploaded Documents",
					"value": "Get List Of Self Uploaded Documents",
					"action": "Get List of Self Uploaded Documents",
					"description": "Returns the list of meta-data about documents or folders in user’s DigiLocker in a specific location.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/oauth2/1/files/"
						}
					}
				},
				{
					"name": "Get List Of Issued Documents Version 1 ID",
					"value": "Get List Of Issued Documents Version 1 ID",
					"action": "Issued Documents",
					"description": "Returns the list of meta-data about issued documents in user’s DigiLocker.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/oauth2/1/files/issued"
						}
					}
				},
				{
					"name": "Get List Of Self Uploaded Documents ID",
					"value": "Get List Of Self Uploaded Documents ID",
					"action": "Get List of Self Uploaded Documents",
					"description": "Returns the list of meta-data about documents or folders in user’s DigiLocker in a specific location.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/oauth2/1/files/{{$parameter[\"id\"]}}"
						}
					}
				},
				{
					"name": "Pull Document ID",
					"value": "Pull Document ID",
					"action": "Pull Document",
					"description": "This API allows a client application to search a document/certificate from issuer’s repository using the parameters provided by a user. The searched document is saved in user’s issued document section of DigiLocker if the search is successful.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/oauth2/1/pull/pulldocument"
						}
					}
				},
				{
					"name": "Get Certificate Data In XML Format From URI ID",
					"value": "Get Certificate Data In XML Format From URI ID",
					"action": "Get Certificate Data in XML Format from URI",
					"description": "Returns the certificate data in machine readable XML format for a URI. This API can be used to only for issued documents. The XML data may not be available for all documents. If the XML data is available for a particular document, the mime parameter in Get List of Issued Documents API will contain application/xml. Please refer to Digital Locker XML Certificate Formats for more details of XML formats of various documents.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/oauth2/1/xml/{{$parameter[\"uri\"]}}"
						}
					}
				},
				{
					"name": "Get List Of Issued Documents ID",
					"value": "Get List Of Issued Documents ID",
					"action": "Issued Documents",
					"description": "Returns the list of meta-data about issued documents in user’s DigiLocker.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/oauth2/2/files/issued"
						}
					}
				},
				{
					"name": "Get E Aadhaar Data In XML Format ID",
					"value": "Get E Aadhaar Data In XML Format ID",
					"action": "Get e-Aadhaar Data in XML Format",
					"description": "Returns e-Aadhaar data in XML format for the account.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/oauth2/2/xml/eaadhaar"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "POST /oauth2/1/file/upload",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"File AP Is"
					],
					"operation": [
						"Upload File To Locker ID"
					]
				}
			}
		},
		{
			"displayName": "Path",
			"name": "path",
			"description": "The destination path of the file in DigiLocker including filename.",
			"default": "",
			"type": "string",
			"routing": {
				"request": {
					"headers": {
						"path": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"File AP Is"
					],
					"operation": [
						"Upload File To Locker ID"
					]
				}
			}
		},
		{
			"displayName": "Hmac",
			"name": "hmac",
			"description": "This is used to verify the integrity of the file data. The client app calculates the hash message authentication code (HMAC) of the file content using SHA256 hashing algorithm and the client secret as the hashing key. The resulting HMAC is converted to Base64 format and sent in this parameter. Upon upload of file, DigiLocker calculates the HMAC of the file data and compares it with this HMAC..",
			"default": "",
			"type": "string",
			"routing": {
				"request": {
					"headers": {
						"hmac": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"File AP Is"
					],
					"operation": [
						"Upload File To Locker ID"
					]
				}
			}
		},
		{
			"displayName": "POST /oauth2/1/file/upload<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"File AP Is"
					],
					"operation": [
						"Upload File To Locker ID"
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
						"File AP Is"
					],
					"operation": [
						"Upload File To Locker ID"
					]
				}
			}
		},
		{
			"displayName": "GET /oauth2/1/file/{uri}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"File AP Is"
					],
					"operation": [
						"Get File From URI ID"
					]
				}
			}
		},
		{
			"displayName": "Uri",
			"name": "uri",
			"required": true,
			"description": "This is the unique identifier of the document.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"File AP Is"
					],
					"operation": [
						"Get File From URI ID"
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
						"File AP Is"
					],
					"operation": [
						"Get File From URI ID"
					]
				}
			}
		},
		{
			"displayName": "GET /oauth2/1/files/",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"File AP Is"
					],
					"operation": [
						"Get List Of Self Uploaded Documents"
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
						"File AP Is"
					],
					"operation": [
						"Get List Of Self Uploaded Documents"
					]
				}
			}
		},
		{
			"displayName": "GET /oauth2/1/files/issued",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"File AP Is"
					],
					"operation": [
						"Get List Of Issued Documents Version 1 ID"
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
						"File AP Is"
					],
					"operation": [
						"Get List Of Issued Documents Version 1 ID"
					]
				}
			}
		},
		{
			"displayName": "GET /oauth2/1/files/{id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"File AP Is"
					],
					"operation": [
						"Get List Of Self Uploaded Documents ID"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"required": true,
			"description": "The id of the folder to list. To list the files of root folder of a user’s locker, do not send this parameter. This is sent as a part of the URL.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"File AP Is"
					],
					"operation": [
						"Get List Of Self Uploaded Documents ID"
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
						"File AP Is"
					],
					"operation": [
						"Get List Of Self Uploaded Documents ID"
					]
				}
			}
		},
		{
			"displayName": "POST /oauth2/1/pull/pulldocument",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"File AP Is"
					],
					"operation": [
						"Pull Document ID"
					]
				}
			}
		},
		{
			"displayName": "POST /oauth2/1/pull/pulldocument<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"File AP Is"
					],
					"operation": [
						"Pull Document ID"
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
						"File AP Is"
					],
					"operation": [
						"Pull Document ID"
					]
				}
			}
		},
		{
			"displayName": "GET /oauth2/1/xml/{uri}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"File AP Is"
					],
					"operation": [
						"Get Certificate Data In XML Format From URI ID"
					]
				}
			}
		},
		{
			"displayName": "Uri",
			"name": "uri",
			"required": true,
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"File AP Is"
					],
					"operation": [
						"Get Certificate Data In XML Format From URI ID"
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
						"File AP Is"
					],
					"operation": [
						"Get Certificate Data In XML Format From URI ID"
					]
				}
			}
		},
		{
			"displayName": "GET /oauth2/2/files/issued",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"File AP Is"
					],
					"operation": [
						"Get List Of Issued Documents ID"
					]
				}
			}
		},
		{
			"displayName": "GET /oauth2/2/xml/eaadhaar",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"File AP Is"
					],
					"operation": [
						"Get E Aadhaar Data In XML Format ID"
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
						"File AP Is"
					],
					"operation": [
						"Get E Aadhaar Data In XML Format ID"
					]
				}
			}
		},
];
