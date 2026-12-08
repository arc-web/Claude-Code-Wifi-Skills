---
name: eero-cloud-read
description: Read-only look at an eero network through the unofficial cloud API the eero app uses. Use when the user has an eero router and the agent needs the list of eeros, connected devices, each device's frequency band and signal, and no local tool can see the router. This skill is in progress.
---

# Eero Cloud Read

Read the networks, eeros and connected devices on an eero account through the same cloud API the eero app uses. **This skill is in progress.**

The API is **unofficial** and can break at any time. Treat every field as "may be missing". If a call fails, report the failure and stop. Do not retry in a loop.

## Redact

Never show the user token, the verification code, the account email or phone, the network ID, device names, device addresses or public IP. Write them as `<token>`, `<code>`, `<account>`, `<network-id>`, `<device-name>`, `xx:xx:xx:xx:xx:xx`, `<public-ip>`. Show only the fields that carry the signal: connected, band, signal.

## Rules

- **Read only.** Use GET for data. The only POST calls allowed are the two sign-in calls below. Never send PUT, PATCH, DELETE or any POST to a settings route. To change a setting, tell the user to run `/router-audit`.
- **The token stays out of files and chat.** Keep it in a shell variable for this session, or in the user's password manager. Never write it to a file in the repo or on disk, never print it, never echo it in a command shown to the user.
- **The account owner reads the code.** The verification code goes to the account owner's own inbox or phone. The agent cannot read it. Ask the owner to read it to you, then use it once.
- **Measuring is free, changing is not.** This skill changes nothing.
- Do not start background jobs. Run only when asked.

## Phase 1: Sign in

Base URL: `https://api-user.e2ro.com/2.2`

1. Ask the user for the account login (email or phone). Use it only in this request.
2. Request a code. The response carries a user token and the service sends a code to the account owner:

```
curl -s -X POST "https://api-user.e2ro.com/2.2/login" \
  -H "Content-Type: application/json" \
  -d '{"login": "<account>"}'
```

3. Read the token out of the response into a shell variable without printing it (for example, parse it with `jq -r` into `EERO_TOKEN`). Do not display it.
4. Ask the account owner to read the code from their own inbox. Then verify:

```
curl -s -X POST "https://api-user.e2ro.com/2.2/login/verify" \
  -H "Cookie: s=$EERO_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"code": "<code>"}'
```

If verification fails, report it and stop. Do not guess codes.

## Phase 2: Read

Send the token as `Cookie: s=$EERO_TOKEN` on every call.

1. `GET /account` lists the networks. Pick the network the user means, by asking if there is more than one.
2. `GET /networks/<network-id>` for the network summary.
3. `GET /networks/<network-id>/eeros` for each eero (the router units).
4. `GET /networks/<network-id>/devices` for each connected device. For each, read:
   - **connected** (is it online now)
   - **frequency band** (2.4 GHz, 5 GHz or 6 GHz)
   - **signal** (strength as the API reports it, with its unit)

Example shape:

```
curl -s "https://api-user.e2ro.com/2.2/networks/<network-id>/devices" \
  -H "Cookie: s=$EERO_TOKEN"
```

## Phase 3: Report

Summarize with masked names: how many devices are connected, which band each sits on, and which have weak signal. A device on 2.4 GHz next to the router may be a sticky band case: tell the user and offer `band-check`.

Say what the API did not return. Do not fill gaps with guesses. Do not claim a fix: this skill only reads.

## Phase 4: Clean up

Unset the variable (`unset EERO_TOKEN`) when done. Tell the user the token was held in memory only. If the user kept it in a password manager, that is their choice and stays there.
