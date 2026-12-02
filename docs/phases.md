### Phase 1 – Create the Game Project and Foundation

Copy this complete prompt into Antigravity:

PHASE 1: CREATE THE FOUNDATION OF FLYING CARPET GAME

I want to create a complete 2D HTML5 fantasy game called "Flying Carpet" (Game ID: G0437).

Game details:
- Genre: Fantasy
- Difficulty: Easy, with gradual progression
- Game type: 2D browser game
- Technology: HTML, CSS, JavaScript, HTML5 Canvas
- Total levels planned: 5
- Development approach: Build the game step by step in 20 phases

GAME CONCEPT:
The player controls a magical flying carpet and travels through floating fantasy obstacle courses. The player will fly through clouds, floating islands, magical bridges, crystal caves, storm kingdoms, and a sky palace. The player must avoid obstacles, collect magical items, activate switches, and reach the exit portal of each level.

For this first phase, create only the project foundation. Do not create all 5 levels yet.

PROJECT REQUIREMENTS:

1. Create the following files:
   - index.html
   - style.css
   - game.js

2. Create a proper HTML5 game page.
   - Set the page title to Flying Carpet.
   - Add a Canvas element for gameplay.
   - Make the game canvas responsive.
   - Ensure the game fits properly inside the browser window.
   - Prevent unwanted page scrolling during gameplay.

3. Create the fantasy visual foundation.
   - Add a beautiful sky background.
   - Draw floating clouds.
   - Add distant floating islands.
   - Add subtle magical particles.
   - Use a colorful fantasy atmosphere.
   - Make the scene look like a real game environment, not a plain blank canvas.

4. Create the basic game engine.
   - Initialize the Canvas and its drawing context.
   - Create a game loop using requestAnimationFrame.
   - Separate the update logic from the rendering logic.
   - Use delta time for consistent movement and animation.
   - Handle browser resizing correctly.

5. Create the game state system.
   Add these states:
   - MENU
   - PLAYING
   - PAUSED
   - LEVEL_COMPLETE
   - GAME_OVER

   For now, create the state structure only. The complete menus and gameplay will be added in later phases.

6. Create a basic player object.
   - Add a magical flying carpet in the center of the screen.
   - Draw it using Canvas shapes or a suitable original sprite.
   - Add a gentle floating animation.
   - Give the player position, velocity, speed, health, lives, and energy properties.
   - Do not use a plain rectangle as the final carpet appearance.

7. Create basic keyboard input handling.
   - Arrow keys.
   - WASD keys.
   - Track which keys are pressed.
   - Make sure key inputs are released correctly.
   - Prevent arrow keys from scrolling the webpage during gameplay.

   Full movement physics will be implemented in Phase 3 and Phase 4.

8. Create basic collision system structure.
   - Add a reusable collision detection function.
   - Create a placeholder obstacle object.
   - Do not implement the complete obstacle gameplay yet.

9. Add basic development features.
   - Show a small FPS counter or performance display.
   - Add console error checking.
   - Keep the code clean and organized.
   - Use meaningful variable and function names.
   - Add comments explaining the main systems.

10. Make sure the project runs correctly.
   - Open index.html in the browser or use a simple local development server.
   - Check that the Canvas renders.
   - Check that the carpet appears.
   - Check that the background animation works.
   - Check that the keyboard input system detects keys.
   - Check that the browser console has no errors.

IMPORTANT:
Do not create a static screenshot.
Do not create only a landing page.
Do not use a video as gameplay.
Do not create all 5 levels in this phase.
Do not overwrite the project with a new version in future phases.

Create a real playable game foundation that can be expanded in the next 19 phases.

After completing Phase 1, test the project and report which files were created and whether the game runs successfully.

After Antigravity completes Phase 1, check that the game opens and displays the flying carpet with the animated fantasy background. Then proceed to Phase 2.


### Phase 2 – Create the Fantasy Main Menu

Copy and paste this prompt into Antigravity. It will build on your Phase 1 project and create a functional main menu for Flying Carpet.

PHASE 2: CREATE A BEAUTIFUL AND FUNCTIONAL FANTASY MAIN MENU

Continue developing my existing game project "Flying Carpet" (G0437).

IMPORTANT:
Phase 1 is already completed. Do not create a new project. Do not delete or replace the existing game foundation. Inspect the current files first and continue working with the existing index.html, style.css, and game.js.

The goal of this phase is to create a complete fantasy main menu that looks professional and works correctly.

GAME THEME:
Flying Carpet is a magical fantasy flying game. The player will control a flying carpet through floating obstacle courses across 5 levels.

MAIN MENU DESIGN:

Create a beautiful full-screen fantasy main menu with the following visual elements:

1. Background:
- A colorful fantasy sky.
- Large floating clouds.
- Distant floating islands.
- Magical mountains in the background.
- A beautiful floating palace in the distance.
- Gentle sunlight or magical glowing effects.
- Small floating magical particles.

2. Game title:
Display the title:

FLYING CARPET

Make the title large, attractive, and fantasy-themed. Use a suitable fantasy font if available. Add a subtle glowing or magical animation.

3. Flying carpet:
Display the magical flying carpet prominently in the main menu.
- Give it a gentle floating animation.
- Add a small magical trail.
- Make it visually attractive.
- Keep it clearly visible against the background.

4. Main menu buttons:
Create these buttons:

PLAY
LEVEL SELECT
INSTRUCTIONS
SOUND ON / SOUND OFF

Button design:
- Fantasy-themed buttons.
- Rounded or decorative borders.
- Attractive colors.
- Clear readable text.
- Smooth hover animation.
- Smooth click animation.
- Visible focus state for keyboard accessibility.

FUNCTIONAL REQUIREMENTS:

PLAY BUTTON:
When the player clicks Play:
- Change the game state from MENU to PLAYING.
- Start the game.
- For now, start a simple temporary gameplay scene or use the existing gameplay foundation.
- Do not create the complete Level 1 yet. Level 1 will be developed in Phase 6.

LEVEL SELECT BUTTON:
When clicked:
- Open a level selection screen.
- Display 5 level cards.
- Level 1: Cloud Meadow.
- Level 2: Windy Sky Bridges.
- Level 3: Crystal Caverns.
- Level 4: Storm Kingdom.
- Level 5: The Sky Palace.

For this phase:
- Level 1 should be unlocked.
- Levels 2–5 should appear locked.
- Clicking a locked level should not start gameplay.
- Add a Back button to return to the main menu.

INSTRUCTIONS BUTTON:
When clicked, show a control guide.

Display:
- Arrow keys or WASD: Move the flying carpet.
- Avoid obstacles.
- Collect magical stars.
- Activate switches.
- Reach the exit portal.

Add a Back button to return to the main menu.

SOUND BUTTON:
Create a functional sound toggle.
- Show Sound On when audio is enabled.
- Show Sound Off when audio is disabled.
- Save the setting using localStorage.
- If no background music exists yet, create a basic placeholder audio system that can be expanded in Phase 16.
- Do not play audio automatically before the player interacts with the game.

GAME STATE REQUIREMENTS:

Use the existing game state system.

Add or update:
- MENU
- LEVEL_SELECT
- INSTRUCTIONS
- PLAYING

Ensure the menu screen is displayed when the game first loads.

The menu must not accidentally start gameplay when the player clicks outside the buttons.

ANIMATIONS:

Add:
- Slowly moving clouds.
- Floating carpet animation.
- Gentle magical particles.
- Button hover glow.
- Smooth screen transitions.
- A subtle title animation.

Keep the animations lightweight and optimized.

RESPONSIVE DESIGN:

Make the main menu work on:
- Desktop computers.
- Laptop screens.
- Tablets.
- Mobile browsers.

Ensure the buttons remain visible and usable on smaller screens.

CODE REQUIREMENTS:

- Modify the existing project files.
- Keep the game loop working.
- Keep the Canvas rendering system.
- Use reusable menu functions.
- Avoid unnecessary duplicated code.
- Keep the code easy to extend in later phases.
- Do not break the Phase 1 player or background systems.

TESTING:

After completing the menu:
1. Load the game in the browser.
2. Confirm the main menu appears.
3. Click Play and confirm the game state changes.
4. Open Level Select and confirm all 5 levels appear.
5. Confirm only Level 1 is unlocked.
6. Open Instructions and check the controls.
7. Toggle Sound On and Off.
8. Confirm the sound setting is saved after refreshing.
9. Confirm the Back buttons work.
10. Check that the browser console has no errors.

DELIVERABLE:
A fully functional fantasy main menu integrated into the existing Flying Carpet game project.

Do not stop after designing the menu. Implement the actual buttons, state transitions, animations, and interactions.

After Phase 2: Your game should open with a fantasy main menu. The Play button should lead into the game, and Level Select, Instructions, and Sound should all work.



### Phase 3 – Create the Magical Flying Carpet Player

This phase creates your actual player character and flying controls. The carpet should look magical, move smoothly, and become the main character used throughout all 5 levels.

Copy and paste this prompt into Antigravity:

PHASE 3: CREATE THE MAGICAL FLYING CARPET PLAYER CHARACTER

Continue developing my existing game project "Flying Carpet" (G0437).

Phase 1 and Phase 2 are already completed. Inspect the existing project files and continue from the current code.

IMPORTANT:
Do not create a new project.
Do not delete the main menu.
Do not remove the fantasy background.
Do not replace the existing game engine.
Preserve all working features from previous phases.

GOAL:
Create a beautiful, animated, controllable magical flying carpet that acts as the main player character throughout the entire game.

PLAYER DESIGN:

Create a detailed magical flying carpet.

Visual appearance:
- A rectangular woven carpet with slightly curved or waving edges.
- Beautiful fantasy patterns.
- Decorative golden borders.
- Rich red, purple, blue, or other fantasy colors.
- A small magical glow around the carpet.
- A gentle floating animation.
- A subtle magical particle trail.

The carpet should look like a flying fantasy object, not a plain rectangle.

If suitable original image assets are available, use them. Otherwise, draw the carpet using HTML5 Canvas shapes, gradients, patterns, and decorative details.

Keep the carpet visually attractive and clearly visible against the sky background.

PLAYER OBJECT:

Create or update a reusable player object with these properties:

- x: horizontal position.
- y: vertical position.
- width and height.
- velocityX.
- velocityY.
- speed.
- acceleration.
- health.
- lives.
- energy.
- rotation or tilt.
- animation time.
- floating animation value.
- player state.

The player object must be reusable in all 5 levels.

BASIC CONTROLS:

Implement the following keyboard controls:

Arrow Up or W:
Move upward.

Arrow Down or S:
Move downward.

Arrow Left or A:
Move left.

Arrow Right or D:
Move right.

Requirements:
- The carpet must move in all four directions.
- Movement must be smooth.
- The player should not teleport.
- The carpet should not move uncontrollably.
- The carpet should stop or slow down when the player releases the keys.
- Support diagonal movement.
- Prevent diagonal movement from being faster than normal movement.
- Prevent the carpet from leaving the playable screen.

PLAYER ANIMATION:

Add a smooth flying animation.

When moving:
- Slightly tilt the carpet in the direction of movement.
- Add a small movement animation.
- Create a subtle magical trail.
- Add a gentle floating effect.

When idle:
- The carpet should gently float up and down.
- The carpet should remain visually alive.
- Add a subtle waving or bending effect to the carpet edges.

Do not make the animation too exaggerated.

INPUT SYSTEM:

Use the existing keyboard input system from Phase 1.

Ensure:
- Keydown events work correctly.
- Keyup events release movement correctly.
- Multiple keys can be pressed together.
- Arrow keys do not scroll the webpage during gameplay.
- Input works only when the game is in the PLAYING state.
- Menu buttons remain usable.
- Pressing keys in the menu does not accidentally move the carpet.

PLAYER BOUNDARIES:

Keep the carpet inside the playable area.

When the player reaches the screen edge:
- Prevent movement outside the canvas.
- Keep the carpet fully visible.
- Avoid clipping the carpet outside the screen.

Do not allow the player to fly outside the game world.

GAME INTEGRATION:

Integrate the carpet into the existing game loop.

The player should:
- Update its position during the update function.
- Render during the rendering function.
- Use the current game state.
- Appear when gameplay begins.
- Remain compatible with the existing main menu.
- Be reusable in future levels.

If the current Play button starts a temporary gameplay scene, use that scene to test the carpet.

Do not create the complete Level 1 in this phase.

CODE QUALITY:

- Keep player logic separate from menu logic.
- Use reusable player update and render functions.
- Avoid duplicated movement code.
- Use delta time for movement and animation.
- Keep the code readable.
- Add comments for important player functions.

TESTING:

After implementing the flying carpet:

1. Open the game in the browser.
2. Confirm the carpet appears during gameplay.
3. Press Arrow Up and verify upward movement.
4. Press Arrow Down and verify downward movement.
5. Press Arrow Left and verify left movement.
6. Press Arrow Right and verify right movement.
7. Test WASD controls.
8. Test diagonal movement.
9. Release the keys and confirm the carpet slows down or stops.
10. Confirm the carpet cannot leave the screen.
11. Confirm the carpet animation works.
12. Confirm the main menu still works.
13. Confirm there are no browser console errors.

DELIVERABLE:

A working magical flying carpet player character with smooth movement, fantasy appearance, animation, and proper integration into the existing Flying Carpet game.

Do not create a static image of the carpet. The carpet must be a real controllable player object in the game.

### Expected result after Phase 3

You should be able to press Play and control your magical carpet using the arrow keys or WASD. The carpet should float, tilt slightly while moving, and stay inside the game screen.

Phase 4 will improve the flying physics, acceleration, momentum, and obstacle collision system.



### Phase 4 – Flying Physics and Collision System

This phase makes your Flying Carpet game feel like a real flying game. The carpet will have smooth acceleration, momentum, air resistance, and proper collision detection with obstacles.

Copy and paste this complete prompt into Antigravity:

PHASE 4: IMPLEMENT ADVANCED FLYING PHYSICS AND COLLISION DETECTION

Continue developing my existing 2D HTML5 game "Flying Carpet" (G0437).

Phases 1, 2, and 3 are already completed. The project already contains the game foundation, fantasy main menu, and controllable magical flying carpet.

IMPORTANT:
- Continue from the existing project.
- Inspect the current player movement code before making changes.
- Do not create a new project.
- Do not delete the main menu.
- Do not replace the existing carpet with a different character.
- Do not remove working keyboard controls.
- Improve the existing movement system instead of creating duplicate movement logic.
- Preserve all features from previous phases.

MAIN OBJECTIVE:

Create a smooth and realistic-feeling magical flying system suitable for a 2D fantasy obstacle-course game.

The carpet should feel like it is flying through the air rather than moving like a rigid object on the ground.

PART 1: ACCELERATION AND MOVEMENT PHYSICS

Implement a complete flying physics system.

The carpet must have:
- Horizontal velocity.
- Vertical velocity.
- Acceleration.
- Maximum speed.
- Air resistance.
- Friction or deceleration.
- Momentum.

Movement behavior:

When the player presses a direction:
- Apply acceleration in that direction.
- Gradually increase the carpet's speed.
- Prevent instant movement at maximum speed.

