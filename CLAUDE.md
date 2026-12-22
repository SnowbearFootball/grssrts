# GRSS | RTS: notes for Claude

Read this first in every new chat. It holds the decisions made with the owner that aren't obvious from the code.
The README covers how things work (the engine, clip format, tools). Keep this file up to date at the end of each piece of work.

## What it is

grssrts.co.uk: animated grassroots football coaching clips for **coaches, players and parents**. Sessions are
drawn like a session-plan diagram and animated **arrows first, then the movement**, with coaching points beside the pitch.
Hosted on Cloudflare Pages project **grssrts-site** (linked to GitHub, serves grssrts.co.uk); merging to `main` publishes the site
automatically. An older project "grssrts" (no Git connection) is not used: secrets go in **grssrts-site**. Plain HTML/JS, no build step for the site.

## How the owner likes to work

- To animate a new session, the owner starts a new chat with `/animate-session` and a photo of the plan
  (skill in `.claude/skills/animate-session/SKILL.md`). Short chats, one session each.

- **Never publish without the owner's OK.** New sessions start as hidden drafts (`draft: true`, view with `index.html?drafts`).
  Render the videos and **send them to the owner** to check (SendUserFile). Only remove `draft` when they approve.
- To go live: **open a pull request**; the owner merges it on GitHub (usually from a phone). Explain the merge steps briefly.
- Before every pull request run `node tools/bump-version.js` (new ?v= on the site's scripts, so phones don't show stale files).
  Cloudflare zone setting Browser Cache TTL must be "Respect Existing Headers" (owner asked to set it; default overrides _headers).
- Don't create PRs unprompted for unapproved work. Commit and push work in progress to the session branch.
- The owner is non-technical and often on a phone: **plain UK English, short sentences, no jargon**, no code in replies
  unless asked. Lead with what changed, then what to check. Ask before guessing on coaching details.
- Show visual changes (screenshots / stills) rather than describing them. Fix anything that looks off before sending.
- Keep costs down: one task per chat, don't re-render everything unless the engine or logo changed.
- When the owner says "don't change anything", only discuss.

## Brand

- Colours: forest green `#16351f`, burnt orange `#d9622b`, cream `#f2e6cd` (page `#f6eedd`). Font: Montserrat.
- Website is cream-led; the clip "screen" is forest green.
- **Logo:** "GRSS" then "RTS" standing in a **football goal** (left post is the divider; deeper net, stanchions angled down
  to the ground, side net is four-sided, not triangular). The owner rejected a box/hockey-goal look and rejected putting
  all of GRSS RTS inside the goal. Built by `tools/build-logo.js`, PNGs by `tools/build-logo-png.js`.
- **Logo versions:** main logo (goal with net) for site, clips, PDFs; kit logo (goal outline, no net: `grss-rts-kit*.svg`) for
  embroidery (hoodies, jackets, bags); plain "GRSS | RTS" with an orange bar for tiny items (cap side, tags). Keep the bar: it's
  the goal's left post, simplified. Write the name "GRSS | RTS"; "GRSS RTS" only where the bar can't be typed (email sender etc.).
- **App icon:** GRSS stacked over RTS-in-the-goal, cream and orange on forest green (`assets/logo/grss-rts-icon.svg`).
- Home page USPs (under the hero, heading "Why coaches use GRSS | RTS"): three orange cards like the Minis pill: See it move
  (every session animated), Share it with your squad (players, parents, co-coaches), Practise at home (Home Ground, free).
  Owner rejected wording about "arrows first" here: just say it's animated.
- Tagline "Watch it. Coach it. Play it." (big heading). Explanation line: "Every session as a short animated clip:
  see the plan, watch it happen, understand why." Keep them separate.

## Clip style decisions

- Arrows first, then movement. Labels (pills) show each player's job; examples use generic words (ATTACKER, not SPLASH).
- Coaches' own diagrams: plain background (`plain: true`) when they don't need pitch markings; add measurements (`dims`)
  and label players by position (GK, CB, FB, CM, W, ST, D, M) when it helps.
- Titles: clear but not too specific. Naming a coach's session: keep the coach's own terms (principle of play, penetration,
  overload); put numbers (4 v 3) in the title when short; a long coach heading can go in the subtitle.
