"use client";

import { useState } from "react";

import ModalWrapper from "@/ui/modal/ModalWrapper";
import ModalHeader from "@/ui/modal/ModalHeader";
import CancelBtn from "@/ui/button/CancelBtn";

import { createCharacter } from "@/services/characterService";
import { useDispatch } from "react-redux";
import { addToCharacterList } from "@/store/slices/charactersSlice";

const AddCharacterModal = ({ closeModal, scriptId }) => {
	const dispatch = useDispatch();
	const [name, setName] = useState("");
	const [role, setRole] = useState("");

	async function handleAddCharacter() {
		try {
			const character = await createCharacter(scriptId, { name, role });

			dispatch(addToCharacterList(character.data));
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

	return (
		<ModalWrapper>
			<ModalHeader closeModal={closeModal}>Add Character</ModalHeader>

			<input
				type="text"
				value={name}
				onChange={(e) => handleNameChange(e.target.value)}
				name="name"
				id="user-name"
				className="border border-gray-200 px-3 py-2 rounded-xl w-full"
			/>
			<input
				type="text"
				value={role}
				onChange={(e) => handleRoleChange(e.target.value)}
				name="role"
				id="user-role"
				className="border border-gray-200 px-3 py-2 rounded-xl w-full"
			/>

			<div className="flex flex-row justify-between gap-4">
				<button
					type="submit"
					className="px-6 py-2 cursor-pointer text-white rounded-xl bg-blue-600"
					onClick={handleAddCharacter}
				>
					Done
				</button>

				<CancelBtn handleClose={closeModal}>Cancel</CancelBtn>
			</div>
		</ModalWrapper>
	);
};

export default AddCharacterModal;
