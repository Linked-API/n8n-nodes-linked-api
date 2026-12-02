import type { IExecuteFunctions, INodeProperties } from 'n8n-workflow';
import { createParameterWithDisplayOptions, jobUrlParameter } from '../../shared/SharedParameters';
import { StandardLinkedApiOperation } from '../../shared/LinkedApiOperation';
import { AVAILABLE_ACTION } from '../../shared/AvailableActions';

export class SetJobStage extends StandardLinkedApiOperation {
	public readonly operationName = AVAILABLE_ACTION.setJobStage;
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
			description: 'The stage to move the job to. It records a stage and submits no application.',
			displayOptions: { show: this.show },
		},
		{
			displayName: 'Current Stage',
			name: 'currentStage',
			type: 'options',
			default: '',
			options: [
				{ name: 'Applied', value: 'applied' },
				{ name: 'Archived', value: 'archived' },
				{ name: 'Clicked Apply', value: 'clickedApply' },
				{ name: 'Draft', value: 'draft' },
				{ name: 'Interview', value: 'interview' },
				{ name: 'Saved', value: 'saved' },
				{ name: 'Unknown', value: '' },
			],
			description:
				'The stage the job is in now. That stage is searched first, so a correct value finds the job faster and avoids trackerTooLarge.',
			displayOptions: { show: this.show },
		},
	];

	public body(context: IExecuteFunctions): Record<string, unknown> {
		const currentStage = this.stringParameter(context, 'currentStage');
		return {
			jobUrl: this.stringParameter(context, 'jobUrl'),
			stage: this.stringParameter(context, 'stage'),
			...(currentStage ? { currentStage } : {}),
		};
	}
}
