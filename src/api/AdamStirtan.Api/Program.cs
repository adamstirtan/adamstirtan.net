using AdamStirtan.Api;
using Microsoft.Azure.Functions.Worker.Builder;
using Microsoft.Extensions.DependencyInjection;
using Microsoft.Extensions.Hosting;

var builder = FunctionsApplication.CreateBuilder(args);
builder.ConfigureFunctionsWebApplication();
builder.Services.AddSingleton<GmailSmtpClient>();
builder.Services.AddSingleton<LeadService>();
await builder.Build().RunAsync();
