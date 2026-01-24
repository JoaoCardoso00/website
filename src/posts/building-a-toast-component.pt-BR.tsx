import {
	Article,
	Heading,
	Paragraph,
	CodeBlock,
	Demo,
} from "@/components/blog";

export const meta = {
	title: "Construindo um Componente de Toast",
	description:
		"Minha experiência construindo uma biblioteca de toast para React.",
	date: "2024-01-15",
	slug: "building-a-toast-component",
};

export default function Post() {
	return (
		<Article>
			<Heading level={2}>{meta.title}</Heading>
			<Paragraph>
				Notificações toast são um padrão comum de UI para mostrar mensagens
				breves aos usuários. Neste post, vou compartilhar minha experiência
				construindo uma biblioteca de toast para React.
			</Paragraph>

			<Heading level={2}>O Desafio</Heading>
			<Paragraph>
				Construir um componente de toast parece simples no início, mas há muitas
				considerações: posicionamento, empilhamento, animações, acessibilidade e
				gerenciamento de estado em toda a aplicação.
			</Paragraph>

			<Heading level={2}>Uso Básico</Heading>
			<Paragraph>Veja como ficou a API final:</Paragraph>
			<CodeBlock language="tsx">{`import { toast } from './toast';

// Mostrar um toast simples
toast('Olá, mundo!');

// Mostrar com opções
toast.success('Salvo com sucesso!');
toast.error('Algo deu errado');`}</CodeBlock>

			<Heading level={2}>Demo Interativa</Heading>
			<Demo title="Demo do Toast">
				<button
					type="button"
					className="rounded-md bg-gray-900 px-4 py-2 text-white hover:bg-gray-800"
					onClick={() => alert("O toast apareceria aqui!")}
				>
					Mostrar Toast
				</button>
			</Demo>

			<Heading level={2}>Principais Aprendizados</Heading>
			<Paragraph>
				A lição mais importante foi manter a API simples enquanto mantém a
				flexibilidade. Comece com os casos comuns e adicione complexidade apenas
				quando necessário.
			</Paragraph>
		</Article>
	);
}
