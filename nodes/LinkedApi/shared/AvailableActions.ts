/* eslint-disable n8n-nodes-base/node-param-operation-option-action-miscased */
/* eslint-disable n8n-nodes-base/node-param-options-type-unsorted-items */
import type { INodeProperties, INodePropertyOptions } from 'n8n-workflow';

export const AVAILABLE_ACTION = {
	checkConnectionStatus: 'checkConnectionStatus',
	commentOnPost: 'commentOnPost',
	reactToComment: 'reactToComment',
	replyToComment: 'replyToComment',
	createPost: 'createPost',
	createRepost: 'createRepost',
	endorsePersonSkill: 'endorsePersonSkill',
	endorsePersonSkills: 'endorsePersonSkills',
	fetchCompany: 'fetchCompany',
	fetchPerson: 'fetchPerson',
	fetchPost: 'fetchPost',
	fetchJob: 'fetchJob',
	retrieveTrackedJobs: 'retrieveTrackedJobs',
	saveJob: 'saveJob',
	unsaveJob: 'unsaveJob',
	setJobStage: 'setJobStage',
	archiveJob: 'archiveJob',
	unarchiveJob: 'unarchiveJob',
	deleteTrackedJob: 'deleteTrackedJob',
	findPersonEmail: 'findPersonEmail',
	findPersonByEmail: 'findPersonByEmail',
	reactToPost: 'reactToPost',
	removeConnection: 'removeConnection',
	retrieveConnections: 'retrieveConnections',
	retrieveFeed: 'retrieveFeed',
	retrieveProfileViewers: 'retrieveProfileViewers',
	retrieveInvitations: 'retrieveInvitations',
	retrievePendingRequests: 'retrievePendingRequests',
	retrievePerformance: 'retrievePerformance',
	retrieveSSI: 'retrieveSSI',
	searchCompanies: 'searchCompanies',
	searchPeople: 'searchPeople',
	searchJobs: 'searchJobs',
	searchPosts: 'searchPosts',
	sendConnectionRequest: 'sendConnectionRequest',
	acceptInvitation: 'acceptInvitation',
	ignoreInvitation: 'ignoreInvitation',
	sendMessage: 'sendMessage',
	syncConversation: 'syncConversation',
	syncInbox: 'syncInbox',
	syncNetwork: 'syncNetwork',
	manageConversation: 'manageConversation',
	withdrawConnectionRequest: 'withdrawConnectionRequest',
	nvFetchCompany: 'nvFetchCompany',
	rcSearchPeople: 'rcSearchPeople',
	rcFetchPerson: 'rcFetchPerson',
	rcRetrieveProjects: 'rcRetrieveProjects',
	rcRetrieveProjectCandidates: 'rcRetrieveProjectCandidates',
	rcSaveToProject: 'rcSaveToProject',
	rcCreateProject: 'rcCreateProject',
	rcRenameProject: 'rcRenameProject',
	rcArchiveProject: 'rcArchiveProject',
	rcSendMessage: 'rcSendMessage',
	rcSyncInbox: 'rcSyncInbox',
	nvFetchPerson: 'nvFetchPerson',
	nvSearchCompanies: 'nvSearchCompanies',
	nvSearchPeople: 'nvSearchPeople',
	nvRetrieveAlerts: 'nvRetrieveAlerts',
	nvRetrieveLists: 'nvRetrieveLists',
	nvDeleteList: 'nvDeleteList',
	nvCreateList: 'nvCreateList',
	nvDeleteSavedSearch: 'nvDeleteSavedSearch',
	nvCreateSavedSearch: 'nvCreateSavedSearch',
	nvRetrieveSavedSearches: 'nvRetrieveSavedSearches',
	nvRenameList: 'nvRenameList',
	nvRemoveAccountFromList: 'nvRemoveAccountFromList',
	nvRemoveLeadFromList: 'nvRemoveLeadFromList',
	nvRetrieveListAccounts: 'nvRetrieveListAccounts',
	nvRetrieveListLeads: 'nvRetrieveListLeads',
	nvUnsaveAccount: 'nvUnsaveAccount',
	nvSaveAccount: 'nvSaveAccount',
	nvUnsaveLead: 'nvUnsaveLead',
	nvSaveLead: 'nvSaveLead',
	nvSendMessage: 'nvSendMessage',
	nvSyncConversation: 'nvSyncConversation',
	nvSyncInbox: 'nvSyncInbox',
	nvManageConversation: 'nvManageConversation',
	customWorkflow: 'customWorkflow',
	getWorkflowResult: 'getWorkflowResult',
	cancelWorkflow: 'cancelWorkflow',
	pollConversations: 'pollConversations',
	pollInbox: 'pollInbox',
	pollNetwork: 'pollNetwork',
	createSignal: 'createSignal',
	getSignals: 'getSignals',
	getSignal: 'getSignal',
	pauseSignal: 'pauseSignal',
	resumeSignal: 'resumeSignal',
	deleteSignal: 'deleteSignal',
	pollSignals: 'pollSignals',
	actionsUsageStatistics: 'actionsUsageStatistics',
	adminGetSubscriptionStatus: 'adminGetSubscriptionStatus',
	adminGetSeats: 'adminGetSeats',
	adminSetSeats: 'adminSetSeats',
	adminGetAccounts: 'adminGetAccounts',
	adminReparseAccountInfo: 'adminReparseAccountInfo',
	adminCreateReconnectionSession: 'adminCreateReconnectionSession',
	adminConnectAccount: 'adminConnectAccount',
	adminGetConnectionSession: 'adminGetConnectionSession',
	adminCancelConnectionSession: 'adminCancelConnectionSession',
	adminDisconnectAccount: 'adminDisconnectAccount',
	adminRegenerateToken: 'adminRegenerateToken',
	adminGetLimitsDefaults: 'adminGetLimitsDefaults',
	adminGetLimits: 'adminGetLimits',
	adminGetLimitsUsage: 'adminGetLimitsUsage',
	adminSetLimits: 'adminSetLimits',
	adminDeleteLimits: 'adminDeleteLimits',
	adminResetLimits: 'adminResetLimits',
} as const;
export type TAvailableAction = (typeof AVAILABLE_ACTION)[keyof typeof AVAILABLE_ACTION];

