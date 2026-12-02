import type { IExecuteFunctions, INodeProperties } from 'n8n-workflow';
import {
	createParameterWithDisplayOptions,
	companyUrlParameter,
	employeeLimitParameter,
	dmsLimitParameter,
	postsLimitParameter,
	postsSinceParameter,
	connectionDegreesParameter,
} from '../../shared/SharedParameters';
import { StandardLinkedApiOperation } from '../../shared/LinkedApiOperation';
import { AVAILABLE_ACTION } from '../../shared/AvailableActions';

export class FetchCompany extends StandardLinkedApiOperation {
	operationName = AVAILABLE_ACTION.fetchCompany;

	fields: INodeProperties[] = [
		createParameterWithDisplayOptions(companyUrlParameter, this.show),
		{
			displayName: 'Additional Data to Retrieve',
			name: 'dataToRetrieve',
			type: 'multiOptions',
			default: [],
			displayOptions: {
				show: this.show,
			},
			description: 'Select the additional data to include with the company details',
			options: [
				{ name: 'Decision Makers', value: 'decisionMakers' },
				{ name: 'Employees', value: 'employees' },
				{ name: 'Jobs', value: 'jobs' },
				{ name: 'Posts', value: 'posts' },
			],
		},
		createParameterWithDisplayOptions(employeeLimitParameter, {
			...this.show,
			dataToRetrieve: ['employees'],
		}),
		{
			displayName: 'Employee Filter',
			name: 'employeeFilter',
			type: 'collection',
			placeholder: 'Add Filter',
			default: {},
			displayOptions: {
				show: {
					...this.show,
					dataToRetrieve: ['employees'],
				},
			},
			options: [connectionDegreesParameter],
		},
		createParameterWithDisplayOptions(dmsLimitParameter, {
			...this.show,
			dataToRetrieve: ['decisionMakers'],
		}),
		createParameterWithDisplayOptions(postsLimitParameter, {
			...this.show,
			dataToRetrieve: ['posts'],
		}),
		createParameterWithDisplayOptions(postsSinceParameter, {
			...this.show,
			dataToRetrieve: ['posts'],
		}),
		{
			displayName: 'Jobs Limit',
			name: 'jobsLimit',
			type: 'number',
			typeOptions: { minValue: 1, maxValue: 100 },
			default: 25,
			description: 'Max number of jobs to retrieve, up to 100',
			displayOptions: { show: { ...this.show, dataToRetrieve: ['jobs'] } },
		},
		{
			displayName: 'Jobs Options',
			name: 'jobsOptions',
			type: 'collection',
			placeholder: 'Add Option',
			default: {},
			displayOptions: { show: { ...this.show, dataToRetrieve: ['jobs'] } },
			options: [
				{
					displayName: 'Date Posted',
					name: 'datePosted',
					type: 'options',
					default: 'anyTime',
					description: 'Return only jobs posted within this time',
					options: [
						{ name: 'Any Time', value: 'anyTime' },
						{ name: 'Past 24 Hours', value: 'past24Hours' },
						{ name: 'Past Month', value: 'pastMonth' },
						{ name: 'Past Week', value: 'pastWeek' },
					],
				},
				{
					displayName: 'Include Subsidiaries',
					name: 'includeSubsidiaries',
					type: 'boolean',
					default: false,
					description:
						"Whether to also return the jobs of the companies LinkedIn groups with this one. A job may then name another company; read each job's company name.",
				},
				{
					displayName: 'Location',
					name: 'location',
					type: 'string',
					default: '',
					placeholder: 'United States',
					description: 'Where the jobs are, as a free-form location. Defaults to United States.',
				},
			],
		},
	];

	public body(context: IExecuteFunctions): Record<string, any> {
		const dataToRetrieve = context.getNodeParameter('dataToRetrieve', this.itemIndex, []) as string[];
		const retrieveEmployees = dataToRetrieve.includes('employees');
		const retrieveDMs = dataToRetrieve.includes('decisionMakers');
		const retrievePosts = dataToRetrieve.includes('posts');
		const retrieveJobs = dataToRetrieve.includes('jobs');

		let body: Record<string, any> = {
			companyUrl: this.stringParameter(context, 'companyUrl'),
			retrieveEmployees,
			retrieveDMs,
			retrievePosts,
		};

		if (retrieveEmployees) {
			const { connectionDegrees } = context.getNodeParameter('employeeFilter', this.itemIndex, {}) as {
				connectionDegrees?: string[];
			};
			body.employeesRetrievalConfig = {
				limit: this.numberParameter(context, 'employeeLimit'),
				filter: connectionDegrees && connectionDegrees.length > 0 ? { connectionDegrees } : undefined,
			};
		}

		if (retrieveDMs) {
			body.dmsRetrievalConfig = {
				limit: this.numberParameter(context, 'dmsLimit'),
			};
		}

		if (retrievePosts) {
			body.postsRetrievalConfig = {
				limit: this.numberParameter(context, 'postsLimit'),
				since: this.stringParameter(context, 'postsSince') || undefined,
			};
		}

		// Sent only when asked for: an SDK that predates retrieveJobs passes an unknown key through
		// to st.openCompanyPage, which rejects it and would fail every Fetch Company.
		if (retrieveJobs) {
			const { datePosted, includeSubsidiaries, location } = context.getNodeParameter(
				'jobsOptions',
				this.itemIndex,
				{},
			) as { datePosted?: string; includeSubsidiaries?: boolean; location?: string };
			body.retrieveJobs = true;
			body.jobsRetrievalConfig = {
				limit: this.numberParameter(context, 'jobsLimit'),
				location: location || undefined,
				includeSubsidiaries: includeSubsidiaries || undefined,
				datePosted: datePosted || undefined,
			};
		}

		return body;
	}
}
