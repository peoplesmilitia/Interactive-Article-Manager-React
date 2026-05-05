# Assignment 4 Specs

## Overview

Extend your News Dashboard by finishing the **Saved Topics** workflow and layering in **advanced React topics**:

- Create, edit, and delete **topics**.
- **Add** articles to a topic from the Headlines view.
- **Remove** articles from a topic from the TopicDetail view.
- Persist changes via the local backend API.
- Manage server state with **TanStack Query** (queries, mutations, cache updates, invalidation, optimistic updates).
- Write **unit tests** for key components/hooks and a small **E2E** flow.
- Prepare a brief **deployment plan** for your single-page application (SPA) and backend.

This assignment will apply what you have learned in lessons **21-30**.

## Sample Application Run

> **NOTE:** A programmed delay was implemented to simulate the loading time from a remote server for some requests.

![Sample application run](media/2150-assign-04-run.gif)

---

## Learning Outcomes Assessed
1. Compare client vs server rendering trade-offs for React apps.  
2. Apply client rendering strategies effectively in a production-style SPA.  
3. Manage server state with **TanStack Query**: queries, mutations, caching, invalidation, and optimistic updates.  
4. Implement and test **CRUD** flows with robust error handling and rollbacks.  
5. Write **unit tests** and an **E2E test** with Playwright for a core user flow.  
6. Prepare a **deployment strategy** for the front end and backend services.

## What You'll Build
Complete the Topics feature and integrate advanced data state and testing.

### Core Features
| Component           | Description                     | Key Features |
|---------------------|---------------------------------|--------------|
| `<App />` | Main application component                | Setup TanStack Query. Import necessary TanStack query requirements and implement TanStack query client setup. |
| `<HeadlineCard /> ` | Single headline article view    |Display a headline article and support **Save to Topic** (DaisyUI modal and dropdown). Follow the comment prompts in the component file to implement the requirements.|
| `<TopicList />`     | Topics list and management      | Lists all topics; **Create** button and edit/delete controls. Utilizes `<TopicForm />` in a DaisyUI modal. If the topics are loading, return a loading state "Loading topics...", if there was an error loading topics, return an error message with role="alert". Utilize the comment prompts in the component file to implement the requirements.|
| `<TopicDetail />`   | View for one topic              | Shows saved articles, **Remove from topic**. Create a remove article handler. Implement conditional rendering to return "Loading topic..." if topic is loading, return error message with role="alert" if topic has error, or return the topic details once topic is loaded. |
| `useTopics()`       | Client-side API layer / Server state management | Local UI state, error messages, derived values, `getTopics`, `getTopic`, `createTopic`, `updateTopic`, `deleteTopic`, `addArticle`, `removeArticle`. Create a custom React hook to fetch news topics from the local backend server using native fetch API. The hook should expose the ability to get all topics, add a new topic, and delete a topic by ID. It should also provide a means to get a single topic by ID (this will require an additional fetch call, and `useCallback`). It should also support adding articles to a topic and removing articles from a topic. Use `useQuery` for lists/details, and `useMutation` for CRUD + invalidation/cache updates. |

### Testing Requirements

`tests/tests/components/TopicList.spec.js` - Implement component tests for the TopicsList component, testing the following functionality:
- Create a new topic renders the new topic in the list
- Edit a topic updates the topic in the list
- Delete a topic removes the topic from the list

`tests/tests/e2e/e2e.spec.js` - Implement e2e tests for the topics page, covering the following scenarios:
- Create a new topic and verify it appears in the list
- Edit an existing topic and verify the changes are reflected in the list
- Delete a topic and verify it is removed from the list

---

## Data Source Options

See the [backend/README.md](backend/README.md) for API details.

---

## Starter Files
Your repository includes (may vary slightly):

- `src/`
  - `App.jsx`
  - `components/`
    - `HeadlineCard.jsx`
    - `TopicDetail.jsx`
    - `TopicList.jsx`
  - `hooks/`
    - `useTopics.js`
  - `main.jsx`
- `backend/`
  - `sample-news.json`
  - `topics.json`
