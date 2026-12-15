import type { IExecuteFunctions, INodeProperties } from 'n8n-workflow';
import { AVAILABLE_ACTION } from '../../shared/AvailableActions';
import { StandardLinkedApiOperation } from '../../shared/LinkedApiOperation';
import {
	buildPostTarget,
	createParameterWithDisplayOptions,
	postUrlParameter,
	postUrnParameter,
} from '../../shared/SharedParameters';

export class UnsavePost extends StandardLinkedApiOperation {
	public readonly operationName = AVAILABLE_ACTION.unsavePost;
	protected readonly fields: Array<INodeProperties> = [
		createParameterWithDisplayOptions(postUrlParameter, this.show),
		{
			displayName: 'Additional Parameters',
			name: 'additionalParameters',
			type: 'collection',
			placeholder: 'Add Field',
			default: {},
			displayOptions: { show: this.show },
			options: [postUrnParameter],
		},
	];

	public body(context: IExecuteFunctions): Record<string, string> {
		const additionalParameters = context.getNodeParameter(
			'additionalParameters',
			this.itemIndex,
			{},
		) as { postUrn?: string };

		return buildPostTarget(this.stringParameter(context, 'postUrl'), additionalParameters.postUrn);
	}
}
