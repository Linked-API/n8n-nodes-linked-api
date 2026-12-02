import type {
	IExecuteFunctions as TExecuteFunctions,
	INodeProperties as TNodeProperties,
} from 'n8n-workflow';
import { LinkedApiOperation } from '../shared/LinkedApiOperation';
import { AVAILABLE_ACTION } from '../shared/AvailableActions';
import { SIGNAL_PARAMETERS } from '../shared/SignalParameters';
import {
	createParameterWithDisplayOptions,
	personUrlParameter,
	companyUrlParameter,
} from '../shared/SharedParameters';

interface TActorEntry {
	name: string;
	id?: string;
}

interface TJobCriteria {
	companies?: string;
	easyApply?: boolean;
	employmentTypes?: Array<string>;
	experienceLevels?: Array<string>;
	fairChanceEmployer?: boolean;
	hasVerifications?: boolean;
	inYourNetwork?: boolean;
	industries?: string;
	jobFunctions?: string;
	keywords?: string;
	remote?: boolean;
	under10Applicants?: boolean;
	workplaceTypes?: Array<string>;
}

interface TSignalFilter {
	contentType?: string;
	postedBy?: Array<string>;
	mentioningMembers?: { entries?: Array<TActorEntry> };
	mentioningCompanies?: { entries?: Array<TActorEntry> };
	authorCompanies?: { entries?: Array<TActorEntry> };
	authorIndustries?: Array<string>;
}

export class CreateSignal extends LinkedApiOperation {
	public readonly operationName = AVAILABLE_ACTION.createSignal;
	public readonly resource = 'other' as const;
	public readonly method = 'POST' as const;
	public readonly fields: Array<TNodeProperties> = [
		createParameterWithDisplayOptions(SIGNAL_PARAMETERS.type, this.show),
		{
			displayName: 'Label',
			name: 'label',
			type: 'string',
			default: '',
			typeOptions: { maxLength: 64 },
			displayOptions: { show: this.show },
			description: 'Your label, up to 64 characters, returned with the signal and its events',
		},
		createParameterWithDisplayOptions(personUrlParameter, { ...this.show, type: ['personPosts'] }),
		createParameterWithDisplayOptions(companyUrlParameter, {
			...this.show,
			type: ['companyPosts'],
		}),
		{
			displayName: 'My Posts',
			name: 'myPosts',
			type: 'boolean',
			default: false,
			displayOptions: { show: { ...this.show, type: ['postEngagement'] } },
			description: 'Whether to watch engagement on your own posts instead of one post URL',
		},
		{
			displayName: 'Post URL',
			name: 'postUrl',
			type: 'string',
			default: '',
			required: true,
			displayOptions: { show: { ...this.show, type: ['postEngagement'], myPosts: [false] } },
			description: 'LinkedIn post whose comments and reactions to watch',
		},
		{
			displayName: 'Phrases',
			name: 'term',
			type: 'string',
			default: [],
			required: true,
			typeOptions: { multipleValues: true, multipleValueButtonText: 'Add Phrase' },
			displayOptions: { show: { ...this.show, type: ['postSearch'] } },
			description: 'One to three phrases to watch for in new posts',
		},
		createParameterWithDisplayOptions(SIGNAL_PARAMETERS.filter, {
			...this.show,
			type: ['postSearch'],
		}),
		{
			displayName: 'Search Term',
			name: 'jobTerm',
			type: 'string',
			default: '',
			placeholder: 'backend engineer',
			displayOptions: { show: { ...this.show, type: ['jobSearch'] } },
			description:
				'Keyword or phrase to search jobs for. Give a search term, a classic search filter or AI search preferences.',
		},
		{
			displayName: 'Location',
			name: 'jobLocation',
			type: 'string',
			default: '',
			placeholder: 'United States',
			displayOptions: { show: { ...this.show, type: ['jobSearch'] } },
			description: 'Where the jobs are, as a free-form location',
		},
		createParameterWithDisplayOptions(SIGNAL_PARAMETERS.jobFilter, {
			...this.show,
			type: ['jobSearch'],
		}),
		createParameterWithDisplayOptions(SIGNAL_PARAMETERS.jobPreferences, {
			...this.show,
			type: ['jobSearch'],
		}),
		{
			displayName: 'List ID',
			name: 'listId',
			type: 'string',
			default: '',
			required: true,
			displayOptions: { show: { ...this.show, type: ['listAlerts'] } },
			description:
				'ID of one of your own Sales Navigator lists, as Retrieve Lists in Sales Navigator returns it. Needs an active Sales Navigator subscription; very large lists are not supported yet.',
		},
	];

