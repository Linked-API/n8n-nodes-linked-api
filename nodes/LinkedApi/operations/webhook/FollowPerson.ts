import type { IExecuteFunctions, INodeProperties } from 'n8n-workflow';
import {
	createParameterWithDisplayOptions,
	personUrlParameter,
} from '../../shared/SharedParameters';
import { StandardLinkedApiOperation } from '../../shared/LinkedApiOperation';
import { AVAILABLE_ACTION } from '../../shared/AvailableActions';

export class FollowPerson extends StandardLinkedApiOperation {
	public readonly operationName = AVAILABLE_ACTION.followPerson;
	protected readonly fields: Array<INodeProperties> = [
		createParameterWithDisplayOptions(personUrlParameter, this.show),
	];

	public body(context: IExecuteFunctions): Record<string, unknown> {
		return {
			personUrl: this.stringParameter(context, 'personUrl'),
		};
	}
}
