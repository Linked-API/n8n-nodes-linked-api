import type { IExecuteFunctions, INodeProperties } from 'n8n-workflow';
import {
	createParameterWithDisplayOptions,
	personUrlParameter,
} from '../../shared/SharedParameters';
import { StandardLinkedApiOperation } from '../../shared/LinkedApiOperation';
import { AVAILABLE_ACTION } from '../../shared/AvailableActions';

export class FindPersonEmail extends StandardLinkedApiOperation {
	operationName = AVAILABLE_ACTION.findPersonEmail;

	fields: INodeProperties[] = [
		createParameterWithDisplayOptions(personUrlParameter, this.show),
		{
			displayName: 'Source',
			name: 'source',
			type: 'options',
			default: 'contactInfo',
			description:
				'Where to look for the address. Provider lookups use 1 enrichment credit, only when the provider finds an address.',
			options: [
				{
					name: 'All',
					value: 'all',
					description: 'Contact info and the provider, always',
				},
				{
					name: 'Contact Info',
					value: 'contactInfo',
					description:
						'Only the email in Contact info. Free; LinkedIn shows it mostly to 1st-degree connections.',
				},
				{
					name: 'Contact Info Then Provider',
					value: 'contactInfoThenProvider',
					description: 'The provider only when Contact info has no email',
				},
				{
					name: 'Provider',
					value: 'provider',
					description: 'Only the email-finding provider',
				},
			],
			displayOptions: { show: this.show },
		},
		{
			displayName: 'Require Work Email',
			name: 'requireWorkEmail',
			type: 'boolean',
			default: false,
			description:
				'Whether to also call the provider when Contact info has only a personal or unknown address',
			displayOptions: { show: { ...this.show, source: ['contactInfoThenProvider'] } },
		},
	];

	public body(context: IExecuteFunctions): Record<string, any> {
		const source = this.stringParameter(context, 'source');
		return {
			personUrl: this.stringParameter(context, 'personUrl'),
			source,
			...(source === 'contactInfoThenProvider' && this.booleanParameter(context, 'requireWorkEmail')
				? { requireWorkEmail: true }
				: {}),
		};
	}
}