export const availableStandardOperations: INodeProperties = {
	displayName: 'Operation',
	name: 'operation',
	type: 'options',
	noDataExpression: true,
	default: AVAILABLE_ACTION.searchCompanies.toString(),
	displayOptions: {
		show: {
			resource: ['standard'],
		},
	},
	options: [
		{
			name: 'Check Connection Status',
			value: AVAILABLE_ACTION.checkConnectionStatus,
			description: 'Check the connection status between your account and another person',
			action: 'Check connection status',
		},
		{
			name: 'Comment on Post',
			value: AVAILABLE_ACTION.commentOnPost,
			description: 'Leave a comment on a LinkedIn post',
			action: 'Comment on post',
		},
		{
			name: 'Create Post',
			value: AVAILABLE_ACTION.createPost,
			description: 'Create a new LinkedIn post',
			action: 'Create post',
		},
		{
			name: 'Create Repost',
			value: AVAILABLE_ACTION.createRepost,
			description: 'Repost a LinkedIn post, as is or with your own commentary',
			action: 'Create repost',
		},
		{
			name: 'Endorse Person Skill',
			value: AVAILABLE_ACTION.endorsePersonSkill,
			description: 'Endorse one skill, by its exact name, of a 1st-degree connection',
			action: 'Endorse person skill',
		},
		{
			name: 'Endorse Person Skills',
			value: AVAILABLE_ACTION.endorsePersonSkills,
			description:
				'Endorse every skill of a 1st-degree connection whose name matches your patterns, or all of their skills',
			action: 'Endorse person skills',
		},
		{
			name: 'Fetch Company',
			value: AVAILABLE_ACTION.fetchCompany,
			description: 'Fetch detailed information about a LinkedIn company',
			action: 'Fetch company',
		},
		{
			name: 'Fetch Person',
			value: AVAILABLE_ACTION.fetchPerson,
			description: 'Fetch detailed information about a LinkedIn person',
			action: 'Fetch person',
		},
		{
			name: 'Fetch Post',
			value: AVAILABLE_ACTION.fetchPost,
			description: 'Retrieve detailed information about a LinkedIn post',
			action: 'Fetch post',
		},
		{
			name: 'Fetch Job',
			value: AVAILABLE_ACTION.fetchJob,
			description: 'Fetch detailed information about a LinkedIn job',
			action: 'Fetch job',
		},
		{
			name: 'Retrieve Tracked Jobs',
			value: AVAILABLE_ACTION.retrieveTrackedJobs,
			description: "Read one stage of the account's LinkedIn job tracker",
			action: 'Retrieve tracked jobs',
		},
		{
			name: 'Save Job',
			value: AVAILABLE_ACTION.saveJob,
			description: 'Save a job so it appears in the job tracker',
			action: 'Save job',
		},
		{
			name: 'Unsave Job',
			value: AVAILABLE_ACTION.unsaveJob,
			description: 'Unsave a job, taking it out of the job tracker',
			action: 'Unsave job',
		},
		{
			name: 'Set Job Stage',
			value: AVAILABLE_ACTION.setJobStage,
			description: 'Move a tracked job to another stage; it submits no application',
			action: 'Set job stage',
		},
		{
			name: 'Archive Job',
			value: AVAILABLE_ACTION.archiveJob,
			description: 'Move a tracked job to the archived stage',
			action: 'Archive job',
		},
		{
			name: 'Unarchive Job',
			value: AVAILABLE_ACTION.unarchiveJob,
			description: 'Take a job out of the archived stage into the stage you name',
			action: 'Unarchive job',
		},
		{
			name: 'Delete Tracked Job',
			value: AVAILABLE_ACTION.deleteTrackedJob,
			description: 'Remove a job from the job tracker permanently',
			action: 'Delete tracked job',
		},
		{
			name: 'Find Person Email',
			value: AVAILABLE_ACTION.findPersonEmail,
			description:
				"Find a person's email from their Contact info or an email-finding provider (paid with enrichment credits)",
			action: 'Find person email',
		},
		{
			name: 'Find Person by Email',
			value: AVAILABLE_ACTION.findPersonByEmail,
			description:
				'Find the LinkedIn profile behind an email address (10 enrichment credits when found)',
			action: 'Find person by email',
		},
		{
			name: 'React to Post',
			value: AVAILABLE_ACTION.reactToPost,
			description:
				'React to a LinkedIn post with like, celebrate, support, love, insightful, or funny',
			action: 'React to post',
		},
		{
			name: 'React to Comment',
			value: AVAILABLE_ACTION.reactToComment,
			description:
				'React to a comment by comment URL (like, love, support, celebrate, insightful, funny)',
			action: 'React to comment',
		},
		{
			name: 'Reply to Comment',
			value: AVAILABLE_ACTION.replyToComment,
			description: "Reply to a comment by comment URL; returns the reply's URN and URL",
			action: 'Reply to comment',
		},
		{
			name: 'Remove Connection',
			value: AVAILABLE_ACTION.removeConnection,
			description: 'Remove a person from your connections',
			action: 'Remove connection',
		},
		{
			name: 'Retrieve Connections',
			value: AVAILABLE_ACTION.retrieveConnections,
			description: 'Retrieve your connections with optional filtering',
			action: 'Retrieve connections',
		},
		{
			name: 'Retrieve Feed',
			value: AVAILABLE_ACTION.retrieveFeed,
			description: 'Retrieve posts from your personalized LinkedIn home feed',
			action: 'Retrieve feed',
		},
		{
			name: 'Retrieve Profile Viewers',
			value: AVAILABLE_ACTION.retrieveProfileViewers,
			description: 'Retrieve the people who recently viewed your profile',
			action: 'Retrieve profile viewers',
		},
		{
			name: 'Retrieve Invitations',
			value: AVAILABLE_ACTION.retrieveInvitations,
			description: 'Retrieve incoming invitations received by your account',
			action: 'Retrieve invitations',
		},
		{
			name: 'Retrieve Pending Requests',
			value: AVAILABLE_ACTION.retrievePendingRequests,
			description: 'Retrieve pending connection requests sent from your account',
			action: 'Retrieve pending requests',
		},
		{
			name: 'Retrieve Performance',
			value: AVAILABLE_ACTION.retrievePerformance,
			description: 'Retrieve performance analytics from your LinkedIn dashboard',
			action: 'Retrieve performance',
		},
		{
			name: 'Retrieve SSI',
			value: AVAILABLE_ACTION.retrieveSSI,
			description: 'Retrieve your current Social Selling Index (SSI) score',
			action: 'Retrieve SSI',
		},
		{
			name: 'Search Companies',
			value: AVAILABLE_ACTION.searchCompanies,
			description: 'Search for companies on LinkedIn',
			action: 'Search companies',
		},
		{
			name: 'Search People',
			value: AVAILABLE_ACTION.searchPeople,
			description: 'Search for people on LinkedIn',
			action: 'Search people',
		},
		{
			name: 'Search Jobs',
			value: AVAILABLE_ACTION.searchJobs,
			description: 'Search for jobs on LinkedIn',
			action: 'Search jobs',
		},
		{
			name: 'Search Posts',
			value: AVAILABLE_ACTION.searchPosts,
			description:
				'Search for posts with advanced filtering by sort, date, content type, author, and mentions',
			action: 'Search posts',
		},
		{
			name: 'Send Connection Request',
			value: AVAILABLE_ACTION.sendConnectionRequest,
			description: 'Send a connection request to a person',
			action: 'Send connection request',
		},
		{
			name: 'Accept Invitation',
			value: AVAILABLE_ACTION.acceptInvitation,
			description: 'Accept an incoming connection, company-follow, or newsletter invitation',
			action: 'Accept invitation',
		},
		{
			name: 'Ignore Invitation',
			value: AVAILABLE_ACTION.ignoreInvitation,
			description: 'Ignore an incoming connection, company-follow, or newsletter invitation',
			action: 'Ignore invitation',
		},
		{
			name: 'Send Message',
			value: AVAILABLE_ACTION.sendMessage,
			description: 'Send a message to a LinkedIn person',
			action: 'Send message',
		},
		{
			name: 'Sync Conversation',
			value: AVAILABLE_ACTION.syncConversation,
			description:
				"Load a person's earlier message history. Run once per person – not on every workflow run; to catch new replies use Sync Inbox once and Poll Inbox.",
			action: 'Sync conversation',
		},
		{
			name: 'Sync Inbox',
			value: AVAILABLE_ACTION.syncInbox,
			description:
				'Recommended way to watch incoming messages: enable whole-inbox monitoring so every incoming conversation can be polled',
			action: 'Sync inbox',
		},
		{
			name: 'Sync Network',
			value: AVAILABLE_ACTION.syncNetwork,
			description: 'Enable background network monitoring so connection changes can be polled',
			action: 'Sync network',
		},
		{
			name: 'Manage Conversation',
			value: AVAILABLE_ACTION.manageConversation,
			description: 'Archive, star, or mute a conversation thread by thread ID',
			action: 'Manage conversation',
		},
		{
			name: 'Withdraw Connection Request',
			value: AVAILABLE_ACTION.withdrawConnectionRequest,
			description: 'Withdraw a connection request sent to a person',
			action: 'Withdraw connection request',
		},
	],
};

