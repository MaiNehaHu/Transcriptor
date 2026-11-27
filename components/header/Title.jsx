"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";

import {
	acquireTitleLock,
	// getScript,
	releaseTitleLock,
	updateScriptTitle,
} from "@/services/scriptService";
import { setActiveScript } from "@/store/slices/activeScript";
import { MicAudioLinesIcon } from "lucide-react";

const Title = () => {
	const router = useRouter();
	const dispatch = useDispatch();
	const script = useSelector((state) => state.script.script);

	const title = script ? script.title : "";
	const [editing, setEditing] = useState(false);
	const [titleDraft, setTitleDraft] = useState("Title");

	async function startEditing() {
		try {
			setEditing(true);
			setTitleDraft(title);
			// lock title

			await acquireTitleLock(script._id, "neha-b-1");
		} catch (err) {
			console.log("Failed to edit: ", err);

			throw new Error("Failed to edit");
		}
	}

	async function saveTitle() {
		try {
			const newTitle = titleDraft.trim();

			if (newTitle == title) return;

			// const latestScript = await getScript();

			// call api
			const updatedScript = await updateScriptTitle(script._id, {
				title: newTitle,
				clientId: "neha-b-1", // from localhost
				expectedVersion: script.version,
			});

			dispatch(
				setActiveScript({
					...script,
					title: newTitle,
					version: updatedScript.data.version,
				}),
			);
		} catch (err) {
			console.log(err);

			throw new Error("Failed to edit: ", err.message);
		} finally {
			await releaseTitleLock(script._id, "neha-b-1");

			setEditing(false);
			router.refresh();
		}
	}

	if (!script) return <p></p>;

	return (
		<div className="flex flex-row items-center sm:gap-2 gap-0">
			<div className="sm:block hidden">
				<MicAudioLinesIcon className="text-black dark:text-white my-2" />
			</div>

			{!editing ? (
				<div
					onClick={startEditing}
					className="cursor-text border border-transparent hover:border hover:border-gray-500 py-2 sm:px-3 px-1.5 rounded-md max-w-[200px] truncate"
				>
					{title}
				</div>
			) : (
				<>
					<input
						autoFocus
						type="text"
						name="title"
						value={titleDraft}
						onChange={(e) => setTitleDraft(e.target.value)}
						onBlur={saveTitle}
						onKeyDown={(e) => {
							if (e.key == "Enter") e.target.blur();
							if (e.key == "Escape") {
								setTitleDraft(title);
								setEditing(false);
							}
						}}
						id="script-title"
						className="p-2 sm:px-3 px-1.5 rounded-md max-w-[200px]"
					/>
				</>
			)}
		</div>
	);
};

export default Title;