- `tests/tests/`
  - `components/`
    - `TopicList.spec.js`
  - `e2e/`
    - `e2e.spec.js`
- `DEPLOYMENT.sample.md` 

---

## Application Routing

**React Router** is implemented to support these routes:

- `/` --> Dashboard (existing articles view)
- `/topics` --> Topic list and management
- `/topics/:id` --> Topic detail (shows selected topic's saved articles)

> Routing is pre-configured in the `main.jsx` file.

## Technical Requirements

1. **Finish Topic Management**
   - Create, edit, delete topics with validation and error messages.
   - Add and remove articles to or from a topic from the Headlines view.  
2. **Server State with TanStack Query**
   - Use `useQuery` for lists and details.
   - Use `useMutation` for create, update, delete, add, and remove.
   - Update cache via `invalidateQueries` or `setQueryData`.
   - Implement **optimistic updates** for delete and add/remove article, with rollback on error.  
3. **Async UX**
   - Show loading, success, and error feedback.
   - Disable buttons during in-flight mutations.  
4. **Testing**
   - **Unit tests** with Playwright:
      - Topic create, edit, and delete call mutations and update the UI.
   - **E2E test** with Playwright:
     - Add an article to a topic, navigate to topics, verify the topic appears in Topic Detail. Also, create a topic, and verify it appears in the list.
5. **UI and Accessibility**
   - Tailwind and DaisyUI for polished forms, cards, buttons, and modals.
   - Keyboard-accessible modal and forms. Use ARIA attributes where appropriate.  
6. **Deployment Planning**
   - Add `DEPLOYMENT.md` describing where you'd host the SPA and backend, how environment variables are handled, and any CORS considerations.  
7. **Code Quality**
   - Clear separation between API layer, server state, and presentation.
   - Minimize prop drilling by colocating queries near consumers or updating via router loaders where appropriate.  

## Milestone Roadmap

This assignment builds on your previous work in structured stages. Follow the milestones below to plan your progress and ensure that you complete each feature layer before moving on. Each milestone builds upon the previous one.

### **Milestone A - CRUD for Topics**
- Implement Create, Read, Update, and Delete operations for topics.
- Verify that new topics appear immediately in the UI after creation.
- Confirm deletion and editing persist through the backend API.
- Include a modal on the TopicList for adding and editing topics. The modal must use the TopicForm for managing topics.
- Use **TanStack Query** to fetch and mutate data with cache invalidation or updates.

### **Milestone B - Optimistic Updates and Query Invalidation**
- Enhance user experience with optimistic UI updates.
- Implement rollback behaviour if mutations fail.
- Use `invalidateQueries` or `setQueryData` to refresh affected views after updates.
- Display clear loading, success, and error states throughout.

### **Milestone C - Save and Remove Articles**
- Extend your Topics and Headlines views to allow adding and removing articles within a topic.
- Ensure article associations persist and update correctly after mutations.
- Include a modal on the HeadlineCard for choosing the topic to add the headline article to.

### **Milestone D - Testing and Deployment**
- Write **unit tests** and **E2E tests** covering topic CRUD, article associations, and async flows.
- Run the automated test suite to verify implementation.
- Prepare a `DEPLOYMENT.md` plan for your application.
- Ensure your deployed or production-ready build runs without errors.

> **Tip:** Treat each milestone as a mini submission checkpoint. Don't move forward until the previous stage is working and committed. Regular commits will help track progress and protect against regressions.

## Testing and Feedback
- Run the provided component test suite:
```sh
npm install
npm run test
```

- To run the e2e test suite
  - Initialize playwright (only required once, you can skip this for subsequent tests):
      ```sh
      npx playwright install chromium
      ```
  - Build the project in the root directory:
      ```sh
      npm run build
      npm run test:e2e
      ```

## Tips for Success
- Start with **create and delete topics**. Then add **edit**. Then wire **add/remove article**.  
- Keep article ids consistent. Use the provided helper.  
- Use optimistic updates for a snappy UI. Implement rollbacks on error.  
- In tests, `await` UI updates after mutations and use the provided test wrappers.  
- Keep the SPA client-rendered. Discuss SSR trade-offs in your reflection rather than implementing SSR.
