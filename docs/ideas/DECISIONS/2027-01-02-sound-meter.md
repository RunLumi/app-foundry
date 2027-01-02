# Sound meter (ASO cohort rank 12) skipped by the build cycle, 2027-01-02

Run `20270102-1516` skipped rank 12, `sound meter`, and built rank 13 (loan calculator, Loanrail) instead.

Reason: a sound meter's core is microphone level in decibels. The cycle cannot verify microphone calibration or
accuracy on physical devices (its rules exclude camera, GPS and sensor features it cannot verify), and an
uncalibrated dB reading invites accuracy claims the app could not back. Revisit when a device-testing pass with a
reference meter is available.