export const availableSalesNavigatorOperations: INodeProperties = {
	displayName: 'Operations',
	name: 'operation',
	type: 'options',
	noDataExpression: true,
	default: AVAILABLE_ACTION.nvSearchCompanies.toString(),
	displayOptions: {
		show: {
			resource: ['salesNavigator'],
		},
	},
	options: [
		{
			name: 'Fetch Company in Sales Navigator',
			value: AVAILABLE_ACTION.nvFetchCompany,
			description: 'Fetch detailed information about a company in Sales Navigator',
			action: 'Fetch company in sales navigator',
		},
		{
			name: 'Fetch Person in Sales Navigator',
			value: AVAILABLE_ACTION.nvFetchPerson,
			description: 'Fetch detailed information about a person in Sales Navigator',
			action: 'Fetch person in sales navigator',
		},
		{
			name: 'Save Lead in Sales Navigator',
			value: AVAILABLE_ACTION.nvSaveLead,
			description: 'Save Lead in Sales Navigator (Plus required)',
			action: 'Save lead in sales navigator',
		},
		{
			name: 'Unsave Lead in Sales Navigator',
			value: AVAILABLE_ACTION.nvUnsaveLead,
			description: 'Unsave Lead in Sales Navigator (Plus required)',
			action: 'Unsave lead in sales navigator',
		},
		{
			name: 'Save Account in Sales Navigator',
			value: AVAILABLE_ACTION.nvSaveAccount,
			description: 'Save Account in Sales Navigator (Plus required)',
			action: 'Save account in sales navigator',
		},
		{
			name: 'Unsave Account in Sales Navigator',
			value: AVAILABLE_ACTION.nvUnsaveAccount,
			description: 'Unsave Account in Sales Navigator (Plus required)',
			action: 'Unsave account in sales navigator',
		},
		{
			name: 'Retrieve List Leads in Sales Navigator',
			value: AVAILABLE_ACTION.nvRetrieveListLeads,
			description: 'Retrieve list leads from an owned Sales Navigator list. Plus required.',
			action: 'Retrieve list leads in sales navigator',
		},
		{
			name: 'Retrieve List Accounts in Sales Navigator',
			value: AVAILABLE_ACTION.nvRetrieveListAccounts,
			description: 'Retrieve list accounts from an owned Sales Navigator list. Plus required.',
			action: 'Retrieve list accounts in sales navigator',
		},
		{
			name: 'Remove Lead from List in Sales Navigator',
			value: AVAILABLE_ACTION.nvRemoveLeadFromList,
			description:
				'Remove a lead from exactly one owned custom list, keeping it saved and in its other lists. Repeating an absent membership succeeds. Plus required.',
			action: 'Remove lead from list in sales navigator',
		},
		{
			name: 'Remove Account from List in Sales Navigator',
			value: AVAILABLE_ACTION.nvRemoveAccountFromList,
			description:
				'Remove an account from exactly one owned custom list, keeping it saved even after its last list. Repeating an absent membership succeeds. Plus required.',
			action: 'Remove account from list in sales navigator',
		},
		{
			name: 'Rename List in Sales Navigator',
			value: AVAILABLE_ACTION.nvRenameList,
			description:
				'Rename an owned custom list. Trimmed name: 1–75 characters, no line breaks. Same name succeeds; duplicates return listAlreadyExists and system lists return listNotRenamable. Plus required.',
			action: 'Rename list in sales navigator',
		},
		{
			name: 'Retrieve Saved Searches in Sales Navigator',
			value: AVAILABLE_ACTION.nvRetrieveSavedSearches,
			description: 'Retrieve owned saved searches of the requested type. Plus required.',
			action: 'Retrieve saved searches in sales navigator',
		},
		{
			name: 'Create Saved Search in Sales Navigator',
			value: AVAILABLE_ACTION.nvCreateSavedSearch,
			description:
				'Save a Sales Navigator search URL matching the requested type, optionally under a name. Returns its ID, name, type and URL. Plus required.',
			action: 'Create saved search in sales navigator',
		},
		{
			name: 'Delete Saved Search in Sales Navigator',
			value: AVAILABLE_ACTION.nvDeleteSavedSearch,
			description:
				'Delete an owned saved search by its string ID. An absent search returns savedSearchNotFound. Plus required.',
			action: 'Delete saved search in sales navigator',
		},
		{
			name: 'Create List in Sales Navigator',
			value: AVAILABLE_ACTION.nvCreateList,
			description: 'Create an owned Sales Navigator list (Plus required)',
			action: 'Create list in sales navigator',
		},
		{
			name: 'Delete List in Sales Navigator',
			value: AVAILABLE_ACTION.nvDeleteList,
			description: 'Delete an owned Sales Navigator list (Plus required)',
			action: 'Delete list in sales navigator',
		},
		{
			name: 'Retrieve Lists in Sales Navigator',
			value: AVAILABLE_ACTION.nvRetrieveLists,
			description: 'Retrieve Lists in Sales Navigator (Plus required)',
			action: 'Retrieve lists in sales navigator',
		},
		{
			name: 'Retrieve Alerts in Sales Navigator',
			value: AVAILABLE_ACTION.nvRetrieveAlerts,
			description: 'Retrieve lead and account alerts from Sales Navigator',
			action: 'Retrieve alerts in sales navigator',
		},
		{
			name: 'Search Companies in Sales Navigator',
			value: AVAILABLE_ACTION.nvSearchCompanies,
			description: 'Search for companies in Sales Navigator',
			action: 'Search companies in sales navigator',
		},
		{
			name: 'Search People in Sales Navigator',
			value: AVAILABLE_ACTION.nvSearchPeople,
			description: 'Search for people in Sales Navigator',
			action: 'Search people in sales navigator',
		},
		{
			name: 'Send Message in Sales Navigator',
			value: AVAILABLE_ACTION.nvSendMessage,
			description: 'Send a message to a person in Sales Navigator',
			action: 'Send message in sales navigator',
		},
		{
			name: 'Sync Conversation in Sales Navigator',
			value: AVAILABLE_ACTION.nvSyncConversation,
			description:
				"Load a person's earlier Sales Navigator message history. Run once per person – not on every workflow run; to catch new replies use Sync Inbox in Sales Navigator once and Poll Inbox.",
			action: 'Sync conversation in sales navigator',
		},
		{
			name: 'Sync Inbox in Sales Navigator',
			value: AVAILABLE_ACTION.nvSyncInbox,
			description:
				'Recommended way to watch incoming Sales Navigator messages: enable whole-inbox monitoring in Sales Navigator so every incoming conversation can be polled',
			action: 'Sync inbox in sales navigator',
		},
		{
			name: 'Manage Conversation in Sales Navigator',
			value: AVAILABLE_ACTION.nvManageConversation,
			description: 'Archive or unarchive a conversation thread by thread ID via Sales Navigator',
			action: 'Manage conversation in sales navigator',
		},
	],
};

