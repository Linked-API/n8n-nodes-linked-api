import {
	IAuthenticateGeneric,
	ICredentialTestRequest,
	ICredentialType,
	INodeProperties,
} from 'n8n-workflow';

export class LinkedApi implements ICredentialType {
	name = 'linkedApi';
	displayName = 'Linked API';
	icon = { light: 'file:linked-api-light.svg', dark: 'file:linked-api-dark.svg' } as const;
	documentationUrl = 'https://linkedapi.io/integrations/n8n/creating-credential/';

	properties: INodeProperties[] = [
		{
			displayName: 'Linked API Token',
			name: 'linkedApiToken',
			type: 'string',
			typeOptions: {
				password: true,
			},
			default: '',
			required: true,
			description:
				'Your Linked API token that enables overall Linked API access. You can obtain this from the Linked API Platform.',
		},
		{
			displayName: 'Identification Token',
			name: 'identificationToken',
			type: 'string',
			typeOptions: {
				password: true,
			},
			default: '',
			required: true,
			description:
				'Unique token specific to each managed LinkedIn account. You can obtain this from the Linked API Platform.',
		},
	];

	authenticate: IAuthenticateGeneric = {
		type: 'generic',
		properties: {
			headers: {
				'linked-api-token': '={{$credentials.linkedApiToken}}',
				'identification-token': '={{$credentials.identificationToken}}',
			},
		},
	};

	test: ICredentialTestRequest = {
		request: {
			baseURL: 'https://api.linkedapi.io/automation',
			url: 'credentials/validate',
			method: 'POST',
		},
	};
}
