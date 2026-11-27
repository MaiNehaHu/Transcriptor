"use client";

import { useEffect, useState } from "react";

import {
	deleteCharacter,
	getCharacterById,
	updateCharacter,
} from "@/services/characterService";

import ModalWrapper from "@/ui/modal/ModalWrapper";
import ModalHeader from "@/ui/modal/ModalHeader";
import CancelBtn from "@/ui/button/CancelBtn";
import {
	editCharacterDetails,
	removeFromCharacterList,
} from "@/store/slices/charactersSlice";
import { useDispatch } from "react-redux";

const EditCharacterModal = ({ closeModal, characterId, scriptId }) => {
	const dispatch = useDispatch();
	const [name, setName] = useState("");
	const [role, setRole] = useState("");
	const [character, setCharacter] = useState();
	const [showUpdate, setShowUpdate] = useState("");

	async function saveCharacterUpdate() {
		try {
			if (character && name == character.name && role == character.role)
				return;

			const data = { name, role };

			const updatedCharacter = await updateCharacter(
				scriptId,
				characterId,
				data,
			);

			dispatch(editCharacterDetails(updatedCharacter.data));
		} catch (err) {
			console.log("Failed to update character: ", err.message);
			throw new Error("Failed to update character");
		} finally {
			closeModal();
		}
	}

	async function handleDeleteCharacter() {
		try {
			await deleteCharacter(scriptId, characterId);

			dispatch(removeFromCharacterList(characterId));
		} catch (err) {
			console.log("Failed to update character: ", err.message);
			throw new Error("Failed to update character");
		} finally {
			closeModal();
		}
	}

	function handleNameChange(name) {
		setName(name);
	}

	function handleRoleChange(role) {
		setRole(role);
	}

	function handleShowUpdate(updateIdFor) {
		setShowUpdate(updateIdFor);
	}
	function hideShowUpdate() {
		setShowUpdate("");
	}

	useEffect(() => {
		async function fetchCharacterDetails(characterId) {
			try {
				const result = await getCharacterById(characterId);

				setName(result.data.name);
				setRole(result.data.role);
				setCharacter(result.data);
			} catch (err) {
				console.log("Failed to fetch character: ", err.message);
				throw new Error("Failed to fetch character");
			}
		}
		fetchCharacterDetails(characterId);
	}, [characterId]);

	return (
		<ModalWrapper>
			<ModalHeader closeModal={closeModal}>
				{showUpdate.trim() && character && showUpdate == "name" ? (
					<>
						Updating: {character.name} to {name}
					</>
				) : showUpdate == "role" ? (
					<>
						Updating: {character.role} to {role}
					</>
				) : (
					<></>
				)}
			</ModalHeader>

			<input
				type="text"
				value={name}
				onClick={() => handleShowUpdate("name")}
				onBlur={hideShowUpdate}
				onChange={(e) => handleNameChange(e.target.value)}
				name="name"
				id="user-name"
				className="border border-gray-200 px-3 py-2 rounded-xl w-full"
			/>
			<input
				type="text"
				value={role}
				onClick={() => handleShowUpdate("role")}
				onBlur={hideShowUpdate}
				onChange={(e) => handleRoleChange(e.target.value)}
				name="role"
				id="user-role"
				className="border border-gray-200 px-3 py-2 rounded-xl w-full"
			/>

			<div className="flex flex-row justify-between gap-4">
				<button
					type="submit"
					className="px-6 py-2 cursor-pointer text-white rounded-xl bg-blue-600"
					onClick={saveCharacterUpdate}
					disabled={!name || !role}
				>
					Save
				</button>

				<CancelBtn
					disabled={!name || !role}
					handleClose={handleDeleteCharacter}
				>
					Delete
				</CancelBtn>
			</div>
		</ModalWrapper>
	);
};

export default EditCharacterModal;
