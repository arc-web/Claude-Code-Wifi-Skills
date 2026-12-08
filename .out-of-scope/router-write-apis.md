# Changing router settings through unofficial APIs

Skills may read a router's state through an unofficial cloud API (see `in-progress/eero-cloud-read`), but no skill writes settings through one.

## Why this is out of scope

Unofficial write endpoints change without notice, and a half-applied router change can drop every device in the house. Router changes go through the vendor's own app or admin page, one change at a time, inside `/router-audit`.
