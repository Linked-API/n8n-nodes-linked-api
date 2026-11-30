import type { IExecuteFunctions, INodeProperties } from 'n8n-workflow';
import { StandardLinkedApiOperation } from '../../shared/LinkedApiOperation';
import { AVAILABLE_ACTION } from '../../shared/AvailableActions';

export class FindPersonByEmail extends StandardLinkedApiOperation {
	operationName = AVAILABLE_ACTION.findPersonByEmail;

	fields: INodeProperties[] = [
		{
			displayName: 'Email',
			name: 'email',
			type: 'string',
			required: true,
			default: '',
			placeholder: 'name@email.com',
			description:
				'Email address to look up. Professional addresses work best. Uses 10 enrichment credits, only when a profile is found.',
			displayOptions: { show: this.show },
		},
	];

	public body(context: IExecuteFunctions): Record<string, any> {
		return {
			email: this.stringParameter(context, 'email'),
		};
	}
}
