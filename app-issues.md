##### &#x20;1. Mode Changing Issues -Mani (In Meeting)

1\. The application is unable to change between modes.

2\. Changing modes takes more time than expected.

3\. If the user selects the mode that is already active, the application should not initiate any processing.

4\. When selecting a different mode, the application starts processing but does not complete the operation. It remains stuck in the processing state.

5\. During this processing time, temperature readings are unavailable.

6\. After closing the processing state, it takes some time for the temperature readings to appear again.

7\. The application does not allow the user to interact with any other options while mode changing is in progress. Only Alarms and Logout can be interacted
================================================================

##### \### 5. Temperature Change Confirmation - Mani

1\. When changing the temperature through chat, the user can customize the desired temperature.

2\. However, each time the temperature is increased or decreased, a separate confirmation dialog box appears. For example, when changing the temperature from 27°C to 25°C, the application processes the changes individually (27°C to 26°C and then 26°C to 25°C), displaying a confirmation dialog for each change.

3\. The preferred method is to select the desired temperature first and display a single confirmation dialog showing the final selected temperature, rather than requesting confirmation for every individual change.
==========================================================================

##### \### 7. Fan Speed Synchronization - Mani(check with mathew in live meeting)

1\. When the fan speed is changed through the UNIT, the fan speed displayed on the unit changes, but the application does not reflect the updated fan speed.

=================================================================

##### \### 8. Application \& Unit Synchronization Delay - Mani(check with in live meeting)

1\. The application takes more than 20 seconds to reflect changes made on the unit.

2\. For example, when the unit mode is changed from IDEC to Fan, the application takes approximately 25 seconds to reflect the change.

====================================================================


##### \### 10. Dial Operation \& Unit Restart Issues - Mani

1\. When starting to change the dial, the unit display repeatedly turns OFF and ON. happend once

2\. The unit has to be switched OFF directly from the board to stop this behaviour.

3\. When changing the temperature using the dial, the unit turns OFF but does not turn ON again.

4\. Meanwhile, the application remains stuck in the processing state.