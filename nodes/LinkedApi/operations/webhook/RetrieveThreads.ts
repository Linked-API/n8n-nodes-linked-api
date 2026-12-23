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
		{
			displayName: 'Additional Filters',
			name: 'additionalFilters',
			type: 'collection',
			placeholder: 'Add Filter',
			default: {},
			displayOptions: { show: this.show },
			options: [
				{
					displayName: 'Folder',
					name: 'folder',
					type: 'options',
					default: 'focused',
					options: [
						{ name: 'Archived', value: 'archived' },
						{ name: 'Focused', value: 'focused' },
						{ name: 'Other', value: 'other' },
						{ name: 'Spam', value: 'spam' },
					],
					description:
						'Mailbox to read. Focused by default. A mailbox the account does not offer returns folderUnavailable.',
				},
				{
					displayName: 'Older Than',
					name: 'olderThan',
					type: 'string',
					default: '',
					placeholder: '1d',
					description:
						'Minimum age of the last activity, such as 12h, 5d, 2w or 3mo. Above three weeks, use months. Must be shorter than Newer Than when both are given. Leave empty for no age bound.',
				},
			],
		},
	];

	public body(context: IExecuteFunctions): Record<string, string | number> {
		const newerThan = this.stringParameter(context, 'newerThan');
		const { olderThan, folder } = context.getNodeParameter(
			'additionalFilters',
			this.itemIndex,
			{},
		) as { olderThan?: string; folder?: string };

		return {
			limit: this.numberParameter(context, 'limit'),
			...(newerThan ? { newerThan } : {}),
			...(olderThan ? { olderThan } : {}),
			...(folder ? { folder } : {}),
		};
	}
}
