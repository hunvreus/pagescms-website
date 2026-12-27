This Data Processing Addendum ("DPA") applies to customers of hosted Pages CMS at [app.pagescms.org](https://app.pagescms.org). It forms part of the [Terms of Service](/terms/) between the customer and Rotsu Pte. Ltd. (Pages CMS). It takes effect automatically when Pages CMS processes Customer Personal Data on the customer's behalf. Acceptance of the Terms includes acceptance of this DPA. No separate signature is required. To request a countersigned copy, email [contact@pagescms.org](mailto:contact@pagescms.org).

It does not apply to self-hosted Pages CMS installations. In those installations, Pages CMS does not process the customer's data.

## 1. Definitions

- **Data Protection Law:** The EU General Data Protection Regulation 2016/679 ("GDPR"), the UK GDPR and Data Protection Act 2018, the Swiss Federal Act on Data Protection ("FADP"), and any other data protection law that applies to the processing under this DPA.
- **Customer Personal Data:** Personal data that Pages CMS processes on the customer's behalf in providing the hosted service, as described in section 3.
- **Subprocessor:** A third party that Pages CMS engages to process Customer Personal Data.
- **SCCs:** The [standard contractual clauses approved by European Commission Implementing Decision (EU) 2021/914](https://eur-lex.europa.eu/eli/dec_impl/2021/914/oj/eng).
- **Security Incident:** A breach of security leading to the accidental or unlawful destruction, loss, alteration, unauthorized disclosure of, or access to, Customer Personal Data.

Controller, processor, data subject, personal data, processing and supervisory authority have the meanings given in the GDPR.

## 2. Roles and scope

The customer is the controller of Customer Personal Data and Pages CMS is its processor. If the customer acts as a processor for someone else, Pages CMS is the customer's subprocessor. In that case, the customer confirms that its controller has authorized its instructions and the use of Pages CMS.

Pages CMS acts as an independent controller for data it uses to run its own business. This includes managing customer accounts and subscriptions, billing and payment through Stripe, support correspondence, fraud and abuse prevention, and the pagescms.org website. The [Privacy Policy](/privacy/) covers that processing. It is outside this DPA.

## 3. Processing details

- **Subject matter:** Provision of hosted Pages CMS: an editing interface for content stored in the customer's Git repositories.
- **Duration:** The term of the customer's use of the service, plus the period needed for return and deletion under section 11.
- **Nature of processing:** Collection, storage, retrieval, caching, display, modification and transmission of data, mainly through the GitHub API at the direction of the customer's users.
- **Purpose:** To authenticate users, read and save repository content, cache repository files for performance, manage collaborators and permissions, send service emails, record editing activity, manage media in customer storage, and generate configuration drafts with AI when a user asks for it.
- **Data subjects:** The customer's users and invited collaborators. Also anyone identified in repository content that the customer edits through the service, such as authors, staff, clients or website visitors.
- **Categories of personal data:** Names, email addresses, GitHub and Google account identifiers, usernames and avatar URLs. Authentication session data, including IP address and browser user agent. Collaborator roles and invitations. Editing activity: actor, file path, commit and time. Any personal data in repository files, media and configuration that the customer accesses through the service.
- **Sensitive data:** Not required for the service. The customer decides whether its repository content includes special categories of data or data about criminal convictions. If it does, the customer is responsible for assessing whether the security measures in Annex 2 are appropriate.
- **Frequency:** Continuous, while the service is in use.

The customer controls what personal data enters its repositories and media. Repository content is stored by the customer's repository provider. Pages CMS keeps a cached copy of files it reads so that it can serve the editor quickly.

## 4. Customer obligations

The customer is responsible for:

- having a lawful basis for the processing and providing any required notices to data subjects;
- having authority to connect each repository and media bucket, and to invite collaborators;
- the accuracy and lawfulness of its repository content and instructions.

## 5. Processing instructions

Pages CMS will process Customer Personal Data only on the customer's documented instructions, including with regard to international transfers. The Terms, this DPA and the customer's use and configuration of the service are its complete instructions. Additional instructions require written agreement. If law requires Pages CMS to process Customer Personal Data otherwise, it will inform the customer first, unless that law prohibits it on important grounds of public interest.

Pages CMS will tell the customer promptly if, in its opinion, an instruction infringes Data Protection Law. It will suspend any unlawful instruction until the issue is resolved.

## 6. Confidentiality

Pages CMS will ensure that everyone it authorizes to process Customer Personal Data has committed to confidentiality or is under an appropriate legal duty of confidentiality. Access is limited to people who need it to provide, support or secure the service.

## 7. Security

Pages CMS will implement and maintain the technical and organizational measures described in Annex 2. They are designed to provide a level of security appropriate to the risk, as required by Article 32 GDPR. Pages CMS may update these measures as long as the overall level of security does not decrease.

## 8. Subprocessors

The customer gives general authorization for Pages CMS to engage Subprocessors. The current Subprocessors are listed in Annex 3.

Pages CMS will give affected customers at least 30 days' advance notice by email of any addition or replacement and update Annex 3. Customers may object on data protection grounds during that period by emailing [contact@pagescms.org](mailto:contact@pagescms.org). If the parties cannot resolve the objection, the customer may end the affected service before the change takes effect.

Pages CMS will impose data protection obligations on each Subprocessor by written contract. Those obligations must provide at least the protection required by this DPA and Article 28(3) GDPR. Pages CMS remains fully liable to the customer for each Subprocessor's performance of those obligations.

### Services that are not Subprocessors

The following services have separate roles.

- **GitHub:** Hosts the customer's repositories under the customer's agreement with GitHub. Pages CMS accesses repositories only through the GitHub App installation and permissions that the customer grants. Users can also sign in with GitHub.
- **Google:** Users can choose to sign in with their Google account. Google provides identity information under its own terms with the user.
- **Customer-connected storage:** A customer can connect its own S3-compatible bucket, such as AWS S3, Cloudflare R2 or Backblaze B2. The customer chooses the provider and region. Pages CMS stores the connection credentials encrypted and transfers media to and from the bucket on the customer's instructions.
- **Stripe:** Stripe processes subscription payments. Pages CMS uses it as a controller for billing, outside this DPA.

## 9. International transfers

Pages CMS is based in Singapore. The European Commission has not adopted an adequacy decision for Singapore. Subprocessors process Customer Personal Data in the locations shown in Annex 3.

### EU transfers

Where an EEA transfer requires safeguards under Article 46 GDPR and falls within Decision 2021/914, the parties incorporate the SCCs by reference. The customer sends the data as exporter and Pages CMS receives it as importer. These clauses do not cover processing by the importer that is already subject to the GDPR.

The parties agree to the following terms.

- Module Two applies where the customer is a controller, and Module Three where the customer is a processor.
- Clause 7 (docking clause) applies.
- In Clause 9, Option 2 (general written authorization) applies, with 30 days' notice as set out in section 8.
- The optional wording in Clause 11 does not apply.
- In Clause 13, the competent supervisory authority is the one determined under Clause 13(a) for the data exporter.
- Clause 17, Option 1 and Clause 18(b) select Irish law and the courts of Ireland for the SCCs. Individuals retain their rights under Clause 18(c).
- Annex I.A uses section 14. The exporter uses the service in the role described in section 2. The importer provides it as processor. Acceptance of the Terms records agreement to the clauses on the effective date of this DPA.
- Annex I.B uses sections 3 and 11. Annex I.C uses the authority identified under Clause 13 above. Annex II uses Annex 2 and section 10. Annex 3 lists the authorized providers, their tasks and locations. Each processes only the data needed for its task for the duration of that task and applicable retention periods.

### UK transfers

For restricted UK transfers requiring contractual safeguards, the parties incorporate the SCCs with the selections above and the [UK International Data Transfer Addendum](https://ico.org.uk/media/for-organisations/documents/4019539/international-data-transfer-addendum.pdf) (B1.0, including its mandatory clauses and revisions under Section 18). Table 1 uses section 14 and this DPA's effective date. Table 2 uses the SCC selections above. Table 3 uses the same annex information. In Table 4, either party may end the Addendum under Section 19.

### Swiss transfers

For Swiss transfers requiring contractual safeguards under the FADP, the SCCs apply with these changes:

- The Swiss Federal Data Protection and Information Commissioner is the competent supervisory authority for the FADP.
- References to the GDPR include the FADP.
- References to a Member State do not prevent data subjects in Switzerland from bringing claims in their place of habitual residence.

### Transfer safeguards

Before a restricted transfer, the parties will document any required assessment of destination laws, access by public authorities and the safeguards in Annex 2. Pages CMS will provide information needed for that assessment, apply necessary additional safeguards and notify the customer if it can no longer comply. If the clauses above do not cover a transfer, the parties must establish another lawful basis for the transfer before it begins. Transfers must stop if adequate protection cannot be maintained.

### Conflicts

If this DPA conflicts with the SCCs or the UK Addendum, those clauses prevail. Pages CMS will transfer Customer Personal Data to Subprocessors only under terms that comply with Data Protection Law. These include Clause 8.8 of the SCCs and the transfer clauses in each Subprocessor's data processing agreement.

## 10. Assistance

Taking into account the nature of the processing and the information available to it, Pages CMS will assist the customer by appropriate technical and organizational measures. This covers:

- Requests from data subjects. Pages CMS will forward any request it receives about Customer Personal Data to the customer and will not respond itself unless the customer instructs it to. Most repository data can be accessed, corrected or deleted directly in the customer's repository.
- The customer's obligations under Articles 32 to 36 GDPR: security, breach notification, data protection impact assessments and prior consultation with supervisory authorities.

### Security Incidents

Pages CMS will notify the customer without undue delay after becoming aware of a Security Incident. It will send the notice to the email address of the customer's account. It will provide the information the customer reasonably needs to meet its obligations under Articles 33 and 34 GDPR, as that information becomes available. Pages CMS will take reasonable steps to contain the incident and limit its effects. Notifying the customer is not an acknowledgment of fault. The customer is responsible for any notification it must make to supervisory authorities or data subjects.

## 11. Return and deletion

Files remain available in the customer's GitHub repository and any media bucket it connects. The customer controls those originals.

- **Deleting an account.** Users can delete their accounts in Settings. This does not disconnect a shared repository or clear its cache for other users.
- **Disconnecting a repository.** A GitHub administrator can remove the repository from the installation or uninstall the app. When Pages CMS processes the GitHub notification, it revokes affected collaborator access and deletes cached files, configuration and activity history for the affected repositories.
- **Editing history.** While connected, Pages CMS keeps up to 50 recent events per branch and a separate list of up to 50 repository-wide events. Entries can include the editor, file path, commit and time. Reconnecting starts a new activity history.

When processing for a repository ends, Pages CMS will promptly delete the remaining Customer Personal Data and copies. To request return before deletion, the customer should contact Pages CMS before disconnecting the repository at [contact@pagescms.org](mailto:contact@pagescms.org). For files already available to the customer, continued access to the originals serves as return. Pages CMS will provide any missing data it holds and confirm deletion on request or as required by the SCCs.

Recovery copies can persist for up to 30 days and application logs for up to 7 days. Pages CMS will restrict their use until expiry and reapply deletions after recovery. Where applicable law requires retention, Pages CMS will protect the retained data and use it only as legally required.

## 12. Audits

Pages CMS will make available all information necessary to demonstrate compliance with Article 28 GDPR and this DPA. To ask for it, email [contact@pagescms.org](mailto:contact@pagescms.org).

Pages CMS will allow and assist with audits, including inspections, by the customer or its designated independent auditor. The parties will agree on reasonable notice, timing and confidentiality measures to protect other customers. These arrangements will not restrict rights under applicable law or the SCCs.

## 13. Liability and precedence

Each party's liability under this DPA is subject to the limitations in the Terms, except where Data Protection Law or the SCCs do not allow those limitations. If this DPA conflicts with the Terms on the processing of Customer Personal Data, this DPA prevails.

Pages CMS may update this DPA to reflect changes in law, Subprocessors or the service. Changes follow the notice process in the Terms, and section 8 for Subprocessors. An update will not reduce the protection given to Customer Personal Data.

## 14. Parties and contact

- **Data exporter:** The person or organization accepting the Terms. Its legal name, address and contact details are those supplied in its account, order or written correspondence. The customer will supply any missing party details and identify its competent authority before a restricted transfer.
- **Data importer:** Rotsu Pte. Ltd., operating Pages CMS, 68 Circular Road, #02-01, Singapore 049422. Contact: [contact@pagescms.org](mailto:contact@pagescms.org)

## Annex 1: Processing details

See section 3.

## Annex 2: Technical and organizational measures

- **Hosting:** The application runs on Cloudflare Workers. Data is stored in Cloudflare D1, which [encrypts data at rest with AES-256 and secures traffic between Workers and D1 with TLS](https://developers.cloudflare.com/d1/reference/data-security/).
- **Transport security:** The application is served over HTTPS with TLS 1.2 or later. Authentication cookies are `HttpOnly`, `Secure` and `SameSite=Lax`. The application cannot be embedded in frames on other sites.
- **Authentication:** Users sign in with GitHub, Google or a one-time code sent by email. Sign-in email requests are rate-limited. State-changing requests are protected against cross-site request forgery.
- **Authorization:** Access to a repository requires the customer's GitHub App installation and the user's GitHub permissions or an invitation from the customer. Collaborator roles limit what invited users can do. Administrative access is limited to designated administrators with verified email addresses.
- **Credential protection:** Stored OAuth tokens, GitHub credentials and customer storage credentials are encrypted in the application with AES-GCM. Encryption keys and provider credentials are stored as encrypted Cloudflare Worker secrets, not in source code. Incoming GitHub and Stripe webhooks are verified by signature.
- **Data minimization:** AI configuration generation runs only when a user requests it. It sends a limited sample of repository paths and file content to OpenAI with storage disabled. OpenAI does not use API data for [model training](https://developers.openai.com/api/docs/guides/your-data).
- **Logging:** Application logs are kept for a maximum of 7 days under [Cloudflare's retention limit](https://developers.cloudflare.com/workers/observability/logs/workers-logs/).
- **Backup and recovery:** The production database has [point-in-time recovery](https://developers.cloudflare.com/d1/reference/time-travel/) for the previous 30 days.
- **Retention:** Cached repository files are deleted when repositories are removed from the GitHub App. Generated AI configuration content is cleared by scheduled cleanup about a day after the job completes. Section 11 governs deletion when processing ends.
- **Personnel:** Access to production systems is limited to people who need it to operate the service. Those people are bound by confidentiality obligations.
- **Incident response:** Security Incidents are handled under section 10.

## Annex 3: Subprocessors

| Subprocessor | Purpose | Location | Transfer safeguard |
| --- | --- | --- | --- |
| Cloudflare, Inc. | Application hosting, database, background jobs, logs and delivery of sign-in codes, collaborator invitations and service notifications by email | The production database is in Cloudflare's Asia-Pacific region. Requests are handled in Cloudflare's [global network](https://www.cloudflare.com/network/). See [Cloudflare's subprocessors](https://www.cloudflare.com/subprocessors/). | [Cloudflare Customer DPA](https://www.cloudflare.com/cloudflare-customer-dpa/), including SCCs |
| OpenAI OpCo, LLC | Optional AI configuration generation | United States and the locations in [OpenAI's subprocessor list](https://openai.com/policies/sub-processor-list/) | [OpenAI Data Processing Addendum](https://openai.com/policies/data-processing-addendum/), including SCCs |
| Plus Five Five, Inc. (Resend) | Former email provider. Resend may retain past delivery records and is available as a backup. | United States. See [Resend's subprocessors](https://resend.com/legal/subprocessors). | [Resend DPA](https://resend.com/legal/dpa), including SCCs |

The production database runs in an Asia-Pacific location. Pages CMS does not currently offer an EU data residency option.

*Last updated: December 27, 2026*
