import React, { useState, useRef } from 'react';
import styles from '../../../styles/Books.module.css'; 
import booksData from '../../../Utils/BooksData';

function Produk() {
    const [booksList, setBooksList] = useState([...booksData]);
    const booksContainerRef = useRef(null);

    const handleClick = () => {
        const newBook = {
            id: booksList.length + 1,
            title: "Buku Baru",
            author: "Penulis Baru",
            year: 2024,
            description: "Deskripsi buku baru.",
            image: "https://placehold.co/600x400"
        };

        setBooksList(prevBooksList => [...prevBooksList, newBook]);
    };

    
    return (
        <div className="album py-5 bg-body-tertiary mt-5">
            <div className="container">
                <h1 className={styles.title}>Daftar Buku</h1>
                <div className="row row-cols-1 row-cols-sm-2 row-cols-md-4 g-3" ref={booksContainerRef}>
                    {booksList.map((book) => (
                        <div key={book.id} className="col">
                            <div className={styles.card}>
                                <img src={book.image} alt={book.title} className={styles.cardImage} />
                                <div className={styles.cardBody}>
                                    <h3 className={styles.cardTitle}>{book.title}</h3>
                                    <p className={styles.textBodySecondary}>by {book.author} ({book.year})</p>
                                    <p className={styles.cardDescription}>{book.description}</p>
                                    <div className={styles.cardFooter}>
                                        <div className={styles.btnGroup}>
                                            <button type="button" className={styles.btn}>View</button>
                                            <button type="button" className={styles.btn}>Edit</button>
                                        </div>
                                        <small className={styles.textBodySecondary}>9 mins</small>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
                <button className={styles.addButton} onClick={handleClick}>Tambah Buku Baru</button>
            </div>
        </div>
    );
}

export default Produk;