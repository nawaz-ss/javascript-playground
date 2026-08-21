function getUser() {
  return Promise.resolve({
    id: 1,
    name: "Nawaz"
  });
}

async function main() {
  try {
    const user = await getUser();
    console.log(user);
  } catch (error) {
    console.error(error);
  }
}

main();

// async function always returns a Promise.
// await pauses execution of that async function,
// not the entire JavaScript runtime.
