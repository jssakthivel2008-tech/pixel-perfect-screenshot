# LexiGuard AI — Compliance engineering report

SIMULATED AI · Local demonstration · 2026-12-04T08:33:09.669Z

Outputs are compliance-engineering drafts, not formal legal counsel. This is a limited excerpt corpus, not a complete legal assessment. No compliance certification is made.

## Product
Cross-border financial platform
A financial platform serving customers in the EU and India. It processes personal data, stores customer profiles, and uses cloud infrastructure for payments and account management.
Industry: Financial services
Jurisdictions: EU, India

## Assessment
5 potentially relevant excerpts. No evidenced incompatible real statutory obligations identified in this limited corpus. Scope, commencement and omitted legislation require professional review.

## Evidence
### GDPR — Article 32(1)
Taking into account the state of the art, the costs of implementation and the nature, scope, context and purposes of processing as well as the risk of varying likelihood and severity for the rights and freedoms of natural persons, the controller and the processor shall implement appropriate technical and organisational measures to ensure a level of security appropriate to the risk, including inter alia as appropriate: the pseudonymisation and encryption of personal data; the ability to ensure the ongoing confidentiality, integrity, availability and resilience of processing systems and services; the ability to restore the availability and access to personal data in a timely manner in the event of a physical or technical incident; a process for regularly testing, assessing and evaluating the effectiveness of technical and organisational measures for ensuring the security of the processing.
Retrieved reproduction: https://gdpr-info.eu/art-32-gdpr/
Official source: https://eur-lex.europa.eu/eli/reg/2016/679/oj/eng
Encryption is one appropriate measure listed in Article 32(1)(a), not a universal prescription of a specific cipher.

### GDPR — Article 33(1)
In the case of a personal data breach, the controller shall without undue delay and, where feasible, not later than 72 hours after having become aware of it, notify the personal data breach to the supervisory authority competent in accordance with Article 55 , unless the personal data breach is unlikely to result in a risk to the rights and freedoms of natural persons. Where the notification to the supervisory authority is not made within 72 hours, it shall be accompanied by reasons for the delay. The processor shall notify the controller without undue delay after becoming aware of a personal data breach.
Retrieved reproduction: https://gdpr-info.eu/art-33-gdpr/
Official source: https://eur-lex.europa.eu/eli/reg/2016/679/oj/eng
Where notification is not made within 72 hours, Article 33(1) requires reasons for the delay. Processor-to-controller notification is without undue delay under Article 33(2). Separate data-subject duties need Article 34 review.

### GDPR — Article 17(1), 17(3)
The data subject shall have the right to obtain from the controller the erasure of personal data concerning him or her without undue delay and the controller shall have the obligation to erase personal data without undue delay where one of the following grounds applies: the personal data are no longer necessary in relation to the purposes for which they were collected or otherwise processed; the data subject withdraws consent on which the processing is based according to point (a) of Article 6 (1), or point (a) of Article 9 (2), and where there is no other legal ground for the processing; the data subject objects to the processing pursuant to Article 21 (1) and there are no overriding legitimate grounds for the processing, or the data subject objects to the processing pursuant to Article 21 (2); the personal data have been unlawfully processed; the personal data have to be erased for compliance with a legal obligation in Union or Member State law to which the controller is subject; the personal data have been collected in relation to the offer of information society services referred to in Article 8 (1). Where the controller has made the personal data public and is obliged pursuant to paragraph 1 to erase the personal data, the controller, taking account of available technology and the cost of implementation, shall take reasonable steps, including technical measures, to inform controllers which are processing the personal data that the data subject has requested the erasure by such controllers of any links to, or copy or replication of, those personal data. Paragraphs 1 and 2 shall not apply to the extent that processing is necessary: for exercising the right of freedom of expression and information; for compliance with a legal obligation which requires processing by Union or Member State law to which the controller is subject or for the performance of a task carried out in the public interest or in the exercise of official authority vested in the controller; for reasons of public interest in the area of public health in accordance with points (h) and (i) of Article 9 (2) as well as Article 9 (3); for archiving purposes in the public interest, scientific or historical research purposes or statistical purposes in accordance with Article 89 (1) in so far as the right referred to in paragraph 1 is likely to render impossible or seriously impair the achievement of the objectives of that processing; or for the establishment, exercise or defence of legal claims.
Retrieved reproduction: https://gdpr-info.eu/art-17-gdpr/
Official source: https://eur-lex.europa.eu/eli/reg/2016/679/oj/eng
Apply the grounds in Article 17(1)(a)–(f) and exceptions in Article 17(3); do not erase records that must lawfully be retained.

### DPDP Act 2023 — Section 8(5)
A Data Fiduciary shall protect personal data in its possession or under its control, including in respect of any processing undertaken by it or on its behalf by a Data Processor, by taking reasonable security safeguards to prevent personal data breach.
Retrieved reproduction: https://indiankanoon.org/doc/141683147/
Official source: https://www.indiacode.nic.in/handle/123456789/19698
Text retrieved from a secondary reproduction. Commencement, phased applicability, and implementing rules are UNVERIFIED in this sample.

### DORA — Article 17(2)
Financial entities shall record all ICT-related incidents and significant cyber threats.
Retrieved reproduction: https://www.headlesslaw.com/dora/articles/17/versions/2022-12-27
Official source: https://eur-lex.europa.eu/eli/reg/2022/2554/oj/eng
Secondary reproduction. Only potentially applicable to in-scope financial entities; Article 2 scope and reporting standards are not included in this sample.

## Technical drafts
### Data localization — UNVERIFIED
Maintain a configurable regional deployment boundary. No blanket EU or India localization requirement is established by the retrieved sample; validate sector rules before enforcement.
Evidence: UNVERIFIED — no applicable retrieved evidence

### Encryption — Engineering recommendation
Engineering recommendation: TLS 1.3 in transit, AES-256 at rest, managed key rotation. Select safeguards through risk assessment; these exact algorithms are not prescribed by the sample.
Evidence: gdpr-32, dpdp-8

### Access control — Engineering recommendation
Engineering recommendation: least-privilege roles, MFA for privileged access, and periodic access reviews to support risk-appropriate security.
Evidence: gdpr-32, dpdp-8

### Cross-border transfers — UNVERIFIED
Keep a transfer inventory and block unapproved destinations pending legal assessment. GDPR Chapter V and DPDP Section 16 text are not in the sample, so transfer legality is not established.
Evidence: UNVERIFIED — no applicable retrieved evidence

### Audit logging — Draft control
For an in-scope financial entity, record all ICT-related incidents and significant cyber threats. Engineering recommendation: tamper-evident logs with a legally reviewed retention schedule.
Evidence: dora-17

### Data erasure — Draft control
Implement a request workflow to erase personal data without undue delay where an Article 17(1) ground applies, checking Article 17(3) exceptions and lawful retention before execution. Do not impose a blanket waiting period.
Evidence: gdpr-17

### Breach notification — Draft control
Escalate on awareness. For applicable GDPR controller notifications: without undue delay and, where feasible, within 72 hours of awareness, unless unlikely to risk rights and freedoms. Document reasons for delay. Assess processor duties and separate data-subject notification; India and DORA notification deadlines are UNVERIFIED here.
Evidence: gdpr-33

## Simulated amendment
None applied.