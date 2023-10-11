import image from '../assets/img.png';

export const EntryPageImageDisplay = () => {

    const containerStyle = {
        width: '100%', // or any specific size
        height: '100%', // or any specific size
        overflow: 'hidden', // ensures there's no scroll
        position: 'relative', // child absolute positioning relative to this container
        display: 'flex', // to center the image horizontally and vertically
        justifyContent: 'center', // center horizontally
        alignItems: 'center', // center vertically
    };

    const imageStyle = {
        maxWidth: '100%',
        maxHeight: '100%',
        objectFit: 'contain', // 'contain' will ensure that the whole image is visible, and 'cover' will ensure the container is fully covered
    };

    return (
        <div style={containerStyle}>
            <img style={imageStyle} src={image} alt="Failed to load file"/>
        </div>
    );
};
