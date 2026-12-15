import type { IExecuteFunctions, INodeProperties } from 'n8n-workflow';
import { AVAILABLE_ACTION } from '../../shared/AvailableActions';
import { StandardLinkedApiOperation } from '../../shared/LinkedApiOperation';

export class RetrieveThreads extends StandardLinkedApiOperation {
	public readonly operationName = AVAILABLE_ACTION.retrieveThreads;

	protected readonly fields: Array<INodeProperties> = [
		{
			displayName: 'Limit',
			name: 'limit',
			type: 'number',
			typeOptions: {
				minValue: 1,
				// eslint-disable-next-line n8n-nodes-base/node-param-type-options-max-value-present -- The API rejects values above 500.
				maxValue: 500,
				numberPrecision: 0,
			},
			default: 50,
			description: 'Max number of results to return',
			displayOptions: { show: this.show },
		},
		{
			displayName: 'Newer Than',
			name: 'newerThan',
			type: 'string',
			default: '',
			placeholder: '2w',
			description:
				'Maximum age of the last activity: a positive whole number with h, d, w or mo, such as 12h, 5d, 2w or 3mo. Above three weeks, use months; other values are rejected. Leave empty for no age bound.',
			displayOptions: { show: this.show },
		},
	];

	public body(context: IExecuteFunctions): Record<string, string | number> {
		const newerThan = this.stringParameter(context, 'newerThan');

		return {
			limit: this.numberParameter(context, 'limit'),
			...(newerThan ? { newerThan } : {}),
		};
	}
}
