import type { IExecuteFunctions, INodeProperties } from 'n8n-workflow';
import {
	createParameterWithDisplayOptions,
	companyUrlParameter,
} from '../../shared/SharedParameters';
import { StandardLinkedApiOperation } from '../../shared/LinkedApiOperation';
import { AVAILABLE_ACTION } from '../../shared/AvailableActions';

export class UnfollowCompany extends StandardLinkedApiOperation {
	public readonly operationName = AVAILABLE_ACTION.unfollowCompany;
	protected readonly fields: Array<INodeProperties> = [
		createParameterWithDisplayOptions(
			{
				...companyUrlParameter,
				description: 'Public or hashed LinkedIn URL of the company',
			},
			this.show,
		),
	];

	public body(context: IExecuteFunctions): Record<string, unknown> {
		return {
			companyUrl: this.stringParameter(context, 'companyUrl'),
		};
	}
}
