import styles from"./Container.module.css";
function Container({childrean})
    {
        return(
            <section className={styles.container}>
                {childrean}
            </section>

        );
    }

    export default Container;
