import type { IExecuteFunctions, INodeProperties } from 'n8n-workflow';
import { AVAILABLE_ACTION } from '../../shared/AvailableActions';
import { SalesNavigatorLinkedApiOperation } from '../../shared/LinkedApiOperation';

export class NvRetrieveThreads extends SalesNavigatorLinkedApiOperation {
	public readonly operationName = AVAILABLE_ACTION.nvRetrieveThreads;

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
				'Maximum age of the last message: a positive whole number with h, d, w or mo, such as 12h, 5d, 2w or 3mo. Above three weeks, use months; other values are rejected. Leave empty for no age bound.',
			displayOptions: { show: this.show },
		},
		{
			displayName: 'Older Than',
			name: 'olderThan',
			type: 'string',
			default: '',
			placeholder: '1d',
			description:
				'Minimum age of the last message, such as 12h, 5d, 2w or 3mo. Above three weeks, use months. Must be shorter than Newer Than when both are given. Leave empty for no age bound.',
			displayOptions: { show: this.show },
		},
	];

	public body(context: IExecuteFunctions): Record<string, string | number> {
		const newerThan = this.stringParameter(context, 'newerThan');
		const olderThan = this.stringParameter(context, 'olderThan');

		return {
			limit: this.numberParameter(context, 'limit'),
			...(newerThan ? { newerThan } : {}),
			...(olderThan ? { olderThan } : {}),
		};
	}
}
