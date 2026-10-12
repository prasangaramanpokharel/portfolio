#!/usr/bin/env python3
"""Send an email over SMTP.

Usage:
    export SMTP_HOST=smtp.gmail.com
    export SMTP_PORT=587
    export SMTP_USER=you@example.com
    export SMTP_PASS=your-app-password
    python script/email.py --to someone@example.com --subject "Hi" --body "Hello!"

Or as a module:
    from script.email import send_email, EmailConfig
    send_email(
        EmailConfig(host="smtp.gmail.com", port=587, username="you@example.com", password="secret"),
        to="someone@example.com",
        subject="Hi",
        body="Hello!",
    )
"""

from __future__ import annotations

import argparse
import os
import smtplib
import sys
from dataclasses import dataclass
from email.message import EmailMessage
from email.utils import formataddr


@dataclass
class EmailConfig:
    host: str
    port: int = 587
    username: str | None = None
    password: str | None = None
    use_tls: bool = True
    sender: str | None = None
    sender_name: str | None = None
    timeout: int = 30


def _build_message(config: EmailConfig, to, subject, body, html=None, cc=None, bcc=None, reply_to=None) -> EmailMessage:
    sender = config.sender or config.username
    if not sender:
        raise ValueError("No sender address. Set config.sender or config.username.")

    msg = EmailMessage()
    msg["From"] = formataddr((config.sender_name or "", sender)) if config.sender_name else sender
    msg["To"] = ", ".join(to if isinstance(to, (list, tuple)) else [to])
    msg["Subject"] = subject
    if cc:
        msg["Cc"] = ", ".join(cc if isinstance(cc, (list, tuple)) else [cc])
    if reply_to:
        msg["Reply-To"] = reply_to

    msg.set_content(body or "")
    if html:
        msg.add_alternative(html, subtype="html")
    return msg


def send_email(config: EmailConfig, to, subject, body, html=None, cc=None, bcc=None, reply_to=None) -> None:
    """Send an email. Raises on failure."""
    msg = _build_message(config, to, subject, body, html, cc, bcc, reply_to)

    recipients = []
    for field in (to, cc, bcc):
        if not field:
            continue
        recipients.extend(field if isinstance(field, (list, tuple)) else [field])

    if config.use_tls:
        server = smtplib.SMTP(config.host, config.port, timeout=config.timeout)
        try:
            server.ehlo()
            server.starttls()
            server.ehlo()
            if config.username and config.password:
                server.login(config.username, config.password)
            server.send_message(msg, to_addrs=recipients)
        finally:
            server.quit()
    else:
        server = smtplib.SMTP_SSL(config.host, config.port, timeout=config.timeout)
        try:
            if config.username and config.password:
                server.login(config.username, config.password)
            server.send_message(msg, to_addrs=recipients)
        finally:
            server.quit()


def _read_body(args) -> str:
    if args.body_file:
        with open(args.body_file, "r", encoding="utf-8") as fh:
            return fh.read()
    if args.body:
        return args.body
    if not sys.stdin.isatty():
        return sys.stdin.read()
    return ""


def main() -> int:
    parser = argparse.ArgumentParser(description="Send an email via SMTP.")
    parser.add_argument("--to", required=True, help="Recipient (comma-separated for multiple)")
    parser.add_argument("--subject", required=True)
    parser.add_argument("--body", help="Plain-text body")
    parser.add_argument("--body-file", help="Read body from a file")
    parser.add_argument("--html", help="Optional HTML body")
    parser.add_argument("--cc", help="Cc (comma-separated)")
    parser.add_argument("--bcc", help="Bcc (comma-separated)")
    parser.add_argument("--reply-to")
    parser.add_argument("--host", default=os.getenv("SMTP_HOST", "localhost"))
    parser.add_argument("--port", type=int, default=int(os.getenv("SMTP_PORT", "587")))
    parser.add_argument("--user", default=os.getenv("SMTP_USER"))
    parser.add_argument("--password", default=os.getenv("SMTP_PASS"))
    parser.add_argument("--from-addr", dest="sender", default=os.getenv("SMTP_FROM"))
    parser.add_argument("--from-name", dest="sender_name", default=os.getenv("SMTP_FROM_NAME"))
    parser.add_argument("--no-tls", action="store_true", help="Use implicit SSL instead of STARTTLS")
    parser.add_argument("--dry-run", action="store_true", help="Build and print the message without sending")
    args = parser.parse_args()

    def split(value):
        return [addr.strip() for addr in value.split(",") if addr.strip()] if value else None

    config = EmailConfig(
        host=args.host,
        port=args.port,
        username=args.user,
        password=args.password,
        use_tls=not args.no_tls,
        sender=args.sender,
        sender_name=args.sender_name,
    )

    try:
        if args.dry_run:
            msg = _build_message(config, split(args.to), args.subject, _read_body(args), args.html, split(args.cc), split(args.bcc), args.reply_to)
            print(msg)
            return 0

        send_email(
            config,
            to=split(args.to),
            subject=args.subject,
            body=_read_body(args),
            html=args.html,
            cc=split(args.cc),
            bcc=split(args.bcc),
            reply_to=args.reply_to,
        )
        print(f"Email sent to {args.to}")
        return 0
    except Exception as exc:  # noqa: BLE001 - surface any SMTP/OS error to the CLI
        print(f"Failed to send email: {exc}", file=sys.stderr)
        return 1


if __name__ == "__main__":
    raise SystemExit(main())