When the player releases the direction:
- Gradually reduce the velocity.
- Allow the carpet to glide slightly.
- Eventually bring the carpet to a stop.

When the player changes direction:
- Reduce the previous momentum.
- Smoothly accelerate in the new direction.
- Avoid sudden or unrealistic movement.

Use delta time so the physics remain consistent on different frame rates.

PART 2: DIAGONAL MOVEMENT

Allow the player to fly diagonally.

Examples:
- Up + Right.
- Up + Left.
- Down + Right.
- Down + Left.

Normalize diagonal movement so it does not become faster than horizontal or vertical movement.

The carpet must remain responsive when multiple keys are pressed together.

PART 3: CARPET TILT AND FLYING ANIMATION

Improve the flying animation using the physics system.

When moving right:
- Tilt the carpet slightly clockwise.

When moving left:
- Tilt the carpet slightly counterclockwise.

When moving upward:
- Add a subtle upward flying pose.

When moving downward:
- Add a subtle downward flying pose.

When stopping:
- Smoothly return the carpet to its neutral flying angle.

Use interpolation or smooth rotation so the carpet does not suddenly rotate.

Keep the carpet's visual rotation separate from its collision shape.

PART 4: MAGICAL AIR RESISTANCE

Add a simple air resistance system.

Requirements:
- The carpet should gradually lose speed when no direction is pressed.
- Movement should feel smooth and controlled.
- The carpet should not continue moving forever.
- Air resistance should not make controls feel unresponsive.

Allow the player to glide for a short distance after releasing movement keys.

PART 5: PLAY AREA BOUNDARIES

Create a proper playable boundary system.

The carpet must remain inside the playable game area.

Requirements:
- Prevent the carpet from leaving the canvas.
- Keep the complete carpet visible.
- Stop outward velocity when the carpet reaches a boundary.
- Avoid the carpet getting stuck at screen edges.
- Ensure boundaries work after the browser is resized.

Use the actual carpet dimensions when calculating boundaries.

PART 6: COLLISION DETECTION SYSTEM

Create a reusable collision detection system.

Implement collision detection between:
- The flying carpet and solid obstacles.
- The flying carpet and dangerous hazards.
- The flying carpet and collectible objects.
- The flying carpet and environmental switches.

For this phase, use simple placeholder obstacles to test the collision system.

Use an appropriate collision method such as:
- Axis-aligned bounding boxes for simple obstacles.
- Circle collision for round collectibles.
- A smaller collision box for the carpet if necessary.

The carpet's visual rotation should not cause incorrect collision behavior.

PART 7: SOLID OBSTACLE COLLISION

Create solid obstacle behavior.

When the carpet collides with a solid obstacle:
- Prevent it from passing through the obstacle.
- Correct the carpet's position.
- Stop or reduce the velocity toward the obstacle.
- Allow the player to move away from the obstacle.

The collision response must not cause the carpet to become permanently stuck.

PART 8: HAZARD DAMAGE SYSTEM

Create the foundation for dangerous obstacle collisions.

When the carpet touches a hazard:
- Reduce player health.
- Trigger a damage animation.
- Display a brief visual flash.
- Apply a short invulnerability period.
- Prevent continuous damage every frame during the invulnerability period.

Use the existing player health property.

Do not create a separate health system if one already exists.

PART 9: COLLISION FEEDBACK

Add clear visual feedback when collisions occur.

For solid obstacles:
- Add a small impact effect.
- Slightly reduce movement speed if appropriate.

For hazards:
- Flash the carpet briefly.
- Display a small damage effect.
- Update the health value.

Keep effects lightweight and visually attractive.

PART 10: DEBUGGING TOOLS

Create an optional collision debugging mode.

When enabled:
- Show the carpet collision box.
- Show obstacle collision boxes.
- Display velocity vectors.
- Display current speed.
- Display collision information.

Allow the debug mode to be enabled using a development key such as F3.

The debug display must be disabled during normal gameplay.

PART 11: GAME LOOP INTEGRATION

Integrate the physics and collision system into the existing game loop.

Recommended update order:
1. Read player input.
2. Calculate acceleration.
3. Update velocity.
4. Apply air resistance.
5. Update player position.
6. Check boundaries.
7. Detect obstacle collisions.
8. Resolve solid collisions.
9. Apply hazard damage.
10. Update animations.
11. Render the game.

Avoid updating physics more than once per frame.

Ensure paused gameplay does not continue updating physics.

PART 12: PERFORMANCE AND STABILITY

Make the physics system efficient.

Requirements:
- Avoid unnecessary object creation every frame.
- Use reusable collision functions.
- Keep the movement smooth.
- Prevent NaN or invalid velocity values.
- Prevent the player from moving through obstacles at high speed.
- If necessary, use substeps or swept collision checks for fast movement.

PART 13: TESTING

Test the following:

1. The carpet accelerates smoothly.
2. The carpet slows down after releasing keys.
3. The carpet glides slightly.
4. Diagonal movement is normalized.
5. The carpet rotates smoothly.
6. The carpet cannot leave the screen.
7. Solid obstacles block the carpet.
8. The player can move away after hitting an obstacle.
9. Hazard collisions reduce health.
10. Invulnerability prevents repeated damage.
11. Collision boxes match the gameplay properly.
12. The debug mode works.
13. The main menu remains functional.
14. The game pauses correctly.
15. No browser console errors occur.

DELIVERABLE:

A complete flying physics and collision system integrated into the existing Flying Carpet game.

The carpet must feel smooth, responsive, and enjoyable to control.

Do not create a static demonstration. Implement the actual physics and collision behavior in the game.

### Expected result after Phase 4

Your flying carpet should now:

* Accelerate smoothly instead of moving instantly.

* Glide briefly after releasing the controls.

* Tilt naturally while flying.

* Collide with obstacles instead of passing through them.

* Lose health when touching hazards.

* Stay inside the game boundaries.

After this phase, your game will have the main movement and physics foundation needed to create the obstacle courses in the upcoming levels.



### Phase 5 – Create the Game HUD and Gameplay Interface

This phase creates the in-game interface for your Flying Carpet game. The player will be able to see their score, health, lives, timer, energy, collectibles, and level progress while playing.

Copy and paste this complete prompt into Antigravity:

PHASE 5: CREATE A COMPLETE GAME HUD AND GAMEPLAY INTERFACE

Continue developing my existing game project "Flying Carpet" (G0437).

Phases 1–4 are completed. The game already has:
- HTML5 Canvas game foundation.
- Fantasy main menu.
- Magical flying carpet player.
- Keyboard controls.
- Flying physics.
- Collision detection.
- Basic player health and lives properties.

IMPORTANT:
Inspect the existing project before making changes.
Continue using the existing code.
Do not create a new project.
Do not delete working features.
Do not replace the flying carpet.
Do not create duplicate player health or physics systems.
Keep all previous phases working.

MAIN OBJECTIVE:

Create a beautiful, functional fantasy-themed Heads-Up Display (HUD) for gameplay.

The HUD must display important player information clearly without covering the main obstacle course.

PART 1: CREATE THE GAME HUD DESIGN

Create a fantasy-themed HUD using HTML/CSS or Canvas, whichever fits the existing project architecture.

Visual style:
- Magical fantasy theme.
- Semi-transparent panels.
- Decorative borders.
- Clear icons.
- Soft glowing effects.
- Readable text.
- Smooth transitions.

Keep the HUD clean and professional.

Do not make the interface too large or distracting.

PART 2: DISPLAY THE CURRENT LEVEL

Show the current level number and level name.

Example:
LEVEL 1
CLOUD MEADOW

The level name should update automatically when the player enters a different level.

Use a reusable level information system so all 5 levels can display their own names.

PART 3: CREATE THE SCORE DISPLAY

Display the player's current score.

Requirements:
- Start the score at zero when beginning a new level.
- Increase the score when collecting stars and gems.
- Update the score immediately.
- Use a smooth score animation when the score increases.
- Prevent the same collectible from increasing the score more than once.

Create a reusable score update function.

For now, create the score system foundation. Collectibles will be fully implemented in a later phase.

PART 4: CREATE THE HEALTH DISPLAY

Display player health using a visual health bar.

Requirements:
- Show current health.
- Show maximum health.
- Update the bar when the player takes damage.
- Use a smooth health bar animation.
- Change the bar appearance when health is low.
- Display a clear warning when health becomes critical.

Connect the HUD to the existing player health property.

Do not create a separate health value.

PART 5: CREATE THE LIVES DISPLAY

Display the player's remaining lives.

Use small fantasy heart icons or another suitable visual indicator.

Requirements:
- Show 3 lives at the beginning of a level.
- Update the display when a life is lost.
- Animate the lost life indicator.
- Do not allow lives to become negative.
- Connect to the existing player lives property.

PART 6: CREATE THE TIMER

Add a level timer.

Requirements:
- Display elapsed time or remaining time.
- Use a readable format such as 02:35.
- Update smoothly.
- Pause when the game is paused.
- Reset correctly when restarting a level.
- Do not continue counting while the player is in the main menu.

Use the timer system consistently across all levels.

If a countdown timer is used, display a warning when time is running low.

PART 7: CREATE THE MAGICAL ENERGY METER

Display a magical energy bar.

The energy meter will later be used for special abilities and environmental mechanisms.

Requirements:
- Display current energy.
- Display maximum energy.
- Update the bar dynamically.
- Add a glowing effect.
- Show a low-energy warning.

Connect the HUD to the existing player energy property.

Do not implement complex energy abilities yet.

PART 8: CREATE THE COLLECTIBLE COUNTER

Create a collectible counter.

Display:
- Magical stars collected.
- Crystal gems collected.
- Required collectibles for the current level.

Example:
STARS: 2 / 5

Requirements:
- Update the counter when an item is collected.
- Use clear collectible icons.
- Animate the counter when it changes.
- Keep the display ready for the collectible system in Phase 11.

PART 9: CREATE THE LEVEL PROGRESS INDICATOR

Add a progress indicator showing how far the player has progressed toward the exit.

Requirements:
- Display a progress bar.
- Update progress as the player moves through the level.
- Show the exit portal symbol at the end.
- Use the current level's route or objective data.
- Avoid showing incorrect progress if the level has no defined route yet.

Create a reusable progress system that can work with all 5 levels.

PART 10: ADD THE PAUSE BUTTON

Create a visible pause button in the gameplay HUD.

When clicked:
- Change the game state to PAUSED.
- Stop player movement.
- Stop obstacle movement.
- Stop timers.
- Stop physics updates.
- Display a pause overlay.

The complete pause menu will be developed in Phase 18.

For now, create a functional pause overlay with:
- Resume button.
- Restart Level button.
- Main Menu button.

Ensure these buttons work with the existing game state system.

PART 11: ADD THE RESTART BUTTON

Create a restart level button.

When clicked:
- Reset the current level.
- Reset the player's position.
- Reset health and lives according to the current level rules.
- Reset the timer.
- Reset the level score if required.
- Reset temporary obstacles and switches.

Do not reset the player's permanent unlocked-level progress.

Use a reusable restartLevel() function.

PART 12: CREATE THE OBJECTIVE DISPLAY

Add a small objective panel.

Display the current level objective.

Example:
OBJECTIVE:
Collect 3 magical stars and reach the portal.

Requirements:
- The objective should update for each level.
- Keep the text short and readable.
- Display objective progress when possible.
- Do not cover the player's flying path.

For now, create a basic objective system that can be expanded in later phases.

PART 13: RESPONSIVE HUD DESIGN

Make the HUD work correctly on:
- Desktop.
- Laptop.
- Tablet.
- Mobile browsers.

Requirements:
- Keep the HUD within the game area.
- Avoid overlapping important gameplay elements.
- Scale text appropriately.
- Make buttons easy to click.
- Use a compact layout on smaller screens.

PART 14: HUD DATA INTEGRATION

Connect every HUD element to the existing game data.

Use the existing:
- Player score.
- Player health.
- Player lives.
- Player energy.
- Current level.
- Timer.
- Collectible data.
- Game state.

Avoid hardcoded values that do not update.

Create reusable functions such as:
- updateHUD()
- updateScoreDisplay()
- updateHealthDisplay()
- updateLivesDisplay()
- updateTimerDisplay()
- updateEnergyDisplay()
- updateProgressDisplay()

Use appropriate function names if the current project has a different naming structure.

PART 15: TESTING

Test the following:

1. HUD appears during gameplay.
2. HUD does not appear over the main menu unnecessarily.
3. Level name displays correctly.
4. Score updates correctly.
5. Health bar updates after damage.
6. Lives update after losing a life.
7. Timer works correctly.
8. Timer pauses when gameplay is paused.
9. Energy meter updates correctly.
10. Collectible counter displays correctly.
11. Progress bar updates correctly.
12. Pause button works.
13. Resume button works.
14. Restart button works.
15. Main Menu button works.
16. HUD remains readable after resizing the browser.
17. No browser console errors occur.

DELIVERABLE:

A complete fantasy-themed gameplay HUD integrated into the existing Flying Carpet game.

The interface must be functional and connected to the actual game data, not just a decorative screenshot.

### Expected result after Phase 5

Your game should now have a proper gameplay interface displaying the player's score, health, lives, timer, energy, collectibles, and progress.

The next phase will create your first real playable level: Level 1 – Cloud Meadow, with floating islands, stars, obstacles, and an exit portal.



### Phase 5 – Create the Game HUD and Gameplay Interface

This phase creates the in-game interface for your Flying Carpet game. The player will be able to see their score, health, lives, timer, energy, collectibles, and level progress while playing.

Copy and paste this complete prompt into Antigravity:

PHASE 5: CREATE A COMPLETE GAME HUD AND GAMEPLAY INTERFACE

Continue developing my existing game project "Flying Carpet" (G0437).

Phases 1–4 are completed. The game already has:
- HTML5 Canvas game foundation.
- Fantasy main menu.
- Magical flying carpet player.
- Keyboard controls.
- Flying physics.
- Collision detection.
- Basic player health and lives properties.

IMPORTANT:
Inspect the existing project before making changes.
Continue using the existing code.
Do not create a new project.
Do not delete working features.
Do not replace the flying carpet.
Do not create duplicate player health or physics systems.
Keep all previous phases working.

MAIN OBJECTIVE:

Create a beautiful, functional fantasy-themed Heads-Up Display (HUD) for gameplay.

The HUD must display important player information clearly without covering the main obstacle course.

PART 1: CREATE THE GAME HUD DESIGN

Create a fantasy-themed HUD using HTML/CSS or Canvas, whichever fits the existing project architecture.

Visual style:
- Magical fantasy theme.
- Semi-transparent panels.
- Decorative borders.
- Clear icons.
- Soft glowing effects.
- Readable text.
- Smooth transitions.

Keep the HUD clean and professional.

Do not make the interface too large or distracting.

PART 2: DISPLAY THE CURRENT LEVEL

Show the current level number and level name.

Example:
LEVEL 1
CLOUD MEADOW

The level name should update automatically when the player enters a different level.

Use a reusable level information system so all 5 levels can display their own names.

PART 3: CREATE THE SCORE DISPLAY

