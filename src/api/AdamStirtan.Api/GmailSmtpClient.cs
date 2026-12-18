using MailKit.Net.Smtp;
using MailKit.Security;
using Microsoft.Extensions.Configuration;
using Microsoft.Extensions.Logging;
using MimeKit;

namespace AdamStirtan.Api;

/// <summary>
/// Sends contact-form submissions to Adam by email via Gmail SMTP
/// (smtp.gmail.com:587, STARTTLS).
/// Configuration (Azure app settings / environment variables):
///   GMAIL_SMTP_APP_PASSWORD  required, a Google App Password (needs
///                            2-Step Verification on the account), never
///                            the account password, server-side only
///   GMAIL_SMTP_USER          optional, default adamstirtan@gmail.com
///   CONTACT_EMAIL_TO         optional, default adamstirtan@gmail.com
/// </summary>
public sealed class GmailSmtpClient(IConfiguration configuration, ILogger<GmailSmtpClient> logger)
{
    private string User => configuration["GMAIL_SMTP_USER"] is { Length: > 0 } value ? value : "adamstirtan@gmail.com";
    private string? AppPassword => configuration["GMAIL_SMTP_APP_PASSWORD"] is { Length: > 0 } value ? value : null;
    private string To => configuration["CONTACT_EMAIL_TO"] is { Length: > 0 } value ? value : "adamstirtan@gmail.com";

    public async Task<string> SendLeadAsync(
        string name, string business, string email, string phone, string message, CancellationToken ct)
    {
        if (AppPassword is null)
        {
            logger.LogError("GMAIL_SMTP_APP_PASSWORD is not configured; contact form email cannot be sent.");
            throw new ApiException(503, "email_not_configured",
                "The message could not be sent. Please email adamstirtan@gmail.com directly.");
        }

        var subject = business.Length > 0
            ? $"Website contact: {name} ({business})"
            : $"Website contact: {name}";
        var text = string.Join('\n',
            $"Name: {name}",
            $"Business: {(business.Length > 0 ? business : "(not provided)")}",
            $"Email: {email}",
            $"Phone: {(phone.Length > 0 ? phone : "(not provided)")}",
            "",
            "Message:",
            message,
            "",
            "Sent from the contact form at adamstirtan.net. Reply to this email to answer the visitor.");

        var mail = new MimeMessage();
        mail.From.Add(new MailboxAddress("adamstirtan.net contact form", User));
        mail.To.Add(MailboxAddress.Parse(To));
        mail.ReplyTo.Add(MailboxAddress.Parse(email));
        mail.Subject = subject;
        mail.Body = new TextPart("plain") { Text = text };

        try
        {
            using var smtp = new SmtpClient { Timeout = 30000 };
            await smtp.ConnectAsync("smtp.gmail.com", 587, SecureSocketOptions.StartTls, ct);
            await smtp.AuthenticateAsync(User, AppPassword, ct);
            var id = await smtp.SendAsync(mail, ct);
            await smtp.DisconnectAsync(true, ct);
            return id;
        }
        catch (Exception ex) when (ex is not OperationCanceledException)
        {
            logger.LogError(ex, "Gmail SMTP failed to send contact email.");
            throw new ApiException(503, "email_failed",
                "The message could not be sent. Please email adamstirtan@gmail.com directly.");
        }
    }
}
