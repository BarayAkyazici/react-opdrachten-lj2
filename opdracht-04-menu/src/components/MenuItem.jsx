const MenuItem = ({title, price, img, desc}) => {
    return ( 
        <article className="menu-container__article">
            <img src={img} alt={title} />
            <div>
                <h2>{title}</h2>
                <h3>€{price}</h3>
                <p>{desc}</p>
            </div>
        </article>
    );
}

export default MenuItem;