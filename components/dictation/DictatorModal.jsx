"use client";

import CharacterButtonsList from "@/components/dictation/CharacterButtonsList";
import ModalHeader from "@/ui/modal/ModalHeader";
import CancelBtn from "@/ui/button/CancelBtn";
import ModalWrapper from "@/ui/modal/ModalWrapper";
import TipTap from "@/ui/editor/TipTap";

import {
	clearSelectedDictationCharacter,
	setDictationContent,
} from "@/store/slices/dictationScript";
import { useEditor } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";

import { MicAudioLines, Square } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";

const Dictator = ({ closeModal, handleScriptUpdate }) => {
	const recognitionRef = useRef(null);
	const dispatch = useDispatch();
	const dictationScript = useSelector((state) => state.dictationScript);
	const selectedName = dictationScript.selectedName;

	const [isRecording, setIsRecording] = useState(false);
	const [interimTranscript, setInterimTranscript] = useState("");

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
			dispatch(setDictationContent(editor.getJSON()));
		},
	});

	function handleStartRecording() {
		try {
			const SpeechRecognition =
				window.SpeechRecognition || window.webkitSpeechRecognition;

			if (!SpeechRecognition) {
				alert("Speech recognition is not supported in this browser");
				return;
			}

			const recognition = new SpeechRecognition();

			recognition.continuous = true;
			recognition.interimResults = true;
			recognition.lang = "en-IN";

			recognition.onstart = () => setIsRecording(true);

			recognition.onerror = (e) => {
				console.log("Recognition error: ", e.error);
				setIsRecording(false);
			};

			recognition.onend = () => setIsRecording(false);

			transcribeAndInsert(recognition);

			recognitionRef.current = recognition;
			recognition.start();
		} catch (error) {
			alert("Failed to start recording");
			console.error("Failed to start recording: ", error);
			setIsRecording(false);
		}
	}

	function transcribeAndInsert(recognition) {
		recognition.onresult = (e) => {
			let finalTranscript = "";
			let interim = "";

			for (let i = e.resultIndex; i < e.results.length; i++) {
				const transcript = e.results[i][0].transcript;

				if (e.results[i].isFinal) {
					finalTranscript += transcript + " ";
				} else {
					interim += transcript;
				}

				console.log(finalTranscript);
			}

			if (finalTranscript && editor) {
				finalTranscript =
					finalTranscript.charAt(0).toUpperCase() +
					finalTranscript.slice(1);

				editor.chain().focus().insertContent(finalTranscript).run();
			}

			setInterimTranscript(interim);
		};
	}

	// useEffect(() => {
	// 	console.log(window.SpeechRecognition);
	// 	console.log(window.webkitSpeechRecognition);
	// }, []);

	function handleStopRecording() {
		setIsRecording(false);
	}

	function handleInsert() {
		if (!editor || !editor.getText().trim()) return;

		handleScriptUpdate(editor.getJSON());
		closeModal();
	}

	useEffect(() => {
		if (!editor || !selectedName) return;

		editor.chain().focus().insertContent(`<br />${selectedName}: `).run();

		dispatch(clearSelectedDictationCharacter());
	}, [selectedName, editor, dispatch]);

	if (!dictationScript) return <p>Something went wrong!!</p>;

	return (
		<ModalWrapper>
			<ModalHeader closeModal={closeModal}>Dictation</ModalHeader>

			<TipTap
				editor={editor}
				styleClass="h-[300px] w-full rounded-xl bg-white dark:bg-black dark:text-white p-4 border border-blue-200 dark:border-gray-700 [&_.ProseMirror]:outline-none [&_.ProseMirror:focus]:outline-none"
			/>

			{interimTranscript && (
				<p className="text-gray-500 italic">{interimTranscript}</p>
			)}

			{!isRecording ? (
				<button
					type="button"
					onClick={handleStartRecording}
					className="mx-auto flex flex-row items-center w-fit gap-3 px-4 py-2 bg-blue-600 text-white rounded-full cursor-pointer border border-transparent hover:border-white hover:bg-blue-700 transition "
				>
					Start Recording
					<MicAudioLines className="text-white" />
				</button>
			) : (
				<button
					type="button"
					onClick={handleStopRecording}
					className="mx-auto flex flex-row items-center w-fit gap-3 px-4 py-2 bg-red-600 text-white rounded-full cursor-pointer border border-transparent hover:border-white hover:bg-red-700 transition "
				>
					<Square className="text-white" />
					Stop
				</button>
			)}

			<CharacterButtonsList />

			<div className="flex flex-row justify-between gap-4">
				<button
					type="submit"
					className="px-6 py-2 cursor-pointer text-white rounded-xl bg-blue-600"
					onClick={handleInsert}
				>
					Insert Script
				</button>

				<CancelBtn handleClose={closeModal}>Cancel</CancelBtn>
			</div>
		</ModalWrapper>
	);
};

export default Dictator;