export const customWorkflowOption: INodePropertyOptions = {
	name: 'Custom Workflow',
	value: AVAILABLE_ACTION.customWorkflow,
	description: 'Execute a custom multi-step workflow using raw workflow definition',
	action: 'Execute custom workflow',
};

export const availableOtherOperations: INodeProperties = {
	displayName: 'Operations',
	name: 'operation',
	type: 'options',
	noDataExpression: true,
	default: AVAILABLE_ACTION.customWorkflow.toString(),
	displayOptions: {
		show: {
			resource: ['other'],
		},
	},
	options: [
		{
			name: 'Custom Workflow',
			value: AVAILABLE_ACTION.customWorkflow,
			description: 'Execute a custom multi-step workflow using raw workflow definition',
			action: 'Execute custom workflow',
		},
		{
			name: 'Get Workflow Result',
			value: AVAILABLE_ACTION.getWorkflowResult,
			description: 'Get the result of workflow execution',
			action: 'Get workflow result',
		},
		{
			name: 'Cancel Workflow',
			value: AVAILABLE_ACTION.cancelWorkflow,
			description: 'Cancel a running workflow execution',
			action: 'Cancel workflow',
		},
		{
			name: 'Poll Conversations',
			value: AVAILABLE_ACTION.pollConversations,
			description: 'Legacy – use Poll Inbox with Person URL',
			action: 'Poll conversations',
		},
		{
			name: 'Poll Inbox',
			value: AVAILABLE_ACTION.pollInbox,
			description:
				"Poll the monitored inbox for new messages across all conversations, or set Person URL to get one person's whole known conversation",
			action: 'Poll inbox',
		},
		{
			name: 'Poll Network',
			value: AVAILABLE_ACTION.pollNetwork,
			description: 'Poll the monitored network for new connection events',
			action: 'Poll network',
		},
		{
			name: 'Create Signal',
			value: AVAILABLE_ACTION.createSignal,
			description: 'Create a signal to watch LinkedIn activity or a Sales Navigator list',
			action: 'Create signal',
		},
		{
			name: 'Get Signals',
			value: AVAILABLE_ACTION.getSignals,
			description: 'Get all signals on the account',
			action: 'Get signals',
		},
		{
			name: 'Get Signal',
			value: AVAILABLE_ACTION.getSignal,
			description: 'Get one signal by its ID',
			action: 'Get signal',
		},
		{
			name: 'Pause Signal',
			value: AVAILABLE_ACTION.pauseSignal,
			description: 'Pause checks for a signal',
			action: 'Pause signal',
		},
		{
			name: 'Resume Signal',
			value: AVAILABLE_ACTION.resumeSignal,
			description: 'Resume checks and report new activity since the last check',
			action: 'Resume signal',
		},
		{
			name: 'Delete Signal',
			value: AVAILABLE_ACTION.deleteSignal,
			description: 'Delete a signal while keeping its captured events available',
			action: 'Delete signal',
		},
		{
			name: 'Poll Signals',
			value: AVAILABLE_ACTION.pollSignals,
			description:
				'Poll signal events. Pass Since to fetch only later events; without it the response can be large.',
			action: 'Poll signals',
		},
		{
			name: 'Actions Usage Statistics',
			value: AVAILABLE_ACTION.actionsUsageStatistics,
			description: 'Get actions usage statistics for a date range',
			action: 'Get actions statistics',
		},
	],
};

