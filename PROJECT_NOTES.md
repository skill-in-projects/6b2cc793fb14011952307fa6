# Manuscript Deal Board: project notes

## What the app is for
A literary agent who sends manuscripts to publishers tracks each manuscript from submission to a signed
contract. The app is for the agent only (not for publishers).

## Main screens
- **Home**: intro and links to the other screens.
- **Stage board** (`/#/board`): manuscripts grouped by stage (Submitted, Reading, Offer, Contract negotiation,
  Signed). Add a manuscript with title, author, publisher and advance; move it to another stage with the
  "Move to" menu on its card. Built in the first version.
- **Forecast** (`/#/forecast`): placeholder. Advances likely to close. Comes in its own skill step (step 2).
- **Stalled** (`/#/stalled`): placeholder. Editors who have gone quiet. Comes in its own skill step (step 3).
- **Rules** (`/#/rules`): placeholder. What a deal needs to enter each stage. Comes in its own skill step (step 1).

## API endpoints (backend, `DealsController`)
- `GET /api/deals`: all manuscript deals, in the order they were added.
- `POST /api/deals`: add a deal (title, author, publisher, advanceAmount). Starts at "Submitted".
- `PUT /api/deals/{id}/stage`: move a deal to another stage (stage).

## Database
- Table `public.manuscript_deals`, created on first use. Sample deals are added only when the table is created.
- When the database is over its monthly limit, the board shows the "resting" page.

## Decisions the user made
- The app serves the agent (not the publisher).
- The stages are: Submitted, Reading, Offer, Contract negotiation, Signed.
- The forecast, the Stalled list and the stage rules are kept as placeholder screens until their skill steps.