Display the player's current score.

Requirements:
- Start the score at zero when beginning a new level.
- Increase the score when collecting stars and gems.
- Update the score immediately.
- Use a smooth score animation when the score increases.
- Prevent the same collectible from increasing the score more than once.

Create a reusable score update function.

For now, create the score system foundation. Collectibles will be fully implemented in a later phase.

PART 4: CREATE THE HEALTH DISPLAY

Display player health using a visual health bar.

Requirements:
- Show current health.
- Show maximum health.
- Update the bar when the player takes damage.
- Use a smooth health bar animation.
- Change the bar appearance when health is low.
- Display a clear warning when health becomes critical.

Connect the HUD to the existing player health property.

Do not create a separate health value.

PART 5: CREATE THE LIVES DISPLAY

Display the player's remaining lives.

Use small fantasy heart icons or another suitable visual indicator.

Requirements:
- Show 3 lives at the beginning of a level.
- Update the display when a life is lost.
- Animate the lost life indicator.
- Do not allow lives to become negative.
- Connect to the existing player lives property.

PART 6: CREATE THE TIMER

Add a level timer.

Requirements:
- Display elapsed time or remaining time.
- Use a readable format such as 02:35.
- Update smoothly.
- Pause when the game is paused.
- Reset correctly when restarting a level.
- Do not continue counting while the player is in the main menu.

Use the timer system consistently across all levels.

If a countdown timer is used, display a warning when time is running low.

PART 7: CREATE THE MAGICAL ENERGY METER

Display a magical energy bar.

The energy meter will later be used for special abilities and environmental mechanisms.

Requirements:
- Display current energy.
- Display maximum energy.
- Update the bar dynamically.
- Add a glowing effect.
- Show a low-energy warning.

Connect the HUD to the existing player energy property.

Do not implement complex energy abilities yet.

PART 8: CREATE THE COLLECTIBLE COUNTER

Create a collectible counter.

Display:
- Magical stars collected.
- Crystal gems collected.
- Required collectibles for the current level.

Example:
STARS: 2 / 5

Requirements:
- Update the counter when an item is collected.
- Use clear collectible icons.
- Animate the counter when it changes.
- Keep the display ready for the collectible system in Phase 11.

PART 9: CREATE THE LEVEL PROGRESS INDICATOR

Add a progress indicator showing how far the player has progressed toward the exit.

Requirements:
- Display a progress bar.
- Update progress as the player moves through the level.
- Show the exit portal symbol at the end.
- Use the current level's route or objective data.
- Avoid showing incorrect progress if the level has no defined route yet.

Create a reusable progress system that can work with all 5 levels.

PART 10: ADD THE PAUSE BUTTON

Create a visible pause button in the gameplay HUD.

When clicked:
- Change the game state to PAUSED.
- Stop player movement.
- Stop obstacle movement.
- Stop timers.
- Stop physics updates.
- Display a pause overlay.

The complete pause menu will be developed in Phase 18.

For now, create a functional pause overlay with:
- Resume button.
- Restart Level button.
- Main Menu button.

Ensure these buttons work with the existing game state system.

PART 11: ADD THE RESTART BUTTON

Create a restart level button.

When clicked:
- Reset the current level.
- Reset the player's position.
- Reset health and lives according to the current level rules.
- Reset the timer.
- Reset the level score if required.
- Reset temporary obstacles and switches.

Do not reset the player's permanent unlocked-level progress.

Use a reusable restartLevel() function.

PART 12: CREATE THE OBJECTIVE DISPLAY

Add a small objective panel.

Display the current level objective.

Example:
OBJECTIVE:
Collect 3 magical stars and reach the portal.

Requirements:
- The objective should update for each level.
- Keep the text short and readable.
- Display objective progress when possible.
- Do not cover the player's flying path.

For now, create a basic objective system that can be expanded in later phases.

PART 13: RESPONSIVE HUD DESIGN

Make the HUD work correctly on:
- Desktop.
- Laptop.
- Tablet.
- Mobile browsers.

Requirements:
- Keep the HUD within the game area.
- Avoid overlapping important gameplay elements.
- Scale text appropriately.
- Make buttons easy to click.
- Use a compact layout on smaller screens.

PART 14: HUD DATA INTEGRATION

Connect every HUD element to the existing game data.

Use the existing:
- Player score.
- Player health.
- Player lives.
- Player energy.
- Current level.
- Timer.
- Collectible data.
- Game state.

Avoid hardcoded values that do not update.

Create reusable functions such as:
- updateHUD()
- updateScoreDisplay()
- updateHealthDisplay()
- updateLivesDisplay()
- updateTimerDisplay()
- updateEnergyDisplay()
- updateProgressDisplay()

Use appropriate function names if the current project has a different naming structure.

PART 15: TESTING

Test the following:

1. HUD appears during gameplay.
2. HUD does not appear over the main menu unnecessarily.
3. Level name displays correctly.
4. Score updates correctly.
5. Health bar updates after damage.
6. Lives update after losing a life.
7. Timer works correctly.
8. Timer pauses when gameplay is paused.
9. Energy meter updates correctly.
10. Collectible counter displays correctly.
11. Progress bar updates correctly.
12. Pause button works.
13. Resume button works.
14. Restart button works.
15. Main Menu button works.
16. HUD remains readable after resizing the browser.
17. No browser console errors occur.

DELIVERABLE:

A complete fantasy-themed gameplay HUD integrated into the existing Flying Carpet game.

The interface must be functional and connected to the actual game data, not just a decorative screenshot.

### Expected result after Phase 5

Your game should now have a proper gameplay interface displaying the player's score, health, lives, timer, energy, collectibles, and progress.

The next phase will create your first real playable level: Level 1 – Cloud Meadow, with floating islands, stars, obstacles, and an exit portal.



### Phase 6 – Level 1: Cloud Meadow

This phase creates your first complete playable level in Flying Carpet. The player will fly through a peaceful fantasy sky, learn the controls, collect magical stars, avoid floating obstacles, and reach the exit portal.

The level should feel like a real game stage with a beginning, an objective, a route, and a victory screen.

PHASE 6: CREATE LEVEL 1 – CLOUD MEADOW

Continue developing my existing game project "Flying Carpet" (G0437).

Phases 1–5 are already completed. The project contains the game foundation, main menu, flying carpet player, movement physics, collision system, and gameplay HUD.

IMPORTANT:
- Continue using the existing project.
- Do not create a new project.
- Do not delete or replace previous features.
- Do not recreate the player or HUD.
- Integrate this level into the existing game.
- Use the current game state system.
- Keep the original Flying Carpet game concept.

MAIN OBJECTIVE:

Create the first complete playable level called "Cloud Meadow".

This is the beginner tutorial level. It should introduce the player to flying, collecting stars, avoiding obstacles, and reaching the exit portal.

The level must be fully playable and completable.

PART 1: CREATE THE CLOUD MEADOW ENVIRONMENT

Design a beautiful fantasy environment.

Background:
- Bright blue sky.
- Soft white clouds.
- Distant floating islands.
- Green floating platforms.
- Magical mountains in the distance.
- Gentle sunlight.
- Small floating particles.

Use multiple background layers to create depth.

Add subtle parallax movement if supported by the existing camera system.

The environment should feel peaceful, magical, and welcoming.

Use Canvas drawing or suitable game assets. Do not use a static screenshot as the entire background if animated elements can be created.

PART 2: CREATE THE LEVEL LAYOUT

Create a complete obstacle course inside the game world.

The level should include:
- A starting platform.
- A clear flying route.
- Several floating islands.
- Safe areas for practicing movement.
- Small gaps between platforms.
- Floating rocks.
- Simple obstacles.
- A final exit area.

Keep the course suitable for beginners.

Use the existing single-screen game layout if the project is designed around a single-screen Canvas. If a scrolling world already exists, create a short horizontal course with a smooth camera.

Do not change the game's architecture unnecessarily.

Make sure the starting position and exit portal are placed correctly.

PART 3: CREATE THE LEVEL START SEQUENCE

When the player starts Level 1:

1. Display the level name "Cloud Meadow".
2. Show a short level introduction.
3. Display the objective.
4. Place the flying carpet at the starting position.
5. Start the level timer.
6. Begin gameplay after the introduction.

Introduction text:

"Welcome to Cloud Meadow! Learn to fly your magical carpet, collect stars, and reach the portal."

Keep the introduction short and attractive.

Allow the player to dismiss it or begin automatically after a few seconds.

PART 4: CREATE THE TUTORIAL SYSTEM

Create a simple tutorial system for Level 1.

Tutorial steps:

Step 1:
Display "Use Arrow Keys or WASD to fly."

Step 2:
Display "Fly through the sky and explore the floating islands."

Step 3:
Display "Collect magical stars to increase your score."

Step 4:
Display "Avoid floating rocks and dangerous obstacles."

Step 5:
Display "Reach the glowing portal to complete the level."

Show tutorial messages at appropriate moments.

Do not display all instructions at once.

Make sure tutorial messages do not block the player's controls or cover important obstacles.

Allow the player to dismiss tutorial messages.

PART 5: CREATE MAGICAL STAR COLLECTIBLES

Place 5 magical stars throughout Cloud Meadow.

Requirements:
- Stars should glow.
- Stars should rotate or float gently.
- Stars should have a visible collection animation.
- Stars should disappear when collected.
- Each star should increase the player's score.
- Each star should update the HUD counter.
- Each star should play a collection sound if the audio system exists.

Use the existing collectible or collision system if available.

Do not create duplicate collectible logic.

Make the stars easy to see and reachable.

PART 6: CREATE BEGINNER OBSTACLES

Add simple obstacles.

Obstacle examples:
- Floating rocks.
- Small cloud barriers.
- Stationary magical crystals.
- Wide gaps between floating islands.

Requirements:
- Obstacles must have proper collision detection.
- The player must be able to fly around them.
- Avoid placing obstacles directly on the starting position.
- Avoid creating impossible routes.
- Keep obstacle placement beginner-friendly.

Use the existing collision system from Phase 4.

PART 7: CREATE THE EXIT PORTAL

Create a large glowing magical portal at the end of the level.

Portal appearance:
- Circular or oval magical ring.
- Blue, purple, or golden glow.
- Animated particles.
- Rotating magical symbols.
- A clearly visible entrance.

Portal behavior:
- Remain inactive until the player collects at least 3 stars.
- Display a message showing how many stars are still required.
- Activate when the required stars are collected.
- Allow the player to enter the portal by flying into it.
- Trigger level completion when the player touches the active portal.

Display the message:

"Collect 3 stars to activate the portal."

When activated, display:

"Portal activated! Fly into the portal."

The portal must be a real interactive gameplay object.

PART 8: CREATE LEVEL OBJECTIVES

The main objective is:

"Collect at least 3 magical stars and reach the exit portal."

Additional objectives:
- Collect all 5 stars.
- Avoid unnecessary damage.
- Complete the level efficiently.

Update the HUD objective panel.

Show objective progress such as:

Stars: 2 / 5
Portal: Locked

When 3 stars are collected:

Portal: Activated

When the player reaches the portal:

Level Complete

PART 9: CREATE LEVEL COMPLETION

When the player enters the exit portal:

- Stop player movement.
- Stop the level timer.
- Stop obstacle movement.
- Trigger a magical portal animation.
- Display the Level Complete screen.

Show:
- Level name.
- Score earned.
- Stars collected.
- Time taken.
- Health remaining.
- Completion medal.

Add buttons:
- Continue.
- Replay Level.
- Main Menu.

The Continue button should lead to the next level selection or progression screen.

Do not start Level 2 yet. Level 2 will be created in Phase 7.

PART 10: CREATE LEVEL FAILURE AND RESTART

If the player loses all lives:

- Stop gameplay.
- Display the Game Over screen.
- Show the player's score.
- Show the stars collected.
- Add a Retry button.
- Add a Main Menu button.

Retry must restart Cloud Meadow correctly.

Reset:
- Player position.
- Health.
- Lives.
- Timer.
- Temporary obstacles.
- Collectible states.
- Portal state.
- Level objective progress.

Do not reset permanent game progress or saved settings.

PART 11: LEVEL DESIGN AND BALANCING

Make Cloud Meadow easy and enjoyable.

Requirements:
- The player should have enough space to practice flying.
- Stars should be placed along a natural route.
- Obstacles should not require extremely precise movement.
- The exit should be easy to locate.
- The player should be able to complete the level without collecting all 5 stars.
- At least 3 stars must be required to activate the portal.

Do not make the level frustrating.

PART 12: INTEGRATE WITH THE EXISTING GAME SYSTEMS

Connect Cloud Meadow to:
- Existing player movement.
- Existing flying physics.
- Existing collision detection.
- Existing HUD.
- Existing score system.
- Existing health and lives.
- Existing timer.
- Existing game state system.
- Existing main menu.
- Existing level selection screen.

Set the current level data correctly.

Use reusable level initialization and cleanup functions.

Avoid hardcoding level-specific logic into the main game loop.

PART 13: TESTING

Test the complete level.

1. Start the game from the main menu.
2. Click Play.
3. Confirm Cloud Meadow loads.
4. Confirm the level introduction appears.
5. Confirm tutorial instructions work.
6. Confirm the carpet can fly around the level.
7. Confirm all 5 stars are visible.
8. Confirm stars can be collected.
9. Confirm the score updates.
10. Confirm the HUD updates.
11. Confirm obstacles cause correct collision behavior.
12. Confirm the portal remains locked before collecting 3 stars.
13. Confirm the portal activates after collecting 3 stars.
14. Confirm the player can enter the portal.
15. Confirm the Level Complete screen appears.
16. Confirm the Retry button works.
17. Confirm the Main Menu button works.
18. Confirm Game Over works.
19. Confirm the level can be completed from beginning to end.
20. Check the browser console for errors.

DELIVERABLE:

A complete playable Level 1 called Cloud Meadow.

The player must be able to start the level, learn the controls, fly through the fantasy obstacle course, collect magical stars, activate the portal, and complete the level.

Do not create only a background or a visual demonstration. Implement the actual level gameplay.

### Expected result after Phase 6

Your game will have its first real level:

* A fantasy sky environment.

* A flying obstacle course.

* 5 collectible magical stars.

* Beginner tutorial instructions.

* Floating rock obstacles.

* A portal that requires at least 3 stars.

* A working Level Complete screen.

After testing Cloud Meadow successfully, continue to Phase 7 – Windy Sky Bridges.



### Phase 7 – Windy Sky Bridges (Level 2)

This phase adds the second playable level to your Flying Carpet game. Copy and paste the complete prompt into Google Antigravity.

Continue developing my existing game project **G0437 – Flying Carpet**. This is **Phase 7: Windy Sky Bridges – Level 2**.

IMPORTANT:
- Do not create a new project.
- Do not delete, replace, or break any features from Phases 1–6.
- Keep the existing HTML, CSS, and JavaScript architecture.
- Reuse the existing player carpet, flying physics, collision system, HUD, score, health, timer, collectibles, level completion, pause menu, and save/unlock system.
- This must be a real playable game level, not a screenshot, mockup, or static background.
- Before changing code, inspect the existing project and understand how Level 1 works.

