const API_BASE =
  "https://69b691d2583f543fbd9e0575.mockapi.io/user";

const handleResponse = async (response, errorMessage) => {
  if (!response.ok) {
    throw new Error(errorMessage);
  }
  return await response.json();
};

export const fetchContactsApi = async () => {
  const response = await fetch(API_BASE);
  return handleResponse(response, "Failed to fetch contacts");
};

export const addContactApi = async ({ name, number }) => {
  const response = await fetch(API_BASE, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name, number }),
  });
  return handleResponse(response, "Failed to add contact");
};

export const deleteContactApi = async (id) => {
  const response = await fetch(`${API_BASE}/${id}`, {
    method: "DELETE",
  });
  await handleResponse(response, "Failed to delete contact");
  return id;
};