	public url(): string {
		return '/signals';
	}

	public requestBody(context: TExecuteFunctions): Record<string, unknown> {
		const type = this.stringParameter(context, 'type');
		const label = this.stringParameter(context, 'label');
		const body: Record<string, unknown> = { type, ...(label ? { label } : {}) };
		switch (type) {
			case 'personPosts':
				body.personUrl = this.stringParameter(context, 'personUrl');
				break;
			case 'companyPosts':
				body.companyUrl = this.stringParameter(context, 'companyUrl');
				break;
			case 'listAlerts': {
				const listId = this.stringParameter(context, 'listId');
				if (listId) {
					body.listId = listId;
				}
				break;
			}
			case 'postEngagement':
				if (context.getNodeParameter('myPosts', this.itemIndex) === true) {
					body.myPosts = true;
				} else {
					body.postUrl = this.stringParameter(context, 'postUrl');
				}
				break;
			case 'jobSearch': {
				const term = this.stringParameter(context, 'jobTerm');
				const location = this.stringParameter(context, 'jobLocation');
				const filter = buildJobCriteria(
					context.getNodeParameter('jobFilter', this.itemIndex, {}) as TJobCriteria,
				);
				const preferences = buildJobCriteria(
					context.getNodeParameter('jobPreferences', this.itemIndex, {}) as TJobCriteria,
				);
				if (term) {
					body.term = term;
				}
				if (location) {
					body.location = location;
				}
				if (Object.keys(filter).length) {
					body.filter = filter;
				}
				if (Object.keys(preferences).length) {
					body.preferences = preferences;
				}
				break;
			}
			case 'postSearch': {
				body.term = context.getNodeParameter('term', this.itemIndex, []);
				const input = context.getNodeParameter('filter', this.itemIndex, {}) as TSignalFilter;
				const { contentType, postedBy, authorIndustries } = input;
				const filter: Record<string, unknown> = {};
				if (contentType) {
					filter.contentType = contentType;
				}
				if (postedBy?.length) {
					filter.postedBy = postedBy;
				}
				if (authorIndustries?.length) {
					filter.authorIndustries = authorIndustries;
				}
				for (const key of [
					'mentioningMembers',
					'mentioningCompanies',
					'authorCompanies',
				] as const) {
					const entries = input[key]?.entries;
					if (entries?.length) {
						filter[key] = entries.map(
							({ name, id }): TActorEntry => ({ name, ...(id ? { id } : {}) }),
						);
					}
				}
				if (Object.keys(filter).length) {
					body.filter = filter;
				}
				break;
			}
		}
		return body;
	}
}

function buildJobCriteria(input: TJobCriteria): Record<string, unknown> {
	const criteria: Record<string, unknown> = {};
	for (const [key, value] of Object.entries(input)) {
		if (typeof value === 'string') {
			const list = value
				.split(';')
				.map((item) => item.trim())
				.filter((item) => item);
			if (list.length) {
				criteria[key] = list;
			}
		} else if (Array.isArray(value)) {
			if (value.length) {
				criteria[key] = value;
			}
		} else if (value === true) {
			criteria[key] = true;
		}
	}
	return criteria;
}