## 1. Create Level 2: Windy Sky Bridges

Create a new level called:

**Level 2 – Windy Sky Bridges**

Difficulty: Medium

Theme: A fantasy sky kingdom with floating stone bridges, tall clouds, distant mountains, ancient towers, and powerful magical wind currents.

The level should feel more challenging than Level 1, Cloud Meadow, but should still be fair and enjoyable.

## 2. Level layout

Create a complete playable obstacle course with:

- A starting floating island.
- Several narrow floating stone bridges.
- Gaps between bridges.
- Floating platforms at different heights.
- Moving platforms, if supported by the existing game architecture.
- Floating rocks and magical obstacles.
- Wind zones that push the carpet.
- Safe landing areas.
- A final platform containing the exit portal.

If the existing game uses a scrolling camera, create a longer horizontal level with smooth camera movement.

If the existing game uses a single-screen level, design the course to fit the current screen and architecture. Do not unnecessarily rebuild the camera system.

Make sure the player can actually reach every required platform and the exit.

## 3. Wind current gameplay mechanic

Add a new wind current system specifically for Level 2.

Create different wind zones:

- Gentle wind: slightly pushes the carpet.
- Strong wind: pushes the carpet more noticeably.
- Upward wind: lifts the carpet.
- Downward wind: pushes the carpet toward lower platforms.

Wind should affect the existing flying physics naturally.

Requirements:
- Wind must not instantly teleport the player.
- Wind should apply gradual force.
- The player must still be able to control the carpet.
- Wind direction should be visually understandable.
- Use animated wind particles, curved lines, or floating leaves to show wind direction.
- Add a subtle wind sound if the existing sound system supports it.

Display a small wind indicator on the HUD when the player enters a wind zone.

Do not make the wind so strong that the level becomes impossible.

## 4. Narrow bridge challenge

Create several narrow bridges that require careful flying.

The player should need to:
- Slow down before landing.
- Move carefully across narrow areas.
- Avoid falling through bridge gaps.
- Control the carpet when wind pushes sideways.
- Take off again after landing.

Use the existing collision system from Phase 4.

If the carpet touches a solid bridge, it should land or collide correctly according to the existing physics.

Do not make the bridges decorative only. They must participate in gameplay.

## 5. Collectible stars

Place **7 magical stars** throughout Level 2.

Make some stars easy to collect and others more challenging to reach.

Requirements:
- Reuse the existing collectible system from Level 1.
- Stars should glow, rotate, and float gently.
- When collected, update the score and HUD.
- Play the existing collection sound, if available.
- Add a small collection animation.
- Prevent a collected star from appearing again during the same attempt.

The player should need at least **5 stars** to unlock the exit portal.

Show the star requirement near the portal or in the HUD.

## 6. Obstacles and hazards

Add medium-difficulty obstacles such as:

- Floating rocks.
- Narrow bridge sections.
- Moving magical barriers.
- Small gaps between platforms.
- Wind pushing the player toward obstacles.
- Optional rotating magical obstacles, if they fit the existing collision system.

Use the existing hazard and health systems.

When the player hits a dangerous obstacle:
- Apply damage according to the existing rules.
- Show a clear damage effect.
- Do not repeatedly damage the player every frame while touching the same obstacle.
- Give the player a brief damage cooldown if the current system supports it.

Avoid unfair obstacle placement. The player must have enough space to react.

## 7. Level 2 exit portal

Create a magical portal at the end of the level.

The portal should:
- Be locked at the beginning.
- Require at least 5 of the 7 stars.
- Display the current star count.
- Glow and animate when unlocked.
- Trigger Level Complete when the player reaches it.

If the player has fewer than 5 stars, display a clear message such as:

“Collect 2 more stars to unlock the portal.”

Use the existing level completion system from Phase 6.

## 8. Level introduction

When Level 2 starts, display a short introduction:

**WINDY SKY BRIDGES**

“Strong winds sweep across the ancient sky bridges. Guide your carpet carefully, collect magical stars, and reach the portal.”

Show a short tutorial:
1. Fly carefully across the narrow bridges.
2. Watch the wind indicator.
3. Use the wind to help or resist your movement.
4. Collect at least 5 stars.
5. Reach the exit portal.

Allow the player to dismiss the tutorial and begin playing.

## 9. Level completion and rewards

When the player reaches the unlocked portal:

- Stop player movement.
- Stop the timer.
- Stop active hazards.
- Show the existing Level Complete screen.
- Display the level name.
- Display collected stars out of 7.
- Display score, completion time, and remaining health.
- Give a medal or rating based on performance, using the existing reward system.
- Unlock Level 3, Crystal Caverns, through the existing save/unlock system.

Buttons:
- Continue to Level 3
- Replay Level 2
- Main Menu

Do not create Level 3 gameplay in this phase.

## 10. Retry and save system

If the player loses all health or falls out of the level:

- Show the existing Game Over screen.
- Provide Retry and Main Menu buttons.
- Retry must reset the Level 2 player position, stars, timer, hazards, wind zones, and temporary score.
- Do not erase previously unlocked levels or permanent progress.
- Make sure Level 1 remains playable and its saved progress is preserved.

## 11. Visual design

Use a beautiful fantasy sky environment:

- Pale blue and deep blue sky.
- Large floating clouds.
- Ancient stone bridges.
- Floating islands.
- Distant mountains.
- Magical wind particles.
- Glowing collectible stars.
- Animated portal.

Use the existing drawing and animation style. Keep the game visually consistent with Level 1.

The environment must be rendered in the actual game using Canvas or the existing rendering system. Do not replace gameplay with a background image.

## 12. Integration and testing

After implementing Level 2, test the complete game:

- Main Menu still works.
- Level Select still works.
- Level 1 remains playable.
- Level 2 unlocks only when Level 1 is completed, according to the existing progression rules.
- Level 2 loads correctly.
- Wind zones affect the carpet.
- Narrow bridges and gaps work correctly.
- All 7 stars can be collected.
- The portal requires 5 stars.
- Health, score, timer, and HUD update correctly.
- Pause and resume work.
- Retry resets the level correctly.
- Level completion unlocks Level 3.
- No console errors occur.

Fix any bugs you find before finishing.

The final result must be a **fully playable Level 2**, integrated into my existing Flying Carpet game. Do not just create the level design or describe how it should work. Implement the actual gameplay and test it.

Expected result: Your game will have Level 1, Cloud Meadow, and Level 2, Windy Sky Bridges, with a new wind mechanic and a more challenging course. After Level 2 works correctly, continue to Phase 8 – Crystal Caverns (Level 3).



### Phase 8 – Crystal Caverns (Level 3)

Copy and paste this prompt into Google Antigravity after Phase 7 is completed and tested.

Continue developing my existing game project **G0437 – Flying Carpet**.

This is **Phase 8: Crystal Caverns – Level 3**.

IMPORTANT:
- Do not create a new project.
- Do not delete or break any features from Phases 1–7.
- Keep the existing HTML, CSS, JavaScript, and Canvas architecture.
- Reuse the existing carpet, flying physics, collision system, HUD, score, health, timer, collectibles, portal, pause menu, level completion, and save system.
- Inspect the existing project before making changes.
- Create a real playable level, not a screenshot or static mockup.

## 1. Create Level 3

Create a new level called:

**Level 3 – Crystal Caverns**

Difficulty: Hard

Theme: A magical underground cavern filled with glowing crystals, ancient ruins, floating platforms, and mysterious crystal formations.

Use a fantasy environment with:
- Deep blue and purple cave backgrounds.
- Glowing cyan and violet crystals.
- Floating stone platforms.
- Magical crystal particles.
- Underground waterfalls or glowing pools.
- Ancient cave structures.

Keep the player, platforms, and hazards clearly visible.

## 2. Level layout

Create a complete playable course containing:

- A safe starting platform.
- Narrow crystal passages.
- Floating crystal platforms.
- Gaps between platforms.
- Large crystal formations.
- Moving obstacles.
- Hidden collectible areas.
- Safe landing areas.
- A final platform with an exit portal.

If the existing game uses a scrolling camera, create a longer cavern route with smooth camera movement.

If it uses a single-screen layout, design the level to fit the existing architecture.

Do not unnecessarily rebuild the camera or movement system.

## 3. Crystal Energy mechanic

Add a new gameplay mechanic called **Crystal Energy**.

Place energy crystals throughout the cavern.

Requirements:
- Collecting energy crystals increases the Crystal Energy meter.
- Energy must have a maximum limit.
- Display the meter in the existing HUD.
- Show a glowing effect when energy is collected.
- Update the meter immediately.

Add a special ability called **Crystal Boost**.

When the player has enough energy, pressing Shift activates a short speed boost.

Crystal Boost should:
- Increase the carpet's speed temporarily.
- Create a glowing crystal trail.
- Consume energy.
- Have a short cooldown.
- Return the carpet to normal speed after the boost ends.

Display the ability status in the HUD.

If the existing project uses a different keyboard control system, integrate Crystal Boost with the existing controls instead of breaking them.

The ability should help the player but must not be required to complete the level.

## 4. Collectibles

Place **8 magical stars** throughout Level 3.

Also place **5 Crystal Energy pickups**.

Requirements:
- Reuse the existing collectible system.
- Stars should rotate and glow.
- Energy crystals should pulse with light.
- Add collection animations.
- Update score and HUD.
- Prevent collected items from appearing again during the same attempt.

Place collectibles along the main route and in optional challenging areas.

The player must collect at least **6 stars out of 8** to unlock the exit portal.

## 5. Obstacles and hazards

Add crystal-themed obstacles:

- Sharp crystal spikes.
- Large crystal formations.
- Moving crystal barriers.
- Rotating crystal obstacles.
- Narrow passages.
- Falling crystal fragments.

Use the existing collision and damage system.

Requirements:
- Obstacles must have real collision detection.
- Damage must not repeatedly occur every frame.
- Show a warning before falling crystal fragments appear.
- Give the player enough time to react.
- Make the obstacles challenging but fair.

Do not place obstacles so closely that the carpet cannot pass through.

## 6. Crystal switches and gates

Add **2 crystal gates** to the level.

Each gate must have a nearby crystal switch.

Gameplay:
- The gate blocks the player's path.
- The player activates the switch by touching it.
- The switch changes color when activated.
- The gate opens with a magical animation.
- The player can continue through the passage.

Reuse the existing switch and gate system if available.

If no system exists, create a reusable switch-and-gate system that can also be used in future levels.

Make sure both gates can be opened correctly.

## 7. Crystal energy zones

Add a few special crystal zones:

- Blue crystal zones restore a small amount of energy.
- Purple crystal zones temporarily slow the carpet.
- Green crystal zones provide brief protection.

Make each zone visually different.

Use the existing physics and status-effect systems wherever possible.

Do not make these effects confusing or impossible to control.

## 8. Exit portal

Create a large glowing magical portal at the end of Level 3.

The portal must:
- Start locked.
- Require at least 6 stars.
- Display the current star count.
- Glow brighter when unlocked.
- Activate when the player enters it.

If the player has not collected enough stars, display a message explaining how many more are required.

Reuse the existing Level Complete system from Phase 6.

## 9. Level introduction

When Level 3 starts, display:

**CRYSTAL CAVERNS**

“Deep beneath the sky kingdom lies a mysterious cavern filled with magical crystals. Explore the caves, collect crystal energy, open ancient gates, and find the exit portal.”

Show a short tutorial:

1. Fly carefully through the crystal passages.
2. Avoid sharp crystal obstacles.
3. Collect stars and Crystal Energy.
4. Use Crystal Boost when needed.
5. Activate crystal switches to open gates.
6. Collect at least 6 stars and reach the portal.

Allow the player to dismiss the tutorial and begin playing.

## 10. Level completion

When the player reaches the unlocked portal:

- Stop player movement.
- Stop the timer.
- Stop moving obstacles.
- Stop active hazards.
- Show the existing Level Complete screen.
- Display the level name.
- Display stars collected out of 8.
- Display score.
- Display completion time.
- Display remaining health.
- Display remaining Crystal Energy.
- Give a medal or rating using the existing reward system.

Unlock **Level 4 – Storm Kingdom** through the existing save and progression system.

Add these buttons:
- Continue to Level 4
- Replay Level 3
- Main Menu

Do not create Level 4 gameplay in this phase.

## 11. Game Over and retry

If the player loses all health or falls out of the level:

- Show the existing Game Over screen.
- Provide Retry and Main Menu buttons.
- Reset the player position.
- Reset stars and energy pickups.
- Reset crystal switches and gates.
- Reset moving obstacles.
- Reset timer and temporary score.
- Reset Crystal Energy to its starting value.

Do not erase permanent progress or previously unlocked levels.

## 12. Visual effects

Add crystal-themed effects:

- Glowing crystal particles.
- Floating light particles.
- Crystal sparkle effects.
- Magical energy trails.
- Animated crystal switches.
- Opening gate animation.
- Crystal Boost trail.
- Portal glow and rotation.

Use the existing Canvas rendering and animation system.

Keep the game smooth and avoid excessive particles.

Do not use a static background image as a replacement for the playable environment.

## 13. HUD and controls

Extend the existing HUD to display:

- Level 3 name.
- Score.
- Health.
- Lives.
- Timer.
- Stars collected out of 8.
- Crystal Energy meter.
- Crystal Boost availability.
- Gate status when relevant.

Keep the HUD readable and consistent with the previous levels.

Do not remove existing HUD information.

## 14. Integration and testing

Test the complete game after implementing Level 3.

Verify:
- Main Menu works.
- Level Select works.
- Level 1 remains playable.
- Level 2 remains playable.
- Level 3 unlocks according to the existing progression system.
- Crystal Caverns loads correctly.
- Crystal Energy pickups work.
- Crystal Boost activates and consumes energy.
- Crystal Boost cooldown works.
- All 8 stars can be collected.
- Both crystal gates can be opened.
- The portal requires 6 stars.
- Health, score, timer, and HUD update correctly.
- Pause and resume work.
- Retry resets the level correctly.
- Level completion unlocks Level 4.
- No console errors occur.

Fix any bugs found during testing.

The final result must be a **fully playable Level 3 – Crystal Caverns**, integrated into my existing Flying Carpet game.

Do not just create the level design or describe the features. Implement the actual gameplay, connect it to the existing systems, and test it.

Expected result: Your game will now have three playable levels:

* Level 1 – Cloud Meadow

* Level 2 – Windy Sky Bridges

* Level 3 – Crystal Caverns

After Phase 8 is completed and tested, continue with Phase 9 – Storm Kingdom (Level 4).



### Phase 9 – Storm Kingdom (Level 4)

This phase adds the fourth playable level to your Flying Carpet – G0437 game. Level 4 introduces storm clouds, lightning, strong winds, and more difficult flying challenges.

Copy and paste this complete prompt into Google Antigravity.

Continue developing my existing game project **G0437 – Flying Carpet**.

This is **Phase 9: Storm Kingdom – Level 4**.

