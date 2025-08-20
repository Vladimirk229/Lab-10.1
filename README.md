The program has 4 components:
1. Counter. The core of the application, responsible for managing everything, including the current count, step value, and count history. It also handles data persistence using localStorage and supports keyboard interaction by listening to arrow key events.
2. StepInput. Provides a simple input field where the user can enter the desired step value by which the counter will increase or decrease. It ensures the step value is always a valid number and passes any changes back to the main component.
3. Controls. Contains three buttons: one to increment the counter, one to decrement it, and another one to reset the count and clear the history. It doesn't have any significant functionality other than that.
4. CountHistory. Displays a list of all previous counter values, allowing users to see how the count has changed over time.
