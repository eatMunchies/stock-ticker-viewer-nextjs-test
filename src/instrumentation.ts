export async function register() {

  if (process.env.NEXT_RUNTIME !== "nodejs") return;

  const { runStartupJob } = await import("./jobs/startup");
  await runStartupJob();
}