IMPORTANT:
- Do not create a new project.
- Do not delete or break any features from Phases 1–8.
- Keep the existing HTML, CSS, JavaScript, Canvas, and game architecture.
- Reuse the existing flying carpet, physics, collision system, HUD, score, health, timer, collectibles, portal, pause menu, level completion, and save system.
- Inspect the existing project before making changes.
- Create a real playable level, not a screenshot, mockup, or static scene.

## 1. Create Level 4 – Storm Kingdom

Create a new level named:

**Level 4 – Storm Kingdom**

Difficulty: Very Hard

Theme: A mysterious kingdom floating inside a powerful magical storm.

Create a fantasy environment containing:
- Dark storm clouds.
- Floating castles and towers.
- Lightning in the distant sky.
- Rain and storm particles.
- Floating stone platforms.
- Magical storm energy.
- Dark blue and purple skies.
- Glowing platforms and magical structures.

Keep the player and obstacles visible even in the dark environment.

## 2. Level layout

Create a complete playable obstacle course containing:

- A safe starting platform.
- Floating castle platforms.
- Narrow bridges.
- Large gaps between platforms.
- Moving platforms.
- Dangerous storm zones.
- Floating rocks.
- Lightning hazard areas.
- Safe landing areas.
- A final platform with an exit portal.

If the existing game uses a scrolling camera, create a longer storm route with smooth camera movement.

If it uses a single-screen layout, design the course to fit the existing architecture.

Do not unnecessarily rebuild the camera or movement system.

Make sure the player can reach the required collectibles and exit.

## 3. Storm wind mechanic

Add stronger wind currents than those in Level 2.

Create different storm wind zones:

- Strong horizontal wind.
- Upward wind.
- Downward wind.
- Sudden gusts.

Requirements:
- Wind must apply gradual force to the carpet.
- The player must still be able to control the carpet.
- Wind direction must be visually clear.
- Use animated wind particles, curved lines, or debris.
- Show the wind direction in the HUD.
- Reuse the existing wind system from Phase 7.

Sudden gusts should be telegraphed with a visual warning before they affect the player.

Do not make the wind instantly teleport the carpet or make the level impossible.

## 4. Lightning hazards

Create a lightning hazard system.

Lightning should:
- Appear in marked danger zones.
- Show a warning before striking.
- Strike after a short delay.
- Create a bright lightning animation.
- Damage the player if they are inside the danger area.
- Have a cooldown before striking again.

Use the existing health and collision system.

Requirements:
- Do not damage the player repeatedly every frame.
- Show a clear warning zone.
- Give the player time to move away.
- Make lightning timing challenging but fair.

Add a lightning sound effect if the existing sound system supports it.

## 5. Collectibles

Place **9 magical stars** throughout Level 4.

Also place **5 Storm Energy pickups**.

Requirements:
- Reuse the existing collectible system.
- Stars should glow and rotate.
- Storm Energy pickups should have a unique lightning appearance.
- Add collection animations.
- Update score and HUD.
- Prevent collected items from reappearing during the same attempt.

The player must collect at least **7 stars out of 9** to unlock the exit portal.

Place some collectibles near challenging storm areas and others along safer routes.

## 6. Storm Energy mechanic

Add a Storm Energy meter to the existing HUD.

Collecting Storm Energy increases the meter.

Add a special ability called **Storm Shield**.

When the player has enough energy, pressing the existing ability key activates a temporary shield.

Storm Shield should:
- Protect the carpet from one lightning strike or one hazard hit.
- Display a visible magical shield around the carpet.
- Consume Storm Energy.
- Have a short cooldown.
- End automatically after its duration or after blocking a hit.

Reuse the Crystal Energy and ability architecture from Phase 8 where possible.

Do not create a completely separate energy system if the existing one can be extended.

The shield should help the player but must not make the level too easy.

## 7. Storm obstacles

Add challenging storm-themed obstacles:

- Floating rocks.
- Moving stone barriers.
- Rotating storm crystals.
- Narrow castle passages.
- Falling debris.
- Lightning strike zones.
- Strong wind pushing the player near obstacles.

Use the existing collision and hazard systems.

Make sure:
- All obstacles have real collision detection.
- Damage cooldown works correctly.
- The player has enough space to react.
- Obstacles do not block the entire route.
- The level remains playable with normal controls.

## 8. Storm gates and switches

Add **2 storm gates**.

Each gate should have a nearby magical switch or energy crystal.

Gameplay:
- The gate blocks the player's route.
- The player activates the switch.
- The switch changes appearance.
- The gate opens with a storm energy animation.
- The player can continue through the passage.

Reuse the existing gate and switch system from Phase 8.

Make sure both gates can be opened and reset correctly when the level is restarted.

## 9. Exit portal

Create a large magical portal at the end of Storm Kingdom.

The portal must:
- Start locked.
- Require at least 7 stars out of 9.
- Display the current star count.
- Glow brighter when unlocked.
- Activate when the player enters it.

If the player has not collected enough stars, display how many more are required.

Reuse the existing Level Complete system.

## 10. Level introduction

When Level 4 starts, display:

**STORM KINGDOM**

“The storm has taken control of the floating kingdom. Navigate powerful winds, avoid dangerous lightning, collect storm energy, and find the portal hidden beyond the castle.”

Show a short tutorial:

1. Watch the storm wind indicator.
2. Avoid marked lightning zones.
3. Collect stars and Storm Energy.
4. Use Storm Shield when necessary.
5. Activate storm gates.
6. Collect at least 7 stars and reach the portal.

Allow the player to dismiss the tutorial and begin playing.

## 11. Level completion

When the player reaches the unlocked portal:

- Stop player movement.
- Stop the timer.
- Stop moving obstacles.
- Stop wind and lightning hazards.
- Show the existing Level Complete screen.
- Display the level name.
- Display stars collected out of 9.
- Display score.
- Display completion time.
- Display remaining health.
- Display remaining Storm Energy.
- Give a medal or rating using the existing reward system.

Unlock **Level 5 – The Sky Palace** through the existing save and progression system.

Add these buttons:
- Continue to Level 5
- Replay Level 4
- Main Menu

Do not create Level 5 gameplay in this phase.

## 12. Game Over and retry

If the player loses all health or falls out of the level:

- Show the existing Game Over screen.
- Provide Retry and Main Menu buttons.
- Reset the player position.
- Reset stars and Storm Energy pickups.
- Reset storm gates and switches.
- Reset moving obstacles.
- Reset lightning timers and wind gusts.
- Reset timer and temporary score.
- Reset Storm Energy to its starting value.

Do not erase permanent progress or previously unlocked levels.

## 13. Visual effects

Add storm-themed effects:

- Rain particles.
- Lightning flashes.
- Storm energy particles.
- Wind trails.
- Shield glow.
- Lightning strike animation.
- Gate opening animation.
- Portal glow and rotation.

Use the existing Canvas rendering and animation system.

Keep the game smooth and avoid excessive particles.

Do not use a static background image as a replacement for the playable environment.

## 14. HUD and controls

Extend the existing HUD to display:

- Level 4 name.
- Score.
- Health.
- Lives.
- Timer.
- Stars collected out of 9.
- Storm Energy meter.
- Storm Shield availability.
- Wind direction.
- Gate status when relevant.

Keep the HUD readable and consistent with the previous levels.

Do not remove existing HUD information.

## 15. Integration and testing

Test the complete game after implementing Level 4.

Verify:
- Main Menu works.
- Level Select works.
- Levels 1, 2, and 3 remain playable.
- Level 4 unlocks according to the existing progression system.
- Storm Kingdom loads correctly.
- Wind zones affect the carpet.
- Lightning warnings and strikes work.
- Storm Shield activates and consumes energy.
- All 9 stars can be collected.
- Both storm gates can be opened.
- The portal requires 7 stars.
- Health, score, timer, and HUD update correctly.
- Pause and resume work.
- Retry resets the level correctly.
- Level completion unlocks Level 5.
- No console errors occur.

Fix any bugs discovered during testing.

The final result must be a **fully playable Level 4 – Storm Kingdom**, integrated into my existing Flying Carpet game.

Do not just create the level design or describe the features. Implement the actual gameplay, connect it to the existing systems, and test it.

Expected result: Your game will now have four playable levels, with Storm Kingdom introducing lightning hazards, stronger wind, and a Storm Shield ability.

After Phase 9 is completed and tested, continue with Phase 10 – The Sky Palace (Level 5), the final level.


### Phase 10 – The Sky Palace (Level 5)

This is the final level of your Flying Carpet – G0437 game. It should feel magical, challenging, and rewarding, bringing the five-level adventure to its conclusion.

Copy and paste this complete prompt into Google Antigravity.

Continue developing my existing game project **G0437 – Flying Carpet**.

This is **Phase 10: The Sky Palace – Level 5**, the final level of the game.

IMPORTANT:
- Do not create a new project.
- Do not delete or break any features from Phases 1–9.
- Keep the existing HTML, CSS, JavaScript, Canvas, and game architecture.
- Reuse the existing carpet, flying physics, collision system, HUD, score, health, timer, collectibles, wind, energy abilities, gates, portal, pause menu, level completion, and save system.
- Inspect the existing project before making changes.
- This must be a real playable final level, not a screenshot, mockup, or static scene.
- Levels 1–4 must remain playable.

## 1. Create Level 5 – The Sky Palace

Create the final level named:

**Level 5 – The Sky Palace**

Difficulty: Final Challenge

Theme: A magnificent magical palace floating above the clouds, surrounded by golden towers, shining bridges, ancient statues, and powerful magical energy.

Create a beautiful fantasy environment containing:
- A bright golden sky.
- A huge floating palace.
- White and golden clouds.
- Floating marble platforms.
- Magical crystal decorations.
- Golden bridges.
- Glowing palace towers.
- Magical energy streams.
- A final throne room or victory platform.

Use a rich fantasy color palette with gold, white, blue, and purple.

Make the final level visually more impressive than the previous four levels.

## 2. Final level layout

Create a complete playable course containing:

- A safe starting platform.
- Floating palace bridges.
- Narrow golden pathways.
- Moving platforms.
- Floating obstacles.
- Magical energy barriers.
- Challenging gaps.
- Safe landing areas.
- A final palace platform.
- A final magical victory portal.

If the existing game uses a scrolling camera, create a long final route with smooth camera movement.

If it uses a single-screen layout, design the level to fit the existing architecture.

Do not unnecessarily rebuild the camera or movement system.

The entire course must be playable from the starting point to the final destination.

## 3. Final challenge mechanics

Combine the mechanics introduced in earlier levels:

- Wind currents from Level 2.
- Crystal Energy and Crystal Boost from Level 3.
- Storm wind and lightning hazards from Level 4.
- Storm Shield from Level 4.

Reuse the existing systems instead of creating duplicate mechanics.

Create several sections that test the player's skills:

1. A narrow bridge section requiring careful flying.
2. A wind section requiring control against strong currents.
3. A crystal obstacle section requiring precise movement.
4. A lightning section requiring timing and hazard avoidance.
5. A final palace challenge combining these mechanics.

The difficulty should increase gradually.

Do not make the final level unfair or impossible.

## 4. Collectibles

Place **10 magical stars** throughout the final level.

Also place energy pickups in suitable locations.

Requirements:
- Reuse the existing collectible system.
- Stars should glow, rotate, and float.
- Energy pickups should use the existing energy system.
- Add collection animations.
- Update score and HUD.
- Prevent collected items from reappearing during the same attempt.

The player must collect at least **8 stars out of 10** to unlock the final victory portal.

Place some stars along the main route and others in optional challenging areas.

## 5. Palace obstacles

Create final-level obstacles such as:

- Moving golden barriers.
- Floating marble blocks.
- Rotating magical crystals.
- Narrow palace corridors.
- Strong wind passages.
- Lightning danger zones.
- Magical energy beams.
- Moving platforms over deep gaps.

Use the existing collision and hazard systems.

Requirements:
- Every obstacle must have real collision detection.
- Damage cooldown must work correctly.
- Hazards must be clearly visible.
- Give the player enough time to react.
- Avoid blocking the entire route.
- Make the challenge difficult but fair.

## 6. Magical palace gates

Add **2 magical palace gates**.

Each gate should have a nearby switch, crystal, or energy mechanism.

Gameplay:
- The gate blocks the route.
- The player activates the mechanism.
- The mechanism changes appearance.
- The gate opens with a magical animation.
- The player continues through the palace.

Reuse the existing switch and gate system.

Make sure both gates can be opened and reset correctly when the level is restarted.

## 7. Final portal

Create a large, beautiful magical portal at the end of the palace.

The portal must:
- Start locked.
- Require at least 8 stars out of 10.
- Display the current star count.
- Glow brighter when unlocked.
- Activate when the player enters it.

If the player has not collected enough stars, display how many more are needed.

When the player enters the portal, trigger the final victory sequence.

## 8. Level introduction

When Level 5 starts, display:

**THE SKY PALACE**

“You have crossed the clouds, explored the crystal caverns, and survived the storm kingdom. Now reach the legendary Sky Palace, overcome its final challenges, and complete your magical journey.”

Show a short tutorial:

1. Fly carefully through the palace.
2. Control the carpet against strong winds.
3. Avoid crystal and lightning hazards.
4. Use your energy abilities wisely.
5. Activate palace gates.
6. Collect at least 8 stars.
7. Reach the final portal.

Allow the player to dismiss the tutorial and begin playing.

## 9. Final victory sequence

When the player reaches the unlocked final portal:

- Stop player movement.
- Stop the timer.
- Stop moving obstacles.
- Stop active hazards.
- Play a short magical victory animation.
- Show the carpet flying toward the palace.
- Display a final victory screen.

The victory screen should display:

**VICTORY!**

“You have conquered the skies and completed your magical journey!”

Display:
- All 5 levels completed.
- Total score.
- Total stars collected.
- Final completion time.
- Final medal or rating.
- A congratulations message.

Add buttons:
- Play Again
- Level Select
- Main Menu

The Play Again button should restart the game from Level 1 or follow the existing game restart behavior.

The Level Select button should allow the player to replay any unlocked level.

## 10. Final game progression

After completing Level 5:

- Mark all 5 levels as completed.
- Unlock all levels.
- Save the final score and progress.
- Preserve the player's best score and best time if the existing save system supports them.
- Show a completed status in Level Select.
- Allow the player to replay any level.

Do not erase existing saved progress.

## 11. Final visual effects

Add special final-level effects:

- Golden magical particles.
- Glowing palace towers.
- Animated clouds.
- Magical energy streams.
- Shining stars.
- Portal glow and rotation.
- Golden carpet trail.
- Victory fireworks or magical celebration particles.

Use the existing Canvas rendering and animation system.

Keep the game smooth and avoid excessive particles.

Do not replace the playable level with a static image.

## 12. HUD and controls

Extend the existing HUD to display:

- Level 5 name.
- Score.
- Health.
- Lives.
- Timer.
- Stars collected out of 10.
- Energy meter.
- Crystal Boost availability.
- Storm Shield availability.
- Wind direction.
- Gate status when relevant.

Keep the HUD readable and consistent with the previous levels.

Do not remove existing HUD information.

## 13. Integration and testing

Test the complete game after implementing Level 5.