export const availableAdminOperations: INodeProperties = {
	displayName: 'Operations',
	name: 'operation',
	type: 'options',
	noDataExpression: true,
	default: AVAILABLE_ACTION.adminGetAccounts.toString(),
	displayOptions: {
		show: {
			resource: ['admin'],
		},
	},
	options: [
		{
			name: 'Get Subscription Status',
			value: AVAILABLE_ACTION.adminGetSubscriptionStatus,
			description: 'Get current subscription status and trial eligibility',
			action: 'Get subscription status',
		},
		{
			name: 'Get Seats',
			value: AVAILABLE_ACTION.adminGetSeats,
			description: 'Get active subscription seats',
			action: 'Get seats',
		},
		{
			name: 'Set Seats',
			value: AVAILABLE_ACTION.adminSetSeats,
			description: 'Set number of subscription seats',
			action: 'Set seats',
		},
		{
			name: 'Get Accounts',
			value: AVAILABLE_ACTION.adminGetAccounts,
			description: 'Get all connected LinkedIn accounts, pending sessions, and reconnection links',
			action: 'Get accounts',
		},
		{
			name: 'Reparse Account Info',
			value: AVAILABLE_ACTION.adminReparseAccountInfo,
			description: 'Refresh stored profile URL, avatar, headline, and name for a connected account',
			action: 'Reparse account info',
		},
		{
			name: 'Reconnect Account',
			value: AVAILABLE_ACTION.adminCreateReconnectionSession,
			description: 'Create reconnection session for an account that requires reconnection',
			action: 'Reconnect account',
		},
		{
			name: 'Connect Account',
			value: AVAILABLE_ACTION.adminConnectAccount,
			description: 'Create connection session for a new LinkedIn account',
			action: 'Connect account',
		},
		{
			name: 'Get Connection Session',
			value: AVAILABLE_ACTION.adminGetConnectionSession,
			description: 'Get connection or reconnection session status',
			action: 'Get connection session',
		},
		{
			name: 'Cancel Connection Session',
			value: AVAILABLE_ACTION.adminCancelConnectionSession,
			description: 'Cancel a pending connection or reconnection session',
			action: 'Cancel connection session',
		},
		{
			name: 'Disconnect Account',
			value: AVAILABLE_ACTION.adminDisconnectAccount,
			description: 'Disconnect a LinkedIn account (irreversible)',
			action: 'Disconnect account',
		},
		{
			name: 'Regenerate Token',
			value: AVAILABLE_ACTION.adminRegenerateToken,
			description: 'Regenerate identification token for an account',
			action: 'Regenerate token',
		},
		{
			name: 'Get Limits Defaults',
			value: AVAILABLE_ACTION.adminGetLimitsDefaults,
			description: 'Get system default rate limits',
			action: 'Get limits defaults',
		},
		{
			name: 'Get Limits',
			value: AVAILABLE_ACTION.adminGetLimits,
			description: 'Get configured rate limits for an account',
			action: 'Get limits',
		},
		{
			name: 'Get Limits Usage',
			value: AVAILABLE_ACTION.adminGetLimitsUsage,
			description: 'Get current usage against configured limits',
			action: 'Get limits usage',
		},
		{
			name: 'Set Limits',
			value: AVAILABLE_ACTION.adminSetLimits,
			description: 'Set rate limits for an account',
			action: 'Set limits',
		},
		{
			name: 'Delete Limits',
			value: AVAILABLE_ACTION.adminDeleteLimits,
			description: 'Delete specific account rate limits',
			action: 'Delete limits',
		},
		{
			name: 'Reset Limits',
			value: AVAILABLE_ACTION.adminResetLimits,
			description: 'Reset all limits to system defaults',
			action: 'Reset limits',
		},
	],
};

