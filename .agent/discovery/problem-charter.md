## Problem

Current recruitment spreadsheet based workflow is slow and frustrating, to go through 150 or possibly more applicants.

## Goal

Design and build an interface that recruiter uses to work through the applications efficiently.

**Work** can be defined in these terms:

1. Overview: how many applicants, where in the process and where the work is piling up?
2. Browse and find candidates and open their profiles to read their application
3. Judge a candidate
4. Move candidate through hiring stages

## Core Principle

Interface should never break trust of the user even in case of uncertainties or API breakage. Being honest upfront is **important**

## Inputs

Incoming list of candidates from the database. Data of these candidates can be incomplete. API structure for the same is defined in `../server/server.mjs`

## Assumptions

1. [MAIN HYPOTHESIS] - Problem is not the spreadsheet but the workflow based on spreadsheet. Leveraging the heuristics here based on similar interface/workflow could prove useful.
2. [Assumptions about persona]
   1. Mid size company, recruiter is the only person involved in the process.
   2. Currently they don't have any other tools than a spreadsheet on their system
   3. Judgement criteria -> [NEEDS UPDATION AFTER CONFIRMATION]
   4. Recruiter is possibly involved in hiring for multiple roles at once.

## Questions

1. What does "judge a candidate" mean? What are the possible metrics that a recruiter needs to make a decision?
   > Answer - A recruiter makes their judgment by looking at the candidate's CV, application form answers, and other available data - and makes a call. It's a completely human process so take into account what data might be useful to surface for this type of recruiter's task.
2. Is the recruiter's main goal to process candidates individually or work through a review queue?
   > Which mode to optimise for, or whether to support both, is your call - just tell us your reasoning in the summary.
3. Does the system need to update in real-time or are updates on page refresh fine?
   > Both are fine - again, it's your judgement call. Remember that the mocked BE does not have any push mechanism so don't focus on enabling it from this side.
4. What happens when the data is incomplete for a candidate?
5. Can we expect the recruiter to use the interface on mobile devices? Or is desktop the only expected platform?
   > Usually recruiters will use laptop/desktop devices. But as any job. they might choose to use mobile devices occasionally.
6. Are there any specific assistive-tech requirements?
   > No, just standard practices that you'd use normally.

## Constraints

1. business constraint - Only 10 hours to launch this interface. Feature prioritisation is required.
2. The API introduces random latency and fails every fifth request. The UI must handle these conditions without breaking the user's workflow.
3. Use only React + javascript. Strictly no TypeScript.
4. Do not make any changes to the API/server defined in `../server` folder.
