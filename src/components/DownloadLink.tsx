
const DownloadLink = () => {
    // Direct URL to your PDF
    const fileUrl = 'https://mlg-manager.com/uploads/L_2_0_woerter_2fe381fee8.pdf';

    return (
        <div>
            <h1>Download PDF</h1>
            {/* The download attribute will trigger a download when the link is clicked. */}
            <a href="https://mlg-manager.com/uploads/L_2_0_woerter_2fe381fee8.pdf"> download="test.pdf"
                Download here
            </a>
        </div>
    );
};

export default DownloadLink;
