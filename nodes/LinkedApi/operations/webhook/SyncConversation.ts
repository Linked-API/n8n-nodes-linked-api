import type { IExecuteFunctions, INodeProperties } from 'n8n-workflow';
import {
	createParameterWithDisplayOptions,
	optionalPersonUrlParameter,
	threadIdParameter,
	syncDaysParameter,
} from '../../shared/SharedParameters';
import { StandardLinkedApiOperation } from '../../shared/LinkedApiOperation';
import { AVAILABLE_ACTION } from '../../shared/AvailableActions';
export class SyncConversation extends StandardLinkedApiOperation {
	public readonly operationName = AVAILABLE_ACTION.syncConversation;

	protected readonly fields: Array<INodeProperties> = [
		createParameterWithDisplayOptions(
			{
				...optionalPersonUrlParameter,
				description:
					'Public or hashed LinkedIn URL of the person. Provide exactly one of Person URL and Thread ID.',
			},
			this.show,
		),
		createParameterWithDisplayOptions(
			{
				...threadIdParameter,
				description:
					'Conversation identifier from Retrieve Threads or Poll Inbox, up to 58 characters. Provide exactly one of Person URL and Thread ID.',
			},
			this.show,
		),
		createParameterWithDisplayOptions(syncDaysParameter, this.show),
	];

	public body(context: IExecuteFunctions): Record<string, string | number> {
		const personUrl = this.stringParameter(context, 'personUrl');
		const threadId = context.getNodeParameter('threadId', this.itemIndex, '') as string;

		return {
			...(personUrl ? { personUrl } : {}),
			...(threadId ? { threadId } : {}),
			days: this.numberParameter(context, 'days'),
		};
	}
}
