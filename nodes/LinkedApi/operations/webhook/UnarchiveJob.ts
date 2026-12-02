import type { IExecuteFunctions, INodeProperties } from 'n8n-workflow';
import { createParameterWithDisplayOptions, jobUrlParameter } from '../../shared/SharedParameters';
import { StandardLinkedApiOperation } from '../../shared/LinkedApiOperation';
import { AVAILABLE_ACTION } from '../../shared/AvailableActions';

export class UnarchiveJob extends StandardLinkedApiOperation {
	public readonly operationName = AVAILABLE_ACTION.unarchiveJob;
	protected readonly fields: Array<INodeProperties> = [
		createParameterWithDisplayOptions(jobUrlParameter, this.show),
		{
			displayName: 'Stage',
			name: 'stage',
			type: 'options',
			required: true,
			default: 'saved',
			options: [
				{ name: 'Applied', value: 'applied' },
				{ name: 'In Progress', value: 'inProgress' },
				{ name: 'Interview', value: 'interview' },
				{ name: 'Saved', value: 'saved' },
			],
			description: 'The stage to take the job into',
			displayOptions: { show: this.show },
		},
	];

	public body(context: IExecuteFunctions): Record<string, unknown> {
		return {
			jobUrl: this.stringParameter(context, 'jobUrl'),
			stage: this.stringParameter(context, 'stage'),
		};
	}
}
