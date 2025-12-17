const url = "https://spies-test-server.vercel.app/people";

export async function getTranscriptions() {
  try {
    const res = await fetch(url);
    const text = await res.text();

    console.log(text); 
    saveRawArray(text);

    console.log("Hey man, your data is saved");
  } catch (err) {
    console.error("Have you problem:", err);
  }
}

// getTranscriptions();
