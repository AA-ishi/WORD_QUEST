export const questHandler = (c) => {
  return c.json({
    message: "Welcome to WORD QUEST API",
    endpoints: {
      wordquest: "/wordquest",
      dataquest: "/dataquest"
    }
  });
};