import type { IExecuteFunctions, INodeProperties } from 'n8n-workflow';
import { AVAILABLE_ACTION } from '../../shared/AvailableActions';
import { StandardLinkedApiOperation } from '../../shared/LinkedApiOperation';

export class RetrieveSavedPosts extends StandardLinkedApiOperation {
	public readonly operationName = AVAILABLE_ACTION.retrieveSavedPosts;

	protected readonly fields: Array<INodeProperties> = [
		{
			displayName: 'Limit',
			name: 'limit',
			type: 'number',
			typeOptions: {
				minValue: 1,
				// eslint-disable-next-line n8n-nodes-base/node-param-type-options-max-value-present -- The API rejects values above 100.
				maxValue: 100,
			},
			default: 50,
			description: 'Max number of results to return',
			displayOptions: {
				show: this.show,
			},
		},
	];

	public body(context: IExecuteFunctions): Record<string, number> {
		return {
			limit: this.numberParameter(context, 'limit'),
		};
	}
}
