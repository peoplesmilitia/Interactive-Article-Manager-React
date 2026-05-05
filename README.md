[![Review Assignment Due Date](https://classroom.github.com/assets/deadline-readme-button-22041afd0340ce965d47ae6ef1cefeee28c7c493a6346c4f15d667ab976d596c.svg)](https://classroom.github.com/a/PuUVDXJj)
# Assignment 4: Saved Topics Manager - Feature Expansion Pt. 2

**Weight:** 20%
**Submission:** Via GitHub Classroom (starter files provided)

[Clone](#cloning-instructions) this repo to your computer and then follow the specifications below to complete this assignment. When you are done, [submit](#submission-instructions) your solution. Also, be sure to put your name in the required parts of your assignment submission.

---

## Cloning Instructions

Follow these instructions to clone this repository to your computer.

1. Open **Visual Studio Code**.
2. Open the command palette and type `clone`. Select the `Git: Clone` option.
   *Press either <kbd>F1</kbd> **or** <kbd>Ctrl</kbd> + <kbd>Shift</kbd> + <kbd>P</kbd> to open the command palette.*  
3. Click **Clone from GitHub** and follow the prompts.
4. When prompted, open the repository in the current window.

## Submission Instructions

> **NOTE:** Unless your instructor explicitly provides alternate submission instructions, you must follow the process outlined here.

**All** your work for this assignment should be done on a ***local copy* of the assignment** on ***your* computer**.

To submit your work, follow the *git commit* and *push* process demonstrated by your instructor.

> **Do not upload** your submission using GitHub's web upload. Your instructor may assign a mark of zero (0%) if you upload files instead of using the proper commit and push workflow.

## Setup and Run

This project **continues Assignment 03** and completes the Topics feature. It also introduces **TanStack Query**, **testing**, and a short **deployment plan**.

Install and start the app:
```sh
npm install
npm run dev
```

Open the local server URL printed in the console (usually `http://localhost:5173`).

Run the local backend:
```sh
cd backend
npm install
npm start
```
The backend will start on `http://localhost:3000/` and provides API routes for both the NewsAPI (if desired) and topics. More information about the backend endpoints can be found in the [backend/README](backend/README.md).

## Do the Work
Follow and implement the specifications in [SPECS.md](SPECS.md).

## Evaluation Criteria (20 Marks Total)

**NOTE: You must demonstrate incremental development of your solution. This means that you must begin work on your solution as soon as possible and commit often to the assignment repository. Each commit must demonstrate functional improvements to the solution. Failure to show incremental work during the assignment period will result in loss of marks of up to 20%.**
 
**Additionally, you are encouraged to use external resources to help you learn what is needed for the assignment. However, if you submit code that differs greatly from what was demonstrated in class it must be documented (e.g. comments, citations, etc.) and you may be asked to provide a verbal explanation of how the code works to your instructor. Failure to explain any code you submitted will be considered as potential evidence of academic misconduct and may trigger an investigation, potentially resulting in further consequences.**

| Category                       | Marks | Description                                                        |
|--------------------------------|:----:|---------------------------------------------------------------------|
| Functional Completeness        |  4   | Full topic CRUD plus add/remove article works end to end            |
| Server State Management (TSQ)  |  4   | Correct use of queries, mutations, invalidation, and cache updates  |
| Optimistic UX and Error Paths  |  2   | Optimistic updates with rollback on failure, clear user feedback    |
| UI, Accessibility, Styling     |  2   | Polished, accessible UI with Tailwind and DaisyUI                   |
| Testing                        |  2   | Solid unit coverage and a passing E2E flow                          |
| Deployment                     |  2   | Successful deployment plan in DEPLOYMENT.md                         |
| Reflection                     |  4   | Clear, thoughtful answers in README and DEPLOYMENT note             |

> **NOTE:** see attached rubric on Brightspace for more details on criterion scoring.

## Testing and Feedback
Follow directions in [TESTS.md](TESTS.md).

The tests check:
- `useTopics` hook for correct TanStack Query implementation

Passing tests provide immediate feedback before submission.

## Reflection Prompt (for README)
Add a section to your README that answers:

- What did TanStack Query change about your data flow compared to Assignment 3?  
- Where did you use optimistic updates and why?  
- One place where SSR might improve this app and one trade-off of SSR.  
- A brief deployment plan for hosting front end and backend, including environment variable handling.

***ENTER YOUR RESPONSE TO THE REFLECTION PROMPT HERE***

- In assignment 3 I had to manually fetch data, track if it was loading, and handle errors in every single line which was not very convenient and it meant I had to pass data between components constantly. TanStack Query changed this by acting as a "smart storage system" which automatically remembers the data I fetched, updates it in the background, and lets any component grab that information instantly. 

- I used "optimistic updates" when removing an article. This means that as soon as the user clicks the "Remove" button it immediately hides the article from the screen before the server even confirms the change. It makes the app feel incredibly fast. If the server happens to have an error, the code automatically puts it bact so the user never sees a broken state.

- One place where SSR(Server-Side Rendering) might improve the app would be the initial page load as the server could send a fully finished page to the browser making the articles appear instantly without user having to watch a "loading..." screen. The trade-off is that this makes the backend much more complicated and expensive to run as the server has to do extra work to build the page for every single visitor.

- For the deployment and the tests section we were instructed not to do it.