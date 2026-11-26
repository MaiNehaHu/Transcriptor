import { EditorContent } from "@tiptap/react";

const TipTap = ({ editor, styleClass }) => {
	return (
		<EditorContent
			placeholder="Your script goes in here.."
			editor={editor}
			className={styleClass}
		/>
	);
};

export default TipTap;