export const availableRecruiterLiteOperations: INodeProperties = {
	displayName: 'Operation',
	name: 'operation',
	type: 'options',
	noDataExpression: true,
	displayOptions: { show: { resource: ['recruiterLite'] } },
	options: [
		{
			name: 'Archive Project in Recruiter Lite',
			value: 'rcArchiveProject',
			description:
				"Requires a LinkedIn Recruiter Lite seat and Linked API's Plus plan. Archive Project.",
			action: 'Archive project in recruiter lite',
		},
		{
			name: 'Create Project in Recruiter Lite',
			value: 'rcCreateProject',
			description:
				"Requires a LinkedIn Recruiter Lite seat and Linked API's Plus plan. Create Project. Creation is not idempotent: after a failure, check your projects before creating again (a duplicate can only be archived).",
			action: 'Create project in recruiter lite',
		},
		{
			name: 'Fetch Person in Recruiter Lite',
			value: 'rcFetchPerson',
			description:
				"Requires a LinkedIn Recruiter Lite seat and Linked API's Plus plan. Fetch Person.",
			action: 'Fetch person in recruiter lite',
		},
		{
			name: 'Rename Project in Recruiter Lite',
			value: 'rcRenameProject',
			description:
				"Requires a LinkedIn Recruiter Lite seat and Linked API's Plus plan. Rename Project.",
			action: 'Rename project in recruiter lite',
		},
		{
			name: 'Retrieve Project Candidates in Recruiter Lite',
			value: 'rcRetrieveProjectCandidates',
			description:
				"Requires a LinkedIn Recruiter Lite seat and Linked API's Plus plan. Retrieve Project Candidates.",
			action: 'Retrieve project candidates in recruiter lite',
		},
		{
			name: 'Retrieve Projects in Recruiter Lite',
			value: 'rcRetrieveProjects',
			description:
				"Requires a LinkedIn Recruiter Lite seat and Linked API's Plus plan. Retrieve Projects.",
			action: 'Retrieve projects in recruiter lite',
		},
		{
			name: 'Save to Project in Recruiter Lite',
			value: 'rcSaveToProject',
			description:
				"Requires a LinkedIn Recruiter Lite seat and Linked API's Plus plan. Save to Project.",
			action: 'Save to project in recruiter lite',
		},
		{
			name: 'Search People in Recruiter Lite',
			value: 'rcSearchPeople',
			description:
				"Requires a LinkedIn Recruiter Lite seat and Linked API's Plus plan. Provide term, a nonempty filter, or customSearchUrl. customSearchUrl cannot be combined with term or filter. Filters alone are accepted. Scope fields and false booleans alone are not search criteria.",
			action: 'Search people in recruiter lite',
		},
		{
			name: 'Send Message in Recruiter Lite',
			value: 'rcSendMessage',
			description:
				"Requires a LinkedIn Recruiter Lite seat and Linked API's Plus plan. New InMail requires personUrl, subject (1–200 characters, one line) and text (1–1900 characters). Reply with threadId and text only, without personUrl or subject. A paid InMail credit is spent only when allowPaidCredit is true. Turn on Allow Paid Credit only when the user has explicitly approved spending a paid InMail credit on this message; on inMailCreditRequired, ask the user instead of retrying with Allow Paid Credit on. After an unexpectedError, check the conversation before sending again.",
			action: 'Send message in recruiter lite',
		},
		{
			name: 'Sync Inbox in Recruiter Lite',
			value: 'rcSyncInbox',
			description:
				"Requires a LinkedIn Recruiter Lite seat and Linked API's Plus plan. Enable whole-inbox monitoring; poll messages with type rc.",
			action: 'Sync inbox in recruiter lite',
		},
	],
	default: 'rcSearchPeople',
};
