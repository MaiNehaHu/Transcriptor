const API_URL = process.env.NEXT_PUBLIC_API_URL;

// get characters
const getAllCharacters = async (scriptId) => {
	const response = await fetch(`${API_URL}/api/characters/${scriptId}`);

	if (!response.ok) {
		throw new Error("Failed to fetch characters");
	}

	const result = await response.json();

	return result;
};

const getCharacterById = async (characterId) => {
	const response = await fetch(
		`${API_URL}/api/characters/character/${characterId}`,
	);

	const result = await response.json();

	if (!response.ok) {
		throw new Error(result.message || "Failed to fetch character by ID");
	}

	return result;
};

const createCharacter = async (scriptId, data) => {
	const response = await fetch(`${API_URL}/api/scripts/${scriptId}`, {
		method: "POST",
		headers: { "Content-Type": "application/json" },
		body: JSON.stringify(data),
	});

	const result = await response.json();

	if (!response.ok) {
		throw new Error(result.message || "Failed to create character");
	}

	return result;
};

const updateCharacter = async (scriptId, characterId, data) => {
	const response = await fetch(
		`${API_URL}/api/scripts/${scriptId}/characters/${characterId}`,
		{
			method: "PUT",
			headers: { "Content-Type": "application/json" },
			body: JSON.stringify(data),
		},
	);

	const result = await response.json();

	if (!response.ok) {
		throw new Error(result.message || "Failed to update character");
	}

	return result;
};

const deleteCharacter = async (scriptId, characterId) => {
	const response = await fetch(
		`${API_URL}/api/scripts/${scriptId}/characters/${characterId}`,
		{
			method: "DELETE",
		},
	);

	const result = await response.json();

	if (!response.ok) {
		throw new Error(result.message || "Failed to delete character");
	}

	return result;
};

module.exports = {
	getAllCharacters,
	createCharacter,
	updateCharacter,
	deleteCharacter,
	getCharacterById,
};
