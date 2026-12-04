const API_URL = "https://jsonplaceholder.typicode.com/todos?_limit=10";

export async function fetchTasks() {
  const response = await fetch(API_URL);

  if (!response.ok) {
    throw new Error("The API request failed");
  }

  return response.json();
}
