# TechNova IT Asset Management (ITSM Application) — ServiceNow

An end-to-end **IT Asset Request & Lifecycle Management** application built on **ServiceNow**, engineered to automate employee hardware/software requests, manager approvals, event-driven email notifications, real-time executive reporting, and automated regression testing.

---

## 1. Business Problem & Objective
Manual asset requests over emails and spreadsheets cause approval delays, lack of audit trails, and poor visibility into fulfillment bottlenecks. **TechNova IT Asset Management** standardizes the request lifecycle on ServiceNow with:
- Structured intake forms with dynamic client-side validation and asynchronous manager lookup.
- Automated approval routing and fulfillment task orchestration via Flow Designer.
- Event-driven email notifications and structured system logging for production troubleshooting.
- Role-based Access Control (ACLs) and Automated Testing Framework (ATF) coverage.

---

## 2. System Architecture & Data Model

### Core Table & Inheritance
- **Custom Table:** `u_technova_asset_request` (*TechNova Asset Request*)
- **Extends:** `Task [task]` — leverages built-in numbering (`TASK`), state management, assignment groups, work notes, and SLA tracking.

### Key Schema & Relationships
| Field / Artifact | Type | Reference / Details | Purpose |
| :--- | :--- | :--- | :--- |
| `u_requested_for` | Reference | `sys_user` | Identifies the employee requesting the asset |
| `u_request_type` | Choice | Laptop, Monitor, Software, Accessory | Categorizes request type for routing & analytics |
| `u_business_justification` | String (Mandatory) | Free text | Captures business need prior to approval |
| `assigned_to` / `assignment_group` | Reference | `sys_user` / `sys_user_group` | Routes fulfillment to the designated IT team |
| `u_technova.asset.approved` | Custom Event | `sysevent_register` | Decouples state transitions from email notifications |

### End-to-End Execution Flow
1. **Request Submission:** User submits a request on `u_technova_asset_request`; Client Script invokes `GlideAjax` (`getXMLAnswer`) to dynamically fetch user/manager metadata without blocking the UI.
2. **Access Control:** Table and field-level ACLs enforce least-privilege access across requesters, fulfillers, and administrators.
3. **Workflow & Event Automation:** Flow Designer orchestrates approval routing; an `After` Business Rule triggers `gs.eventQueue('u_technova.asset.approved', ...)` and writes structured telemetry via `gs.info()`.
4. **Notification & Reporting:** Event-triggered Email Notification updates the requester, while live metrics populate the **TechNova IT Asset Overview Dashboard**.

---

## 3. Key Technical Components

### Client-Side & Server-Side Development
- **Client Scripts & Script Include:** Asynchronous `GlideAjax` architecture avoiding synchronous `getXMLWait()` or client-side `GlideRecord` calls.
- **Business Rules:** Condition-filtered `After` Business Rule (`TechNova Asset Approved Event`) using `gs.eventQueue()` and `gs.info()` with zero `current.update()` recursion risks.
- **Flow Designer:** Low-code approval and task fulfillment automation.

### Security & Governance
- **Access Control Lists (ACLs):** Custom roles governing `create`, `read`, `write`, and `delete` operations on `u_technova_asset_request`.
- **Cross-Scope Configuration:** Explicit Application Access controls configured on `sys_db_object`.

### Reporting & Observability
- **Reports:** *TechNova Requests by State*, *TechNova Requests by Type*.
- **Dashboard:** *TechNova IT Asset Overview* for real-time operational tracking.
- **Diagnostics:** Monitored transaction response times via `syslog_transaction.list` and custom event logs via `syslog.list`.

### Automated Testing Framework (ATF)
- **Test Case:** `TechNova - Verify Asset Request & Manager Auto-Populate`
  - Opens a new form, populates mandatory fields (`Requested For`, `Request Type`, `Short description`, `Business Justification`), validates field values, submits to server, verifies database persistence, and performs automatic rollback.
- **Test Suite:** `TechNova ITSM Regression Suite` for upgrade-safe regression validation.

---

## 4. Repository Structure
```text
technova-itsm-asset-management/
├── update-sets/
│   └── TechNova_IT_Asset_Management_v1.0.xml
├── scripts/
│   ├── business-rules/
│   ├── client-scripts/
│   └── script-includes/
├── screenshots/
│   ├── 01_asset_request_form.png
│   ├── 02_flow_designer.png
│   ├── 03_executive_dashboard.png
│   └── 04_atf_test_results.png
└── README.md


5. Deployment & Migration Guide (Update Set)
Download update-sets/TechNova_IT_Asset_Management_v1.0.xml from this repository.

In the target ServiceNow instance, navigate to System Update Sets → Retrieved Update Sets.

Click Import Update Set from XML, upload the file, and open the imported record.

Click Preview Update Set, resolve any preview warnings if present, and click Commit Update Set.

Navigate to Automated Test Framework → Tests, open TechNova - Verify Asset Request & Manager Auto-Populate, and click Run Test to verify post-deployment health.

6. Author
Vivek Deshmukh — ServiceNow Developer & Administrator

Built as a comprehensive 60-day production-grade ServiceNow ITSM engineering capstone.
