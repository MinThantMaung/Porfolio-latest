## It started with two simple date fields

Today, while working on an employee management feature with my team, I came across something that looked straightforward: storing a start date and an end date for an employee's assignment.

For example, an employee can move to a different department, location, or band over time. Instead of overwriting the previous value, we need to keep a history of those changes.

At first, I was thinking mostly about the implementation. How should we design the database? How should the UI work? How should we update the existing assignment?

Then one of my team members asked a simple question:

> What happens if the admin forgets to update the assignment on time?

That question made me stop and think.

## The problem I didn't see at first

Imagine an employee belongs to Department A and moves to Department B on February 1.

Everything works fine if the admin updates the system on February 1. But what if the admin forgets and only updates it on February 10?

If the system automatically uses the date of the update as the start date, it will incorrectly record that the employee belonged to Department A until February 10.

The employee changed departments on February 1. The database was updated on February 10. Those are two different events.

| Event | Date |
| --- | --- |
| Employee starts in Department B | February 1 |
| Admin updates the system | February 10 |

It seems like a small difference, but it can affect historical reports, department headcounts, and other calculations based on employee assignments.

That's when I realized that I was thinking about how to save the data, but not enough about what the data actually meant.

## Effective dates and record timestamps

One way to handle this is to separate the effective date from the date the record was created or updated.

- **Effective date:** When the business change actually takes effect.
- **Created at:** When the record was created in the system.
- **Updated at:** When the record was last modified.

For an assignment history, a simplified model might look like this:

```ts
type EmployeeAssignment = {
  departmentId: number;
  startDate: string;
  endDate: string | null;
  createdAt: Date;
  updatedAt: Date;
};
```

Here is an example of the assignment history after the admin records the change on February 10:

| Department | Start date | End date (exclusive) |
| --- | --- | --- |
| Department A | January 1 | February 1 |
| Department B | February 1 | — |

In this example, the end date is exclusive, meaning that Department A's assignment is no longer valid on February 1. A `null` end date means the assignment has no scheduled end date.

The admin should be able to enter February 1 as the effective date even when recording the change on February 10.

But adding an effective date field isn't the end of the design.

## What happens when things don't go as planned?

Once we start asking questions, more scenarios appear:

- What if the admin selects a date in the past?
- What if an employee's next assignment was already scheduled?
- What if the new assignment overlaps with an existing one?
- What if the employee leaves a department without a new assignment?
- What if two admins modify the same employee at the same time?
- What if the effective date itself was entered incorrectly?

These are not just validation rules. They are business decisions that the team needs to clarify.

For example, if an employee can belong to only one department at a time, we should prevent overlapping department assignments. For a simple transfer, we can close the previous assignment and create the new one in the same database transaction. If later or overlapping assignments already exist, we need to validate the entire affected history rather than blindly updating the latest record.

Whether gaps, backdated corrections, or future assignments are allowed depends on the actual business requirements.

The goal is not to handle everything with the most complicated solution possible. It is to understand which situations the system must support before deciding how to implement them.

## Seeing the problem differently as a tech lead

When I was working mainly as a developer, my questions were often:

- How can I implement this feature?
- Is the code clean?
- Does it work correctly?

I still care about all of those things. But as I take on more responsibility as a tech lead, I'm learning to ask a few additional questions:

- What assumptions are we making?
- What happens when a user makes a mistake or forgets something?
- How will this decision affect other parts of the system?
- Does everyone on the team understand the same business rules?

Today's question came from a team member, not from me.

And honestly, that was one of the best parts of the discussion.

Being a lead doesn't mean I have to notice every problem before everyone else or always have the answer. It means creating an environment where team members feel comfortable asking questions, listening carefully to those questions, and helping the team find a solution together.

I also explored the problem with AI. It helped me think through different scenarios and database design options that I hadn't considered at first. But understanding the business requirements and deciding which approach fits our system are still our responsibility.

## A small lesson I'm taking with me

I'm still learning how to become a better tech lead. Some days, I feel like I'm opening my eyes to a completely new way of thinking about software.

Today it was just two date fields. Tomorrow it might be another small requirement that turns out to have a much bigger impact.

> Good software isn't only about making the happy path work. It's also about understanding what happens when real people don't follow the happy path.

And good leadership isn't about knowing everything. Sometimes it's about recognizing the value of a question you didn't think to ask yourself.

That's what I learned today.
