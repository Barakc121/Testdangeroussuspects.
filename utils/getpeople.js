const url = "https://spies-test-server.vercel.app/people";

export function saveRawArray(data) {
  console.log(data);
}

export async function getPeople() {
  try {
    const res = await fetch(url);
    if (!res.ok) throw new Error(res.status);
    const data = await res.text();
    saveRawArray(data);
    return data
  } catch (err) {
    console.error("Error:", err);
  }
}

// getPeople();
