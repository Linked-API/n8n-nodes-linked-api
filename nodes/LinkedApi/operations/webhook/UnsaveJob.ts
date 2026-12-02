import type { IExecuteFunctions, INodeProperties } from 'n8n-workflow';
import { createParameterWithDisplayOptions, jobUrlParameter } from '../../shared/SharedParameters';
import { StandardLinkedApiOperation } from '../../shared/LinkedApiOperation';
import { AVAILABLE_ACTION } from '../../shared/AvailableActions';

export class UnsaveJob extends StandardLinkedApiOperation {
	public readonly operationName = AVAILABLE_ACTION.unsaveJob;
	protected readonly fields: Array<INodeProperties> = [
		createParameterWithDisplayOptions(jobUrlParameter, this.show),
	];

	public body(context: IExecuteFunctions): Record<string, unknown> {
		return {
			jobUrl: this.stringParameter(context, 'jobUrl'),
		};
	}
}