Verify:
- Main Menu works.
- Level Select works.
- Levels 1–4 remain playable.
- Level 5 unlocks according to the existing progression system.
- The Sky Palace loads correctly.
- Wind mechanics work.
- Crystal Boost works.
- Storm Shield works.
- Lightning hazards work.
- All 10 stars can be collected.
- Both palace gates can be opened.
- The final portal requires 8 stars.
- The victory sequence works.
- All 5 levels can be completed.
- Total score and progress save correctly.
- Play Again works.
- Level Select works after victory.
- Pause and resume work.
- Retry resets the level correctly.
- No console errors occur.

Fix any bugs discovered during testing.

The final result must be a **fully playable Level 5 – The Sky Palace**, integrated into my existing Flying Carpet game.

Do not just create the level design or describe the features. Implement the actual gameplay, connect it to the existing systems, and test it.

Expected result: Your game will now have all five playable levels, ending with a final palace challenge and a victory screen.

After Phase 10, your five-level game structure is complete. The next phase can focus on adding rewards, achievements, and collectibles across all levels.



### Phase 11 – Collectibles, Rewards & Achievements

This phase adds a reward system across all five levels of your Flying Carpet – G0437 game. Players can earn coins, collect treasures, unlock achievements, and see their progress.

Copy and paste this complete prompt into Google Antigravity.

Continue developing my existing game project **G0437 – Flying Carpet**.

This is **Phase 11: Collectibles, Rewards, and Achievements**.

IMPORTANT:
- Do not create a new project.
- Do not delete or break any features from Phases 1–10.
- Keep the existing HTML, CSS, JavaScript, Canvas, and game architecture.
- Reuse the existing player, levels, HUD, score, health, collectibles, level completion, and save system.
- Inspect the existing project before making changes.
- Implement real working gameplay systems, not static images or mockups.

## 1. Add magical coins

Add magical coins throughout all five levels:

1. Cloud Meadow
2. Windy Sky Bridges
3. Crystal Caverns
4. Storm Kingdom
5. The Sky Palace

Requirements:
- Place coins along the main routes and in optional challenging areas.
- Coins should rotate and glow.
- Add a small floating animation.
- When the player touches a coin, collect it.
- Play a collection sound if the existing sound system supports it.
- Add a small particle animation.
- Update the coin counter immediately.
- A coin must disappear after collection during the current attempt.

Reuse the existing collectible and collision systems.

## 2. Add a coin counter

Add a permanent coin counter to the existing HUD.

Display:

**Coins: 0**

The number should increase whenever the player collects a coin.

Requirements:
- Update the counter immediately.
- Keep the counter visible during gameplay.
- Display the total coins on the Level Complete screen.
- Display the player's total saved coins in the Main Menu or Level Select screen.

Do not remove the existing score or star counter.

## 3. Add treasure chests

Place special treasure chests in selected locations across the five levels.

Requirements:
- Chests should have an animated opening effect.
- The player must touch or activate a chest to open it.
- Each chest should reward the player with a fixed number of coins.
- Display a reward animation showing the coins being added.
- Prevent the same chest from rewarding coins repeatedly during the same attempt.

Some chests can be placed in difficult optional areas to reward exploration.

## 4. Add star collection rewards

Keep the existing stars in every level.

When the player collects a star:
- Increase the level's star count.
- Increase the score.
- Show a collection animation.
- Update the HUD.

At the end of each level, display the number of stars collected.

Save the player's best star result for each level.

If the player replays a level and collects more stars than before, update the saved best result.

Do not duplicate saved stars or rewards when replaying a level.

## 5. Add achievements

Create an achievement system with the following achievements:

- **First Flight:** Complete Level 1.
- **Sky Explorer:** Complete all 5 levels.
- **Star Collector:** Collect 25 stars in total.
- **Treasure Hunter:** Open 10 treasure chests.
- **Coin Master:** Collect 100 coins.
- **Perfect Landing:** Complete a level without taking damage.
- **Storm Survivor:** Complete Level 4.
- **Palace Champion:** Complete Level 5.
- **Flying Expert:** Complete a level within its target time.
- **Completionist:** Collect all available stars in all 5 levels.

Requirements:
- Achievements must unlock automatically when their conditions are met.
- Display a notification when an achievement unlocks.
- Save unlocked achievements permanently.
- Prevent the same achievement from unlocking repeatedly.
- Show locked and unlocked achievements in the Achievements screen.

## 6. Create an Achievements screen

Add an **ACHIEVEMENTS** button to the Main Menu.

When clicked, open a screen showing:
- Achievement name.
- Achievement description.
- Locked or unlocked status.
- Progress toward the achievement.
- Reward, if applicable.

Example:

**Star Collector**

Collect 25 stars.

Progress: 12 / 25

Make the screen readable and consistent with the existing fantasy game design.

Add a Back button that returns to the Main Menu.

## 7. Add reward notifications

When the player collects a special reward or unlocks an achievement, show a small notification.

Examples:

- “+5 Coins”
- “Treasure Chest Opened!”
- “Achievement Unlocked!”
- “Perfect Landing!”
- “New Best Star Record!”

Requirements:
- Notifications should appear briefly.
- They must not block the player's controls.
- Use a smooth fade-in and fade-out animation.
- Do not display too many notifications at once.

## 8. Save and progression system

Extend the existing save system to save:

- Total coins.
- Total stars collected.
- Best star result for each level.
- Treasure chests opened.
- Unlocked achievements.
- Achievement progress.
- Best completion time for each level.
- Total levels completed.

Use the existing storage system, such as localStorage, if that is what the project already uses.

Requirements:
- Save progress immediately after important rewards.
- Preserve saved progress when the browser is refreshed.
- Do not reset permanent rewards when the player retries a level.
- Do not create duplicate rewards by repeatedly completing the same level.
- Handle missing or invalid saved data safely.

## 9. Level Complete reward summary

Extend the existing Level Complete screen.

Display:
- Level name.
- Score earned.
- Stars collected.
- Coins collected during the attempt.
- Treasure chests opened.
- Completion time.
- Best time, if available.
- Achievements unlocked during the attempt.

Add a clear Continue, Replay, and Main Menu button.

Keep the existing level progression system working.

## 10. Visual design

Use the existing fantasy style.

Add:
- Gold coin animations.
- Treasure chest opening effects.
- Magical reward particles.
- Achievement icons.
- Reward notification animations.
- Star collection effects.

Use the existing Canvas and UI systems.

Do not replace gameplay with static images.

Keep animations smooth and make sure the reward effects do not reduce performance.

## 11. Integration and testing

Test the complete game after implementing Phase 11.

Verify:
- All five levels remain playable.
- Coins can be collected in every level.
- Coin counter updates correctly.
- Treasure chests open and reward coins.
- Stars update correctly.
- Achievements unlock at the correct conditions.
- Achievement notifications appear.
- Achievements screen works.
- Saved coins remain after refreshing the browser.
- Retrying a level does not duplicate permanent rewards.
- Level Complete reward summary works.
- Existing score, health, timer, portal, and progression systems remain functional.
- No console errors occur.

Fix any bugs discovered during testing.

The final result must be a fully working **Collectibles, Rewards, and Achievements system** integrated into my existing Flying Carpet game.

Expected result: All five levels will now include additional rewards, collectible coins, treasure chests, saved progress, and achievements.

After testing Phase 11, continue with Phase 12 – Switches, Gates & Puzzles to expand the interactive puzzle gameplay across the levels.



### Phase 12 – Switches, Gates & Puzzles

This phase improves the puzzle gameplay in your Flying Carpet – G0437 game. Players will activate magical switches, open gates, solve puzzles, and discover hidden paths throughout all five levels.

Copy and paste this complete prompt into Google Antigravity.

Continue developing my existing game project **G0437 – Flying Carpet**.

This is **Phase 12: Switches, Gates, and Puzzles**.

IMPORTANT:
- Do not create a new project.
- Do not delete or break any features from Phases 1–11.
- Keep the existing HTML, CSS, JavaScript, Canvas, and game architecture.
- Reuse the existing flying carpet, physics, collision system, HUD, score, health, collectibles, gates, switches, rewards, achievements, and save system.
- Inspect the existing project before making changes.
- Implement real interactive puzzles, not static decorations or mockups.

## 1. Create a reusable puzzle system

Create a reusable puzzle system that can be used in all five levels.

The system should support:
- Magical switches.
- Pressure plates.
- Crystal switches.
- Timed switches.
- Multiple switches.
- Gates.
- Moving platforms.
- Hidden paths.
- Puzzle rewards.

Each puzzle must have:
- A clear starting state.
- A clear activation condition.
- A visible result.
- A reset behavior when the level is restarted.

Use reusable JavaScript objects or classes instead of writing separate duplicate code for every puzzle.

## 2. Magical switches

Create different types of switches:

- **Blue Switch:** Opens a nearby magical gate.
- **Green Switch:** Activates a moving platform.
- **Purple Switch:** Opens a hidden passage.
- **Golden Switch:** Activates a special reward.
- **Crystal Switch:** Powers a crystal gate.

Requirements:
- Switches must be interactive.
- The carpet must be able to activate them by touching or landing on them.
- Switches should change color or appearance when activated.
- Add a small animation when a switch is activated.
- Display a short message explaining what happened.
- Prevent accidental repeated activation when the player remains on a switch.

Reuse the existing collision system.

## 3. Magical gates

Create reusable magical gates.

Gate behavior:
- Gates block the player's path while closed.
- Gates open when their linked switch or puzzle is activated.
- Opening gates should have a magical animation.
- The player should be able to pass through after the gate opens.
- Gates should reset correctly when the level is restarted.

Add different gate appearances for the five level themes:
- Cloud Meadow: cloud gate.
- Windy Sky Bridges: stone sky gate.
- Crystal Caverns: crystal gate.
- Storm Kingdom: storm energy gate.
- The Sky Palace: golden palace gate.

Do not make gates decorative only. They must affect gameplay.

## 4. Pressure plate puzzles

Add pressure plate puzzles.

The player activates a pressure plate by landing on it.

Requirements:
- The plate changes appearance when pressed.
- It can activate a nearby gate or platform.
- It should remain active only while the player is standing on it, unless the puzzle is designed as a permanent switch.
- Add a clear visual indicator showing whether the plate is active.

Create at least one pressure plate puzzle in each level.

## 5. Timed switch puzzles

Create timed switch challenges.

Example:
- The player activates a switch.
- A gate opens for a limited time.
- The player must fly through the gate before it closes.

Requirements:
- Display a countdown or visual timer.
- The gate should close when the timer expires.
- The player must not be trapped inside a gate.
- If the player is near the gate when it closes, use safe collision handling.
- Make the timing challenging but fair.

Add at least one timed switch puzzle in the later levels.

## 6. Multiple-switch puzzles

Create puzzles that require activating multiple switches.

Example:
- Two switches must be activated.
- A magical gate opens only after both switches are active.

Requirements:
- Display the number of switches activated.
- Give each switch a unique visual state.
- Open the gate when all required switches are activated.
- Reset the puzzle when the level restarts.

Create at least one multiple-switch puzzle in Level 3, Level 4, or Level 5.

## 7. Hidden paths and secret areas

Add optional hidden paths in selected levels.

Examples:
- A hidden cloud platform.
- A secret crystal cave.
- A hidden storm treasure platform.
- A secret palace room.

Requirements:
- Hidden paths must be discoverable through gameplay.
- Use visual clues such as glowing symbols or unusual crystals.
- Place coins, stars, or treasure chests in secret areas.
- Make sure hidden areas are reachable.
- Do not block the main level route.

Reuse the existing collectibles and reward systems.

## 8. Puzzle rewards

Reward players for solving puzzles.

Possible rewards:
- Coins.
- Magical stars.
- Crystal Energy.
- Storm Energy.
- Treasure chests.
- Achievement progress.

Requirements:
- Update the HUD immediately.
- Show a reward notification.
- Save permanent rewards through the existing save system.
- Prevent duplicate rewards from the same puzzle during one attempt.
- Do not duplicate permanent rewards when replaying a level.

## 9. Puzzle instructions

When the player approaches a puzzle, display a short instruction.

Examples:
- “Activate the switch to open the gate.”
- “Press the plate to raise the platform.”
- “Activate both crystals to unlock the passage.”
- “The gate will close soon!”
- “A hidden path has been revealed!”

Keep instructions short and readable.

Do not cover the player's view or block controls.

## 10. Puzzle UI

Add a small puzzle indicator to the HUD when necessary.

Display:
- Puzzle name.
- Required switches.
- Activated switches.
- Gate status.
- Timer for timed puzzles.

Hide the indicator when the player leaves the puzzle area or completes the puzzle.

Keep the existing HUD information visible.

## 11. Puzzle reset and save behavior

Make sure:
- Puzzle states reset when the player retries a level.
- Temporary switches return to their starting state.
- Timed gates reset correctly.
- Permanent level progress remains saved.
- Previously unlocked levels remain unlocked.
- Puzzle rewards cannot be collected repeatedly during the same attempt.
- Saved rewards are not duplicated when replaying levels.

Use the existing save and progression system.

## 12. Visual effects

Add puzzle-themed visual effects:

- Switch activation glow.
- Gate opening animation.
- Pressure plate movement.
- Magical energy connections.
- Crystal beam effects.
- Hidden path reveal animation.
- Reward particles.

Use the existing Canvas rendering system.

Keep animations smooth and consistent with each level's fantasy theme.

Do not use static images as a replacement for interactive puzzles.

## 13. Integration and testing

Test the complete game after implementing Phase 12.

Verify:
- All five levels remain playable.
- Existing gates and switches still work.
- New switches activate correctly.
- Gates open and close correctly.
- Pressure plates work.
- Timed switches work.
- Multiple-switch puzzles work.
- Hidden paths can be discovered.
- Puzzle rewards update correctly.
- Puzzle states reset on retry.
- Permanent progress remains saved.
- No puzzle blocks the main route permanently.
- Pause and resume work during puzzles.
- No console errors occur.

Fix any bugs discovered during testing.

The final result must be a fully working **Switches, Gates, and Puzzles system** integrated into my existing Flying Carpet game.

Expected result: All five levels will have more interactive gameplay, including switches, pressure plates, timed gates, multi-switch puzzles, hidden paths, and puzzle rewards.

After Phase 12 is tested, continue with Phase 13 – Obstacles & Hazard System to improve the variety and behavior of obstacles throughout the game.




I’ll send Phases 13–20 separately, with each phase as its own detailed copy-and-paste prompt for Antigravity, so you can complete and test them one by one.

### Phase 13 – Obstacles & Hazard System

Continue developing my existing game project **G0437 – Flying Carpet**.

This is **Phase 13: Obstacles and Hazard System**.

IMPORTANT:
- Do not create a new project.
- Do not delete or break any features from Phases 1–12.
- Keep the existing HTML, CSS, JavaScript, Canvas, and game architecture.
- Reuse the existing carpet, physics, collision system, health, lives, HUD, levels, collectibles, gates, puzzles, rewards, and save system.
- Inspect the existing project before making changes.
- Implement real obstacles and hazards that affect gameplay, not decorative objects.

