# Sugar Drift — password-protected playtest

The game payload is AES-256-GCM encrypted with a unique salt and nonce; the unlock key is derived with PBKDF2-SHA256, 600,000 iterations. The public player shell and Rive runtime contain no password or unencrypted game file. The editable source is maintained separately in a private repository. This is browser-side encryption, not a server-hosted account system. Anyone given the password can unlock and copy the game.
