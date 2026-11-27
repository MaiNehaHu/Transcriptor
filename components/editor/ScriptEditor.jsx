"use client";

import { useEditor } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import { MicAudioLines } from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";

import DictatorModal from "@/components/dictation/DictatorModal";
import ScriptEditorSkeleton from "@/ui/skeleton/ScriptEditorSkeleton";
import TipTap from "@/ui/editor/TipTap";

import { getScript, updateScriptContent } from "@/services/scriptService";
import { clearSelectedCharacter } from "@/store/slices/editorSlice";
import {
	setActiveScript,
	setScriptFetchFailed,
	setScriptLoading,
} from "@/store/slices/activeScript";

const savingResult = {
	SAVED: "Saved",
	FAIL: "Failed to Save",
	PROCESS: "Saving...",
};

const ScriptEditor = () => {
	// save it after user stops for 3-4 seconds like debounce
	// we have to maintaine timer
	const router = useRouter();
	const dispatch = useDispatch();
	const {
		data: script,
		loadingScript,
		failedScriptFetching,
	} = useSelector((state) => state.script);
	const selectedCharacter = useSelector(
		(state) => state.editor.selectedCharacterName,
	);

	const saveTimer = useRef(null);
	const [saveStatus, setSaveStatus] = useState("");
	const [isDictatorModalOpen, setIsDictatorModalOpen] = useState(false);
	// const [errorInfetching, setErrorInFetching] = useState(false);
	// const [loadingStatus, setLoadingStatus] = useState(false);

	async function handleScriptSave(editorJSON) {
		try {
			setSaveStatus(savingResult.PROCESS);

			const response = await updateScriptContent(script._id, {
				content: editorJSON,
				expectedVersion: script.version,
			});

			dispatch(
				setActiveScript({
					...script,
					content: editorJSON,
					version: response.data.version,
				}),
			);
		} catch (error) {
			setSaveStatus(savingResult.FAIL);
			console.log("Failed to save script: ", error);
		} finally {
			setSaveStatus(savingResult.SAVED);

			router.refresh();

			setTimeout(() => {
				setSaveStatus("");
			}, 2000);
		}
	}

	function handleCloseModal() {
		setIsDictatorModalOpen(false);
	}

	function handleShowDictatorModal() {
		setIsDictatorModalOpen(true);
	}

	function handleScriptUpdateForDictation(transcription) {
		if (!editor || !transcription) return;

		editor.chain().focus().insertContent(transcription).run();

		handleCloseModal();
	}

	const editor = useEditor({
		immediatelyRender: false,

		extensions: [StarterKit],

		content: {
			type: "doc",
			content: [
				{
					type: "paragraph",
				},
			],
		},

		onUpdate: ({ editor }) => {
			clearTimeout(saveTimer.current);

			saveTimer.current = setTimeout(() => {
				handleScriptSave(editor.getJSON());
			}, 4000);
		},
	});

	useEffect(() => {
		if (!editor || !selectedCharacter) return;

		editor
			.chain()
			.focus()
			.insertContent(`<br />${selectedCharacter}: `)
			.run();

		dispatch(clearSelectedCharacter());
	}, [selectedCharacter, editor, dispatch]);

	useEffect(() => {
		async function fetchScript() {
			try {
				// setLoadingStatus(true);
				dispatch(setScriptLoading(true));

				// setErrorInFetching(false);
				dispatch(setScriptFetchFailed(false));

				const activeScript = await getScript();

				dispatch(setActiveScript(activeScript));
			} catch (error) {
				// setErrorInFetching(true);
				dispatch(setScriptFetchFailed(true));

				console.log("Error in fetching script: ", error);
			} finally {
				// setLoadingStatus(false);
				dispatch(setScriptLoading(false));
			}
		}

		fetchScript();
	}, [editor, dispatch]);

	useEffect(() => {
		if (!editor || !script || !script._id) return;

		editor.commands.setContent(
			script.content || {
				type: "doc",
				content: [
					{
						type: "paragraph",
					},
				],
			},
		);
	}, [script?._id, script, editor]);

	if (loadingScript) return <ScriptEditorSkeleton />;

	if (failedScriptFetching) return <p>Something Went Wrong!</p>;

	return (
		script && (
			<>
				{saveStatus && (
					<p
						className={`absolute px-3 py-2 m-3 rounded-xl right-0 md:top-0 bottom-0 h-fit dark:text-white ${
							savingResult.SAVED === saveStatus
								? "md:text-base text-sm border border-green-500 bg-green-200 dark:bg-green-800"
								: savingResult.FAIL === saveStatus
									? "border border-red-500 bg-red-100 dark:bg-red-800"
									: "border border-gray-400 bg-white dark:bg-black"
						}`}
					>
						{saveStatus}
					</p>
				)}

				<button
					onClick={handleShowDictatorModal}
					className="md:absolute relative md:m-3 m-0 left-0 top-0 flex flex-row items-center gap-3 px-4 py-2 bg-blue-600 text-white rounded-full cursor-pointer border border-transparent hover:border-white hover:bg-blue-700 transition "
				>
					Dictation
					<MicAudioLines className="text-white" />
				</button>

				{isDictatorModalOpen && (
					<DictatorModal
						closeModal={handleCloseModal}
						handleScriptUpdate={handleScriptUpdateForDictation}
					/>
				)}

				<TipTap
					editor={editor}
					styleClass="h-[100dvh] md:max-w-2/3 max-w-full w-full rounded-xl bg-white dark:bg-black dark:text-white border border-gray-300 dark:border-gray-800 p-4 [&_.ProseMirror]:outline-none [&_.ProseMirror:focus]:outline-none"
				/>
			</>
		)
	);
};

export default ScriptEditor;
