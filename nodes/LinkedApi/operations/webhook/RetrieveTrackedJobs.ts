import type { IExecuteFunctions, INodeProperties } from 'n8n-workflow';
import { createParameterWithDisplayOptions, limitParameter } from '../../shared/SharedParameters';
import { StandardLinkedApiOperation } from '../../shared/LinkedApiOperation';
import { AVAILABLE_ACTION } from '../../shared/AvailableActions';

export class RetrieveTrackedJobs extends StandardLinkedApiOperation {
	public readonly operationName = AVAILABLE_ACTION.retrieveTrackedJobs;
	protected readonly fields: Array<INodeProperties> = [
		{
			displayName: 'Stage',
			name: 'stage',
			type: 'options',
			required: true,
			default: 'saved',
			options: [
				{ name: 'Applied', value: 'applied' },
				{ name: 'Archived', value: 'archived' },
				{ name: 'Clicked Apply', value: 'clickedApply' },
				{ name: 'Draft', value: 'draft' },
				{ name: 'Interview', value: 'interview' },
				{ name: 'Saved', value: 'saved' },
			],
			description:
				"Stage of the account's LinkedIn job tracker to read. Draft is an application started on LinkedIn and not submitted; Clicked Apply is apply clicked, or a job moved to In Progress.",
			displayOptions: { show: this.show },
		},
		createParameterWithDisplayOptions(
			{
				...limitParameter,
				typeOptions: { minValue: 1, maxValue: 100 },
				description: 'Max number of jobs to return, up to 100',
			},
			this.show,
		),
	];

	public body(context: IExecuteFunctions): Record<string, unknown> {
		return {
			stage: this.stringParameter(context, 'stage'),
			limit: this.numberParameter(context, 'limit'),
		};
	}
}
