
export default app;

// Start a local server when running npm start.
// Vercel will import the exported Express application.
if (!process.env.VERCEL) {
  const PORT = process.env.PORT || 3000;

  app.listen(PORT, () => {
    console.log(
      `StudyMate AI running at http://localhost:${PORT}`
    );
  });
}
