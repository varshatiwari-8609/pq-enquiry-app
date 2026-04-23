# Security Specification: PQ Master Sheet Enquiry Management System

## Data Invariants
1. An enquiry must have a unique `enquiryId`.
2. An enquiry must be assigned to a valid engineer (`assignedEngineerId`).
3. Only Admins can view all enquiries; Engineers can only view their assigned enquiries.
4. Only the assigned engineer or an admin can update an enquiry.
5. Critical fields like `enquiryId` and `createdBy` are immutable.
6. User roles must be protected; users cannot change their own roles.

## The "Dirty Dozen" Payloads (Denial Tests)

1. **Identity Spoofing**: Attempt to create an enquiry with a `createdBy` ID different from the authenticated user.
2. **Role Escalation**: An Engineer attempting to update their own role in `/users/{userId}` to 'ADMIN'.
3. **Ghost Field Update**: Updating an enquiry with an unvalidated field like `isApprovedBySystem: true`.
4. **ID Poisoning**: Accessing a document with an extremely long, malicious string ID.
5. **Unauthorized Read**: An Engineer attempting to read an enquiry assigned to a different engineer.
6. **Immutable Field Break**: Attempting to update the `enquiryId` of an existing enquiry.
7. **Bypassing Assigned Security**: A user attempting to `list` all enquiries without filtering by their own `assignedEngineerId`.
8. **Invalid Status Transition**: Setting a status that is not in the `ENQUIRY_STATUSES` master list.
9. **Missing Mandatory Field**: Creating an enquiry without a `mobileNumber`.
10. **Admin Bypass**: Attempting to delete an enquiry as an Engineer.
11. **Shadow Remark**: Adding a remark to an enquiry that doesn't exist (relational integrity).
12. **PII Leak**: An Engineer attempting to read the PII of another Engineer in the `/users` collection.

## Test Runner logic (firestore.rules.test.ts)
- `test('Engineer cannot read others enquiries')`
- `test('Users cannot change their own roles')`
- `test('Strict schema validation on create')`
- `test('Only Admin can delete')`
- `test('Enquiry ID must be unique and valid format')`