## 1. Create a reusable obstacle system

Create a reusable obstacle system that can be used across all five levels.

Each obstacle should have:
- A unique ID.
- Position and size.
- Obstacle type.
- Movement behavior.
- Collision detection.
- Damage value.
- Activation state.
- Reset behavior.

Use reusable JavaScript classes or objects.

Do not create duplicate obstacle code for every level.

## 2. Create different obstacle types

Add these obstacle types:

- Stationary obstacles.
- Moving obstacles.
- Rotating obstacles.
- Falling obstacles.
- Timed obstacles.
- Projectile hazards.
- Environmental hazards.

Each obstacle must have a clear visual appearance and a real gameplay function.

## 3. Moving obstacles

Create moving obstacles that travel between defined positions.

Requirements:
- Move smoothly.
- Have configurable speed.
- Have configurable movement distance.
- Reverse direction at endpoints.
- Use predictable movement patterns.
- Avoid sudden teleporting.

The player must be able to observe the movement and avoid collisions.

## 4. Rotating obstacles

Create rotating hazards such as:
- Rotating crystal formations.
- Magical spinning blades.
- Rotating energy barriers.
- Storm energy rings.

Requirements:
- Rotate smoothly.
- Have real collision detection.
- Use the existing damage system.
- Allow the player to pass through safe gaps where appropriate.

## 5. Falling obstacles

Create falling obstacles such as:
- Falling rocks.
- Falling crystals.
- Falling palace debris.

Gameplay:
- Show a warning before the obstacle falls.
- Display a danger marker on the ground or platform.
- Wait briefly before falling.
- Fall with realistic movement.
- Stop or disappear after landing.
- Reset correctly when the level restarts.

Give the player enough time to escape the danger area.

## 6. Projectile hazards

Add simple magical projectiles.

Examples:
- Magical energy balls.
- Crystal energy shots.
- Storm lightning projectiles.

Requirements:
- Projectiles move in a clear direction.
- They must have collision detection.
- They should disappear after hitting an obstacle or leaving the playable area.
- They should not damage the player repeatedly.
- Add a visual warning before firing where appropriate.

## 7. Environmental hazards

Create environmental hazards such as:
- Strong wind zones.
- Lightning strike zones.
- Crystal spike areas.
- Magical energy fields.
- Dangerous falling debris zones.

Reuse the wind, lightning, and energy systems already created in earlier phases.

Do not create duplicate systems if existing ones can be extended.

## 8. Damage and protection

Use the existing health and damage system.

Requirements:
- Apply damage only when a valid collision occurs.
- Add a damage cooldown.
- Show a damage animation.
- Provide brief invulnerability after taking damage.
- Make the player visibly flash or glow during invulnerability.
- Respect the existing Storm Shield ability.
- Do not reduce health repeatedly every frame.

## 9. Obstacle difficulty

Use different obstacle difficulties across the five levels.

Level 1: Simple stationary obstacles.

Level 2: Moving obstacles and wind challenges.

Level 3: Crystal obstacles and narrow passages.

Level 4: Lightning, falling debris, and storm hazards.

Level 5: Combined obstacle challenges from earlier levels.

Make the difficulty increase gradually.

## 10. Obstacle reset system

When a level is restarted:
- Reset obstacle positions.
- Reset movement direction.
- Reset obstacle timers.
- Reset falling obstacles.
- Reset projectiles.
- Reset temporary hazard states.

Do not reset permanent player progress.

## 11. Visual effects

Add:
- Obstacle movement animations.
- Collision particles.
- Warning indicators.
- Falling debris effects.
- Projectile trails.
- Hazard activation glow.
- Damage effects.

Use the existing Canvas rendering system.

Keep the game smooth and avoid excessive particles.

## 12. Integration and testing

Test all five levels.

Verify:
- Existing gameplay still works.
- Obstacles move correctly.
- Rotating obstacles collide correctly.
- Falling obstacles show warnings.
- Projectiles work.
- Environmental hazards work.
- Damage cooldown works.
- Storm Shield protection works.
- Obstacles reset correctly.
- No obstacle permanently blocks the route.
- No console errors occur.

Fix any bugs discovered during testing.

The final result must be a fully working **Obstacle and Hazard System** integrated into my existing Flying Carpet game.

Do not just describe the system. Implement the actual gameplay and test it.

Expected result: Your game will have a reusable obstacle system with moving, rotating, falling, and projectile hazards across all five levels.

Next: Phase 14 – Health, Lives & Checkpoints.



I'll send Phase 14 separately. After you complete and test it in Antigravity, you can ask me for Phase 15.

### Phase 14 – Health, Lives & Checkpoints

Copy and paste this complete prompt into Google Antigravity.

Continue developing my existing game project **G0437 – Flying Carpet**.

This is **Phase 14: Health, Lives, and Checkpoints**.

IMPORTANT:
- Do not create a new project.
- Do not delete or break any features from Phases 1–13.
- Keep the existing HTML, CSS, JavaScript, Canvas, and game architecture.
- Reuse the existing player, flying physics, collision system, HUD, health, damage, obstacles, levels, collectibles, rewards, and save system.
- Inspect the existing project before making changes.
- Implement a real working health, lives, and checkpoint system.

## 1. Improve the health system

Create or improve the player's health system.

Requirements:
- Set a clear maximum health value.
- Display health in the existing HUD.
- Show health using hearts, a health bar, or the existing design.
- Update health immediately when the player takes damage.
- Prevent health from exceeding the maximum.
- Prevent health from becoming negative.
- Use the existing obstacle and hazard damage system.

Do not create a second health system if one already exists.

## 2. Damage behavior

When the carpet collides with a damaging obstacle:

- Reduce health according to the obstacle's damage value.
- Show a damage animation.
- Play a damage sound if the existing sound system supports it.
- Make the carpet flash briefly.
- Give the player a short invulnerability period after taking damage.
- Prevent repeated damage every frame during the same collision.

Respect the existing Storm Shield ability from Level 4.

## 3. Lives system

Add a player lives system.

Requirements:
- Display remaining lives in the HUD.
- Start the game with a reasonable number of lives.
- Reduce lives when the player loses all health.
- Restore health when the player respawns.
- If the player has remaining lives, allow them to continue the level.
- If no lives remain, show the existing Game Over screen.

Use the existing Game Over and Retry systems.

Do not remove the existing level progression or saved rewards.

## 4. Add checkpoints

Create a reusable checkpoint system.

Place checkpoints in suitable locations throughout all five levels.

Checkpoint examples:
- Floating cloud platforms in Level 1.
- Safe bridge platforms in Level 2.
- Crystal platforms in Level 3.
- Safe castle platforms in Level 4.
- Palace platforms in Level 5.

Requirements:
- Checkpoints must be visible and interactive.
- The player activates a checkpoint by touching it.
- Activated checkpoints should glow or change color.
- Display a message such as “Checkpoint Activated!”
- Save the current checkpoint position for the active level.

## 5. Respawn system

When the player loses all health or falls into a dangerous area:

If a checkpoint has been activated:
- Respawn the carpet at the latest checkpoint.
- Restore the player's health to a suitable amount.
- Reset the player movement and velocity.
- Give brief invulnerability after respawning.
- Keep the player's permanent progress.

If no checkpoint has been activated:
- Respawn at the level's starting position.

Use the existing player and level reset systems.

Do not reload the entire project unnecessarily.

## 6. Checkpoint behavior

Make sure:
- The latest activated checkpoint replaces the previous checkpoint.
- Checkpoints activate only once per activation.
- The player cannot activate a checkpoint repeatedly every frame.
- Checkpoint state resets correctly when the level is restarted.
- Checkpoint positions are valid and safe.
- The carpet does not respawn inside a wall or obstacle.

Do not reset permanently saved coins, achievements, or unlocked levels.

## 7. Falling and out-of-bounds behavior

Create a reliable out-of-bounds detection system.

If the carpet falls below the playable level:
- Detect the fall.
- Prevent the player from remaining outside the game world.
- Trigger the respawn system.
- Reduce health or lives according to the existing rules.
- Respawn at the latest checkpoint or starting position.

If the game uses a scrolling camera, use the level's world boundaries rather than only the screen boundaries.

## 8. Checkpoint visual effects

Add:
- Glowing checkpoint markers.
- Activation animation.
- Magical particles.
- A short activation notification.
- A visual effect when the player respawns.

Use the existing Canvas rendering system.

Keep effects lightweight and consistent with each level's theme.

## 9. HUD improvements

Extend the existing HUD to display:

- Current health.
- Maximum health.
- Remaining lives.
- Checkpoint status, when relevant.

Keep the score, stars, coins, timer, energy, and other existing HUD elements.

Do not overcrowd the interface.

## 10. Save and retry behavior

Use the existing save system.

Requirements:
- Save permanent progress normally.
- Do not permanently save temporary health or temporary invulnerability.
- Reset health correctly when starting a new level.
- Reset checkpoint state when restarting a level.
- Preserve unlocked levels and permanent rewards.
- Ensure Retry starts the level correctly.
- Ensure Continue from a checkpoint does not duplicate collectibles or rewards.

## 11. Integration and testing

Test the complete game.

Verify:
- All five levels remain playable.
- Health decreases correctly.
- Damage cooldown works.
- Lives decrease correctly.
- Game Over appears when no lives remain.
- Checkpoints activate correctly.
- Respawn uses the latest checkpoint.
- Respawn position is safe.
- Falling out of the level triggers respawn.
- Storm Shield still protects the player.
- Retry resets the level correctly.
- Permanent rewards are not duplicated.
- Pause and resume work.
- No console errors occur.

Fix any bugs discovered during testing.

The final result must be a fully working **Health, Lives, and Checkpoints system** integrated into my existing Flying Carpet game.

Do not just describe the system. Implement the actual gameplay and test it.

Expected result: Your game will now have health, lives, checkpoints, safe respawning, and better protection against losing progress when the carpet crashes or falls.

After Phase 14 is completed and tested, continue with Phase 15 – Level Unlocking & Save Progress.




### Phase 15 – Level Unlocking & Save Progress

This phase makes your five-level game save the player's progress properly, so they can close the game and return later without losing unlocked levels, achievements, or rewards.

Copy and paste this complete prompt into Google Antigravity.

Continue developing my existing game project **G0437 – Flying Carpet**.

This is **Phase 15: Level Unlocking and Save Progress**.

IMPORTANT:
- Do not create a new project.
- Do not delete or break any features from Phases 1–14.
- Keep the existing HTML, CSS, JavaScript, Canvas, and game architecture.
- Reuse the existing levels, level select, score, stars, coins, achievements, health, checkpoints, rewards, and progression systems.
- Inspect the existing project before making changes.
- Implement a real working save and progression system.

## 1. Create a complete level progression system

The game contains five levels:

1. Cloud Meadow
2. Windy Sky Bridges
3. Crystal Caverns
4. Storm Kingdom
5. The Sky Palace

Set the initial progression:

- Level 1 is unlocked at the beginning.
- Levels 2–5 are locked.
- Completing Level 1 unlocks Level 2.
- Completing Level 2 unlocks Level 3.
- Completing Level 3 unlocks Level 4.
- Completing Level 4 unlocks Level 5.
- Completing Level 5 marks the entire game as completed.

Use the existing level completion system.

Do not allow players to enter locked levels through the Level Select screen.

## 2. Improve the Level Select screen

Update the existing Level Select screen.

Display all five levels with:

- Level number.
- Level name.
- Level thumbnail or themed background.
- Locked or unlocked status.
- Best star result.
- Best completion time.
- Best score.

For locked levels:
- Show a lock icon.
- Display a short message explaining which level must be completed first.
- Disable the Play button.

For unlocked levels:
- Allow the player to select and play the level.

Keep the Level Select screen consistent with the fantasy theme.

## 3. Save unlocked levels

Use the existing save system.

Save:
- Highest unlocked level.
- Completed levels.
- Level completion status.
- Best score for each level.
- Best completion time for each level.
- Best star result for each level.

Requirements:
- Save immediately after level completion.
- Preserve progress when the browser is refreshed.
- Preserve progress when the game is closed and reopened.
- Do not reset unlocked levels when the player retries a level.
- Do not create duplicate saved records.

## 4. Save coins and rewards

Integrate the save system from Phase 11.

Save:
- Total coins.
- Total stars collected.
- Treasure chests opened.
- Achievement progress.
- Unlocked achievements.
- Permanent reward records.

Requirements:
- Save rewards immediately after collection.
- Prevent duplicate permanent rewards
-




### Phase 16 – Music & Sound Effects

This phase adds background music, flying sounds, collectible sounds, and sound effects throughout your Flying Carpet – G0437 game.

Copy and paste this complete prompt into Google Antigravity.

Continue developing my existing game project **G0437 – Flying Carpet**.

This is **Phase 16: Music and Sound Effects**.

IMPORTANT:
- Do not create a new project.
- Do not delete or break any features from Phases 1–15.
- Keep the existing HTML, CSS, JavaScript, Canvas, and game architecture.
- Reuse the existing player, levels, HUD, collectibles, obstacles, rewards, achievements, save system, and menus.
- Inspect the existing project before making changes.
- Add real working audio to the game.
- Do not use placeholder buttons that do not work.

## 1. Create a background music system

Add background music for the game.

Requirements:
- Play fantasy adventure music during gameplay.
- Use a different musical atmosphere for each level where suitable.
- Music should loop smoothly.
- Avoid sudden loud changes between tracks.
- Stop or pause music when the game is paused.
- Resume music when gameplay resumes.
- Stop gameplay music when returning to the Main Menu.

Use suitable audio files if the project already contains them.

If audio files are missing, use suitable royalty-free audio assets or create simple original sound effects using the Web Audio API.

Do not use copyrighted commercial music without permission.

## 2. Level-specific music

Create different music moods for the five levels:

**Level 1 – Cloud Meadow**
- Peaceful fantasy music.
- Soft bells and gentle adventure atmosphere.

**Level 2 – Windy Sky Bridges**
- Light adventure music.
- Airy and adventurous atmosphere.

**Level 3 – Crystal Caverns**
- Mysterious magical music.
- Soft crystal and echoing sounds.

**Level 4 – Storm Kingdom**
- Dramatic storm music.
- Dark fantasy atmosphere.

**Level 5 – The Sky Palace**
- Grand fantasy music.
- Magical and heroic atmosphere.

Reuse the same audio system and switch tracks when the level changes.

## 3. Flying carpet sound

Add sound effects for the flying carpet.

Examples:
- Gentle flying sound.
-




### Phase 17 – Graphics, Animations & Visual Polish

This phase improves the appearance of your Flying Carpet game, making it feel smoother, more magical, and more like a finished fantasy adventure.

Copy and paste this complete prompt into Google Antigravity.

Continue developing my existing game project **G0437 – Flying Carpet**.

This is **Phase 17: Graphics, Animations and Visual Polish**.

IMPORTANT:
- Do not create a new project.
- Do not delete or break any features from Phases 1–16.
- Keep the existing HTML, CSS, JavaScript, Canvas, and game architecture.
- Reuse the existing carpet player, five levels, obstacles, collectibles, HUD, menus, save system, and audio system.
- Inspect the current project before making changes.
- Improve the existing game visually without changing its core gameplay or controls.
- Optimize the graphics so the game runs smoothly on an ordinary laptop.

