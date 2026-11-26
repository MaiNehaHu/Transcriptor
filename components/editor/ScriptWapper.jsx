"use client";

import dynamic from "next/dynamic";

const ScriptEditor = dynamic(() => import("./ScriptEditor"), { ssr: false });

export default function ScriptWrapper() {
	return <ScriptEditor />;
}
