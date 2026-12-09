import type { IExecuteFunctions, INodeProperties } from 'n8n-workflow';
import { StandardLinkedApiOperation } from '../../shared/LinkedApiOperation';
import { AVAILABLE_ACTION } from '../../shared/AvailableActions';

interface IProfileIntroFields {
	firstName?: string;
	lastName?: string;
	additionalName?: string;
	headline?: string;
}

export class UpdateProfileIntro extends StandardLinkedApiOperation {
	public readonly operationName = AVAILABLE_ACTION.updateProfileIntro;
	protected readonly fields: Array<INodeProperties> = [
		{
			displayName: 'Fields to Update',
			name: 'profileIntroFields',
			type: 'collection',
			placeholder: 'Add Field',
			default: {},
			description:
				'Only the fields you add are changed; the others keep their current values. Industry, location and website cannot be changed here.',
			displayOptions: { show: this.show },
			options: [
				{
					displayName: 'Additional Name',
					name: 'additionalName',
					type: 'string',
					default: '',
					description: 'New additional name, up to 50 characters. Leave it empty to remove it.',
				},
				{
					displayName: 'First Name',
					name: 'firstName',
					type: 'string',
					default: '',
					description: 'New first name, up to 50 characters. It cannot be empty.',
				},
				{
					displayName: 'Headline',
					name: 'headline',
					type: 'string',
					default: '',
					description: 'New headline, up to 220 characters',
				},
				{
					displayName: 'Last Name',
					name: 'lastName',
					type: 'string',
					default: '',
					description: 'New last name, up to 50 characters. It cannot be empty.',
				},
			],
		},
	];

	public body(context: IExecuteFunctions): Record<string, unknown> {
		const fields = context.getNodeParameter(
			'profileIntroFields',
			this.itemIndex,
			{},
		) as IProfileIntroFields;
		const body: Record<string, unknown> = {};

		for (const key of ['firstName', 'lastName', 'additionalName', 'headline'] as const) {
			if (fields[key] !== undefined) {
				body[key] = fields[key];
			}
		}

		return body;
	}
}
