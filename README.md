Linked API for n8n connects your LinkedIn account to n8n's automation platform, so you can build visual workflows that search for prospects, send messages, manage connections, extract data, and more – all with [industry-leading safety](https://linkedapi.io/safety/).

> [!IMPORTANT]
> Our n8n node is a verified community node – just open the nodes panel, search for "Linked API", and install it with a click.
> 
> Alternatively, install it manually: go to Settings → Community Nodes, enter n8n-nodes-linked-api, and click Install.

## Use cases
- **Lead generation pipeline**. Search for prospects matching your criteria, automatically send connection requests, wait for acceptance, then send personalized follow-up messages. Connect the results to your CRM to track everything in one place.
- **CRM synchronization**. When a new lead enters your CRM, automatically find their LinkedIn profile, send a connection request, and update the CRM with their LinkedIn data. Keep your sales pipeline enriched with real-time LinkedIn information.
- **Content engagement**. Monitor when your target accounts post on LinkedIn, automatically react or comment on their posts, then log the engagement in your tracking spreadsheet. Build relationships at scale without losing the personal touch.
- **Recruitment workflows**. Search for candidates with specific skills, send personalized InMails through Sales Navigator, track responses in your ATS, and automatically follow up with interested candidates. Streamline your entire recruitment funnel.
- **Multi-channel outreach**. Combine LinkedIn with email, Slack, and other channels. When someone accepts your connection request, trigger an email sequence, notify your team in Slack, and create a task in your project management tool.


## Get started
To build LinkedIn automations with n8n, read these essential guides:

1. [Creating credential](https://linkedapi.io/integrations/n8n/creating-credential/) – get your API tokens and connect to n8n.
2. [Building workflows](https://linkedapi.io/integrations/n8n/building-workflows-0/) – learn how to use Linked API actions in your workflows.
3. [Available actions](https://linkedapi.io/integrations/n8n/available-actions/) – explore all LinkedIn actions you can automate.

## Authentication
The node uses one credential, **Linked API**, with two tokens:

- **Linked API Token** – gives access to your Linked API account.
- **Identification Token** – identifies the LinkedIn account the node works with. Every connected LinkedIn account has its own.

To get them:

1. Sign up at [Linked API Platform](https://app.linkedapi.io/) and choose a plan (it starts with a 7-day free trial).
2. Connect your LinkedIn account.
3. Copy both tokens from the dashboard.
4. In n8n, open any Linked API node, click **Create new credential**, paste the two tokens into **Linked API Token** and **Identification Token**, and click **Save**.

To work with several LinkedIn accounts, create one credential per account: the Linked API Token stays the same, and the Identification Token changes.

## Example: fetch a LinkedIn profile
Most actions run in a cloud browser and send their result back to your workflow through a webhook, so they need a **Wait** node right after them. This example fetches a person's profile together with their work experience.

1. Create a workflow and add a **Manual Trigger** node.
2. Add a **Linked API** node and choose the **Fetch person** action (Resource: **Standard Interface**, Operation: **Fetch Person**).
3. In **Credential to connect with**, select the credential you created above.
4. In **Person URL**, enter a profile URL, for example `https://www.linkedin.com/in/john-doe`.
5. In **Additional Data to Retrieve**, select **Experience**.
6. Add a **Wait** node after the Linked API node and set **Resume** to **On Webhook Call**.
7. Click **Execute workflow**. When the action finishes, the Wait node resumes, and its output contains the profile.

Linked API delivers results to the Wait node's webhook URL, so the n8n instance must be reachable from the internet: workflows running on `localhost` are refused. Actions that return their result immediately, such as **Get workflow result** or **Poll inbox**, need no Wait node; the node shows a notice on every action that does.

## License
This project is licensed under the MIT – see the [LICENSE](https://github.com/Linked-API/n8n-nodes-linked-api/blob/main/LICENSE.md) file for details.
