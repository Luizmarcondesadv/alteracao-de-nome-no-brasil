import Link from "next/link";

import { Container } from "@/components/ui/Container";

import styles from "./not-found.module.css";

export default function NotFound() {
  return (
    <main className={styles.page}>
      <Container>
        <p>404</p>
        <h1>Esta página não foi encontrada.</h1>
        <span>
          O endereço pode ter mudado ou o conteúdo não está mais disponível.
        </span>
        <Link href="/">Voltar para a página inicial</Link>
      </Container>
    </main>
  );
}