## 1. Improve the Flying Carpet animation

Make the flying carpet look more alive.

Add:
- Smooth floating animation when the carpet is idle.
- Gentle up-and-down movement while flying.
- Slight tilting when moving left or right.
- Smooth turning animation.
- A magical glowing trail behind the carpet.
- Small sparkles following the carpet.
- A soft shadow below the carpet.

The carpet must remain easy to see and control.

Do not make the animation interfere with collision detection or movement.

## 2. Improve the fantasy environment

Enhance the backgrounds of all five levels.

**Level 1 – Cloud Meadow**
- Soft clouds.
- Floating islands.
- Gentle sunlight.
- Green fantasy landscape.
- Small floating particles.

**Level 2 – Windy Sky Bridges**
- Sky bridges.
- Moving clouds.
- Wind trails.
- D
-


### Phase 18 – Pause Menu & Game Settings

This phase adds a working pause menu and settings screen to your Flying Carpet – G0437 game.

Copy and paste this complete prompt into Google Antigravity.

Continue developing my existing game project **G0437 – Flying Carpet**.

This is **Phase 18: Pause Menu and Game Settings**.

IMPORTANT:
- Do not create a new project.
- Do not delete or break any features from Phases 1–17.
- Keep the existing HTML, CSS, JavaScript, Canvas, and game architecture.
- Reuse the existing player, levels, HUD, health, lives, checkpoints, collectibles, obstacles, music, sound effects, and save system.
- Inspect the current project before making changes.
- All buttons and settings must work properly.

## 1. Add a Pause button

Add a pause button to the gameplay HUD.

Requirements:
- Place it in a suitable corner of the screen.
- Use a clear pause icon.
- Make it easy to click or tap.
- Allow the player to pause using the Escape key.
- Pressing the pause button must stop the game immediately.

When paused:
- Stop player movement.
- Stop obstacle movement.
- Stop enemy movement.
- Stop timers and level countdowns.
- Stop animations that affect gameplay.
- Prevent collecting coins or taking damage.
- Pause background music and gameplay sound effects.

Do not pause the game when the player is already on the Main Menu.

## 2. Create a fantasy Pause Menu

Display a beautiful fantasy-themed pause panel over the gameplay screen.

Include these buttons:

1. Resume
2. Restart Level
3. Settings
4. Level Select
5. Main Menu

Use a dark translucent background behind the panel so the game can still be seen.

Add a title such as **Game Paused**.

Buttons must have:
- Hover effects.
- Click effects.
- Clear text.
- Consistent spacing.
- Fantasy-themed design.

## 3. Resume button

When the player clicks Resume:

- Close the pause menu.
- Continue the game from the exact paused position.
- Restore player movement.
- Restore obstacle movement.
- Resume gameplay timers.
- Resume background music.
- Do not reset health, lives, coins, checkpoints, or score.

## 4. Restart Level button

When the player clicks Restart Level:

- Show a confirmation message.
- Ask whether they want to restart the current level.
- If confirmed, restart the current level from its beginning.
- Reset the current level's temporary score and collected items according to the existing game rules.
- Reset player position and velocity.
- Reset current-level health and temporary gameplay state.
- Keep permanent achievements and saved progress.
- Do not remove previously unlocked levels.

If the player cancels, return to the Pause Menu.

## 5. Create a Settings screen

Add a Settings screen that can be opened from the Pause Menu and Main Menu.

Include these settings:

### Music Volume
- Add a volume slider from 0% to 100%.
- Update background music volume immediately.
- Display the current percentage.

### Sound Effects Volume
- Add a volume slider from 0% to 100%.
- Update sound effects volume immediately.
- Display the current percentage.

### Music On/Off
- Add a working toggle button.
- Turning music off must stop or mute background music.
- Turning music on must restore the selected music volume.

### Sound Effects On/Off
- Add a working toggle button.
- Turning sound effects off must mute gameplay sound effects.
- Turning them on must restore the selected sound effects volume.

### Fullscreen
- Add a fullscreen toggle button.
- Use the browser's Fullscreen API.
- Allow the player to enter and exit fullscreen.
- Handle browsers that do not support fullscreen gracefully.

## 6. Save settings

Use the existing save system from Phase 15.

Save:
- Music volume.
- Sound effects volume.
- Music enabled or disabled.
- Sound effects enabled or disabled.
- Fullscreen preference if appropriate.

Requirements:
- Save settings immediately after changing them.
- Restore settings when the game is reopened.
- Do not reset level progress when settings are changed.
- Use safe default settings if saved settings are missing or invalid.

## 7. Keyboard controls

Add or improve keyboard shortcuts:

- Escape: Pause or resume.
- Enter: Activate the selected menu button when appropriate.
- Arrow keys: Navigate menu buttons when appropriate.

Do not interfere with the existing flying carpet controls.

## 8. Mobile and laptop support

Make the Pause Menu and Settings screen work on:
- Laptop.
- Desktop.
- Mobile browser.
- Touchscreen devices.

Requirements:
- Buttons must be large enough to tap.
- Sliders must work with mouse and touch.
- Panels must fit smaller screens.
- Prevent the menu from going outside the screen.
- Keep text readable.

## 9. Visual design

Use the existing fantasy art style.

Add:
- Magical panel borders.
- Soft glowing buttons.
- Smooth menu transitions.
- Hover and click animations.
- A subtle dark overlay behind menus.

Do not make the menu too bright or distracting.

## 10. Testing

Test the following:

- Pause button works.
- Escape key pauses the game.
- Gameplay fully stops while paused.
- Resume continues from the same position.
- Restart Level works with confirmation.
- Settings screen opens and closes.
- Music volume slider works.
- Sound effects volume slider works.
- Music and sound toggles work.
- Fullscreen works where supported.
- Settings remain saved after refreshing.
- Level progress remains saved.
- No duplicate event listeners are created.
- No JavaScript errors appear in the console.

The final result must be a fully working Pause Menu and Settings system integrated into my existing game. Do not just describe the features. Implement them and test them.

Expected result: Your game will have a working pause menu, restart option, settings screen, volume controls, sound toggles, and fullscreen support.

After Phase 18 is completed and tested, continue with Phase 19 – Victory Ending & Final Game Completion.


### Phase 19 – Victory Ending & Final Game Completion

This phase creates a satisfying ending when the player completes all five levels of Flying Carpet – G0437.

Copy and paste this complete prompt into Google Antigravity.

Continue developing my existing game project **G0437 – Flying Carpet**.

This is **Phase 19: Victory Ending and Final Game Completion**.

IMPORTANT:
- Do not create a new project.
- Do not delete or break any features from Phases 1–18.
- Keep the existing HTML, CSS, JavaScript, Canvas, and game architecture.
- Reuse the existing five levels, player, level completion system, rewards, achievements, save progress, menus, and audio.
- Inspect the current project before making changes.
- The ending must be fully functional, not just a visual mockup.

## 1. Create the final level completion sequence

When the player completes Level 5 – The Sky Palace:

- Stop normal gameplay.
- Prevent the player from taking further damage.
- Trigger a special final victory animation.
- Show the flying carpet reaching the Sky Palace.
- Display magical lights and sparkling particles.
- Show a grand fantasy celebration.
- Play a suitable victory sound or music.

Make the transition smooth and cinematic.

Do not trigger the ending when the player completes Levels 1–4.

## 2. Create a Victory Screen

After the final animation, display a beautiful fantasy-themed Victory Screen.

Include:

- Large title: **"CONGRATULATIONS!"**
- Subtitle: **"You completed the Flying Carpet Adventure!"**
- A beautiful Sky Palace background.
- The flying carpet and player character.
- Total score.
- Total coins collected.
- Total stars collected.
- All five completed level names.
- Achievements earned during the adventure.

Use readable text and attractive fantasy styling.

## 3. Add working Victory Screen buttons

Create these buttons:

**Play Again**
- Restart the game from Level 1.
- Do not erase permanent saved achievements or rewards.
- Keep the player's unlocked levels.

**Level Select**
- Open the existing Level Select screen.
- Allow replaying unlocked levels.

**Main Menu**
- Return to the existing Main Menu.
- Preserve all saved progress.

**View




### Phase 20 – Final Testing, Bug Fixes & Game Packaging

This is the final phase of your G0437 – Flying Carpet game. It will check that all five levels work, fix remaining bugs, and prepare the game so you can share it with your friend.

Copy and paste this complete prompt into Google Antigravity.

Continue developing my existing game project **G0437 – Flying Carpet**.

This is **Phase 20: Final Testing, Bug Fixes, Optimization and Game Packaging**.

IMPORTANT:
- Do not create a new project.
- Do not delete or break any features from Phases 1–19.
- Keep the existing HTML, CSS, JavaScript, Canvas, and project architecture.
- Inspect the entire existing project before making changes.
- Do not replace working systems with incomplete versions.
- Do not create fake buttons or non-functional features.
- The final game must be playable from beginning to end.

# 1. Test the complete game

Test all five levels in order.

### Level 1 – Cloud Meadow
- Player can control the flying carpet.
- Collectibles can be collected.
- Obstacles and collisions work.
- Portal requirement works.
- Level completion works.

### Level 2 – Windy Sky Bridges
- Wind affects the carpet correctly.
- Sky bridges and obstacles work.
- Collectibles and portal work.
- Level completion unlocks Level 3.

### Level 3 – Crystal Caverns
- Crystal Energy works.
- Crystal Boost works.
- Gates and switches work.
- Collectibles and portal work.
- Level completion unlocks Level 4.

### Level 4 – Storm Kingdom
- Storm wind works.
- Lightning hazards work.
- Storm Shield works.
- Checkpoints and portal work.
- Level completion unlocks Level 5.

### Level 5 – The Sky Palace
- All required mechanics work together.
- Final collectibles and puzzles work.
- The final portal activates correctly.
- The victory ending appears after completing the level.

# 2. Test all game systems

Check every system that has already been implemented:

- Main Menu.
- Level Select.
- Player movement and physics.
- Carpet flying animation.
- HUD and score.
- Collectibles and coins.
- Treasure chests.
- Achievements.
- Switches, gates, and puzzles.
- Obstacles and hazards.
- Health and lives.
- Checkpoints and respawning.
- Level unlocking and save progress.
- Music and sound effects.
- Pause Menu.
- Settings screen.
- Volume controls.
- Fullscreen.
- Victory and game-over screens.

If any system is broken, repair it using the existing project code.

# 3. Fix gameplay bugs

Look for and fix problems such as:

- Carpet getting stuck inside walls.
- Player falling through platforms.
- Incorrect collision detection.
- Collectibles being collected more than once.
- Gates not opening.
- Portals not activating.
- Player taking damage repeatedly in one collision.
- Checkpoints not saving correctly.
- Level progress disappearing after refresh.
- Buttons not responding.
- Pause menu allowing gameplay to continue.
- Restarting a level incorrectly resetting permanent progress.
- Music playing multiple times.
- Game-over screen appearing incorrectly.

Do not hide bugs with visual changes. Fix the actual cause.

# 4. Improve performance

Optimize the existing game so it runs smoothly on an ordinary laptop.

- Avoid unnecessary calculations every frame.
- Remove duplicate event listeners.
- Stop unnecessary animation loops.
- Reuse particle objects where appropriate.
- Remove unused assets and duplicate code only when safe.
- Avoid excessive particle effects.
- Optimize background rendering.
- Prevent memory leaks.
- Keep keyboard and mouse controls responsive.

The game should remain playable even on a laptop with limited performance.

# 5. Test keyboard and mouse controls

Verify that:

- All existing movement keys work.
- Mouse clicks work on every menu button.
- Escape pauses and resumes correctly.
- Menu navigation works.
- Restart Level works.
- Level Select works.
- Settings controls work.
- Fullscreen works where supported.

Do not change the existing controls unless necessary to fix a problem.

# 6. Test saving and loading

Test the existing save system.

Verify that:
- Unlocked levels remain unlocked after refreshing.
- Collected permanent rewards remain saved.
- Achievements remain saved.
- Settings remain saved.
- The game loads saved progress correctly.
- New players can start with clean default progress.

Add a working **Reset Save Data** option only if one does not already exist.

Before resetting, show a confirmation message explaining that saved progress will be deleted.

Do not automatically erase the player's save data.

# 7. Final victory ending

Check the complete ending sequence.

When the player finishes Level 5:
- Stop normal gameplay.
- Play the existing victory music or victory sound.
- Show a beautiful fantasy victory screen.
- Display a message such as "You Saved the Sky Kingdom!"
- Show the player's final score.
- Show total stars and coins collected.
- Show achievements earned.
- Add working buttons for:
  - Play Again
  - Level Select
  - Main Menu

Make sure the ending can only be triggered once per completion.

If the victory ending already exists from Phase 19, improve and test it instead of creating a duplicate.

# 8. Prepare the game for sharing

Inspect the project structure.

Make sure the game includes all required files:
- HTML files.
- CSS files.
- JavaScript files.
- Images and sprites.
- Audio files.
- Fonts, if used.
- Other required game assets.

Do not include unnecessary temporary files, cache files, or unrelated personal documents.

Create a clear project structure if needed, without breaking existing file paths.

Add a simple README file containing:

**Game Name:** Flying Carpet
**Game ID:** G0437
**Genre:** Fantasy Adventure
**Levels:** 5
**How to Play:** Explain the controls.
**How to Run:** Explain how to open and play the game.
**Project Files:** Briefly describe the important folders and files.

# 9. Create a ZIP package

Prepare the complete game project for sharing.

- Include all necessary game files and assets.
- Keep the original project intact.
- Do not delete the original project.
- Create a separate ZIP copy of the final game.
- Use a clear filename such as `Flying_Carpet_G0437_Final.zip`.
- Verify that the ZIP contains the required files.
- Make sure the project can be extracted and opened on another computer.

If ZIP creation is not available in the current environment, explain the exact steps to create the ZIP using the laptop's file manager.

# 10. Final verification

Before finishing:

1. Run the game from the beginning.
2. Play through all five levels as far as possible.
3. Test the victory ending.
4. Refresh the game and check saved progress.
5. Test the game after extracting the ZIP into a separate folder.
6. Check for missing images or audio.
7. Check for JavaScript errors.
8. Confirm that all major buttons work.
9. Confirm that the game does not require the original development environment to play, unless the project specifically requires it.

Do not claim that a test passed unless you actually performed it.

# FINAL RESULT

The final result must be a complete, playable five-level fantasy game called **Flying Carpet – G0437**, with working gameplay, menus, collectibles, puzzles, saving, audio, settings, and a proper victory ending.

Finish by telling me:
- What bugs were fixed.
- What tests were completed.
- Whether the game is ready to share.
- Where the final ZIP file was created.

Do not just provide instructions or a report. Perform the available implementation, testing, and packaging work in my existing project.

Expected result: Your five-level game will be checked and prepared as a shareable project. Keep your original project folder safe, and make sure Antigravity actually creates and verifies the ZIP before you send it to your friend.