- Copy the coach's intent, not a rigid pattern: e.g. "ideas to create a shot, not a set move"; movement is free.
- Coaching detail the owner has corrected before: in passing patterns (5 Y's, draft) the middle player moves away from the cone first (separation, like losing a defender), back-foot control, and the pass up is always to the opposite side (same side gets tight); alternate direction each go; shots must go on target; pass and follow needs one more player than boxes (never an empty box); a middle player only bounces it back (one-two), never the longer pass; crosses are attacked as a team (strikers cross over, opposite winger sweeps the back post, one CM in the box, one on the edge); runner times the run and keeps space to move onto the ball; pressing as a
  comment means "send one in to apply pressure", not a win-it-and-score drill; a long ball to the keeper comes from the
  furthest opponent and is over-hit; waiting players rotate in; say "inside / outside of the foot" with "(big toe)" / "(little toe)" after it, never "instep" (reads as the laces), BUT never "(big toe)" / "(little toe)" in Home Ground sessions (owner had them all taken out), and for passing just "inside of your foot": owner: you don't pass with your big toe; passing foot turns out square to the target (inside flat to it), standing foot beside the ball; in dribbling drills all the balls start inside; a run off the ball works as a decoy (defender follows: dribble) or the spare player (defender stays: pass); never dribble towards a team-mate's run (closes your own space, meets two defenders): feint that way, attack away from it; an underlap here = run behind the player on the ball and down the other wing (attackers cross over, "who marks who?"), not a run through the middle; both press the dribbler = pass, both follow the runner = dribble; 2 v 1 needs queues with more attackers than defenders; GK stands on an arc post to post, an extra step towards
  the near post when the ball is wide; long passing: mix it up (drilled along the ground, floated, chipped over a lane blocker) and play it when it's on;
  support after a long pass with space, not all near the ball: one drops short, two wider and a little higher, one gives height
  (in the middle, furthest from the ball, not in the other end zone: the mid-length pass); finishing drills: decisions are "play what you see", not a set order; while play is at the other end, recover; avoid set numbers of passes: be game like (movement, energy, talk), defenders always moving; vs blockers, find the spare man and work an opening; pass on angles, not straight lines (easier to open up); a check away is only a couple of yards; game clips can "freeze" to show the better option; the ball sits on the side of the player they are passing to (never pass through the player as if they've turned); every clip ends with a real-time run-through (no lines, everyone following their passes) once the explanation is complete (the step dots count it as one step); movement in flow: follow your pass as the ball leaves at a realistic jog, never move everyone at the end; receive outside the cone (moving inside blocks the passing lane), set inside for a team-mate to join in; the receiver makes a little check then a sharp move off the cone and opens up to see the passer and the next player; a gate in a passing pattern is a second (red) cone, not an extra player: receive outside the red cone, set back, one-two through the gate; in feeder drills, defenders never pass: the scorer gets the ball and plays in his team-mate; defending: "travel as the ball travels" is the trigger to get out; small goals rather than cone gates; forcing play sideways or back = job done.
- Remove children's names from any photo before using it. Avoid other companies' watermarked diagrams on the site.
- Never copy other providers' (e.g. The Coaching Manual) drills, diagrams or wording into the library; sessions come
  from the owner's own plans or are newly written.

## Content

- Sections: Goalkeeping, Defending, Attacking; areas: The Dugout (coach requests), Home Ground (practise at home), Kit Room (shop).
  The Dugout comes before Home Ground. Home Ground opens with an explanation and two pills side by side (no big cards; Minis orange, Juniors green): Minis (U8 and under, Grass and Roots, `#minis`) and Juniors (U9 and up, `#juniors`); each has its own page.
- Sessions: Splash & Ripple (defending), Shoot & Recover, 5 v 2 Transfer Rondo, Long Range Shooting: Move Onto It (U14+),
  Long Range Shooting: Up, Back, Shot (U14+), Rotation of Positions (U14+, replaced Building Out: Rotations; old address
  redirects via `aliases`), Combination Play (U12+, two balls at once), Switching Play: Pass and Follow (U12+, square of 4 boxes: one team then two, 3 or 4 teams OK; progression bounce off one or two middle players, who only bounce it back, talk), Switch of Play: Game Like (U14+, 6 mannequins, double movements, switch into space, underlap / overlap, every clip ends with a team attack on the cross; mix up which CM gets the set-back), Penetration via Dribbling (U9+, from another coach's plan: Drill 1 Ball Mastery: Beat Your Player, unopposed then semi-opposed; Drill 2 Penetration Overload: 4 v 3 to End Zones; titles use the coach's own terms), Midfield Three: Playing Through (U14+, coach's plan "Utilising the Midfield 3 to Penetrate Against a 4-4-2", shown as coachTitle: pivot scans / back foot, midfield rotates to find the spare player, patient with CBs, score through black or blue gates; reds win it and dribble over the yellow end line), Defending the Wide Areas (defending, U14+, coach's plan "Defending in a 4-4-2 Against a Wide 4-3-3": compact, show it wide, ball wide = pressing trigger, pressure / cover / balance and the staircase, win it and carry over halfway), Set Position & Shot-Stopping (GK, U6+),
  Dribbling (attacking, U12+, owner's own plan: 35 yd square; Ball Each, Pass and Swap with 4 purple outside players who swap colour when they
  swap places, Beat the Cones with 5 balls all starting inside, cones as passive defenders, rotate the outside),
  Dribbling: 1 v 1 to 2 v 2 (attacking, U11+, owner's own plans "Dribbling Part 2 and 3"; 6 clips: Beat the Cone, Turn and Back In,
  Beat Your Defender (1 v 1 + double movement, queues each end, swap ends = swap roles), Decoy or Spare Player (2 v 1, queues, more attackers),
  Isolate the Defender and The Underlap (2 v 2); small goals throughout),
  Dribbling: Where Is the Space / Overload? (attacking, Game, U11+, owner's own plan "Dribbling Part 4"; numbers game in a 35 yd square,
  goal + keeper each end, two teams numbered 1 to 5 by their own goal: the coach calls a number and passes straight to the attacker
  (nobody runs to the middle and waits), numbered opponent defends; 1 v 1, then 2 v 2 (call two numbers), then 4 v 4 + keepers on 40 x 50:
  where is the space (drive into it), where is the overload (2 v 1: defender steps up = pass, stays = drive). Owner rejected "risk / reward":
  don't use it),
  Ball Mastery: The Basics (Home Ground, solo clips), Inside, Outside (Home Ground, solo, U6+, in BOTH Minis and Juniors: `minis: true` +
  `juniors: true`, Grass and Roots only when opened from Minis; ONE clip, owner's timing: 30 seconds right foot, 30 seconds left foot,
  30 seconds alternating (inside passes it across), 1 minute 30 in total; no big toe / little toe wording; Grass and Roots stay on Minis clips only), Wall Passes (Home Ground, solo, U6+, Minis and Juniors, owner's own plan; id `wall-passes`; ONE clip: 1 minute stronger foot (right shown, left-footers start left), 1 minute weaker foot, 1 minute alternating (pass with one foot, control with the other), then Off Line? Move! (a pass comes back wide, the feet shuffle across); inside of your foot square to the wall, standing foot beside the ball, clean touch, straight pass comes straight back, on your toes; harder: one touch. Engine: `wall` on a solo clip draws a wall; touches 'R inside wall to x,y' and 'R inside control'; `counter: 'PASSES'`), Keepy-Ups: First Steps (Home Ground, MINIS ONLY, U6–U8, owner: basic moves for beginners; id `keepy-ups-first-steps`; 3 clips: Drop, Kick, Catch; Two Kicks, Catch; Kick, Bounce, Kick; Roots does the keepy-ups side on (`roots: true` on a juggle clip)), Keepy-Up Challenge (Home Ground, Juniors, U9+; id `keepy-ups-challenge`; 3 clips: Freestyle (as many as you can, any body part, not arms), Alternate Feet (as many as you can), Magic 7 (foot, foot, thigh, thigh, shoulder, shoulder, head: one right one left of each, either order, 7 different body parts); side-on player; owner kept the targets Bronze 5, Silver 10, Gold 25, Platinum 50). Engine: `kind: 'juggle'` clips, Shape: 5-a-Side (defending, Shape, U8–U9 only; first called Play in Your Half, renamed because "your half" could read as the team's own half; that phrase stays as the subtitle and key phrase, owner's own plan: 5-a-side,
  each player's half shaded in their colour (ATT top, DEF bottom, wingers their side, GK box); ball wide = far winger tucks in to the
  middle but not past it; connected by string: ATT high pulls DEF to halfway, one winger wide pulls the other in. A "Don't Bunch"
  clip was dropped: keeping our shape is what stops bunching. Older ages would need more players, so not U10+),
  Defending Outnumbered (defending, Tactical, U12+, owner's own plan "Defending out-numbered"; 3 clips: Stall the Attack (2 v 1, 15 x 15,
  the coach passes to either attacker, defender stalls the attack between ball and goal, shows them away, decides when to stop backing off),
  Recover to Help (2 v 1 to 2 v 2, 15 x 20: defender 1 passes in and delays, defender 2 starts behind the attackers and recovers towards goal
  as soon as they receive), One in the Zone (4 v 4 + keepers, 40 x 30 yds, 10 yd defensive zone each end with one defender until the ball
  goes in, 2 floaters outside play for whoever has the ball)),
  Short Passing (attacking, Technical, U12+, owner's own plan; 3 clips: Pass and Move (two hexagons of cones sharing a middle line, 7 players on
  the sides, pass then move to a free side; receive on the middle line = open up to the other zone, back-foot control, turn and pass into it;
  one touch progression), Keep It: 5 v 2 (one defender per zone, only in their zone; defender wins it = swap roles, hand over the bib),
  Overload: 10 v 4 (40 x 30, 4 v 4 inside + 2 floaters who can't pass to each other + 4 outside, all play for the team with the ball;
  8 passes = a goal; rotate: a team goes outside, the outside four come in)). Engine: `edges` draws cone lines in any shape (hexagons).
  Long Range Passing (attacking, Technical, U14+, owner's own plan; 3 clips: End to End (40 x 30, 10 yd end zones, 2 per end zone + 2 middle;
  long, or short to the supporting middle player who bounces it straight back or sets it for the other end-zone player, who goes long;
  after every long pass the other middle player joins in as support), Press and Block (both middle players are defenders: first pass starts it,
  one presses, the deeper one blocks the long lane; after a long pass the closer one presses, the other blocks: each presses one end),
  4 v 4 + Targets (45 x 30, 2 targets per end zone; middle players play short into a target, ONLY targets play the long pass, into the far end
  zone = a goal; win it = feed your own target; rotate the targets so everyone practises long passes)). Engine: lofted passes
  (`loft: 'float' | 'chip'` on a pass: curved arrow, ball lifts off its shadow).
  Close Range Finishing (attacking, Technical, U12+, owner's own plan; 34 x 20: two 15 yd shooting zones (like inside the box, adjust
  for age) + a 4 yd neutral zone, goal + GK each end; 3 clips: Call a Number (3 numbered servers per half; finishes alternate ends:
  close up first time, meanwhile the first shooter recovers to the neutral zone for a longer finish (let it run / turn and shoot), then
  close again), Play What You See (2 v 1 each half: he commits = quick pass, mate arriving = soft cushion to hit first time, he follows
  your mate = touch and shoot; not in a set order; recover to the neutral zone while play is at the other end), 4 v 4 + Floaters
  (a floater in a wide channel each side, unopposed but quick: 2 or 3 touches, feed it back in timed with a run; mix up angle and speed)).
  Long Range Finishing (attacking, Technical, U14+, owner's own plan; 41 x 25: two 18 yd shooting areas (penalty box) + a 5 yd middle zone;
  3 clips: Set Up the Shot (two teams of 4 in their own areas, floaters in the middle set it up; no set number of passes, game like:
  movement, energy, talk; laces, volley, side foot), Beat the Press (the two middle defenders press: find the spare man, work an opening
  (decoy run, bounce) to bypass the blockers, move onto it, first time), Points for Distance (a normal match, everyone moving; floater in each
  end area can't shoot; 1 point, 2 from the middle, 3 from own half; work the chance from any zone)). Engine: shots can bend and lift
  (`ball: { to, bend, loft }`).
  Creating Space (attacking, Technical, U10+, owner's own plan; 3 clips: Double Movement (10 x 25 grid, 5 yd end zones + 15 yd receiving
  zone, 4 players numbered 1 to 4; check away just a couple of yards, explode back, half turn, back foot, pass; players offset so every
  pass is on an angle, never straight lines; swap with the end player), Lose Your Defender (1 v 1 at each end, a small goal each end, no
  keepers; blues only defend at first: score, get the ball back, play in your team-mate at the other end, that end's defender is out;
  repeat, then rotate: blues attack), Make the Space (4 v 4 + keepers on 40 x 30, a floater in each side channel, 3 touch; a real game,
  sharp passing and moving, width and depth; coach freezes it (red FREEZE label, space highlighted), rewinds, shows the better option)).
  Defending: Matched Up (defending, Technical, U10+, owner's own plan; 3 clips: Travel as the Ball Travels (1 v 1, 10 x 10, small goal a
  little left of centre near the defender; defender passes in, the ball travelling is the trigger to get out; arc run, slow, get low,
  show away, pivot off the back foot (never turn your back), patient front-foot tackle), Pressure and Cover (30 x 20, teams numbered 1 to 6,
  small goal central each end; coach calls two numbers: press + cover, swap jobs when the ball moves), Defend as a Unit (4 v 4 + keepers,
  floaters; stop the shot and forward pass, sideways or back = job done, squeeze, quick switch = travel as the ball travels as a unit,
  recovery runs)). Engine: long intro titles shrink to fit.
  Transition Play (defending, Tactical, U12+, owner's own plan; narrow box about 25 x 10 yds (adjust for numbers, age, ability), 4 greens stay
  OUTSIDE the box on the long sides and play across it, 4 blues inside, 3 floaters (one each end outside, one in the middle; can add a 2nd middle
  floater); end floater to end floater = a point, must go into the middle floater once, then any route (middle floater turns and plays up, bounce
  off one outside player, or outside straight in), not everyone has to touch it; sharp one and two touch, wait for the killer pass, play with intent;
  everyone moves along their line to make angles; defenders cut off lanes, force an error, win it = drive out with the ball and become attackers,
  attackers quickly get into the box and defend; 3 teams of 4 rotate. 2 clips: Floater to Floater, Win It, Switch On).
  Diamond Passing (attacking, Technical, U12+, owner's own plan: diamond of 5 cones (start, middle, wide left, top, wide right) about 10 to 15
  yds apart, wide cones set wider for a better passing angle, a player on each, queue at the start; middle player comes short and bounces it back
  with the foot furthest from the cone (the opponent: harder to intercept or win back), moves high to the side of the cone, receives, back-foot
  first touch across above the cone, plays to the first wide cone; each receiver times a little double movement, gets it where the owner's pass
  line ends and takes a back-foot first touch away from the cone (wide left: outside and below; top: from the left of the cone, touch across above it;
  wide right: from the right of the cone, touch down below it), nice weight, follow your pass. 4 clips: Round the Diamond, The Other Way (mirrored:
  alternate each go), Add a One-Two (wide player shows short, sets it back with the foot furthest from the cone, spins round the outside, ball
  played into the run), Add a Through Ball (bounce, one-two, pass up, then the top player plays a through ball INSIDE the right cone into the run of
  the second wide player who starts higher and outside; touch below the cone, back to the start; the clip ends with the whole go in real time, no
  arrows or labels). Engine: `turnToPass: true` on a clip puts the ball on the side the player is passing to (`face: { id: [x, y] }` per step
  to turn by hand); `noArrows: true` on a step plays it straight through with no arrows).
  Combination Play: 4 v 4 in the Box (attacking, Game, U15+, owner's own plan; id `combine-to-shoot`): penalty box (44 yds wide, 18 deep: the 18 is the
  DEPTH) + a 5 yd channel round the three open sides; 1 GK, 3 teams of 4: 4 v 4 in the box attacking one goal, 4 feeders in the channel play for the
  team with the ball (two touch, 2 seconds, move along the channel to show); small combinations to open a shooting angle; win it = play out to a
  feeder before you can score; 3 minute bursts, winners stay on, losers swap with the feeders; change the size to suit age and numbers; look for
  variety (passes, movements, finishes). 3 clips: Combine to Shoot, Win It, Play Out, Winners Stay On. Owner wanted it fluid (everyone moving
  every step, feeders sliding) and smaller players (`playerScale: 0.75`); the shooter's own defender isn't "dragged" by another run: he steps out
  to press the ball and the set goes into the space he left.
  Up, Back, Through (attacking, Technical, U11+, owner's own plan; id `up-back-through`): six cones in a hexagon (base at the bottom), a player
  on each + 2 queuing at the base; rhythm and tempo of passing, timing of movements. 3 clips: Pass and Follow (receiver checks then a sharp move
  off the cone, opens up to see passer and next player, back foot; follow your pass as the ball leaves, wait beside the next cone; last passer
  joins the back of the base queue), Up, Back, Through (receive outside the cone, soft set inside, a team-mate joins in and plays a firm pass
  that misses a player out, who stays wide then joins in; after your firm pass move on one cone; the chain keeps going round), One-Two Gates
  (a red cone at A (by the lower-right cone) and B (by the upper-left) makes a gate: receive outside the red cone, set back, one-two through the
  gate; then up, set back inside, through to the top player, who plays straight to gate B (no set back); up, back, through to the base).
  Every clip ends in real time. Engine: real-time (`noArrows`) steps count as one step dot, labelled "In real time".
  Shooting and Rebounds (attacking, Technical, U8+, owner's own plan; id `shooting-rebounds`; ONE clip: owner said a simple drill doesn't need
  several videos): front cones 1 to 4 (1 higher, 2 and 3 level, spread out), back cones 5 to 8 for waiting; keeper added. Pair 1 (cones 1 & 3):
  nice pass, good first touch towards goal, shot on target; the passer follows in AS THE BALL TRAVELS (not straight after the pass), saved, rebound.
  Out the way: away from goal on your own side, back to your own cone. Then pair 2 (cones 2 & 4): longer pass down the line, winger ideally touches
  down the line and crosses (shoots only if the pass is under-hit or the touch goes inside; partner then follows in); the partner never gets ahead of
  the ball, times it and moves onto the cross. Then reset: next four step up; rotate roles and cones (text only). Engine: `cones: [{ at, label }]` numbers a cone.
  Dribble, Shoot, Defend (attacking, Technical, U8+, owner's own plan; id `dribble-shoot-defend`; ONE clip): two queues, a ball each, goal + keeper.
  Number 1 weaves up 5 cones (first two red), an extra touch, shoots, then turns to defend. Number 2 sets off when 1 is through the red cones (or
  together: speed / ability), weaves down 6 cones, round the last one, 1 v 1. Goal or defender wins it = job done; fetch your ball, join the OTHER
  queue. U8s: last cone about 10 yds from goal; cone gaps wider for younger / less able, tighter for older / better. Owner: keep number 1's cones out
  to the left so they aren't in front of goal in the 1 v 1. Engine: `ballAhead: true` on a clip keeps the ball in front of a dribbler whichever way
  they run; `collect`, `label` and `tagPlace` on a step (see the cheat sheet).
  Up, Back, Through: Variation (attacking, Technical, U11+, owner's own plan; id `up-back-through-goal`; ONE clip: owner said two clips of the same
  pattern on each side showed the same thing): whole pitch laid sideways, keeper added; cones A (by own goal, queue there, a ball each), B (edge of
  the box), C and D on each wing near halfway, shooting zone round the far box. Up: A firm into B (checks off then shows); back: soft set into A's path;
  A plays the long pass to the wide player, who checks off and drops; B runs up the middle as the ball travels; wide player firm into B; the other
  wide player times a curved run, through ball weighted into the zone, shot on target. Rotate: A to B, B to the shooter's cone, shooter fetches the
  ball and joins the queue. SWITCH SIDES EVERY GO: C and D take turns to make the run (otherwise someone is left on the same cone). Every receiver
  takes it on the side they are about to play to (face the next pass before it arrives); real time has no pauses: the next pass goes as the ball arrives.
  Warm-Up: Weave, Meet, Sprint (attacking, Technical, U9+, owner's own U11 plan; id `warm-up-weave-sprint`; topics Warm-ups, Dribbling): pairs, one
  partner each end; weave lane in, meet in the middle, rock paper scissors (winner picks: squat jumps, lateral lunges, lateral hops), sprint out down
  the lane on the far side (swap ends), slow down between the red end cones (decelerate line). 4 clips: Weave, Meet, Sprint; Add a Ball (winner picks
  two: medicine-ball toss, throw-in lunge, one-leg stand); Dribble and Drive (longer touches); Dribble, Skill, Drive (shoulder drop, step over,
  stop-start, inside-outside). Real time = the next go the other way (green and blue swap roles).
  5 v 4 + 1 Breakout Rondo (attacking, Rondo, U14+, owner's own plan; id `breakout-rondo`): end to end (owner moved the goals: goal + keeper each end,
  38 m long), 11 m square in the middle, dashed OFFSIDE LINE each end 21 m apart (owner replaced the bigger square: strikers stay inside it so they
  can't wander far from the recovering defenders). 5 reds + the +1 keep it 6 v 2 against 2 blues; a blue striker at each end (owner dropped the
  third outside blue). The +1 plays for whoever has the ball. 6 passes (owner's rule, kept), then break out to EITHER goal: where's the space,
  where's the overload; isolate a defender. Blues win it = play to either striker. Game like: everyone gets back and helps; reds win it back =
  attack the goal furthest from them; play till the ball is dead (goal or off the pitch), then the coach restarts. 4 clips: Six, Then Break Out;
  Break Out the Other Way; Win It, Find the Striker; Recover and Go Again (ends with a shot wide: ball dead, reset). Engine: an `edges` line can
  carry a `label` (e.g. 'OFFSIDE LINE', `labelAt` fraction along it).
  Playing Through the Lines (attacking, Technical, U15+, owner's own plans; id `playing-through-lines`): laid sideways across halfway (owner asked
  for the pitch underneath: halfway line through the middle cone line, centre circle, penalty boxes near each end), 40 to 45 yds wide, three
  lines of cones 15 yds apart (short central, wide line split on each wing, short central). The top side is the bottom side turned round, so the
  ball KEEPS GOING ROUND (striker plays into the 8 on their side and back down the other side). Only the 6 and 8 make a double movement;
  passes to wide players are played IN FRONT of them and they step into it (step in only when the pass is in front); CB and striker wait
  behind a cone, the passer aims for the cone and they step in to play quickly. Follow your pass at a jog and arrive after the ball has moved
  on (never before). 2 clips: Round and Round (follow your pass; spare behind the CB at the start), The Extra Pass (owner's second drawing:
  the CM times his run (too soon = marked, too late = winger loses it), takes the set centrally level with the wide cones, plays it FIRST TIME
  (no back-foot touch) back in front of the winger; move on: end → full-back, CM → winger, full-back → CM, winger → other end). Each clip:
  explained lap, real-time lap ("as it evolves, add speed"), then the progression in the same clip: a second ball (faded spare behind the
  striker feeds him; both ends play in at once, a spare behind each end). Engine: a `marks` entry with `r` draws a circle/arc.
  Play Through the Middle (attacking, Tactical, U15+, owner's own plan; id `play-through-middle`): 18 yd end zone + goal + keeper each end,
  10 yd middle zone with a 20 yd central channel (shaded side zones either side: passing through them is allowed but no point), about 40 yds wide
  (vary for age and numbers). 8 greens (3 per end zone + 2 in the middle) v 4 reds in the middle zone: 2 press the end with the ball (either end),
  2 block the lanes. Through the middle to the other end = 1 point, then play back. Reds win it = score in either goal, quickly; greens who lose it
  react straight away. Owner's corrections: keepers in both goals; the end-zone three are never a flat line (depth for angles, drags the press out
  of shape); the keeper is a passing option whenever in possession (4 v 2 against the press; a note is enough, no need to animate it every time);
  if you can play through, do it (no extra passes). 3 clips: Through the Middle; Win It, Score Quickly; Lose It? React!
  Four defending sessions newly written by Claude at the owner's request ("source 4"), approved 15 Dec 2026 (not from other providers):
  Defending Crosses (Technical, U14+, id `defending-crosses`; penalty box + wide channels, coordinates laid out then spread by a `warp`
  zoom in the file: Attack the Ball, Near Post Far Post, Clear and Break), Press as a Pack (Tactical, U13+, id `pressing-triggers`:
  Spot the Trigger, Spring the Trap, Win It High), Stop the Dribbler (Game, U7–U9, id `stop-the-dribbler`: Hungry Sharks, Guard the Gate,
  Help Your Mate), Shape: 7-a-Side (Tactical, U10–U11 (was U9–U10; 7 v 7 is U10–U11 from 2026–27), id `shape-seven-a-side`: Move Together, Narrow and Short, Shut the Middle).
  Owner's corrections: a 7-a-side game is 7 v 7 in every clip (keeper + 6 each; opponents play 2-3-1 too); our 7-a-side formation is
  2-3-1; "through the middle" scoring uses a SQUARE in the centre (a long channel lets teams pass through its end and go down the wings):
  receive in the square (pass or dribble) and score in the same attack with no defender touch = double, one pass in is enough; square
  size depends on age and ability.
  Five goalkeeping sessions newly written by Claude at the owner's request, published 15 Dec 2026 (owner: "need content";
  not every session will be perfect): Handling: Safe Hands (Technical, U7+, id `gk-handling`: The Three Catches (no real-time
  part: owner said it just looked like kicking it back and forth; each catch shows a gloves close-up card, `hands` on a step),
  Catch on the Move, Quick Fire (each server has their own ball; catch, throw it out of the way, move and set fast; game like:
  keeper scores for clean catches)), Diving and Getting Back Up (Technical, U9+, id `gk-diving`: Step and Dive, Push It Wide,
  Get Up, Second Save), Distribution: Start the Attack (Technical, U10+, id `gk-distribution`: Roll It, Throw It; Pass It Out;
  Find the Free Player), Dealing with Crosses (Technical, U12+, id `gk-crosses`, no heading: Starting Position, Catch or Punch,
  Keeper! or Away!), 1 v 1s and Sweeping (Technical, U12+, id `gk-one-v-one`: Close the Angle, Spread Yourself, Sweep Up).
  Owner's corrections: simple technique clips (e.g. three catches) don't need a real-time run-through and must SHOW the
  technique (close-up card); keeper can't hold a shot = strong arms and strong hands, push it away from goal, never back
  into the striker following up.
  2 v 2: Press High (defending, Game, U10+, owner's own plan; id `press-high-2v2`): narrow zone the width of the 6-yard box, from the goal line to about
  15 yds past the penalty box; press line = edge of the penalty box. Greens queue either side of the big goal, one passes to the keeper to start (reds sprint
  out on that pass), two greens in v two reds from between the two small goals; keeper can make it 3 v 2. Win it above the press line and score = 2 points,
  any other goal = 1; everyone swaps every 5 minutes. 3 clips: Win It High (press, cover, switch roles), Don't Get Caught Square, 1 v 1: Two Targets to
  Defend (extension: a 1 v 1 each side of the unused main goal, goal + keeper at the top, small goal and an angled dribble gate at the bottom, 1 point each;
  defender wins it = score past the keeper). Owner's corrections: a defending pair must never be flat / square (level, in a line): the real danger is the
  ball played between them, so always one up, one back, even when recovering; 1 v 1 with two targets: get closer to block the goal but don't over-commit, be
  ready to recover against the dribble (either way is fine, don't say "show him one way"); quick game, rotate fast, each side restarts on its own, never
  waits for the other. Engine: `looseBalls` on a step leaves spare balls on the ground (teams swapping ends).
  Pressing: 5 Gates Game (defending, Game, U11+, owner's own plan and title; id `press-five-gates`; 2 clips: Stop the
  Dribble, Press as a Team): a NORMAL 7 v 7 on half a pitch (size and formation can vary) with five dribble gates added. Goal = 2, dribble (not pass)
  through a gate = 1, both teams, any gate. The gates are the TRIGGERS to press and stop them coming forward. Owner's corrections: don't say
  "stand off = a point to them" (it depends where on the pitch they are); play carries on after a gate, so gate + cross + goal = 3 points; after a
  goal, restart from that keeper. Engine: `cone` on an `edges` line colours its cones. Keep labels to the
  session's own topic (owner had a BACK POST label taken off a pressing clip).
  3-a-Side: Spread Out (attacking, Game, U6–U7, id `three-a-side`, newly written by
  Claude from an agreed idea, approved first time 22 Dec 2026): 3 v 3, no keepers, small goals, about 20 x 15 yds; start from the goal line, opponents back to their own half, score only
  from the other half (FA 3v3 rules). 2 clips: Make a Triangle; Lost It? Get Back! Real time = the same pattern turned round for the blues.
  Engine: `tagPlace: 'below'`. Other young-age ideas offered:
  5-a-side: Play Out from the Keeper (U8–U9), First Rondo 4 v 1 (U9–U10).
  Dribble Home (attacking, Game, U6–U8, id `dribble-home`, newly written by Claude from an agreed idea, approved 22 Dec 2026): a ball each,
  20 yd square, a coloured 5 yd "home" in each corner. 2 clips: Home Time (coach shouts, dribble into a home, foot on the ball, a different
  home each time); Shut the Door (two guards shut a home by standing in it, count to 5 then move; 1 point per open home). Owner's
  correction: the guards CAN tackle; win the ball = swap jobs, foot on the ball in a home = safe (nobody is ever out).
  Pick a Goal (attacking, Game, U7–U9, id `pick-a-goal`, newly written by Claude from an agreed idea, approved 22 Dec 2026): 1 v 1, 20 yd
  square, two small goals each end, no keepers; the attacker dribbles straight in (no feed pass), over halfway to shoot, defender wins it =
  score at the other end; greens then blues start, back to your own line, 4 to 6 players a pitch. 3 clips: Which Goal Is Open? (they follow =
  turn, they don't = keep going); Win It? Score!; Now Try 2 v 2 (short, added at the owner's request: both defenders come across = pass).
  First Passes (attacking, Technical, U7–U9, id `first-passes`, newly written by Claude from an agreed idea, approved 22 Dec 2026): 20 yd square,
  small gates 2 to 3 yds wide. 2 clips: Through the Gate (pairs, six gates: pass through, both move, keep the ball close and head up until a gate is
  free, then one each side); The Gates Game (3 v 3, four gates, pass through any gate to a friend = 1 point, not the same gate twice in a row).
  Owner's corrections: defenders can't stand in a gate (they get between the ball and the gate); wait for a free gate, don't force or rush it.
  Engine: `foot` on a step shows a close-up card of an inside-of-the-foot pass.
- Heading (FA, England): no deliberate heading in matches U7–U11 (U11 from 2026–27), heading in matches from U12; no heading in training
  U11 and under; U12–U13 very limited (one session a week, up to 5 headers a go, unopposed, light ball); U14–U16 one session a week, up to
  10 headers each. Sessions with heading clearances are U14+.
- 1 v 1 Moves (Home Ground Juniors: step-over, drag-back, Cruyff turn, feet view) was tried on branch `draft/one-v-one-moves` (never merged; it also has solo-engine extras: step-over, fake, feet follow, half turn). Owner: "not great, detail is lacking", left for now. Still on the Coming soon list.
- Gaps to fill: younger ages (U6–U10), more solo sessions (defending got four new sessions and goalkeeping five in Dec 2026).
- Defending attempts: Defending Outnumbered was approved (recovery runs with a 2 v 1 and the zone rule had enough depth). Recovery Runs and Defend as a Back Four were rejected (too similar to Shoot & Recover and Splash & Ripple; removed).
  Intercepting Passes, Blocking Shots and The 5 Y's (waiting for better drawings) are on hold as hidden drafts (owner: "very basic"). Next defending ideas need more depth than a 1 v 1 basic.

## Grass and Roots (the Minis characters)

- **Grass** = the coach: cream ball, **green grass hair**, **orange panels**, green eyes, GRSS RTS badge, whistle and
  clipboard, side-on boots. **Roots** = the young player: smaller cream ball, **orange hair**, **grass-green panels**,
  bigger green eyes; does the moves. Only Roots's feet face forward (Roots does the exercise; Grass doesn't).
- Say "Grass and Roots" (real words); the characters carry GRSS / RTS on their kit.
- Shown on a light panel (`#eef0f2`) with a green border, an orange divider, beside the feet view. Dark boots on light.
- Code: `js/mascots.js` (drawings + sync to solo clips). Coach lines per clip in `coach: { intro, steps, outro }`.
- Roots DEMONSTRATES each feet-view move in the panel (owner's idea): ball and feet follow the feet view (same sides as the feet view), and Roots uses the right part (sole on top of the ball, inside / outside on its side), lit up. Owner: be accurate. Code: `demo()` in `js/mascots.js`, `DrillEngine.soloAt`.
- Minis videos: `tools/render-minis.js` (frame in `tools/minis-frame.html`) writes each clip's `minisVideo`.
- Rejected along the way: animal players (fox, dog, hedgehog etc.), a cone (looked like Wizbit; hair never sat right),
  black panels or a panel in the middle of the forehead, seams across the face, hair floating above the ball.
- **Minis** (U8 and under) is one of Home Ground's two parts (`parts` in `js/categories.js`), page `#minis`: Grass and Roots clips + stars per move (1 slow, 2 faster, 3 challenge),
  saved on the device only (no accounts, no children's data). Live since the owner approved it (`SITE_FLAGS.minis = true` in `js/categories.js`);
  preview with `?drafts`. Sessions join with `minis: true`.

## Business decisions

- **Your session, animated** (The Dugout): Share it = **free** (added to the library to help other grassroots coaches,
  credit offered); Keep it private = **£25** full session (up to 4 progressions) / **£10** single animation, for the
  coach or their club; Priority = **+£10** on either, ready in 48 hours. Usually within 2 weeks; one round of changes.
- Order/suggest buttons say "Opening soon" until form links are set in `SITE_LINKS` (`js/categories.js`). The form should
  include permission to publish.
- Every session has Share with your squad and a one-page PDF plan with a QR code.
- Later: membership at ~12–15 sessions (~£4/month or ~£29/year; club licence), club packs, Kit Room.
- Free accounts keep the monthly free session; paying members get the whole library (once membership starts). During the trial,
  "Join free" unlocks everything.
- **Founding members** (idea agreed): the Burgess Hill Town F.C. trial coaches get a free year of membership as a thank-you
  when paid membership starts.

## Registration (planned, club trial)

- First trial: coaches at **Burgess Hill Town F.C.**, free sign-up. Trial coaches get their sessions **animated free**
  (to build up content, with permission to publish and credit).
- Tool: **MailerLite** (free up to 1,000; owner is setting up the account). Sign-up asks: first name, email, role
  (coach / parent / player 16+), coaching qualification (optional, coaches only), age groups coached, club, email consent tick box. Never children's names or dates of birth.
- Domain grssrts.co.uk is registered and managed in the owner's Cloudflare account (email and MailerLite settings go there).
  Email: a hello@grssrts.co.uk inbox is needed (MailerLite won't send from Yahoo/Gmail). Owner chose **Google Workspace** (Business Starter, business name "GRSS RTS") linked to Cloudflare and verified: **hello@grssrts.co.uk** works (on the privacy page).
- Access (agreed direction): anyone can browse the home page and section lists; opening a session (clips, coaching points, downloads)
  needs an account. Header buttons Log in + Join free; tapping a session shows a join / log in pop-up. Home Ground (Minis and Juniors)
  stays free with no sign-up. Shared ("Share with your squad") links open that one session without login (`?squad` in the link). No first-clip taster:
  one free session per section instead (see below). Login service: suggested Clerk
  (passwords, reset emails, Google sign-in); MailerLite stays for emails only. Owner to confirm and create accounts.
- Accounts preview is built (SITE_FLAGS.members = false; see it with ?drafts, "pretend to log in" button until the login service is
  connected). Free session per section in FREE_SESSIONS (js/categories.js), changed monthly; replaces the first-clip taster.
  Topic list in TOPICS (js/categories.js); every session has `topics`. Coach sessions: `fromCoach: true` ("From a coach" label).
- Neater section pages (LIVE since 25 Nov 2026, SITE_FLAGS.shelves = true): owner wants uniform, symmetrical and informative.
  Type pills solid orange with cream writing, the chosen one forest green (wrap on phones), one-line "Age group: All ages ▾" (opens U6–U16 + All ages; remembered on the device), Search /
  Saved / Refine, then always a grid in rows of 3: a mixed selection of 6 (newest of each type in turn), "Show more" adds 6.
  Heading above the grid in green ("A selection of sessions" / the chosen type + what it means); owner chose green over orange.
  No per-type rows (they left lonely single cards). Works without logins; padlocks + Log in only with SITE_FLAGS.members (preview ?drafts&members).
- Section page design (approved): orange Type pills across the top (All / Technical / Tactical / Game / Rondo,
  with counts), rows of up to 3 sessions per type, padlock "Join to watch" on cards, and one featured session first on All with an
  orange "Free to watch" speech bubble (no sign-up). Topics to be picked at upload from a fixed list (stored as `topics` on each session); keep them generic ("Dribbling",
  not "Dribbling and 1 v 1"). List: Attacking: Passing, Dribbling, Shooting, Crossing, Combination play, Build-up play, Switching play,
  Counter-attacks. Defending: Pressing, Tackling, Shape, Transition, Crosses. Goalkeeping: Handling, Shot-stopping, Positioning,
  Distribution, Crosses. Any section: Warm-ups, Small-sided games.
- Built and merged (hidden, preview with ?drafts; owner checked it on their phone): Join page (club link ?club=bhtfc#join),
  Privacy page (contact email and date still to fill in), the accounts preview above.
- Emails: one monthly round-up (new sessions, the free session of the month, a tip or coach shout-out), drafted by Claude for the
  owner to send; an automatic welcome email. No per-video or weekly emails.
- MailerLite: account created with hello@; sending domain grssrts.co.uk added manually in Cloudflare (DKIM CNAME litesrv._domainkey,
  DNS only; SPF merged into one record "v=spf1 include:_spf.mlsend.com include:_spf.google.com ~all"; verification TXT). Never give
  third parties Cloudflare API keys; add records by hand.
- MailerLite fields made (Text, not required): Role, Qualification, Age Groups, Club (API keys likely role, qualification,
  age_groups, club: check via API). Group "Club trial: Burgess Hill" made (group ID 205014604942673731).
- MailerLite API key saved by the owner as Cloudflare secret MAILERLITE_API_KEY. `functions/api/join.js` (Pages Function, /api/join)
  adds sign-ups to MailerLite as unconfirmed (double opt-in), Burgess Hill club link → the trial group; every sign-up also joins group "Website Sign-Ups" (looked up by name), which
  starts the MailerLite "Welcome" automation; hidden trap box against bots.
- Sign-up tested for real (owner's own email): confirm email arrives from GRSS RTS. Secrets only apply after a redeploy
  (grssrts-site > Deployments > Retry deployment).
- Join and Privacy pages are public (no logins yet; whole site stays open). Owner is thinking about logins: they must never
  get in the way of coaches sending sessions in (The Dugout never needs a login).
- The Dugout "Send your session" = Tally form https://tally.so/r/o92ajb (owner's account, hello@): name, email, club, title, ages,
  section, file upload, notes, share/private, credit, permission + no-children's-details ticks. No login needed. Tested: submissions
  email hello@ within a minute (Tally self email notifications on). Owner replies from hello@, then sends Claude the plan.
- Trial is ready to launch: WhatsApp message drafted with the Join link (?club=bhtfc#join) and #dugout. Welcome email: MailerLite "Welcome"
  workflow made (trigger: joins Website Sign-Ups) but not activated yet (MailerLite wouldn't allow it; maybe account approval or
  missing content). Optional: trial goes ahead without it. Later, when the owner decides: Clerk logins, then switch on SITE_FLAGS.members. Later: a Starter Pack PDF.

## Ideas agreed, not built yet

- Home page rework (LIVE since 25 Nov 2026, SITE_FLAGS.newHome = true): lean and benefit-led, five blocks: hero (tagline, bold benefit
  line, Find a session + Join free, big clip), three audience cards with ticks (Coaches green / Players orange / Parents cream),
  a quote, Join band with email box, footer. Copy must never suggest the coach isn't needed (owner rejected "We just play").
  Quote approved: "They've already seen the drill, so I spend my time coaching the detail, not explaining the set-up." (swap for
  a real Burgess Hill coach quote later). Benefit line chosen: "Less time explaining. More time coaching."
  Built as a preview (SITE_FLAGS.newHome = false; ?drafts shows it): hero keeps the moving clip; buttons Find a session / Join free;
  audience cards (Browse sessions scrolls to the section tiles; Practise at home opens Home Ground, which splits Minis / Juniors);
  "New to coaching?" card (LIVE, SITE_FLAGS.newCoachCard = true): "Your first season, sorted", cream with orange border,
  cards then sit 2 x 2 on a computer. Its button opens an age pop-up (LIVE, SITE_FLAGS.agePopup = true): "Which age group do you
  coach?" U6–U16 + All ages (slides up on phones, centred box on computers); picking one remembers the age and goes straight to #sessions:
  "Sessions for U9", every session from all three sections in the usual grid (pills, age line, Show more). Owner: jumping to the
  section tiles felt like nothing happened. Home tiles also read "Sessions for U9" with counts.
  the three Sessions tiles kept (route into sections); quote; Join band (email carries over to the Join page).
  Hides the USP cards, the Dugout promo box and "More from" tiles (still in the menu). Computer: benefit line on one line, sized to
  the tagline width. Phones: tagline bigger (stagger kept: owner likes it), order: tagline, benefit in a green pill (cream + orange words, two centred lines), the clip full width, then Find a session / Join free; the lede line is hidden on phones. (Owner felt option B read as "one long title".) Pill centred under the tagline (phone and computer).

- Warm & Ready (a warm-ups section, 4th tile) went live 9 Dec 2026, then was REMOVED 10 Dec at the owner's request: "most know warm ups for
  their teams, even if it's just playing a game". Don't suggest a warm-ups section again. Weave, Meet, Sprint stays in Attacking; the
  "Warm-ups" topic stays so Refine can find it. No "Warm up first" link on sessions.

- Installable web app (PWA) with clips saved for offline use at training; icons are ready. App stores later.
- Per-session link previews for WhatsApp.
