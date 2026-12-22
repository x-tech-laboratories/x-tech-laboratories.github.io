// A rule's id, shown at the end of the rule in the Application Standard and linking to the rule itself.
export function Rule({ id }: { id: string }) {
	return (
		<a className="rule-id" id={id} href={`#${id}`}>
			<code>{id}</code>
		</a>
	);
}
