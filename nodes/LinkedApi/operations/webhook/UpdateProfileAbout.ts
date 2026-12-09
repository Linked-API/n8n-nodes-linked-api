import type { IExecuteFunctions, INodeProperties } from 'n8n-workflow';
import { StandardLinkedApiOperation } from '../../shared/LinkedApiOperation';
import { AVAILABLE_ACTION } from '../../shared/AvailableActions';

export class UpdateProfileAbout extends StandardLinkedApiOperation {
	public readonly operationName = AVAILABLE_ACTION.updateProfileAbout;
	protected readonly fields: Array<INodeProperties> = [
		{
			displayName: 'About',
			name: 'profileAbout',
			type: 'string',
			typeOptions: { rows: 6 },
			default: '',
			required: true,
			description: 'New About text, up to 2,600 characters. It replaces the current text.',
			displayOptions: { show: this.show },
		},
	];

	public body(context: IExecuteFunctions): Record<string, unknown> {
		return {
			about: this.stringParameter(context, 'profileAbout'),
		};
	}
}
