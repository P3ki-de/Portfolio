
import './gallery.css';
//getting photos from assets folder
const images = import.meta.glob('../assets/photos/*.png', {

    eager:true,
    query: '?url',
    import: 'default',
}
);
//displaying photos in gallery
export default function Gallery() {
    return (
        <div classname="Main">
            {Object.values(images).map((image, index) => (
                <img key={index} src={image} alt={`Photo ${index + 1}`} className="images" loading="lazy" />
            ))}
        </div>
    );
}