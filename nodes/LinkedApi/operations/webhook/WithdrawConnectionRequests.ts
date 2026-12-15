import type { IExecuteFunctions, INodeProperties } from 'n8n-workflow';
import { AVAILABLE_ACTION } from '../../shared/AvailableActions';
import { StandardLinkedApiOperation } from '../../shared/LinkedApiOperation';

export class WithdrawConnectionRequests extends StandardLinkedApiOperation {
	public readonly operationName = AVAILABLE_ACTION.withdrawConnectionRequests;

	protected readonly fields: Array<INodeProperties> = [
		{
			displayName: 'Older Than',
			name: 'olderThan',
			type: 'string',
			default: '',
			placeholder: '3mo',
			description:
				'Minimum age: a positive whole number with h, d, w or mo, such as 12h, 5d, 2w or 3mo. Above three weeks, use months; other values are rejected. Leave empty for no age filter.',
			displayOptions: { show: this.show },
		},
		{
			displayName: 'Limit',
			name: 'limit',
			type: 'number',
			typeOptions: {
				minValue: 1,
				// eslint-disable-next-line n8n-nodes-base/node-param-type-options-max-value-present -- The API rejects values above 50.
				maxValue: 50,
				numberPrecision: 0,
			},
			default: 20,
			// eslint-disable-next-line n8n-nodes-base/node-param-description-wrong-for-limit -- The limit bounds withdrawals; the action returns no results.
			description: 'Maximum number of requests to withdraw (1-50, default 20)',
			displayOptions: { show: this.show },
		},
	];

	public body(context: IExecuteFunctions): Record<string, string | number> {
		const olderThan = this.stringParameter(context, 'olderThan');

		return {
			...(olderThan ? { olderThan } : {}),
			limit: this.numberParameter(context, 'limit'),
		};
	}
}
