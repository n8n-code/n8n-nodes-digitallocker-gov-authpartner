import { NodeConnectionTypes, type INodeType, type INodeTypeDescription } from 'n8n-workflow';
import { authorizationDescription } from './resources/authorization';
import { authorizationApiDescription } from './resources/authorization-api';
import { tokenRevocationApiDescription } from './resources/token-revocation-api';
import { accountDetailApiDescription } from './resources/account-detail-api';
import { fileApIsDescription } from './resources/file-ap-is';
import { digiLockerSignUpApIsDescription } from './resources/digi-locker-sign-up-ap-is';
import { digiLockerMetaApIsDescription } from './resources/digi-locker-meta-ap-is';

export class DigitallockerGovAuthpartner implements INodeType {
        description: INodeTypeDescription = {
                displayName: 'Digitallocker Gov Authpartner',
                name: 'N8nDevDigitallockerGovAuthpartner',
                icon: { light: 'file:./digitallocker-gov-authpartner.svg', dark: 'file:./digitallocker-gov-authpartner.dark.svg' },
                group: ['input'],
                version: 1,
                subtitle: '={{\$parameter["operation"] + ": " + \$parameter["resource"]}}',
                description: 'Obtain user authorization to access DigiLocker files.',
                defaults: { name: 'Digitallocker Gov Authpartner' },
                usableAsTool: true,
                inputs: [NodeConnectionTypes.Main],
                outputs: [NodeConnectionTypes.Main],
                credentials: [
                        {
                                name: 'N8nDevDigitallockerGovAuthpartnerApi',
                                required: true,
                        },
                ],
                requestDefaults: {
                        baseURL: '={{\$credentials.url}}',
                        headers: {
                                Accept: 'application/json',
                                'Content-Type': 'application/json',
                        },
                },
                properties: [
		{
			"displayName": "Resource",
			"name": "resource",
			"type": "options",
			"noDataExpression": true,
			"options": [
				{
					"name": "Authorization",
					"value": "Authorization",
					"description": "Authorization APIs For Server Side Web Applications."
				},
				{
					"name": "Authorization API",
					"value": "Authorization API",
					"description": "Authorization APIs For Limited Input Devices."
				},
				{
					"name": "Token Revocation API",
					"value": "Token Revocation API",
					"description": "To revoke a previously obtained Token."
				},
				{
					"name": "Account Detail API",
					"value": "Account Detail API",
					"description": "Get User Details"
				},
				{
					"name": "File AP Is",
					"value": "File AP Is",
					"description": "File APIs allow your application to get the meta-data about issued and uploaded documents in user’s DigiLocker."
				},
				{
					"name": "Digi Locker Sign Up AP Is",
					"value": "Digi Locker Sign Up AP Is",
					"description": "This API can be used to sign up a user for DigiLocker."
				},
				{
					"name": "Digi Locker Meta AP Is",
					"value": "Digi Locker Meta AP Is",
					"description": "DigiLocker Meta APIs provide information about a user account, issuers, document types and parameters required to pull a document."
				}
			],
			"default": ""
		},
		...authorizationDescription,
		...authorizationApiDescription,
		...tokenRevocationApiDescription,
		...accountDetailApiDescription,
		...fileApIsDescription,
		...digiLockerSignUpApIsDescription,
		...digiLockerMetaApIsDescription
                ],
        };
}
