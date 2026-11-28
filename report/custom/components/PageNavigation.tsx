import { Link } from "@report-maker";
import { MoveLeftIcon, MoveRightIcon } from "lucide-react";
import type { ReactNode } from "react";
import styles from "./PageNavigation.module.css";

type PageNavigationProps = {
    prev?: string;
    next?: string;
    prevContent: ReactNode;
    nextContent: ReactNode;
};

export function PageNavigation({
    prev = "/",
    next,
    prevContent = <p>Page précédante</p>,
    nextContent = <p>Page suivante</p>
}: PageNavigationProps) {
    return (
        <div className={styles.navigation}>
            <Link href={prev}>
                <p className={styles["nav-link"]}>
                    <MoveLeftIcon />
                    {prevContent}
                </p>
            </Link>
            {next &&
                <Link href={next}>
                    <p className={styles["nav-link"]}>
                        {nextContent}
                        <MoveRightIcon />
                    </p>
                </Link>
            }
        </div>
    );
}
