import type {
        IAuthenticateGeneric,
        Icon,
        ICredentialType,
        INodeProperties,
} from 'n8n-workflow';

export class DigitallockerGovAuthpartnerApi implements ICredentialType {
        name = 'N8nDevDigitallockerGovAuthpartnerApi';

        displayName = 'Digitallocker Gov Authpartner API';

        icon: Icon = { light: 'file:../nodes/DigitallockerGovAuthpartner/digitallocker-gov-authpartner.svg', dark: 'file:../nodes/DigitallockerGovAuthpartner/digitallocker-gov-authpartner.dark.svg' };

        documentationUrl = '';

        properties: INodeProperties[] = [
          {
                        displayName: 'Base URL',
                        name: 'url',
                        type: 'string',
                        default: 'https://betaapi.digitallocker.gov.in/public',
                        required: true,
                        placeholder: 'https://betaapi.digitallocker.gov.in/public',
                        description: 'The base URL of your Digitallocker Gov Authpartner API server',
                },
                {
                        displayName: 'API Key',
                        name: 'apiKey',
                        type: 'string',
                        typeOptions: { password: true },
                        default: '',
                        required: false,
                },
        
        ];

  authenticate: IAuthenticateGeneric = {
                type: 'generic',
                properties: {
                        headers: {
                                'X-2': '={{$credentials.apiKey}}',
                        },
                },
        };


}
