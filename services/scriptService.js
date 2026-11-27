const API_URL = process.env.NEXT_PUBLIC_API_URL;

// only 1 script
const getScript = async () => {
	const response = await fetch(`${API_URL}/api/scripts`, {
		cache: "no-store",
	});

	if (!response.ok) {
		throw new Error("Failed to fetch script");
	}

	const scripts = await response.json();

	return scripts.data[0];
};

// update script -> title, content
const updateScriptContent = async (scriptId, data) => {
	const response = await fetch(`${API_URL}/api/scripts/${scriptId}/content`, {
		method: "PATCH",
		headers: { "Content-Type": "application/json" },
		body: JSON.stringify(data),
	});

	const result = await response.json();

	if (!response.ok) {
		throw new Error(result.message || "Failed to update script");
	}

	return result;
};

const updateScriptTitle = async (scriptId, body) => {
	const response = await fetch(`${API_URL}/api/scripts/${scriptId}/title`, {
		method: "PATCH",
		headers: { "Content-Type": "application/json" },
		body: JSON.stringify(body),
	});

	const result = await response.json();

	if (!response.ok) {
		throw new Error(result.message || "Failed to update script title");
	}

	return result;
};

// acquire title lock
const acquireTitleLock = async (scriptId, clientId) => {
	const response = await fetch(
		`${API_URL}/api/scripts/${scriptId}/title-lock`,
		{
			method: "POST",
			headers: { "Content-Type": "application/json" },
			body: JSON.stringify({ clientId }),
		},
	);

	const result = await response.json();

	if (!response.ok) {
		throw new Error(result.message || "Failed to acquire lock");
	}

	return result;
};

// release title lock
const releaseTitleLock = async (scriptId, clientId) => {
	const response = await fetch(
		`${API_URL}/api/scripts/${scriptId}/title-lock`,
		{
			method: "DELETE",
			headers: { "Content-Type": "application/json" },
			body: JSON.stringify({ clientId }),
		},
	);

	const result = await response.json();

	if (!response.ok) {
		throw new Error(result.message || "Failed to release lock");
	}

	return result;
};

module.exports = {
	getScript,
	updateScriptContent,
	updateScriptTitle,
	acquireTitleLock,
	releaseTitleLock,
};
